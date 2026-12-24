import { Link } from "react-router-dom";
import { usePublicData } from "../../hooks/usePublicData";
import { publicSocialService } from "../../admin/services/adminDataService";
import styles from "./ChallengeAuthor.module.css";

const profiles = [["github", "GitHub"], ["linkedin", "LinkedIn"]];

export default function ChallengeAuthor({ author, authorImage }) {
  const links = usePublicData(() => publicSocialService.getAll());
  const urlOf = (platform) => links.find((link) => link.platform.toLowerCase() === platform)?.url;

  return (
    <section className={styles.card} aria-label="About the author">
      {authorImage && <img src={authorImage} alt="" className={styles.avatar} />}
      <div>
        <h2 className={styles.name}>{author}</h2>
        <p className={styles.role}>UI and Frontend Developer</p>
        <p className={styles.bio}>
          I design interfaces, then I build them. If you&apos;d do something here differently, tell me about it.
        </p>
        <div className={styles.links}>
          <Link to="/contact">Send me a message</Link>
          {profiles.map(([platform, label]) => urlOf(platform) && (
            <a key={platform} href={urlOf(platform)} target="_blank" rel="noopener noreferrer">{label}</a>
          ))}
        </div>
      </div>
    </section>
  );
}
