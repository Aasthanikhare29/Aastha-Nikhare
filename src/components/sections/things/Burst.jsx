import styles from "../ThingsILove.module.css";

const pieces = Array.from({ length: 14 }, (_, index) => index);

// A one-off puff of pixels. Give it a new key to play it again.
export default function Burst() {
  return (
    <span className={styles.burst} aria-hidden="true">
      {pieces.map((index) => {
        const angle = (index / pieces.length) * Math.PI * 2;
        const reach = 46 + (index % 3) * 22;
        return (
          <i key={index} style={{
            "--x": `${Math.round(Math.cos(angle) * reach)}px`,
            "--y": `${Math.round(Math.sin(angle) * reach)}px`,
          }} />
        );
      })}
    </span>
  );
}
