import { Link } from "react-router-dom";
import { Lightbulb, Sparkles } from "../components/icons/GeometricIcons";
import AnimatedSection from "../components/common/AnimatedSection";
import Portrait from "../components/common/Portrait";
import StageDemo from "../components/sections/StageDemo";
import TagButton from "../components/ui/TagButton";
import { usePublicData } from "../hooks/usePublicData";
import { publicProfileService, publicResumeService } from "../admin/services/adminDataService";
import styles from "./AboutPage.module.css";

const values = [
  { title: "Design with purpose", desc: "I use color, spacing, and layout to make the next step clear." },
  { title: "Build with care", desc: "I write code that loads quickly and is easy to work with as the project grows." },
  { title: "Collaborate with heart", desc: "I share work early so others can shape it while there’s still time to change it." },
  { title: "Observe with curiosity", desc: "I watch how people use an interface to see where they hesitate or get stuck." },
  { title: "Grow with intention", desc: "I try new techniques in small prototypes before bringing them into a project." },
  { title: "Delight in details", desc: "I pay attention to small moments, like whether a button makes it clear that a change was saved." },
];

export default function AboutPage() {
  const profile = usePublicData(() => publicProfileService.get());
  const resume = usePublicData(() => publicResumeService.get());
  const name = profile.fullName || "Aastha Nikhare";

  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.intro}>
          <div className={styles.copy}>
            <h1><span>I’m {name.split(" ")[0]}. <Sparkles size={64} greet /></span> <span>I design interfaces, then I build them.</span></h1>
            <p>
              My journey started with a curiosity about how websites are built and
              a passion for making things look and feel right. Today, I design
              thoughtful interfaces in Figma and bring them to life with React,
              creating responsive, accessible web experiences.
            </p>
            <p>
              When I’m not designing layouts or writing components, you’ll find me
              exploring new frontend techniques, browsing beautiful websites for
              inspiration, or sipping coffee while organizing ideas in Figma.
            </p>
          </div>

          <div className={styles.profile}>
            <Portrait className={styles.portrait} src={profile.profileImage} name={name} />
            <dl className={styles.facts}>
              <div><dt>Role</dt><dd>{profile.professionalTitle || "UI and Frontend Developer"}</dd></div>
              <div><dt>Based in</dt><dd>{profile.location || "Nagpur, India"}</dd></div>
              <div><dt>Studied</dt><dd>B.Tech Computer Science</dd></div>
              {profile.availabilityStatus && <div><dt>Status</dt><dd>{profile.availabilityStatus}</dd></div>}
              {resume && <div><dt>Resume</dt><dd><a href={resume.fileUrl} target="_blank" rel="noopener noreferrer">View PDF</a></dd></div>}
            </dl>
          </div>
        </header>

        <AnimatedSection>
          <section className={styles.section} aria-labelledby="about-stages-title">
            <div className={styles.heading}>
              <h2 id="about-stages-title">One screen, start to finish</h2>
              <p>Switch between UX, UI and code to see what I think about at each stage. The booking screen works, so try it.</p>
            </div>
            <StageDemo />
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section className={styles.section} aria-labelledby="about-values-title">
            <div className={styles.heading}>
              <h2 id="about-values-title"><Lightbulb size={48} /> What I believe in</h2>
            </div>
            <ul className={styles.values}>
              {values.map(({ title, desc }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ul>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <div className={styles.next}>
            <p>See where I studied, where I’ve worked and what I did there.</p>
            <TagButton as={Link} to="/journey" className={styles.nextBtn}>
              View my journey
            </TagButton>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
