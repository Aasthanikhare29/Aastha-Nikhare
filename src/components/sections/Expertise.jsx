import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "../icons/GeometricIcons";
import designIcon from "../../assets/images/expertise-design.webp";
import frontendIcon from "../../assets/images/expertise-frontend.webp";
import problemIcon from "../../assets/images/expertise-problem-solving.webp";
import { expertise as staticExpertise } from "../../data/skills";
import { publicSkillService } from "../../admin/services/adminDataService";
import { usePublicData } from "../../hooks/usePublicData";
import styles from "./Expertise.module.css";

const iconsByAccent = {
  pink: designIcon,
  blue: frontendIcon,
  lavender: problemIcon,
  mint: frontendIcon,
};

function ExpertiseArtwork({ accent }) {
  return (
    <img
      className={styles.artwork}
      src={iconsByAccent[accent] || designIcon}
      alt=""
      width={256}
      height={256}
      loading="lazy"
      decoding="async"
    />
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
      <ExpertiseArtwork accent={item.accent} />
      <span>{item.title}</span>
    </button>
  );
}

export default function Expertise() {
  const expertise = usePublicData(() => publicSkillService.getExpertise() || staticExpertise);
  const [selectedId, setSelectedId] = useState(null);
  const [direction, setDirection] = useState(null);
  const swipeStart = useRef(null);
  const selectedIndex = expertise.findIndex((item) => item.id === selectedId);
  const activeIndex = selectedIndex < 0 ? 0 : selectedIndex;
  const count = expertise.length;
  const previous = expertise[(activeIndex + count - 1) % count];
  const next = expertise[(activeIndex + 1) % count];

  function select(itemId, slideDirection) {
    setDirection(slideDirection);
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
          <h2 id="expertise-title" className={styles.title}>What I Do Best</h2>
          <p className={styles.subtitle}>
            Three areas where I combine creativity with technical skills to
            deliver meaningful digital experiences.
          </p>
        </header>

        <div className={styles.carousel}>
          {count > 2 && (
            <ExpertisePreview item={previous} position="previous" onSelect={(id) => select(id, "previous")} />
          )}
          <div
            className={styles.active}
            data-direction={direction}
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
                aria-hidden={index !== activeIndex}
              >
                <div className={styles.cardVisual}>
                  <ExpertiseArtwork accent={item.accent} />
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
