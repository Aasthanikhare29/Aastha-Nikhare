import { swatches } from "./desk";
import styles from "../ThingsILove.module.css";

export const COLOR_DRAG_TYPE = "application/x-desk-color";

// Native radios give arrow-key navigation for free; the paint blobs can also be
// dragged anywhere onto the desk.
export default function PaletteToy({ value, onChange }) {
  const current = swatches.find((swatch) => swatch.id === value) ?? swatches[0];

  return (
    <fieldset className={styles.palette}>
      <legend className="visually-hidden">Pick a color for this section</legend>
      <div className={styles.paletteBoard}>
        {swatches.map((swatch, index) => (
          <label
            key={swatch.id}
            className={styles.blob}
            style={{ "--blob": swatch.accent, "--i": index }}
            draggable
            onDragStart={(event) => {
              event.dataTransfer.setData(COLOR_DRAG_TYPE, swatch.id);
              event.dataTransfer.effectAllowed = "copy";
            }}
          >
            <input
              type="radio"
              name="desk-color"
              value={swatch.id}
              checked={swatch.id === current.id}
              onChange={(event) => {
                const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
                onChange(swatch.id, left + width / 2, top + height / 2);
              }}
            />
            <span className="visually-hidden">{swatch.name}</span>
          </label>
        ))}
        <span className={styles.thumbHole} aria-hidden="true" />
      </div>
      <p className={styles.toyReadout}>
        <span className={styles.chip} style={{ "--blob": current.accent }} aria-hidden="true" />
        --accent: <strong>{current.accent.toLowerCase()}</strong>
      </p>
    </fieldset>
  );
}
