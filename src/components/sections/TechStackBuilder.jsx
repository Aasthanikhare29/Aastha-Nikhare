import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useInView } from "framer-motion";
import { Terminal } from "../icons/GeometricIcons";
import { usePublicData } from "../../hooks/usePublicData";
import { publicProjectService, publicSkillService } from "../../admin/services/adminDataService";
import { DOCK_TOOLS, getCategoryMeta, getTechKey, resolveTechMeta } from "../../data/techStack";
import styles from "./TechStackBuilder.module.css";

function getSkills(grouped) {
  const seen = new Set(DOCK_TOOLS.map(getTechKey));
  // Core skills first, AI tools last. Soft skills are left to the projects to show.
  const entries = Object.entries(grouped || {}).filter(([category]) => category !== "Soft Skills").map(([category, names]) => [
    category,
    (names || []).filter((name) => {
      const key = getTechKey(name);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    }),
  ]);
  const saved = entries.findIndex(([category]) => category === "AI & Tools");
  const extra = saved < 0 ? [] : entries.splice(saved, 1)[0][1];
  entries.push(["AI & Tools", [...DOCK_TOOLS, ...extra]]);
  return entries.flatMap(([category, names]) => names.map((name) => ({ name, category })));
}

export default function TechStackBuilder() {
  const grouped = usePublicData(() => publicSkillService.getGrouped());
  const projects = usePublicData(() => publicProjectService.getAll());
  const skills = useMemo(() => getSkills(grouped), [grouped]);
  const categories = useMemo(() => [...new Set(skills.map(({ category }) => category))], [skills]);

  const [light, setLight] = useState("All");
  const [active, setActive] = useState(null);
  const [down, setDown] = useState(false);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.5 });

  const skill = skills.find(({ name }) => name === active);
  const usedIn = skill
    ? (projects || []).filter((project) =>
        (project.technologies || []).some((tech) => getTechKey(tech) === getTechKey(skill.name)))
    : [];

  // Typing a letter presses the next key that starts with it.
  useEffect(() => {
    if (!inView) return;
    let timer;
    function onKeyDown(event) {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || !/^[a-z]$/i.test(event.key)) return;
      if (event.target.closest?.("input, textarea, select, [contenteditable='true']")) return;
      const letter = event.key.toLowerCase();
      const matches = skills.filter(({ name }) => name.toLowerCase().startsWith(letter));
      if (!matches.length) return;
      setActive((current) => matches[(matches.findIndex(({ name }) => name === current) + 1) % matches.length].name);
      setDown(true);
      clearTimeout(timer);
      timer = setTimeout(() => setDown(false), 140);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      setDown(false);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [inView, skills]);

  return (
    <section ref={sectionRef} className={styles.section} id="tech-stack-builder" aria-labelledby="tech-stack-title">
      <div className="container">
        <div className={styles.header}>
          <h2 id="tech-stack-title"><Terminal size={48} /> Tech stack</h2>
          <p>
            Press a key to see where I’ve used it.
            <span className={styles.typingHint}> You can also type its first letter on your own keyboard.</span>
          </p>
        </div>

        <div className={styles.keyboard}>
          <div className={styles.top}>
            <div className={styles.screen} role="status">
              {skill ? (
                <>
                  <strong>{skill.name}</strong>
                  <span>{skill.category}</span>
                  {usedIn.length > 0 && (
                    <span>
                      Used in{" "}
                      {usedIn.map((project, index) => (
                        <span key={project.id}>
                          {index > 0 && ", "}
                          <Link to={`/projects/${project.id}`}>{project.title}</Link>
                        </span>
                      ))}
                    </span>
                  )}
                </>
              ) : (
                <span>Ready<i className={styles.cursor} aria-hidden="true" /></span>
              )}
            </div>

            <div className={styles.lights} role="group" aria-label="Light up a category">
              {["All", ...categories].map((category) => (
                <button key={category} type="button" aria-pressed={light === category}
                  style={{ "--glow": category === "All" ? "var(--accent-fill)" : getCategoryMeta(category).edge }}
                  onClick={() => setLight(category)}>
                  {category}
                </button>
              ))}
            </div>
          </div>

          <ul className={styles.keys} aria-label="Technologies">
            {skills.map(({ name, category }) => {
              const { Icon, color } = resolveTechMeta(name, category);
              return (
                <li key={`${category}-${name}`}>
                  <button
                    type="button"
                    className={styles.key}
                    style={{ "--glow": getCategoryMeta(category).edge }}
                    data-lit={light === category}
                    data-dim={light !== "All" && light !== category}
                    data-down={down && active === name}
                    aria-pressed={active === name}
                    onClick={() => setActive(name)}
                  >
                    <span className={styles.cap}>
                      {Icon && <span style={{ color }} aria-hidden="true"><Icon size={22} /></span>}
                      {name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
