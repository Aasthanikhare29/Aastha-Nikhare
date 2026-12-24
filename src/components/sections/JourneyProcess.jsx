import { useState } from "react";
import { CheckCircle, Code, Compass, Layout, Search, TrendingUp } from "../icons/GeometricIcons";
import processSteps from "../../data/process";
import styles from "./JourneyProcess.module.css";

const visuals = {
  Search: { Icon: Search, color: "pink" },
  Compass: { Icon: Compass, color: "blue" },
  Palette: { Icon: Layout, color: "lavender" },
  Code: { Icon: Code, color: "mint" },
  CheckCircle: { Icon: CheckCircle, color: "yellow" },
  Rocket: { Icon: TrendingUp, color: "peach" },
};

export default function JourneyProcess() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = processSteps[activeIndex];
  const { Icon: ActiveIcon, color } = visuals[active.icon] ?? visuals.CheckCircle;

  return (
    <section className={styles.section} aria-labelledby="journey-process-title">
      <div className="container">
        <h2 className={styles.heading} id="journey-process-title">How I turn ideas into interfaces</h2>
        <div className={styles.timeline} style={{ "--accent": `var(--${color}-deep)`, "--tint": `var(--${color})` }}>
          <ol className={styles.steps} role="list" aria-label="Process stages">
            {processSteps.map((step, index) => {
              const { Icon } = visuals[step.icon] ?? visuals.CheckCircle;
              return (
                <li key={step.id} className={styles.step} data-reached={index < activeIndex}>
                  <button type="button" className={styles.button} aria-pressed={index === activeIndex}
                    aria-controls="journey-process-detail" onClick={() => setActiveIndex(index)}>
                    <span className={styles.node}><Icon size={22} /></span>
                    <span>{step.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className={styles.detail} id="journey-process-detail" aria-live="polite" aria-atomic="true">
            <div className={styles.copy} key={active.id}>
              <span className={styles.position} aria-label={"Step " + (activeIndex + 1) + " of " + processSteps.length}>
                {active.number} / {processSteps.at(-1).number}
              </span>
              <h3>{active.title}</h3>
              <p>{active.description}</p>
            </div>
            <div className={styles.diagram} aria-hidden="true">
              <span className={styles.plate}><ActiveIcon key={active.id} size={64} greet /></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
