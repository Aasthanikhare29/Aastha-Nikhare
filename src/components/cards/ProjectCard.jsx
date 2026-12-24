import { Calendar, FiExternalLink, FiGithub, GeometricFolder } from "../icons/GeometricIcons";
import { Link } from "react-router-dom";
import Badge from "../ui/Badge";
import TagButton from "../ui/TagButton";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project, compact = false }) {
  const technologies = project.technologies || [];
  const label = [project.category, project.year].filter(Boolean).join(" · ");
  const liveUrl = project.liveUrl && project.liveUrl !== "#" ? project.liveUrl : null;
  const githubUrl =
    project.githubUrl && project.githubUrl !== "#" ? project.githubUrl : null;

  return (
    <article className={styles.card}>
      <Link
        to={`/projects/${project.slug || project.id}`}
        className={styles.cardLink}
        aria-label={`View case study for ${project.title}`}
      >
        <div className={styles.imageWrap}>
          <img
            src={project.coverImage || project.image}
            alt=""
            className={styles.image}
            loading="lazy"
          />
        </div>
        <div className={styles.content}>
          {label && (
            <span className={styles.category}>
              {project.category ? <GeometricFolder size={16} /> : <Calendar size={16} />}
              {label}
            </span>
          )}
          <h3 className={styles.title}>{project.title}</h3>
          {!compact && (
            <p className={styles.desc}>{project.shortDescription || project.shortSummary || project.description}</p>
          )}
          <div className={styles.tags}>
            {technologies.slice(0, 3).map((tech) => (
              <Badge key={tech} variant="soft" color="lavender" size="small">{tech}</Badge>
            ))}
            {technologies.length > 3 && (
              <span className={styles.more} aria-label={`and ${technologies.length - 3} more`}>+{technologies.length - 3}</span>
            )}
          </div>
        </div>
      </Link>
      <div className={styles.actions}>
        {liveUrl && (
          <TagButton as="a" tone="quiet" className={styles.actionBtn} href={liveUrl} target="_blank" rel="noopener noreferrer">
            <FiExternalLink size={14} /> Live
          </TagButton>
        )}
        {githubUrl && (
          <TagButton as="a" tone="quiet" className={styles.actionBtn} href={githubUrl} target="_blank" rel="noopener noreferrer">
            <FiGithub size={14} /> Code
          </TagButton>
        )}
      </div>
    </article>
  );
}
