import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import TagButton from "../ui/TagButton";
import { publicProfileService } from "../../admin/services/adminDataService";
import AsciiField from "./AsciiField";
import HeroEditor from "./HeroEditor";
import { defaultHeroStyle } from "./heroStyle";
import { scrollBehavior } from "../../utils/scrollBehavior";
import styles from "./Hero.module.css";

function useProfile() {
  const [, setVersion] = useState(0);
  const profile = publicProfileService.get();

  useEffect(() => {
    const handler = () => setVersion(v => v + 1);
    window.addEventListener("storage", handler);
    window.addEventListener("profileUpdated", handler);
    window.addEventListener("portfolio:data", handler);
    return () => {
      window.removeEventListener("storage", handler);
      window.removeEventListener("profileUpdated", handler);
      window.removeEventListener("portfolio:data", handler);
    };
  }, []);

  return profile;
}

export default function Hero() {
  const profile = useProfile();
  const [look, setLook] = useState(defaultHeroStyle);
  const name = profile.fullName || "Aastha Nikhare";

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: scrollBehavior() });
  };

  return (
    <section className={styles.hero} id="home">
      <div className={styles.preview} data-color={look.color} data-align={look.align}>
        {look.animate && <AsciiField />}
        <div className={styles.content}>
        <h1 className={styles.heading} style={{ fontWeight: look.weight }}>{name}</h1>
        <p className={styles.role}>
          {profile.heroSubheading || "UI and Frontend Developer"}
        </p>
        {profile.heroHeading && <p className={styles.description}>{profile.heroHeading}</p>}
        <div className={styles.buttons}>
          <TagButton className={styles.primaryBtn} onClick={scrollToProjects}>
            {profile.primaryCtaText || "View My Projects"}
          </TagButton>
          <TagButton as={Link} to="/contact" tone="quiet" className={styles.primaryBtn}>Contact me</TagButton>
        </div>
        {profile.availabilityStatus && <p className={styles.status}>{profile.availabilityStatus}</p>}
        </div>
      </div>
      <HeroEditor
        name={name}
        role={profile.professionalTitle || "UI and Frontend Developer"}
        location={profile.location || "Nagpur, India"}
        value={look}
        onChange={setLook}
        onReset={() => setLook(defaultHeroStyle)}
      />
    </section>
  );
}
