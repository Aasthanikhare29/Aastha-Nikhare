import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "../icons/GeometricIcons";
import styles from "./FileNav.module.css";

/** Links to the pages on either side of this one. `previous` and `next` are { to, title }. */
export default function FileNav({ label, previous, next }) {
  if (!previous && !next) return null;

  return (
    <nav className={styles.nav} aria-label={label}>
      {previous && (
        <Link to={previous.to} className={styles.link}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span><small>Previous</small>{previous.title}</span>
        </Link>
      )}
      {next && (
        <Link to={next.to} className={`${styles.link} ${styles.next}`}>
          <span><small>Next</small>{next.title}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
