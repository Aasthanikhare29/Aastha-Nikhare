import { useId, useRef, useState } from "react";
import { useInView } from "framer-motion";
import styles from "./Footer.module.css";

// Outlines and counters on a four-by-five grid. Ascenders rise two cells, descenders drop two.
const bowl = [[1,1],[3,1],[3,4],[1,4]];
const glyphs = {
  d: [[[3,-2],[4,-2],[4,5],[0,5],[0,0],[3,0]], bowl],
  e: [[[0,0],[4,0],[4,3],[1,3],[1,4],[4,4],[4,5],[0,5]],
      [[1,1],[3,1],[3,2],[1,2]]],
  v: [[[0,0],[1.1,0],[2,3.5],[2.9,0],[4,0],[2.6,5],[1.4,5]]],
  l: [[[1,-2],[2,-2],[2,4],[3.4,4],[3.4,5],[1,5]]],
  o: [[[0,0],[4,0],[4,5],[0,5]], bowl],
  p: [[[0,0],[4,0],[4,5],[1,5],[1,7],[0,7]], bowl],
  r: [[[0,0],[4,0],[4,2],[3,2],[3,1],[1,1],[1,5],[0,5]]],
};

const widthScale = 1.15;
const letters = Array.from("developer", (letter, i) => ({
  letter,
  i,
  contours: glyphs[letter].map(loop => loop.map(([x, y]) => [2 + (x - 2) * widthScale, y])),
}));
const pitch = 5;

function localPoint(event) {
  const matrix = event.currentTarget.getScreenCTM();
  return new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
}

function dropSlot({ x, y }, source) {
  const slot = Math.floor((x + 0.5) / pitch);
  return slot >= 0 && slot < letters.length && y >= -2.6 && y <= 7.6 ? slot : source;
}

export default function DeveloperMark() {
  const id = useId();
  const markRef = useRef(null);
  const drawn = useInView(markRef, { once: true, amount: 0.4 });
  const [hover, setHover] = useState(null);
  const [layout, setLayout] = useState(letters);
  const [drag, setDrag] = useState(null);

  function startDrag(event) {
    if (drag || event.button !== 0) return;
    const source = Number(event.target.closest("g")?.dataset.slot);
    if (!Number.isInteger(source)) return;
    const { x } = localPoint(event);
    event.currentTarget.setPointerCapture(event.pointerId);
    setHover(null);
    setDrag({ id: event.pointerId, source, target: source, start: x, offset: 0 });
  }

  function track(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const point = localPoint(event);
    setDrag({ ...drag, target: dropSlot(point, drag.source), offset: point.x - drag.start });
  }

  function drop(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const { source } = drag;
    const target = dropSlot(localPoint(event), source);
    if (target !== source) {
      const next = [...layout];
      [next[source], next[target]] = [next[target], next[source]];
      setLayout(next);
    }
    setDrag(null);
  }

  // Paint the dragged glyph last and preview the swap in its vacated slot.
  const slots = layout.map((_, slot) => slot);
  if (drag) slots.push(...slots.splice(drag.source, 1));

  return (
    <div className={styles.markArea}>
      <svg ref={markRef} className={styles.wordmark} viewBox="-0.5 -2.3 45 9.6" data-drawn={drawn}
        role="img" aria-label={layout.map(item => item.letter).join("")} data-dragging={Boolean(drag)}
        onPointerMove={track} onPointerDown={startDrag}
        onPointerUp={drop}
        onLostPointerCapture={event => {
          if (event.pointerId === drag?.id) setDrag(null);
        }}>
        <defs>
          {["base", "active"].map(tone => (
            <pattern key={tone} id={id + tone} width=".25" height=".25" patternUnits="userSpaceOnUse">
              <path d="M0 .25 L.25 0" stroke={tone === "active" ? "var(--accent)" : "var(--violet)"}
                strokeWidth=".022" opacity=".65" />
            </pattern>
          ))}
        </defs>
        {slots.map(slot => {
          const { contours, i } = layout[slot];
          const grabbed = slot === drag?.source;
          const active = drag ? grabbed : hover === i;

          const x = grabbed
            ? Math.max(0, Math.min(40, slot * pitch + drag.offset))
            : (slot === drag?.target ? drag.source : slot) * pitch;
          return (
            <g key={i} data-index={i} data-slot={slot} transform={`translate(${x} 0)`}
              onPointerEnter={() => { if (!drag) setHover(i); }}
              onPointerLeave={() => setHover(null)}
              stroke={active ? "var(--accent)" : "var(--lavender-deep)"}>
              <rect x="-.5" y="-2" width={pitch} height="9" fill="transparent" stroke="none" />
              <path className={styles.hatch} style={{ "--i": slot }} d={contours.map(loop => "M" + loop.join("L") + "Z").join("")}
                stroke="none" fillRule="evenodd" fill={"url(#" + id + (active ? "active" : "base") + ")"} />
              {contours.map((loop, j) => (
                <path key={j} className={styles.outline} style={{ "--i": slot }} d={"M" + loop.join("L") + "Z"}
                  fill="none" pathLength="1" />
              ))}
              {contours.flat().map(([x,y], j) => (
                <rect key={j} className={styles.node} style={{ "--i": slot }} x={x - .08} y={y - .08} width=".16" height=".16" fill="var(--canvas)" />
              ))}
            </g>
          );
        })}
      </svg>
      {layout.some((item, slot) => item.i !== slot) && (
        <button type="button" className={styles.resetMark} onClick={() => setLayout(letters)}>
          Reset letters
        </button>
      )}
    </div>
  );
}



