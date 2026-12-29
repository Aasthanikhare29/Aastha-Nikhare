import { Search, X } from "../icons/GeometricIcons";
import styles from "./ChallengeSearch.module.css";

export default function ChallengeSearch({ value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <Search size={16} className={styles.icon} />
      <input
        type="text"
        className={styles.input}
        placeholder="Search posts by title, description or tag"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search posts"
      />
      {value && (
        <button
          className={styles.clear}
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
