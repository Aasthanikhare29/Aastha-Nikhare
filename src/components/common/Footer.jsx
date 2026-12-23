import { FiArrowUp } from "../icons/GeometricIcons";
import { publicSocialService } from "../../admin/services/adminDataService";
import { usePublicData } from "../../hooks/usePublicData";
import { scrollBehavior } from "../../utils/scrollBehavior";
import Copyright from "./Copyright";
import DeveloperMark from "./DeveloperMark";
import SocialLinks from "./SocialLinks";
import styles from "./Footer.module.css";

export default function Footer() {
  const socialLinks = usePublicData(() => publicSocialService.getAll());

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: scrollBehavior(),
    });
  }

  return (
    <footer className={styles.footer}>
      <div className="container">
        <DeveloperMark />

        <div className={styles.bottom}>
          <SocialLinks links={socialLinks} />
          <button type="button" className={styles.backToTop} onClick={scrollToTop} aria-label="Back to top">
            <FiArrowUp size={18} />
          </button>
        </div>
        <Copyright className={styles.copyright} />
      </div>
    </footer>
  );
}

