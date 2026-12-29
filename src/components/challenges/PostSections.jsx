import { headingId } from "../../utils/headingId";
import { toLayout, toStep } from "../../utils/postBlocks";
import PostContent, { Inline } from "./PostContent";
import styles from "./PostSections.module.css";

/** A post heading in two colors, with its last word picked out. */
export function PostHeading({ text, id = headingId(text) }) {
  const [, start, last] = text.match(/^(.*\s)?(\S+)$/);
  // Splitting inside `code` or **bold** would break it.
  const plain = !/[`*[]/.test(text);
  return (
    <h2 id={id} className={styles.heading}>
      {plain && start ? <>{start}<span>{last}</span></> : <Inline text={text} />}
    </h2>
  );
}

function Path({ section }) {
  return (
    <section className={styles.path}>
      <PostHeading text={section.title} />
      <ol style={{ "--steps": section.blocks[0].items.length }}>
        {section.blocks[0].items.map((item, i) => {
          const { name, detail } = toStep(item);
          return (
            <li key={i}>
              <span className={styles.node} aria-hidden="true">{i + 1}</span>
              <h3>{name}</h3>
              {detail && <p><Inline text={detail} /></p>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default function PostSections({ sections }) {
  return toLayout(sections).map(({ type, sections: row }, i) => {
    if (type === "path") return <Path key={i} section={row[0]} />;
    return (
      <div key={i} className={styles[type]}>
        {row.map(({ title, blocks }, j) => (
          <section key={j}>
            {title && <PostHeading text={title} />}
            <div className={styles.body}><PostContent blocks={blocks} /></div>
          </section>
        ))}
      </div>
    );
  });
}
