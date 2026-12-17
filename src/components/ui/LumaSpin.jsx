import styles from "./LumaSpin.module.css";

export default function LumaSpin({
  size = 65,
  color,
  thickness = 3,
  label = "Loading",
  className = "",
}) {
  const scale = size / 65;
  const style = {
    width: size,
    height: size,
    "--luma-scale": scale,
    "--luma-thickness": `${thickness}px`,
  };
  if (color) style["--luma-color"] = color;

  return (
    <div
      className={`${styles.wrap} ${className}`}
      style={style}
      role="status"
      aria-label={label}
    >
      <div className={styles.box}>
        <span className={styles.ring} />
        <span className={`${styles.ring} ${styles.ringDelay}`} />
      </div>
    </div>
  );
}
