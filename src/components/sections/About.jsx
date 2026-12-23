import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail } from "../icons/GeometricIcons";
import AnimatedSection from "../common/AnimatedSection";
import Modal from "../ui/Modal";
import TagButton from "../ui/TagButton";
import InspectCard from "./InspectCard";
import { usePublicData } from "../../hooks/usePublicData";
import { publicProfileService } from "../../admin/services/adminDataService";
import styles from "./About.module.css";

export default function About() {
  const profile = usePublicData(() => publicProfileService.get());
  const [letterOpen, setLetterOpen] = useState(false);

  return (
    <section className={styles.about} id="about" aria-labelledby="about-title">
      <div className="container">
        <AnimatedSection className={styles.aboutInner}>
          <div className={styles.copy}>
            <h2 className={styles.title} id="about-title">I design it, then I build it</h2>
            <p>
              {profile.aboutDescription || "Hi there! I'm Aastha, a UI and Frontend Developer who loves turning ideas into clean, colorful and responsive digital experiences."}
            </p>
            <p>
              I take an idea from a first sketch in Figma to a working interface
              in React. Doing both means the spacing, type and color I choose in
              the design are the ones that reach the browser.
            </p>
            <p>
              My card is an example. Pick any part of it to see the real values
              behind it.
            </p>
            <div className={styles.actions}>
              <TagButton as={Link} to="/about" className={styles.moreBtn}>
                More about me
              </TagButton>
              <TagButton tone="quiet" className={styles.letterBtn} onClick={() => setLetterOpen(true)}>
                <Mail size={18} /> Open letter
              </TagButton>
            </div>
          </div>

          <InspectCard profile={profile} />
        </AnimatedSection>
      </div>

      <Modal
        isOpen={letterOpen}
        onClose={() => setLetterOpen(false)}
        title="An open letter"
        size="large"
      >
        <div className={styles.letter}>
          <p className={styles.letterDate}>July 2026</p>
          <p className={styles.letterGreeting}>Dear Visitor</p>
          <p className={styles.letterBody}>
            Thank you for taking the time to visit my portfolio. It means a lot
            that you're here, and I hope this little corner of the internet
            gives you a sense of who I am — not just as a developer, but as a
            person who genuinely loves what she does.
          </p>
          <p className={styles.letterBody}>
            I didn't start my journey with a grand plan. I started with curiosity
            — the kind that makes you stay up late figuring out why a div won't
            center, or why a color palette feels just right. Over time, that
            curiosity turned into passion, and that passion turned into the work
            you see on this page.
          </p>
          <p className={styles.letterBody}>
            Every project here represents a lesson learned, a challenge
            overcome, or a new idea brought to life. I believe in crafting
            experiences that are not just functional, but feel thoughtful and
            intentional — because the small details are what make the big
            picture beautiful.
          </p>
          <p className={styles.letterBody}>
            If you're a recruiter, a fellow developer, a designer, or just
            someone who stumbled upon this page — I'd love to connect. Whether
            it's about a collaboration, a question, or just to say hello — my
            inbox is always open.
          </p>
          <p className={styles.letterBody}>
            Here's to building things that matter, one pixel at a time.
          </p>
          <p className={styles.letterSignoff}>With warmth and excitement</p>
          <p className={styles.letterSignature}>Aastha Nikhare</p>
        </div>
      </Modal>
    </section>
  );
}
