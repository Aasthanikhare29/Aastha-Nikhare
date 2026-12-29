import { useState } from "react";
import { headingId } from "../../utils/headingId";
import { safeUrl, toBlocks } from "../../utils/postBlocks";
import code from "../sections/Hero.module.css";
import styles from "./PostContent.module.css";

const inlinePattern = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)\s]+\))/g;

/** Bold, italics, code and links inside a line. */
export function Inline({ text }) {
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

/** Shows a post's markdown, or blocks that are already split. */
export default function PostContent({ content = "", blocks = toBlocks(content) }) {
  return (
    <div className={styles.content}>
      {blocks.map((block, i) => <Block key={i} block={block} />)}
    </div>
  );
}
