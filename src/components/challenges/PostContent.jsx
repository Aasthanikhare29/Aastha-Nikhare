import { useState } from "react";
import { headingId } from "../../utils/headingId";
import code from "../sections/Hero.module.css";
import styles from "./PostContent.module.css";

const safeUrl = (url) => /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(url);
const inlinePattern = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)\s]+\))/g;

/** Bold, italics, code and links inside a line. */
function Inline({ text }) {
  return text.split(inlinePattern).map((part, i) => {
    if (/^`.+`$/.test(part)) return <code key={i} className={styles.inlineCode}>{part.slice(1, -1)}</code>;
    if (/^\*\*.+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (/^\*.+\*$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link && safeUrl(link[2])) {
      const external = /^https?:/i.test(link[2]);
      return (
        <a key={i} href={link[2]} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>{link[1]}</a>
      );
    }
    return part;
  });
}

function CodeBlock({ language, text }) {
  const [status, setStatus] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      setStatus("Couldn't copy");
    }
    setTimeout(() => setStatus("Copy"), 2000);
  }

  return (
    <div className={styles.codeBlock}>
      <div className={code.editorBar}>
        <span>{language || "code"}</span>
        <button type="button" onClick={copy} aria-live="polite">{status}</button>
      </div>
      <pre tabIndex={0} aria-label={`${language || "Code"} example`}>
        {text.split("\n").map((line, i) => <code key={i}>{line || " "}</code>)}
      </pre>
    </div>
  );
}

/** Splits a post's markdown into blocks, keeping list items and quote lines together. */
function toBlocks(content) {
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

function Block({ block }) {
  const items = () => block.items.map((item, i) => <li key={i}><Inline text={item} /></li>);
  switch (block.type) {
    case "h2": return <h2 id={headingId(block.text)}><Inline text={block.text} /></h2>;
    case "h3": return <h3 id={headingId(block.text)}><Inline text={block.text} /></h3>;
    case "code": return <CodeBlock language={block.language} text={block.items.join("\n").trimEnd()} />;
    case "image": return <img src={block.src} alt={block.alt} loading="lazy" />;
    case "quote": return <blockquote>{block.items.map((item, i) => <p key={i}><Inline text={item} /></p>)}</blockquote>;
    case "bullets": return <ul>{items()}</ul>;
    case "numbers": return <ol start={block.start}>{items()}</ol>;
    default: return <p><Inline text={block.text} /></p>;
  }
}

export default function PostContent({ content }) {
  return (
    <div className={styles.content}>
      {toBlocks(content).map((block, i) => <Block key={i} block={block} />)}
    </div>
  );
}
