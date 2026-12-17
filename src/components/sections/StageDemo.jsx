import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./StageDemo.module.css";

const days = ["Mon", "Tue", "Wed", "Thu"];
const times = ["10:00", "11:30", "15:00"];

const stages = [
  {
    id: "ux",
    label: "UX",
    title: "First, what has to happen?",
    intro: "I start in grey, so the order of steps gets decided before anyone talks about color.",
    notes: [
      "The day comes before the time, because that’s how people plan.",
      "The button stays off until both are picked, so nobody sends half a booking.",
      "The button repeats the choice, so there’s nothing to go back and check.",
    ],
  },
  {
    id: "ui",
    label: "UI",
    title: "Then, how should it feel?",
    intro: "Same steps, same places. Now type, color and spacing show what matters.",
    notes: [
      "Gold fills one thing: the action that finishes the task.",
      "A selected option changes its fill and its weight, so it doesn’t rely on color alone.",
      "Every option is at least 44px tall, which suits thumbs as well as cursors.",
    ],
  },
  {
    id: "code",
    label: "Code",
    title: "Last, does it work for everyone?",
    intro: "The design becomes a real component. This is the pattern behind the booking screen.",
    notes: [
      "These are real buttons, so they work from a keyboard.",
      "aria-pressed tells screen readers which option is selected.",
      "The label is built from the current choice, so it can’t go out of date.",
    ],
  },
];

const code = `<div role="group" aria-label="Day">
  {days.map(option => (
    <button
      key={option}
      aria-pressed={option === day}
      onClick={() => setDay(option)}
    >
      {option}
    </button>
  ))}
</div>

<button disabled={!day || !time}>
  {day && time
    ? \`Book \${day}, \${time}\`
    : "Pick a day and time"}
</button>`;

function Options({ label, options, value, onChange }) {
  return (
    <div className={styles.field}>
      <p aria-hidden="true">{label}</p>
      <div className={styles.options} role="group" aria-label={label}>
        {options.map(option => (
          <button key={option} type="button" aria-pressed={option === value} onClick={() => onChange(option)}>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function StageDemo() {
  const [stageId, setStageId] = useState("ux");
  const [day, setDay] = useState(null);
  const [time, setTime] = useState(null);
  const [booked, setBooked] = useState(false);
  const stage = stages.find(({ id }) => id === stageId);

  const choose = (setter) => (value) => {
    setter(value);
    setBooked(false);
  };

  return (
    <div className={styles.demo}>
      <div className={styles.tabs} role="group" aria-label="Stage">
        {stages.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={id === stageId} onClick={() => setStageId(id)}>
            {label}
          </button>
        ))}
      </div>

      <div className={styles.stage} data-stage={stageId}>
        {stageId === "code" ? (
          <pre className={styles.code} tabIndex={0} role="region" aria-label="Component code"><code>{code}</code></pre>
        ) : (
          <div className={styles.screen}>
            <h3>Book a call</h3>
            <Options label="Day" options={days} value={day} onChange={choose(setDay)} />
            <Options label="Time" options={times} value={time} onChange={choose(setTime)} />
            <button type="button" className={styles.confirm} disabled={!day || !time} onClick={() => setBooked(true)}>
              {day && time ? `Book ${day}, ${time}` : "Pick a day and time"}
            </button>
            <p className={styles.result} role="status">
              {booked && <>This is only a demo. <Link to="/contact">Send me a message</Link> to talk for real.</>}
            </p>
          </div>
        )}
      </div>

      <div className={styles.notes} aria-live="polite">
        <h3>{stage.title}</h3>
        <p>{stage.intro}</p>
        <ul>{stage.notes.map(note => <li key={note}>{note}</li>)}</ul>
      </div>
    </div>
  );
}
