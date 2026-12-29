import { Link } from "react-router-dom";
import { usePublicData } from "../../hooks/usePublicData";
import { publicSocialService } from "../../admin/services/adminDataService";
import Portrait from "../common/Portrait";
import { PostHeading } from "./PostSections";
import styles from "./ChallengeAuthor.module.css";

const profiles = [["github", "GitHub"], ["linkedin", "LinkedIn"]];

/** Who wrote the post, how to reach them, and the post's topics. */
export default function ChallengeAuthor({ author, authorImage, tags = [] }) {
  const links = usePublicData(() => publicSocialService.getAll());
  const urlOf = (platform) => links.find((link) => link.platform.toLowerCase() === platform)?.url;

  return (
    <section className={styles.author} aria-labelledby="post-author">
      <Portrait src={authorImage} name={author} className={styles.portrait} />
      <div>
        <PostHeading id="post-author" text={`Written by ${author}`} />
        <p className={styles.bio}>
          I design interfaces, then I build them. If you&apos;d do something here differently, tell me about it.
        </p>
        <div className={styles.links}>
          <Link to="/contact">Send me a message</Link>
          {profiles.map(([platform, label]) => urlOf(platform) && (
            <a key={platform} href={urlOf(platform)} target="_blank" rel="noopener noreferrer">{label}</a>
          ))}
        </div>
        {tags.length > 0 && (
          <ul className={styles.tags} aria-label="Topics">{tags.map((tag) => <li key={tag}>#{tag}</li>)}</ul>
        )}
      </div>
    </section>
  );
}
