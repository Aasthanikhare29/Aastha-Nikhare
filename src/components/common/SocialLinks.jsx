import { iconFor } from "./platformIcons";
import styles from "./SocialLinks.module.css";

export default function SocialLinks({ links }) {
  return (
    <ul className={styles.links} aria-label="Find me online">
      {links.map(({ id, platform, url }) => {
        const Icon = iconFor(platform);
        return (
          <li key={id || platform}>
            <a href={url} target={url.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer"
              aria-label={platform} title={platform}>
              <Icon size={44} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
