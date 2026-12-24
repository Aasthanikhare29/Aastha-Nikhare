import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Puzzle } from "../components/icons/GeometricIcons";
import BackToTop from "../components/ui/BackToTop";
import TagButton from "../components/ui/TagButton";
import CodeFiles from "./componentLab/CodeFiles";
import { entries, groups, labelOf, startingProps, usageCode } from "./componentLab/catalog";
import styles from "./Components.module.css";

const pageUrl = (id) => ({ pathname: "/components", hash: id ? `#${id}` : "" });

function Name({ entry }) {
  return entry.tag ? <><i>&lt;</i>{entry.tag}<i> /&gt;</i></> : entry.name;
}

/* ── Gallery ── */

function Tile({ entry }) {
  const props = useMemo(() => startingProps(entry), [entry]);
  return (
    <li className={styles.tile}>
      {/* A picture of the component, not a working copy. */}
      <div className={styles.tileStage} data-flush={entry.flush} aria-hidden="true" inert>
        <div style={{ zoom: entry.tile ? 1 : entry.zoom ?? 1, width: entry.tile ? undefined : entry.tileWidth ?? (entry.wide ? 220 : undefined) }}>
          {entry.tile ? entry.tile() : entry.render(props, () => {})}
        </div>
      </div>
      <Link to={pageUrl(entry.id)}><Name entry={entry} /></Link>
    </li>
  );
}

function Gallery({ query, onQuery }) {
  const search = query.trim().toLowerCase();
  const shown = groups
    .map(({ title, items }) => ({
      title,
      items: items.filter((entry) => `${labelOf(entry)} ${entry.about} ${title}`.toLowerCase().includes(search)),
    }))
    .filter(({ items }) => items.length);

  return (
    <>
      <header className={styles.intro}>
        <div>
          <h1><Puzzle size={64} greet /> Components</h1>
          <p>The parts this site is built from. Open one to change its props, watch it update, and copy the code.</p>
        </div>
        <label className={styles.search}>
          Find a component
          <input type="search" value={query} placeholder="button, card, color" onChange={(event) => onQuery(event.target.value)} />
        </label>
      </header>

      {shown.length === 0 && (
        <p className={styles.nothing} role="status">
          Nothing matches “{query.trim()}”. <button type="button" onClick={() => onQuery("")}>Show everything</button>
        </p>
      )}
      {shown.map(({ title, items }) => (
        <section key={title} className={styles.group} aria-labelledby={`group-${title}`}>
          <h2 id={`group-${title}`}>{title}</h2>
          <ul className={styles.tiles}>{items.map((entry) => <Tile key={entry.id} entry={entry} />)}</ul>
        </section>
      ))}
      <BackToTop />
    </>
  );
}

/* ── Workbench ── */

function Control({ name, control, value, onChange }) {
  const id = `control-${name}`;
  let field;
  if (control.kind === "flag") {
    field = <input id={id} type="checkbox" role="switch" checked={value} onChange={(event) => onChange(event.target.checked)} />;
  } else if (control.kind === "text") {
    field = <input id={id} type="text" value={value} onChange={(event) => onChange(event.target.value)} />;
  } else {
    field = (
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {control.options.map((option) => <option key={option}>{option}</option>)}
      </select>
    );
  }
  return (
    <div className={styles.control} data-kind={control.kind}>
      <label htmlFor={id}>{name}<small>{control.about}</small></label>
      {field}
    </div>
  );
}

// Enough highlighting for a few lines of JSX.
function Highlighted({ code }) {
  return code.split(/("[^"]*"|`[^`]*`|<\/?[A-Z]\w*|<\/?[a-z]+(?=[\s>])|\/?>)/).map((part, index) => {
    const kind = /^["`]/.test(part) ? styles.string : /^(<|\/?>$)/.test(part) ? styles.tag : undefined;
    return <Fragment key={index}>{kind ? <span className={kind}>{part}</span> : part}</Fragment>;
  });
}

const widths = { Phone: 360, Tablet: 640, Full: 1320 };

function Workbench({ entry }) {
  const [props, setProps] = useState(() => startingProps(entry));
  const [width, setWidth] = useState("Full");
  const [copyStatus, setCopyStatus] = useState("");
  const [filesOpen, setFilesOpen] = useState(false);

  const code = usageCode(entry, props);
  const snippet = useMemo(() => ({ code, imports: entry.imports, state: entry.state }), [code, entry]);
  const changed = Object.entries(entry.controls).some(([name, control]) => props[name] !== control.value);
  const variants = entry.variants && entry.controls[entry.variants];

  function set(name, value) {
    setProps((current) => ({ ...current, [name]: value }));
    setCopyStatus("");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Couldn’t copy");
    }
  }

  return (
    <>
      <div className={styles.bench}>
        <div className={styles.benchMain}>
          <div className={styles.bar}>
            <span>Preview</span>
            {entry.wide && (
              <div className={styles.widths} role="group" aria-label="Preview width">
                {Object.keys(widths).map((name) => (
                  <button key={name} type="button" aria-pressed={width === name} onClick={() => setWidth(name)}>{name}</button>
                ))}
              </div>
            )}
          </div>
          <div className={styles.stage} data-flush={entry.flush}>
            <div className={styles.frame} data-wide={entry.wide}
              style={{ maxWidth: Math.min(widths[width], entry.maxWidth ?? (entry.flush || entry.tag === "SectionTitle" ? widths.Full : 520)) }}>
              {entry.render(props, set)}
            </div>
          </div>

          <div className={styles.bar}>
            <span>Code</span>
            <div className={styles.barActions}>
              <button type="button" onClick={copy}>{copyStatus || "Copy"}</button>
              <button type="button" aria-haspopup="dialog" onClick={() => setFilesOpen(true)}>All files</button>
            </div>
            <p className="visually-hidden" role="status">{copyStatus}</p>
          </div>
          <pre className={styles.code} tabIndex={0} role="region" aria-label="Code"><code><Highlighted code={code} /></code></pre>
        </div>

        <div className={styles.controls} role="group" aria-label="Props">
          <div className={styles.bar}>
            <span>Props</span>
            {changed && <div className={styles.barActions}><button type="button" onClick={() => setProps(startingProps(entry))}>Reset</button></div>}
          </div>
          {Object.entries(entry.controls).map(([name, control]) => (
            <Control key={name} name={name} control={control} value={props[name]} onChange={(value) => set(name, value)} />
          ))}
          {entry.also && <p className={styles.also}>Also takes {entry.also}.</p>}
        </div>
      </div>

      {variants && (
        <section className={styles.variants} aria-labelledby="variants-title">
          <h2 id="variants-title">Every {entry.variants}</h2>
          <p>Pick one to load it in the preview.</p>
          <ul>
            {variants.options.map((option) => (
              <li key={option}>
                <div className={styles.variantStage} data-flush={entry.flush} aria-hidden="true" inert>
                  <div style={{ zoom: entry.flush ? 0.26 : entry.wide ? 0.75 : 1, width: entry.flush ? 1000 : entry.wide ? 280 : undefined }}>
                    {entry.render({ ...startingProps(entry), [entry.variants]: option }, () => {})}
                  </div>
                </div>
                <button type="button" aria-pressed={props[entry.variants] === option} onClick={() => set(entry.variants, option)}>{option}</button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {filesOpen && <CodeFiles title={entry.tag} snippet={snippet} onClose={() => setFilesOpen(false)} />}
    </>
  );
}

function Detail({ entry }) {
  const navigate = useNavigate();
  const index = entries.indexOf(entry);
  const previous = entries[(index + entries.length - 1) % entries.length];
  const next = entries[(index + 1) % entries.length];
  const { Sheet } = entry;

  return (
    <article>
      <nav className={styles.detailNav} aria-label="Components">
        <TagButton as={Link} tone="quiet" className={styles.back} to={pageUrl()}>All components</TagButton>
        <select aria-label="Jump to a component" value={entry.id} onChange={(event) => navigate(pageUrl(event.target.value))}>
          {groups.map(({ title, items }) => (
            <optgroup key={title} label={title}>
              {items.map((item) => <option key={item.id} value={item.id}>{labelOf(item)}</option>)}
            </optgroup>
          ))}
        </select>
      </nav>

      <header className={styles.detailHeader}>
        <h1 tabIndex={-1} id="component-name"><Name entry={entry} /></h1>
        <p>{entry.about}</p>
      </header>

      {Sheet ? <Sheet /> : <Workbench entry={entry} />}

      <nav className={styles.pager} aria-label="Previous and next">
        <Link to={pageUrl(previous.id)}><small>Previous</small><Name entry={previous} /></Link>
        <Link to={pageUrl(next.id)}><small>Next</small><Name entry={next} /></Link>
      </nav>
    </article>
  );
}

export default function ComponentsPage() {
  const { hash } = useLocation();
  const entry = entries.find(({ id }) => `#${id}` === hash);
  const id = entry?.id;
  const [query, setQuery] = useState("");
  const gallery = useRef({ scroll: 0, opened: false });

  // Open a component at the top, and come back to the same place in the gallery.
  useLayoutEffect(() => {
    if (id) {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("component-name")?.focus({ preventScroll: true });
      gallery.current.opened = true;
    } else if (gallery.current.opened) {
      window.scrollTo({ top: gallery.current.scroll, behavior: "instant" });
    }
  }, [id]);

  useEffect(() => {
    if (id) return;
    const remember = () => { gallery.current.scroll = window.scrollY; };
    window.addEventListener("scroll", remember, { passive: true });
    return () => window.removeEventListener("scroll", remember);
  }, [id]);

  return (
    <div className={`container ${styles.page}`}>
      {entry ? <Detail key={id} entry={entry} /> : <Gallery query={query} onQuery={setQuery} />}
    </div>
  );
}
