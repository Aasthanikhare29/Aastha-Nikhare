import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Calendar, GeometricFolder, Target, Lightbulb, Wrench, Star, ArrowLeft, ExternalLink, ArrowUpRight } from "../components/icons/GeometricIcons";
import { FiGithub } from "../components/icons/GeometricIcons";
import AnimatedSection from "../components/common/AnimatedSection";
import { publicProjectService } from "../admin/services/adminDataService";
import TagButton from "../components/ui/TagButton";
import styles from "./ProjectDetailPage.module.css";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const accentColors = {
  pink: { bg: "var(--palette-project-detail-page-pink)", border: "var(--palette-project-detail-page-pink-2)", dot: "var(--palette-project-detail-page-pink-3)" },
  lavender: { bg: "var(--palette-project-detail-page-lavender)", border: "var(--palette-project-detail-page-lavender-2)", dot: "var(--palette-project-detail-page-lavender-3)" },
  mint: { bg: "var(--palette-project-detail-page-mint)", border: "var(--palette-project-detail-page-mint-2)", dot: "var(--palette-project-detail-page-mint-3)" },
  peach: { bg: "var(--palette-project-detail-page-peach)", border: "var(--palette-project-detail-page-peach-2)", dot: "var(--palette-project-detail-page-peach-3)" },
};

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = publicProjectService.getById(id);

  if (!project) {
    return (
      <div className={styles.page}>
        <div className="container" style={{ paddingTop: "200px", textAlign: "center" }}>
          <h1>Project Not Found</h1>
          <p style={{ color: "var(--muted)", margin: "1rem 0 2rem" }}>
            The project you're looking for doesn't exist.
          </p>
          <TagButton as={Link} tone="quiet" to="/projects" className={styles.backBtn}>
            <ArrowLeft size={16} /> Back to Projects
          </TagButton>
        </div>
      </div>
    );
  }

  const accent = accentColors[project.accent] || accentColors.lavender;
  const technologies = project.technologies || [];
  const responsibilities = project.responsibilities || project.features || [];
  const highlights = project.highlights || [];

  return (
    <div className={styles.page}>

      {/* ── Header ── */}
      <header className={styles.header}>
        <div className={styles.gridBg} />
        <div className="container">
          <motion.div
            className={styles.headerInner}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUp} custom={0}>
              <TagButton as={Link} tone="quiet" to="/projects" className={styles.backBtn}>
                <ArrowLeft size={16} /> Back to Projects
              </TagButton>
            </motion.div>

            <motion.div className={styles.headerMeta} variants={fadeUp} custom={1}>
              {project.category && <span className={styles.categoryBadge}><GeometricFolder size={16} />{project.category}</span>}
              {project.year && <span className={styles.yearBadge}><Calendar size={16} />{project.year}</span>}
              {project.duration && <span className={styles.durationBadge}>{project.duration}</span>}
            </motion.div>

            <motion.h1 className={styles.title} variants={fadeUp} custom={2}>
              {project.title}
            </motion.h1>

            <motion.p className={styles.headerDesc} variants={fadeUp} custom={3}>
              {project.description}
            </motion.p>

            <motion.div className={styles.headerTags} variants={fadeUp} custom={4}>
              {(project.technologies || []).map((tech) => (
                <span key={tech} className={styles.headerTag}>{tech}</span>
              ))}
            </motion.div>

            <motion.div className={styles.headerActions} variants={fadeUp} custom={5}>
              {project.liveUrl && project.liveUrl !== "#" && (
                <TagButton as="a" tone="quiet" href={project.liveUrl} className={styles.actionBtn} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={16} /> Live Site <ArrowUpRight size={14} />
                </TagButton>
              )}
              {project.githubUrl && project.githubUrl !== "#" && (
                <TagButton as="a" tone="quiet" href={project.githubUrl} className={`${styles.actionBtn} ${styles.actionBtnOutline}`} target="_blank" rel="noopener noreferrer">
                  <FiGithub size={16} /> View Code
                </TagButton>
              )}
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* ── Screenshot Showcase ── */}
      <section className={styles.showcase}>
        <div className="container">
          <AnimatedSection>
            <div className={styles.browserFrame}>
              <div className={styles.browserBar}>
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.dot} />
                {project.liveUrl && project.liveUrl !== "#" && (
                  <span className={styles.urlBar}>{project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                )}
              </div>
              <img
                src={project.coverImage || project.image}
                alt={`${project.title} screenshot`}
                className={styles.screenshot}
                loading="lazy"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Content ── */}
      <div className={styles.content}>
        <div className="container">
          <div className={styles.layout}>

            {/* Main */}
            <div className={styles.main}>

              <AnimatedSection>
                <div className={styles.overviewCard}>
                  <span className={styles.sectionLabel}>
                    <BookOpen size={14} strokeWidth={1.5} /> Overview
                  </span>
                  <p className={styles.overviewText}>{project.fullDescription || project.longDescription || project.description}</p>
                </div>
              </AnimatedSection>

              {(project.problem || project.solution) && (
                <div className={styles.psGrid}>
                  {project.problem && (
                    <AnimatedSection delay={0.1}>
                      <div className={styles.psCard} style={{ borderTopColor: "var(--palette-project-detail-page-pink-3)" }}>
                        <span className={styles.psLabel}><Target size={14} strokeWidth={1.5} /> The Problem</span>
                        <p className={styles.psText}>{project.problem}</p>
                      </div>
                    </AnimatedSection>
                  )}

                  {project.solution && (
                    <AnimatedSection delay={0.15}>
                      <div className={styles.psCard} style={{ borderTopColor: "var(--palette-project-detail-page-lavender-3)" }}>
                        <span className={styles.psLabel}><Lightbulb size={14} strokeWidth={1.5} /> The Solution</span>
                        <p className={styles.psText}>{project.solution}</p>
                      </div>
                    </AnimatedSection>
                  )}
                </div>
              )}

              {responsibilities.length > 0 && (
                <AnimatedSection delay={0.2}>
                  <div className={styles.responsibilitiesBlock}>
                    <span className={styles.sectionLabel}>
                      <Wrench size={14} strokeWidth={1.5} />
                      {project.responsibilities ? "My Responsibilities" : "Key Features"}
                    </span>
                    <div className={styles.respGrid}>
                      {responsibilities.map((r, i) => (
                        <div key={r} className={styles.respPill}>
                          <span className={styles.respNum}>{String(i + 1).padStart(2, "0")}</span>
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              )}

              {technologies.length > 0 && (
                <AnimatedSection delay={0.25}>
                  <div className={styles.techBlock}>
                    <span className={styles.sectionLabel}>Technologies Used</span>
                    <div className={styles.techPills}>
                      {technologies.map((tech) => (
                        <span key={tech} className={styles.techPill}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              )}
            </div>

            {/* Sidebar */}
            <aside className={styles.sidebar}>
              <AnimatedSection delay={0.1}>
                <div className={styles.infoCard}>
                  <h4 className={styles.infoTitle}>Project Details</h4>
                  {project.role && (
                    <div className={styles.infoRow}>
                      <span className={styles.infoLabel}>Role</span>
                      <span className={styles.infoValue}>{project.role}</span>
                    </div>
                  )}
                  {project.year && (
                    <div className={styles.infoRow}>
                      <span className={styles.infoLabel}>Year</span>
                      <span className={styles.infoValue}>{project.year}</span>
                    </div>
                  )}
                  {project.duration && (
                    <div className={styles.infoRow}>
                      <span className={styles.infoLabel}>Duration</span>
                      <span className={styles.infoValue}>{project.duration}</span>
                    </div>
                  )}
                </div>
              </AnimatedSection>

              {highlights.length > 0 && (
                <AnimatedSection delay={0.15}>
                  <div className={styles.highlightsCard}>
                    <h4 className={styles.infoTitle}>
                      <Star size={14} strokeWidth={1.5} /> Key Highlights
                    </h4>
                    <div className={styles.highlightsList}>
                      {highlights.map((h) => (
                        <div key={h} className={styles.highlightItem}>
                          <span className={styles.highlightDot} style={{ background: accent.dot }} />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              )}
            </aside>

          </div>
        </div>
      </div>

      {/* ── Bottom CTA ── */}
      <section className={styles.ctaSection}>
        <div className="container">
          <AnimatedSection>
            <Link to="/projects" className={styles.ctaLink}>
              <ArrowLeft size={18} /> View All Projects
            </Link>
          </AnimatedSection>
        </div>
      </section>

    </div>
  );
}
