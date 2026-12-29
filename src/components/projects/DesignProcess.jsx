import processSteps from "../../data/process";
import { CheckCircle, Code, Compass, Palette, Rocket, Search } from "../icons/GeometricIcons";
import styles from "./DesignProcess.module.css";

const icons = { Search, Compass, Palette, Code, CheckCircle, Rocket };

/** Opens out on the left, then narrows down to a decision on the right. */
function Diamond({ first, second }) {
  return (
    <svg viewBox="0 0 300 212" focusable="false">
      <path d="M8 100L142 10M8 112L142 202M156 10L290 100M156 202L290 112" />
      <path d="M130 11L142 10L137 21M130 201L142 202L137 191M285 89L290 100L278 99M278 113L290 112L285 123" />
      <path className={styles.dashes} d="M149 18V194" />
      <text x="88" y="112">{first}</text>
      <text x="211" y="112">{second}</text>
    </svg>
  );
}

/** The steps from the home page: first as two diamonds, then one at a time. */
export default function DesignProcess() {
  const [understand, explore, design, build] = processSteps.map(({ title }) => title);

  return (
    <>
      <div className={styles.diamonds} aria-hidden="true">
        <span>Problem</span>
        <Diamond first={understand} second={explore} />
        <Diamond first={design} second={build} />
        <span>Solution</span>
      </div>

      <div className={styles.steps} style={{ "--steps": processSteps.length }}>
        <span className={styles.loop} aria-hidden="true" />
        <ol>
          {processSteps.map(({ id, title, description, icon }) => {
            const Icon = icons[icon] ?? Search;
            return (
              <li key={id}>
                <span className={styles.circle}><Icon size={38} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
