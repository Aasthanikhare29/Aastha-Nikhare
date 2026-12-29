export const safeUrl = (url) => /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(url);

/** Splits a post's markdown into blocks, keeping list items and quote lines together. */
export function toBlocks(content) {
  const blocks = [];
  let open = null;

  // Adds to the last block if it is the same kind and no blank line came between.
  const extend = (type, item, extra) => {
    if (open?.type !== type) {
      open = { type, items: [], ...extra };
      blocks.push(open);
    }
    open.items.push(item);
  };

  for (const raw of content.replace(/\r\n/g, "\n").split("\n")) {
    if (open?.type === "code") {
      if (raw.trimStart().startsWith("```")) open = null;
      else open.items.push(raw);
      continue;
    }

    const line = raw.trim();
    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    const image = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    const bullet = line.match(/^[-*]\s+(.+)$/);
    const number = line.match(/^(\d+)\.\s+(.+)$/);

    if (line.startsWith("```")) {
      open = { type: "code", language: line.slice(3).trim(), items: [] };
      blocks.push(open);
    } else if (!line) {
      if (open?.type === "quote") open = null;
    } else if (heading) {
      open = null;
      blocks.push({ type: heading[1].length > 2 ? "h3" : "h2", text: heading[2] });
    } else if (image && safeUrl(image[2])) {
      open = null;
      blocks.push({ type: "image", alt: image[1], src: image[2] });
    } else if (line.startsWith(">")) extend("quote", line.slice(1).trim());
    else if (bullet) extend("bullets", bullet[1]);
    else if (number) extend("numbers", number[2], { start: Number(number[1]) });
    else {
      open = null;
      blocks.push({ type: "p", text: line });
    }
  }
  return blocks;
}

/** Groups blocks under their main headings. Anything before the first heading has no title. */
export function toSections(blocks) {
  const sections = [];
  for (const block of blocks) {
    if (block.type === "h2") sections.push({ title: block.text, blocks: [] });
    else {
      if (!sections.length) sections.push({ title: "", blocks: [] });
      sections.at(-1).blocks.push(block);
    }
  }
  return sections;
}

const plain = (text) => text.replace(/[`*]/g, "");
const lengthOf = (blocks) => blocks.reduce((sum, b) => sum + (b.text ?? b.items?.join(" ") ?? "").length, 0);
const isList = ({ type }) => type === "bullets" || type === "numbers";

/** "**Name** - what happens" becomes { name, detail }, or null for any other text. */
export function toStep(item) {
  const match = item.match(/^\*\*([^*]+)\*\*\s*(?:[\u2014\u2013:-]\s*)?(.*)$/);
  return match && { name: match[1].replace(/:$/, ""), detail: match[2] };
}

const isPath = ({ title, blocks }) =>
  title && blocks.length === 1 && blocks[0].type === "numbers" &&
  blocks[0].items.length >= 3 && blocks[0].items.length <= 6 && blocks[0].items.every(toStep);

const isShort = ({ title, blocks }) =>
  title && blocks.length > 0 && lengthOf(blocks) < 520 &&
  blocks.every((block) => isList(block) || block.type === "p" || block.type === "quote");

/**
 * Picks a layout for each section from what it holds: a short numbered list of named steps is a
 * path, two short sections in a row sit side by side, and everything else reads as normal text.
 */
export function toLayout(sections) {
  const rows = [];
  for (let i = 0; i < sections.length; i++) {
    const section = sections[i];
    const next = sections[i + 1];
    if (isPath(section)) rows.push({ type: "path", sections: [section] });
    else if (next && isShort(section) && isShort(next) && !isPath(next) &&
      [...section.blocks, ...next.blocks].some(isList)) {
      rows.push({ type: "pair", sections: [section, next] });
      i++;
    } else rows.push({ type: "text", sections: [section] });
  }
  return rows;
}

/** Up to four facts about a post, counted from the post itself. */
export function toStats(post, blocks) {
  const sections = toSections(blocks);
  const [, minutes, rest] = post.timeLimit.match(/^(\d+)\s*(.*)$/) ?? [];
  const stats = minutes ? [{ value: minutes, label: rest || "min" }] : [];
  for (const { title, blocks: inside } of sections) {
    const lists = inside.filter(isList);
    // Only a heading that names several things makes sense after a number: "5 lessons", not "4 what it does".
    if (lists.length === 1 && lists[0].items.length > 1 && /^(?!what|how|why|where|who|when)\S+( \S+)?[^s]s$/i.test(title)) {
      stats.push({ value: String(lists[0].items.length), label: plain(title).toLowerCase().replace(/^the /, "") });
    }
  }
  const examples = blocks.filter(({ type }) => type === "code").length;
  const named = sections.filter(({ title }) => title).length;
  if (examples) stats.push({ value: String(examples), label: examples === 1 ? "code example" : "code examples" });
  if (named > 1) stats.push({ value: String(named), label: "sections" });
  return stats.slice(0, 4);
}
