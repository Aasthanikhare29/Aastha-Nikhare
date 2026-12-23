import { Link } from "react-router-dom";
import { GeometricFolder } from "../icons/GeometricIcons";
import ProjectCard from "../cards/ProjectCard";
import TagButton from "../ui/TagButton";
import AnimatedSection from "../common/AnimatedSection";
import { usePublicData } from "../../hooks/usePublicData";
import { publicProjectService } from "../../admin/services/adminDataService";
import styles from "./Projects.module.css";

export default function Projects() {
  const projects = usePublicData(() => publicProjectService.getHomepage(3));

  return (
    <section className={styles.projects} id="projects">
      <div className="container">
        <AnimatedSection className={styles.header}>
          <h2 className={styles.title}><GeometricFolder size={48} /> Projects I'm proud of</h2>
          <p className={styles.subtitle}>
            A selection of interfaces and frontend experiences where I combined
            design thinking with development.
          </p>
        </AnimatedSection>

        <div className={styles.grid}>
          {projects.length === 0 && (
            <p className={styles.empty}>No projects to show yet.</p>
          )}
          {projects.slice(0, 3).map((project, index) => (
            <AnimatedSection key={project.id} delay={index * 0.1}>
              <ProjectCard project={project} />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className={styles.viewAll}>
          <TagButton as={Link} to="/projects" className={styles.viewAllLink}>
            View All Projects
          </TagButton>
        </AnimatedSection>
      </div>
    </section>
  );
}
