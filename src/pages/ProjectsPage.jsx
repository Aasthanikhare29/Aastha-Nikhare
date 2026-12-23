import ProjectCard from "../components/cards/ProjectCard";
import { GeometricFolder } from "../components/icons/GeometricIcons";
import AnimatedSection from "../components/common/AnimatedSection";
import { usePublicData } from "../hooks/usePublicData";
import { publicProjectService } from "../admin/services/adminDataService";
import styles from "./ProjectsPage.module.css";

export default function ProjectsPage() {
  const projects = usePublicData(() => publicProjectService.getAll());

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <div className="container">
          <h1 className="visually-hidden">Projects</h1>
          <div className={styles.grid}>
            {projects.length === 0 && (
              <p className={styles.empty}>No projects to show yet.</p>
            )}
            {projects.length > 0 && <GeometricFolder size={64} className="character-perch" greet />}
            {projects.map((project) => (
              <AnimatedSection key={project.id} delay={0.1}>
                <ProjectCard project={project} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
