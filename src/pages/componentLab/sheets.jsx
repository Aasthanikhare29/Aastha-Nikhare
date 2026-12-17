import { useEffect, useState } from "react";
import IllustratedIcon from "../../components/icons/IllustratedIcon";
import { illustratedIconPositions } from "../../components/icons/illustratedIconSprite";
import * as solidControls from "../../components/icons/SolidControls";
import styles from "../Components.module.css";

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return "Copied";
  } catch {
    return "Couldn’t copy";
  }
}

// Reads design tokens from the page, and again whenever the theme changes.
function useTokens(names) {
  const key = names.join();
  const [values, setValues] = useState({});
  useEffect(() => {
    const read = () => {
      const css = getComputedStyle(document.documentElement);
      setValues(Object.fromEntries(key.split(",").map((name) => [name, css.getPropertyValue(name).trim()])));
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, [key]);
  return values;
}

const colorGroups = [
  ["Surfaces", ["--canvas", "--surface", "--surface-raised", "--line"]],
  ["Text", ["--text", "--muted", "--light-muted"]],
  ["Brand", ["--accent-fill", "--accent", "--lavender-deep", "--violet", "--indigo"]],
  ["Status", ["--color-success", "--color-warning", "--color-error", "--color-info"]],
  ["Tints", ["--pink", "--peach", "--mint", "--blue", "--yellow", "--coral", "--sage"]],
];
const colorNames = colorGroups.flatMap(([, names]) => names);

export function ColorSheet() {
  const values = useTokens(colorNames);
  const [copied, setCopied] = useState(null);

  return (
    <div className={styles.sheet}>
      {colorGroups.map(([title, names]) => (
        <section key={title}>
          <h2>{title}</h2>
          <div className={styles.swatches}>
            {names.map((name) => (
              <button key={name} type="button" aria-label={`Copy ${name}`}
                onClick={async () => setCopied({ name, message: await copyText(values[name]) })}>
                <span style={{ background: `var(${name})` }} />
                <strong>{name}</strong>
                <small>{copied?.name === name ? copied.message : values[name]}</small>
              </button>
            ))}
          </div>
        </section>
      ))}
      <p className="visually-hidden" role="status">{copied && `${copied.name}: ${copied.message}`}</p>
    </div>
  );
}

const typeStyles = [
  ["Display", "600 clamp(2.5rem, 5vw, 4rem)/1.05 var(--font-heading)", "Geist Mono 600, up to 64px"],
  ["Section heading", "600 var(--section-title)/1.2 var(--font-heading)", "Geist Mono 600, up to 36px"],
  ["Card heading", "600 1.2rem/1.3 var(--font-heading)", "Geist Mono 600, 19px"],
  ["Reading text", "400 1rem/1.7 var(--font-body)", "Geist 400, 16px"],
  ["Small text", "400 .875rem/1.6 var(--font-body)", "Geist 400, 14px"],
  ["Code", "400 .9375rem/1.8 var(--font-mono)", "Geist Mono 400, 15px"],
];

export function TypeSheet() {
  const [sample, setSample] = useState("I design it, then I build it");
  return (
    <div className={styles.sheet}>
      <label className={styles.sheetField}>
        Your words
        <input type="text" value={sample} maxLength={80} onChange={(event) => setSample(event.target.value)} />
      </label>
      <dl className={styles.typeList}>
        {typeStyles.map(([name, font, detail]) => (
          <div key={name}>
            <dt>{name}<small>{detail}</small></dt>
            <dd style={{ font, letterSpacing: font.includes("heading") ? "-.03em" : 0 }}>{sample || "Type something above"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const spaces = ["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl"].map((name) => `--space-${name}`);

export function SpacingSheet() {
  const values = useTokens(spaces);
  return (
    <dl className={`${styles.sheet} ${styles.spaces}`}>
      {spaces.map((name) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{parseFloat(values[name]) * 16 || 0}px</dd>
          <dd aria-hidden="true"><span style={{ width: `var(${name})` }} /></dd>
        </div>
      ))}
    </dl>
  );
}

function BoxSheet({ names, property }) {
  const values = useTokens(names);
  return (
    <ul className={`${styles.sheet} ${styles.boxes}`}>
      {names.map((name) => (
        <li key={name}>
          <span style={{ [property]: `var(${name})` }} />
          <strong>{name}</strong>
          {property === "borderRadius" && <small>{values[name]}</small>}
        </li>
      ))}
    </ul>
  );
}

export const RadiusSheet = () => <BoxSheet property="borderRadius" names={["--radius-sm", "--radius-md", "--radius-lg", "--radius-xl"]} />;
export const ShadowSheet = () => <BoxSheet property="boxShadow" names={["--shadow-sm", "--shadow-md", "--shadow-lg", "--shadow-hover"]} />;

const iconList = [
  ...Object.keys(illustratedIconPositions).map((name) => ({ name, code: `<IllustratedIcon name="${name}" size={24} />`, icon: <IllustratedIcon name={name} size={32} /> })),
  ...Object.entries(solidControls).map(([name, Icon]) => ({ name, code: `<${name} size={24} />`, icon: <Icon size={28} /> })),
];

export function IconSheet() {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(null);
  const matches = iconList.filter(({ name }) => name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className={styles.sheet}>
      <label className={styles.sheetField}>
        Find an icon
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      {matches.length === 0 && <p>No icon has “{query.trim()}” in its name. Try a shorter word.</p>}
      <ul className={styles.icons}>
        {matches.map(({ name, code, icon }) => (
          <li key={code}>
            <button type="button" aria-label={`Copy ${name}`} onClick={async () => setCopied({ code, message: await copyText(code) })}>
              {icon}
              <span>{copied?.code === code ? copied.message : name}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="visually-hidden" role="status">{copied && `${copied.code}: ${copied.message}`}</p>
    </div>
  );
}

const motions = [
  ["Fade up", "fadeInUp .8s ease"], ["Fade in", "fadeIn .8s ease"], ["Slide left", "slideInLeft .8s ease"],
  ["Slide right", "slideInRight .8s ease"], ["Scale in", "scaleIn .6s ease"], ["Float", "float 3s ease-in-out"],
];

function MotionButton({ name, animation }) {
  const [plays, setPlays] = useState(0);
  return (
    <button type="button" aria-label={`Play ${name}`} onClick={() => setPlays((count) => count + 1)}>
      <span key={plays} style={plays ? { animation } : undefined} />
      {name}
    </button>
  );
}

export const MotionSheet = () => (
  <div className={`${styles.sheet} ${styles.motions}`}>
    {motions.map(([name, animation]) => <MotionButton key={name} name={name} animation={animation} />)}
  </div>
);
