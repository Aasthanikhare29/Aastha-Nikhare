import { useRef } from "react";
import { Briefcase, MapPin, Star } from "../components/icons/GeometricIcons";
import { motion, useScroll } from "framer-motion";
import JourneyProcess from "../components/sections/JourneyProcess";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { usePublicData } from "../hooks/usePublicData";
import { publicExperienceService } from "../admin/services/adminDataService";
import styles from "./JourneyPage.module.css";

function ExperienceCard({ exp }) {
  return (
    <li className={styles.timelineItem}>
      <article className={styles.card}>
        <header className={styles.cardHeader}>
          <div>
            <p className={styles.company}>{exp.company}</p>
            <h3 className={styles.role}>{exp.role}</h3>
          </div>
          {exp.date && <span className={styles.date}>{exp.date}</span>}
        </header>
        {exp.location && (
          <p className={styles.location}>
            <MapPin size={14} aria-hidden="true" /> {exp.location}
          </p>
        )}
        {exp.description && <p className={styles.description}>{exp.description}</p>}
        {exp.technologies?.length > 0 && (
          <ul className={styles.techTags} aria-label="Technologies">
            {exp.technologies.map((tech) => (
              <li key={tech} className={styles.techTag}>{tech}</li>
            ))}
          </ul>
        )}
        {exp.highlight && (
          <p className={styles.highlight}>
            <Star size={16} aria-hidden="true" /> {exp.highlight}
          </p>
        )}
      </article>
    </li>
  );
}

export default function JourneyPage() {
  const experiences = usePublicData(() => publicExperienceService.getAll());
  const timelineRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 70%"],
  });

  return (
    <div className={styles.page}>
      <div className={styles.timeline}>
        <div className="container">
          <h1 className="visually-hidden">Journey</h1>
          <div className={styles.timelineTrack} ref={timelineRef}>
            {experiences.length > 0 ? (
              <>
                <Briefcase size={64} className={`character-perch ${styles.perch}`} greet />
                <div className={styles.rail} aria-hidden="true">
                  <motion.div
                    className={styles.progress}
                    style={{ scaleY: prefersReducedMotion ? 1 : scrollYProgress }}
                  />
                </div>
                <ol className={styles.timelineList} aria-label="Experience timeline">
                  {experiences.map((exp) => (
                    <ExperienceCard key={exp.id} exp={exp} />
                  ))}
                </ol>
              </>
            ) : (
              <p className={styles.timelineEmpty}>No experience entries to show yet.</p>
            )}
          </div>
        </div>
      </div>

      <JourneyProcess />
    </div>
  );
}
