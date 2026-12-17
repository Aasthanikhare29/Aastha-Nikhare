import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { stickyNotes } from "./desk";
import Burst from "./Burst";
import styles from "../ThingsILove.module.css";

const NOTE_DRAG_TYPE = "application/x-desk-note";

// Sticky notes go into a wireframe; once every slot is filled the wireframe
// becomes the real, clickable component.
export default function StickyNotesToy() {
  const [placed, setPlaced] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const done = placed.length === stickyNotes.length;

  const frameRef = useRef(null);
  const flightRef = useRef(null);

  // Fly the clicked note from where it was into its slot.
  useLayoutEffect(() => {
    const flight = flightRef.current;
    flightRef.current = null;
    const slot = flight && frameRef.current.querySelector(`[data-slot="${flight.id}"]`);
    if (!slot?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const to = slot.getBoundingClientRect();
    const { from } = flight;
    const x = from.left + from.width / 2 - to.left - to.width / 2;
    const y = from.top + from.height / 2 - to.top - to.height / 2;
    slot.animate([
      { transform: `translate(${x}px, ${y}px) scale(${from.width / to.width}, ${from.height / to.height}) rotate(-4deg)`, background: "var(--desk-accent)", opacity: 1 },
      { transform: `translate(${x / 2}px, ${y / 2 - 26}px) scale(1.15) rotate(5deg)`, background: "var(--desk-accent)", opacity: 1, offset: 0.55 },
      { transform: "none", opacity: 1 },
    ], { duration: 620, easing: "cubic-bezier(.3, .7, .3, 1)" });
  }, [placed]);

  function place(id, note) {
    if (note) flightRef.current = { id, from: note.getBoundingClientRect() };
    setPlaced((current) => (current.includes(id) ? current : [...current, id]));
  }

  return (
    <div className={styles.figmaToy}>
      <ul className={styles.notes} aria-label="Sticky notes">
        {stickyNotes.map((note, index) => {
          const used = placed.includes(note.id);
          return (
            <li key={note.id} style={{ "--i": index }}>
              <button
                type="button"
                className={styles.note}
                data-used={used}
                disabled={used}
                draggable={!used}
                onDragStart={(event) => {
                  event.dataTransfer.setData(NOTE_DRAG_TYPE, note.id);
                  event.dataTransfer.effectAllowed = "move";
                }}
                onClick={(event) => place(note.id, event.currentTarget)}
                aria-label={used ? `${note.label}, placed` : `Place ${note.label} in the frame`}
              >
                <strong>{note.label}</strong>
                <small>{note.hint}</small>
              </button>
            </li>
          );
        })}
      </ul>

      <div
        ref={frameRef}
        className={styles.frame}
        data-done={done}
        data-over={dragOver}
        onDragOver={(event) => {
          if (!event.dataTransfer.types.includes(NOTE_DRAG_TYPE)) return;
          event.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(event) => {
          const id = event.dataTransfer.getData(NOTE_DRAG_TYPE);
          setDragOver(false);
          if (!id) return;
          event.preventDefault();
          event.stopPropagation();
          place(id);
        }}
      >
        <span className={styles.frameLabel} aria-hidden="true">{done ? "ProfileCard.jsx" : "Frame 1"}</span>
        {done ? (
          <div className={styles.realCard}>
            <Burst />
            <span className={styles.realAvatar} aria-hidden="true">:)</span>
            <span className={styles.realCopy}>
              <strong>Your next UI developer</strong>
              <small>Figma in, React out</small>
            </span>
            <Link className={styles.realButton} to="/contact">Say hi</Link>
          </div>
        ) : (
          <div className={styles.wire} aria-hidden="true">
            {stickyNotes.map((note) => (
              <span key={note.id} data-slot={note.id} className={styles[`slot_${note.id}`]} data-filled={placed.includes(note.id)} />
            ))}
          </div>
        )}
      </div>

      <p className={styles.toyReadout} role="status">
        {done ? "Shipped: wireframe to working component." : `${placed.length} of ${stickyNotes.length} notes placed`}
        {placed.length > 0 && (
          <button type="button" className={styles.textButton} onClick={() => setPlaced([])}>Start over</button>
        )}
      </p>
    </div>
  );
}
