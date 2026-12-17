import { useEffect, useState } from "react";
import { FiGithub, ArrowUpRight } from "../icons/GeometricIcons";
import styles from "./GitHubActivity.module.css";

const username = "Aasthanikhare29";
const profileUrl = `https://github.com/${username}`;
const endpoint = `https://github-contributions-api.jogruber.de/v4/${username}?y=last`;
const monthFormat = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" });
const numberFormat = new Intl.NumberFormat();
const dayMs = 86_400_000;
const step = 14;
const left = 34;
const top = 24;
const levels = [0, 1, 2, 3, 4];

function prepareCalendar(contributions) {
  const days = [...contributions].sort((a, b) => a.date.localeCompare(b.date));
  const first = Date.parse(days[0].date);
  const offset = new Date(first).getUTCDay();
  let total = 0;
  let streak = 0;
  let longest = 0;
  let previousDay = null;
  const months = [];
  const cells = days.map(({ date, count, level }) => {
    const timestamp = Date.parse(date);
    const index = (timestamp - first) / dayMs + offset;
    const column = Math.floor(index / 7);
    const x = left + column * step;
    total += count;
    streak = count === 0 ? 0 : (timestamp - previousDay === dayMs ? streak : 0) + 1;
    longest = Math.max(longest, streak);
    previousDay = timestamp;
    if (new Date(timestamp).getUTCDate() === 1 && column > 1) {
      months.push({ date, x, label: monthFormat.format(timestamp) });
    }
    return { date, count, level, x, y: top + (index % 7) * step };
  });
  return { cells, months, total, longest, width: cells.at(-1).x + step };
}

export default function GitHubActivity() {
  const [calendar, setCalendar] = useState(null);
  const [error, setError] = useState(false);
  const [activeDay, setActiveDay] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    async function loadContributions() {
      try {
        const response = await fetch(endpoint, { signal: controller.signal });
        if (!response.ok) throw new Error("Contribution feed unavailable");
        const { contributions } = await response.json();
        if (!Array.isArray(contributions) || !contributions.length) {
          throw new Error("Contribution feed is empty");
        }
        if (!controller.signal.aborted) setCalendar(prepareCalendar(contributions));
      } catch {
        if (!controller.signal.aborted) setError(true);
      }
    }
    loadContributions();
    return () => controller.abort();
  }, []);

  return (
    <section className={styles.section} aria-labelledby="github-activity">
      <div className="container">
        <div className={styles.card}>
          <div className={styles.heading}>
            <h2 id="github-activity"><FiGithub size={26} /> GitHub activity</h2>
            <a href={profileUrl} target="_blank" rel="noopener noreferrer">
              @{username} <ArrowUpRight size={14} />
            </a>
          </div>
          {calendar ? (
            <>
              <p className={styles.summary}>
                <span><strong>{numberFormat.format(calendar.total)}</strong> contributions in the past year</span>
                <span><strong>{calendar.longest} {calendar.longest === 1 ? "day" : "days"}</strong> longest streak</span>
              </p>
              <div className={styles.scroll} tabIndex={0} role="region" aria-label="Scrollable contribution calendar">
                <svg
                  className={styles.calendar}
                  width={calendar.width}
                  height={top + 7 * step}
                  viewBox={`0 0 ${calendar.width} ${top + 7 * step}`}
                  role="img"
                  aria-label="Daily GitHub contributions over the past year, grouped by week"
                  onPointerLeave={() => setActiveDay(null)}
                >
                  {calendar.months.map(({ date, x, label }) => <text key={date} x={x} y={13}>{label}</text>)}
                  {["Mon", "Wed", "Fri"].map((label, index) => (
                    <text key={label} x={0} y={top + (index * 2 + 1) * step + 9}>{label}</text>
                  ))}
                  {calendar.cells.map(({ date, count, level, x, y }) => {
                    const detail = `${count} ${count === 1 ? "contribution" : "contributions"} on ${dateFormat.format(Date.parse(date))}`;
                    return (
                      <rect
                        key={date}
                        x={x} y={y} width={11} height={11} rx={2.5}
                        data-level={level}
                        onPointerEnter={() => setActiveDay(detail)}
                        onClick={() => setActiveDay(detail)}
                      >
                        <title>{detail}</title>
                      </rect>
                    );
                  })}
                </svg>
              </div>
              <div className={styles.meta}>
                <span className={styles.detail}>{activeDay || "Hover or tap a day for details"}</span>
                <span className={styles.legend} aria-label="Color scale from fewer to more contributions">
                  Less {levels.map(level => <i key={level} data-level={level} aria-hidden="true" />)} More
                </span>
              </div>
            </>
          ) : (
            <p className={styles.status} role="status">
              {error ? "Activity is temporarily unavailable. You can view it on GitHub." : "Loading contribution history…"}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
