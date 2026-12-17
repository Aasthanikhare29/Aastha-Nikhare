import { heroOptions } from "./heroStyle";
import styles from "./Hero.module.css";

const K = ({ children }) => <span className={styles.keyword}>{children}</span>;
const S = ({ children }) => <span className={styles.string}>&quot;{children}&quot;</span>;
const T = ({ children }) => <span className={styles.tag}>{children}</span>;

export default function HeroEditor({ name, role, location, value, onChange, onReset }) {
  const changed = Object.keys(heroOptions).some(key => value[key] !== heroOptions[key][0]);

  function setting(key) {
    const options = heroOptions[key];
    const current = value[key];
    const next = options[(options.indexOf(current) + 1) % options.length];
    return (
      <>
        {"  "}{key}:{" "}
        <button type="button" className={styles.value} data-type={typeof current}
          aria-label={`${key}: ${current}. Change to ${next}`}
          onClick={() => onChange({ ...value, [key]: next })}>
          {JSON.stringify(current)}
        </button>,
      </>
    );
  }

  const lines = [
    <><K>const</K> developer = {"{"}</>,
    <>{"  "}name: <S>{name}</S>,</>,
    <>{"  "}role: <S>{role}</S>,</>,
    <>{"  "}location: <S>{location}</S>,</>,
    <>{"};"}</>,
    null,
    <span className={styles.comment}>{"// Click a value to change the preview"}</span>,
    <><K>const</K> style = {"{"}</>,
    setting("color"),
    setting("weight"),
    setting("align"),
    setting("animate"),
    <>{"};"}</>,
    null,
    <><K>export default</K> <K>function</K> <T>Hero</T>() {"{"}</>,
    <>{"  "}<K>return</K> {"<"}<T>Intro</T> {"{...developer}"} style={"{style}"} {"/>"};</>,
    <>{"}"}</>,
  ];

  return (
    <div className={styles.editor} role="group" aria-label="Edit the preview">
      <div className={styles.editorBar}>
        <span>hero.jsx</span>
        {changed && <button type="button" onClick={onReset}>Reset</button>}
      </div>
      <pre className={styles.code}>
        {lines.map((line, index) => (
          <span key={index} className={styles.codeLine}><code>{line}</code></span>
        ))}
      </pre>
    </div>
  );
}
