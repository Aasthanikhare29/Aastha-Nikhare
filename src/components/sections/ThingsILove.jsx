import { useEffect, useRef, useState } from "react";
import { GeometricHeart } from "../icons/GeometricIcons";
import { Bug, ClipboardList, Coffee, Monitor, Palette } from "../icons/SiteIcons";
import PaletteToy, { COLOR_DRAG_TYPE } from "./things/PaletteToy";
import BugCardToy from "./things/BugCardToy";
import BrowserToy from "./things/BrowserToy";
import StickyNotesToy from "./things/StickyNotesToy";
import CoffeeToy from "./things/CoffeeToy";
import DeskWindow from "./things/DeskWindow";
import { KONAMI, swatches } from "./things/desk";
import styles from "./ThingsILove.module.css";

// Later windows start on top of earlier ones.
const apps = [
  { id: "palette", name: "Paint", Icon: Palette, title: "Designing colorful interfaces", skill: "CSS custom properties",
    note: "Pick a paint, or drag it out of the window. Everything here re-themes." },
  { id: "bug", name: "Debugger", Icon: Bug, title: "Solving UI bugs", skill: "Layout debugging",
    note: "That moment the last stubborn pixel finally lines up." },
  { id: "coffee", name: "Music", Icon: Coffee, title: "Coffee and creative playlists", skill: "Scroll-linked UI",
    note: "The mug fills as you scroll. The playlist sets the pace." },
  { id: "browser", name: "Browser", Icon: Monitor, title: "Building responsive layouts", skill: "Container queries",
    note: "Resize this little browser and watch the layout fall into place." },
  { id: "figma", name: "Notes", Icon: ClipboardList, title: "Organizing ideas in Figma", skill: "Design to code",
    note: "Drop the notes into the frame to turn a wireframe into a real component." },
];

const alsoOnTheDesk = ["Reading design articles", "Collecting beautiful websites", "Learning new frontend tricks", "Building with good teams"];

// Entering the code anywhere on the page toggles 8-bit mode.
function useKonamiToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    let position = 0;
    function onKeyDown(event) {
      const target = event.target;
      if (target?.closest?.("input:not([type=radio]), textarea, select, [contenteditable='true']")) return;
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      position = key === KONAMI[position] ? position + 1 : key === KONAMI[0] ? 1 : 0;
      if (position === KONAMI.length) {
        position = 0;
        setOn((value) => !value);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return [on, setOn];
}

export default function ThingsILove() {
  const [color, setColor] = useState(swatches[0].id);
  const [pixel, setPixel] = useKonamiToggle();
  const [paintOver, setPaintOver] = useState(false);
  const [stack, setStack] = useState(() => apps.map(({ id }) => id));
  const [minimized, setMinimized] = useState([]);
  const [tidyCount, setTidyCount] = useState(0);
  const sectionRef = useRef(null);
  const deskRef = useRef(null);
  const front = stack.findLast((id) => !minimized.includes(id));

  function raise(id) {
    setStack((current) => (current.at(-1) === id ? current : [...current.filter((item) => item !== id), id]));
  }

  function minimize(id) {
    setMinimized((current) => [...current, id]);
    // Keep keyboard focus on something visible.
    deskRef.current.querySelector(`[data-dock="${id}"]`)?.focus({ preventScroll: true });
  }

  // Like a real dock: open it, bring it forward, or put it away.
  function toggle(id) {
    if (!minimized.includes(id) && front === id) return minimize(id);
    setMinimized((current) => current.filter((item) => item !== id));
    raise(id);
  }

  function tidy() {
    setMinimized([]);
    setStack(apps.map(({ id }) => id));
    setTidyCount((count) => count + 1);
  }

  const [wave, setWave] = useState(null);

  // A ring of the new color spreads from wherever the paint landed.
  function paint(id, clientX, clientY) {
    const { left, top } = sectionRef.current.getBoundingClientRect();
    setColor(id);
    setWave((last) => ({ key: (last?.key ?? 0) + 1, x: clientX - left, y: clientY - top }));
  }

  const theme = swatches.find((swatch) => swatch.id === color) ?? swatches[0];

  return (
    <section
      ref={sectionRef}
      className={styles.things}
      id="things"
      aria-labelledby="things-title"
      data-pixel={pixel}
      data-paint-over={paintOver}
      style={{ "--desk-accent": theme.accent, "--desk-tint": theme.tint }}
      onDragOver={(event) => {
        if (!event.dataTransfer.types.includes(COLOR_DRAG_TYPE)) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
        setPaintOver(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaintOver(false);
      }}
      onDrop={(event) => {
        const id = event.dataTransfer.getData(COLOR_DRAG_TYPE);
        setPaintOver(false);
        if (!id) return;
        event.preventDefault();
        paint(id, event.clientX, event.clientY);
      }}
    >
      {wave && (
        <span key={wave.key} className={styles.wave} style={{ left: wave.x, top: wave.y }} aria-hidden="true" />
      )}
      <div className="container">
        <div className={styles.intro}>
          <h2 className={styles.title} id="things-title">
            <GeometricHeart size={24} /> A Few Things That Make Me Happy
          </h2>
          <p>Everything here works, so go ahead and play.</p>
        </div>

        <div className={styles.deskArea}>
          <div className={styles.desk} ref={deskRef}>
            {apps.map((app, order) => (
              <DeskWindow
                key={app.id}
                app={app}
                order={order}
                z={stack.indexOf(app.id) + 1}
                open={!minimized.includes(app.id)}
                front={front === app.id}
                tidyCount={tidyCount}
                deskRef={deskRef}
                onRaise={() => raise(app.id)}
                onMinimize={() => minimize(app.id)}
              >
                {app.id === "palette" && <PaletteToy value={color} onChange={paint} />}
                {app.id === "bug" && <BugCardToy />}
                {app.id === "coffee" && <CoffeeToy sectionRef={sectionRef} />}
                {app.id === "browser" && <BrowserToy />}
                {app.id === "figma" && <StickyNotesToy />}
              </DeskWindow>
            ))}

            <div className={styles.dock} role="group" aria-label="Dock">
              {apps.map(({ id, name, Icon }) => (
                <button key={id} type="button" data-dock={id} aria-pressed={!minimized.includes(id)} onClick={() => toggle(id)}>
                  <Icon size={20} aria-hidden="true" />
                  {name}
                </button>
              ))}
              <button type="button" className={styles.tidy} onClick={tidy}>Tidy up</button>
            </div>
          </div>
        </div>

        <footer className={styles.deskFooter}>
          <ul className={styles.also} aria-label="Also on the desk">
            {alsoOnTheDesk.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className={styles.secret}>
            {pixel
              ? <button type="button" className={styles.textButton} onClick={() => setPixel(false)}>Leave 8-bit mode</button>
              : <>There&apos;s one more thing on this desk. Old-school gamers know the code.</>}
          </p>
          <p className="visually-hidden" role="status">{pixel ? "8-bit mode unlocked" : ""}</p>
        </footer>
      </div>
    </section>
  );
}
