import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, TrendingUp } from "../icons/GeometricIcons";
import code from "./Hero.module.css";
import { maxLength, planSnake } from "./snakePath";
import styles from "./GitHubActivity.module.css";

const username = "Aasthanikhare29";
const profileUrl = `https://github.com/${username}`;
const endpoint = `https://github-contributions-api.jogruber.de/v4/${username}?y=last`;
const monthFormat = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "full", timeZone: "UTC" });
const numberFormat = new Intl.NumberFormat();
const dayMs = 86_400_000;
const step = 14;
const left = 34;
const top = 32;
const stepMs = 200;
const levels = [0, 1, 2, 3, 4];

function prepareCalendar(contributions) {
  const days = [...contributions].sort((a, b) => a.date.localeCompare(b.date));
  const first = Date.parse(days[0].date);
  const offset = new Date(first).getUTCDay();
  let total = 0;
  const months = [];
  const cells = days.map(({ date, count, level }) => {
    const timestamp = Date.parse(date);
    const index = (timestamp - first) / dayMs + offset;
    const column = Math.floor(index / 7);
    const x = left + column * step;
    total += count;
    if (new Date(timestamp).getUTCDate() === 1 && column > 1) {
      months.push({ date, x, label: monthFormat.format(timestamp) });
    }
    return { date, count, level, column, row: index % 7, x, y: top + (index % 7) * step };
  });
  const peak = cells.reduce((best, day, i) => day.count >= cells[best].count ? i : best, 0);
  const { path, lengths } = planSnake(
    cells.filter(cell => cell.level > 0).map(cell => [cell.column, cell.row]),
    cells.at(-1).column + 1,
  );
  return { cells, months, total, path, lengths, peak, width: cells.at(-1).x + step + 22 };
}

/** The snake moves outside React, so the graph doesn't render again on every step. */
function useSnake(svg, scroll, { cells, path, lengths, width }, playing) {
  const time = useRef(0);
  const following = useRef(true);

  useEffect(() => {
    const segments = svg.current.querySelectorAll("[data-segment]");
    const squares = new Map();
    svg.current.querySelectorAll("[data-level]").forEach((square, i) => {
      squares.set(`${cells[i].column},${cells[i].row}`, square);
    });

    function draw() {
      const now = time.current;
      const length = lengths[now];
      // The jump back to the start happens out of sight, so don't glide across the graph.
      svg.current.toggleAttribute("data-restart", now === 0);
      segments.forEach((segment, i) => {
        const [column, row] = path[Math.max(0, now - i)];
        const x = left + column * step + 5.5;
        const y = top + row * step + 5.5;
        const size = i === 0 ? 1 : Math.min(.86, .45 + (length - 1 - i) * .1);
        segment.style.transform = `translate(${x}px, ${y}px) scale(${Math.max(0, size)})`;
        segment.style.opacity = i < length ? 1 : 0;
      });
    }

    // On small screens the graph scrolls with the snake, until the visitor scrolls it.
    function follow() {
      const el = scroll.current;
      const x = (left + path[time.current][0] * step) * el.scrollWidth / width;
      if (following.current && (x < el.scrollLeft + 20 || x > el.scrollLeft + el.clientWidth - 34)) {
        el.scrollLeft = x - el.clientWidth / 2;
      }
    }

    draw();
    if (!playing) return;
    const el = scroll.current;
    const stopFollowing = () => { following.current = false; };
    const events = ["pointerdown", "wheel", "keydown"];
    events.forEach(name => el.addEventListener(name, stopFollowing, { passive: true }));
    const timer = setInterval(() => {
      time.current = (time.current + 1) % path.length;
      // Back at the start: every square grows again.
      if (time.current === 0) squares.forEach(square => square.removeAttribute("data-eaten"));
      squares.get(path[time.current].join())?.setAttribute("data-eaten", "");
      draw();
      follow();
    }, stepMs);
    return () => {
      clearInterval(timer);
      events.forEach(name => el.removeEventListener(name, stopFollowing));
    };
  }, [svg, scroll, cells, path, lengths, width, playing]);
}

function ContributionGrid({ calendar }) {
  const { cells, months, width, peak, total } = calendar;
  const [index, setIndex] = useState(peak);
  const [wanted, setWanted] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [inView, setInView] = useState(false);
  const scroll = useRef(null);
  const svg = useRef(null);
  const day = cells[index];
  const detail = `${numberFormat.format(day.count)} ${day.count === 1 ? "contribution" : "contributions"} on ${dateFormat.format(Date.parse(day.date))}`;

  useSnake(svg, scroll, calendar, wanted && inView);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .25 });
    observer.observe(scroll.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = scroll.current;
    el.scrollLeft = cells[peak].x * el.scrollWidth / width - el.clientWidth / 2;
  }, [cells, peak, width]);

  function reveal(i) {
    const el = scroll.current;
    const x = cells[i].x * el.scrollWidth / width;
    if (x < el.scrollLeft + 20 || x > el.scrollLeft + el.clientWidth - 34) {
      el.scrollLeft = x - el.clientWidth / 2;
    }
    setIndex(i);
  }

  function navigate(event) {
    const destinations = {
      ArrowLeft: index - 7, ArrowRight: index + 7, ArrowUp: index - 1,
      ArrowDown: index + 1, Home: 0, End: cells.length - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    reveal(Math.max(0, Math.min(cells.length - 1, destinations[event.key])));
  }

  return (
    <>
      <div className={styles.scroll} ref={scroll} tabIndex={0} role="slider"
        aria-label="Daily GitHub contributions" aria-valuemin={1} aria-valuemax={cells.length}
        aria-valuenow={index + 1} aria-valuetext={detail} onKeyDown={navigate}>
        <svg ref={svg} className={styles.calendar} viewBox={`0 0 ${width} ${top + 8 * step}`} aria-hidden="true">
          {months.map(({ date, x, label }) => <text key={date} x={x} y={11}>{label}</text>)}
          {["Mon", "Wed", "Fri"].map((label, i) => (
            <text key={label} x={0} y={top + (i * 2 + 1) * step + 9}>{label}</text>
          ))}
          {cells.map(({ date, level, x, y }, i) => (
            <rect key={date} x={x} y={y} width={11} height={11} rx={1.5}
              data-level={level} data-active={index === i}
              onPointerEnter={event => { if (event.pointerType === "mouse") setIndex(i); }}
              onClick={() => reveal(i)} />
          ))}
          {total > 0 && Array.from({ length: maxLength }, (_, i) => (
            <rect key={i} data-segment={i} className={styles.snake} x={-6.5} y={-6.5} width={13} height={13} rx={3} />
          ))}
        </svg>
      </div>
      <div className={styles.footer}>
        <span className={styles.detail}>{detail}</span>
        {total > 0 && (
          <button type="button" onClick={() => setWanted(!wanted)}>
            {wanted ? "Pause snake" : "Play snake"}
          </button>
        )}
        <span className={styles.legend}>
          Less {levels.map(level => <i key={level} data-level={level} aria-hidden="true" />)} More
        </span>
      </div>
    </>
  );
}

export default function GitHubActivity() {
  const [calendar, setCalendar] = useState(null);
  const [error, setError] = useState(false);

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
        <header className={styles.header}>
          <h2 id="github-activity"><TrendingUp size={48} /> GitHub activity</h2>
          <p>
            {calendar ? `${numberFormat.format(calendar.total)} contributions in the past year` : "The past year"}, one square
            for each day.
          </p>
        </header>
        <div className={styles.panel}>
          <div className={code.editorBar}>
            <span>activity.js</span>
            <a className={styles.profile} href={profileUrl} target="_blank" rel="noopener noreferrer">
              @{username} <ArrowUpRight size={14} />
            </a>
          </div>
          {calendar ? (
            <ContributionGrid calendar={calendar} />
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

