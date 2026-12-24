import { useId, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Code, Lightbulb, Palette, Star, Wrench } from "../icons/GeometricIcons";
import { expertise as staticExpertise } from "../../data/skills";
import { publicSkillService } from "../../admin/services/adminDataService";
import { usePublicData } from "../../hooks/usePublicData";
import { alphabet } from "./heroAlphabet";
import styles from "./Expertise.module.css";

const characters = { pink: Palette, blue: Code, mint: Wrench };

const LEAP_MS = 620;

function ExpertiseArtwork({ item, greet }) {
  const Icon = characters[item.accent] ?? Lightbulb;
  return (
    <span className={styles.artwork} data-leaper={item.id}>
      <Icon size="100%" greet={greet} />
    </span>
  );
}

const visibleLeapers = (carousel) => [...carousel.querySelectorAll("[data-leaper]")]
  .filter((leaper) => !leaper.closest('[aria-hidden="true"]'));

// Jumps a character from its old place in an arc, or pops it up if it had none nearby.
function leap(leaper, from, direction) {
  const to = leaper.getBoundingClientRect();
  if (!from || !to.width) {
    leaper.animate([
      { transform: "scale(0)" }, { transform: "scale(1.12)", offset: 0.7 }, { transform: "none" },
    ], { duration: 380, delay: 240, easing: "ease-out", fill: "backwards" });
    return;
  }
  const x = from.x + from.width / 2 - to.x - to.width / 2;
  const y = from.y + from.height / 2 - to.y - to.height / 2;
  const scale = from.width / to.width;
  const height = Math.min(90, 30 + Math.abs(x) * 0.18);
  const lean = direction === "next" ? -10 : 10;
  leaper.animate([
    { transform: `translate(${x}px, ${y}px) scale(${scale})`, easing: "cubic-bezier(.2, .6, .5, 1)" },
    {
      transform: `translate(${x * 0.45}px, ${y * 0.45 - height}px) rotate(${lean}deg) scale(${(scale + 1) / 2})`,
      offset: 0.48, easing: "cubic-bezier(.5, 0, .8, .5)",
    },
    { transform: "none" },
  ], { duration: LEAP_MS });
}

function GlyphWave({ title }) {
  const patternId = useId();
  const letters = title.toUpperCase().replace(/[^A-Z]/g, "") || "CODE";
  const columns = 12;
  return (
    <svg className={styles.wave} aria-hidden="true">
      <defs>
        <pattern id={patternId} patternUnits="userSpaceOnUse" width="120" height="126">
          {Array.from({ length: 42 }, (_, index) => (
            <path key={index} transform={`translate(${index % 6 * 20 + 6} ${Math.floor(index / 6) * 18 + 4}) scale(.625)`}
              d={alphabet[letters.charCodeAt(index % letters.length) - 65]} />
          ))}
        </pattern>
      </defs>
      {Array.from({ length: columns }, (_, col) => (
        <rect key={col} x={`${col * 100 / columns}%`} width={`${100 / columns}%`} height="100%"
          fill={`url(#${patternId})`} style={{ "--column": col }} />
      ))}
    </svg>
  );
}

function ExpertisePreview({ item, position, onSelect }) {
  return (
    <button
      type="button"
      className={`${styles.preview} ${styles[position]}`}
      data-accent={item.accent}
      aria-label={`Show ${item.title}`}
      onClick={() => onSelect(item.id)}
    >
      <span key={item.id} className={styles.previewContent}>
        <ExpertiseArtwork item={item} />
        <span className={styles.previewTitle}>{item.title}</span>
      </span>
    </button>
  );
}

export default function Expertise() {
  const expertise = usePublicData(() => publicSkillService.getExpertise() || staticExpertise);
  const [selectedId, setSelectedId] = useState(null);
  const [direction, setDirection] = useState(null);
  const [visit, setVisit] = useState(0);
  const swipeStart = useRef(null);
  const carousel = useRef(null);
  const leapFrom = useRef(null);
  const selectedIndex = expertise.findIndex((item) => item.id === selectedId);
  const activeIndex = selectedIndex < 0 ? 0 : selectedIndex;
  const count = expertise.length;
  const previous = expertise[(activeIndex + count - 1) % count];
  const next = expertise[(activeIndex + 1) % count];

  useLayoutEffect(() => {
    const places = leapFrom.current;
    leapFrom.current = null;
    if (!places || !carousel.current.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    visibleLeapers(carousel.current).forEach((leaper) => leap(leaper, places.get(leaper.dataset.leaper), direction));
  }, [visit, direction]);

  function select(itemId, leapDirection) {
    // Measured now, so a change made mid-leap carries on from there. The
    // character that goes round the back has no place to leap from: it pops up.
    const wrapping = expertise.length > 2 && (leapDirection === "next" ? previous : next).id;
    leapFrom.current = new Map(visibleLeapers(carousel.current)
      .filter((leaper) => leaper.dataset.leaper !== String(wrapping))
      .map((leaper) => [leaper.dataset.leaper, leaper.getBoundingClientRect()]));
    setVisit(visit + 1);
    setDirection(leapDirection);
    setSelectedId(itemId);
  }

  function startSwipe(event) {
    if (count < 2 || !event.isPrimary || event.pointerType !== "touch") return;
    swipeStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function finishSwipe(event) {
    const start = swipeStart.current;
    if (!start || start.id !== event.pointerId) return;
    swipeStart.current = null;
    const distance = event.clientX - start.x;
    if (Math.abs(distance) < 40 || Math.abs(distance) <= Math.abs(event.clientY - start.y)) return;
    if (distance < 0) select(next.id, "next");
    else select(previous.id, "previous");
  }

  return (
    <section className={styles.expertise} id="expertise" aria-labelledby="expertise-title">
      <div className="container">
        <header className={styles.header}>
          <h2 id="expertise-title" className={styles.title}><Star size={48} /> What I do best</h2>
          <p className={styles.subtitle}>
            Three areas where I combine creativity with technical skills to
            deliver meaningful digital experiences.
          </p>
        </header>

        <div className={styles.carousel} ref={carousel} data-direction={direction}>
          {count > 2 && (
            <ExpertisePreview item={previous} position="previous" onSelect={(id) => select(id, "previous")} />
          )}
          <div
            className={styles.active}
            aria-live="polite"
            aria-atomic="true"
            onPointerDown={startSwipe}
            onPointerUp={finishSwipe}
            onPointerCancel={() => { swipeStart.current = null; }}
          >
            {expertise.map((item, index) => (
              <article
                key={item.id}
                className={`${styles.card} ${index === activeIndex ? styles.current : styles.inactive}`}
                data-accent={item.accent}
                data-character-host
                aria-hidden={index !== activeIndex}
              >
                {direction && index === activeIndex && <GlyphWave key={visit} title={item.title} />}
                <div className={styles.cardVisual}>
                  {/* A new key on arrival makes the character greet as it lands. */}
                  <ExpertiseArtwork
                    key={index === activeIndex ? visit : "idle"}
                    item={item}
                    greet={index === activeIndex && direction !== null && LEAP_MS - 60}
                  />
                </div>
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDescription}>{item.description}</p>
                  {item.skills?.length > 0 && (
                    <ul className={styles.skills} aria-label="Skills">
                      {item.skills.map((skill, skillIndex) => <li key={`${skill}-${skillIndex}`}>{skill}</li>)}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
          {count > 1 && (
            <ExpertisePreview item={next} position="next" onSelect={(id) => select(id, "next")} />
          )}
        </div>

        {count > 1 && (
          <div className={styles.controls}>
            <button type="button" aria-label="Previous expertise" onClick={() => select(previous.id, "previous")}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <span>{activeIndex + 1} / {count}</span>
            <button type="button" aria-label="Next expertise" onClick={() => select(next.id, "next")}>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
