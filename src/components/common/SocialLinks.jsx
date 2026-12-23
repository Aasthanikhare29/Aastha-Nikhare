import * as icons from "../icons/GeometricIcons";
import styles from "./SocialLinks.module.css";

// Keys are platform names in lower case with everything but letters removed.
const platformIcons = {
  behance: icons.FaBehance, codepen: icons.FaCodepen, dev: icons.FaDev, devto: icons.FaDev,
  discord: icons.FaDiscord, dribbble: icons.FaDribbble, email: icons.Mail, facebook: icons.FaFacebookF,
  figma: icons.FaFigma, github: icons.FaGithub, instagram: icons.FiInstagram, linkedin: icons.FaLinkedinIn,
  medium: icons.FaMedium, pinterest: icons.FaPinterestP, stackoverflow: icons.FaStackOverflow,
  telegram: icons.FaTelegram, threads: icons.FaThreads, twitter: icons.FaXTwitter, whatsapp: icons.FaWhatsapp,
  x: icons.FaXTwitter, xtwitter: icons.FaXTwitter, youtube: icons.FaYoutube,
};

const iconFor = (platform) => platformIcons[platform.toLowerCase().replace(/[^a-z]/g, "")] ?? icons.Globe;

/** The part of a link people know you by: an address, a user name or a site name. */
function handleOf(url) {
  if (url.startsWith("mailto:")) return url.slice(7).split("?")[0];
  try {
    const { hostname, pathname } = new URL(url);
    const name = pathname.split("/").filter(Boolean).at(-1);
    return name ? `@${decodeURIComponent(name).replace(/^@/, "")}` : hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function SocialLinks({ links }) {
  return (
    <ul className={styles.links} aria-label="Find me online">
      {links.map(({ id, platform, url }) => {
        const Icon = iconFor(platform);
        return (
          <li key={id || platform}>
            <a href={url} target={url.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
              <span className={styles.icon}><Icon size={22} /></span>
              <span className={styles.text}>
                <strong>{platform}</strong>
                <span className={styles.handle}>{handleOf(url)}</span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
