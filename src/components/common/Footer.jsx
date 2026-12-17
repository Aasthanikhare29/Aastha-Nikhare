import { FiGithub, FiLinkedin, FiMail, FiArrowUp, FiInstagram } from "../icons/GeometricIcons";
import { publicSocialService } from "../../admin/services/adminDataService";
import { usePublicData } from "../../hooks/usePublicData";
import DeveloperMark from "./DeveloperMark";
import styles from "./Footer.module.css";

const socialIcons = { FiGithub, FiLinkedin, FiMail, FiInstagram };

export default function Footer() {
  const socialLinks = usePublicData(() => publicSocialService.getAll());

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <footer className={styles.footer}>
      <div className="container">
        <DeveloperMark />

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Aastha Nikhare. All rights reserved.</p>
          <div className={styles.actions}>
            {socialLinks.map((link) => {
              const Icon = socialIcons[link.icon] || FiMail;
              return (
                <a
                  key={link.id || link.platform}
                  href={link.url}
                  target={link.url.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={link.platform}
                >
                  <Icon size={18} />
                </a>
              );
            })}
            <button type="button" className={styles.socialLink} onClick={scrollToTop} aria-label="Back to top">
              <FiArrowUp size={18} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

