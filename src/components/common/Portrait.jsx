import lightLogo from "../../assets/images/an-light.png";
import darkLogo from "../../assets/images/an-dark.png";
import styles from "./Portrait.module.css";

// Stock placeholders are never shown as a portrait. The logo stands in until a real photo is uploaded.
const isPhoto = (src) => Boolean(src) && !src.includes("picsum.photos");

export default function Portrait({ src, name, className = "", ...rest }) {
  return (
    <div className={`${styles.portrait} ${className}`} {...rest}>
      {isPhoto(src) ? <img className={styles.photo} src={src} alt={name} /> : (
        <>
          <img className={styles.logo} data-for="dark" src={lightLogo} alt="" />
          <img className={styles.logo} data-for="light" src={darkLogo} alt="" />
        </>
      )}
    </div>
  );
}
