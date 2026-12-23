import { useState } from "react";
import { Bug, Check } from "../../icons/GeometricIcons";
import { Wrench } from "../../icons/SiteIcons";
import Burst from "./Burst";
import styles from "../ThingsILove.module.css";

const bugs = ["avatar overflows its box", "title is off the baseline", "button escapes the grid"];

export default function BugCardToy() {
  const [fixed, setFixed] = useState(false);

  return (
    <div className={styles.bugToy}>
      <div className={styles.bugCard} data-fixed={fixed} aria-hidden="true">
        <span className={styles.crawler}><Bug size={24} /></span>
        {fixed && <Burst />}
        <span className={styles.bugAvatar} data-bug="1" />
        <span className={styles.bugText}>
          <span className={styles.bugName} data-bug="2">Weekend side project</span>
          <span className={styles.bugMeta}>Updated 2 min ago</span>
        </span>
        <span className={styles.bugButton} data-bug="3">View</span>
      </div>
      <p className={styles.console} role="status">
        {fixed
          ? <><Check size={12} /> 0 issues. Pixel perfect.</>
          : <><span className={styles.consoleError}>{bugs.length} issues:</span> {bugs.join(", ")}.</>}
      </p>
      <button type="button" className={styles.toyButton} onClick={() => setFixed((value) => !value)}>
        <Wrench size={14} /> {fixed ? "Break it again" : "Fix the layout"}
      </button>
    </div>
  );
}
