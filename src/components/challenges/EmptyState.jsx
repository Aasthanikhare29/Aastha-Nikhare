import { Flame } from "../icons/GeometricIcons";
import styles from "./EmptyState.module.css";

export default function EmptyState({ message = "No items found." }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.iconWrap}>
        <Flame size={56} greet />
      </div>
      <h3 className={styles.heading}>Nothing here yet</h3>
      <p className={styles.message}>{message}</p>
    </div>
  );
}
