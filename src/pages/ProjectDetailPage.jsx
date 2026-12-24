import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, FiGithub, Code, Monitor, Search } from "../components/icons/GeometricIcons";
import AnimatedSection from "../components/common/AnimatedSection";
import FileNav from "../components/common/FileNav";
import TagButton from "../components/ui/TagButton";
import { publicProjectService } from "../admin/services/adminDataService";
import { resolveTechMeta } from "../data/techStack";
import { usePublicData } from "../hooks/usePublicData";
import code from "../components/sections/Hero.module.css";
import styles from "./ProjectDetailPage.module.css";

const realUrl = (url) => (url && url !== "#" ? url : null);
const shortUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const asList = (value) => (Array.isArray(value) ? value : value ? [value] : []);
const fileName = (path) => decodeURIComponent(path.split(/[?#]/)[0].split("/").pop());

/** The project's facts, written as the object they would be in code. */
function ProjectFacts({ project }) {
  const facts = {
    category: project.category,
    role: project.role,
    year: project.year || project.startDate?.slice(0, 4),
    duration: project.duration,
    team: project.team,
    pullRequests: project.pullRequests,
    status: realUrl(project.liveUrl) ? "live" : undefined,
  };
  const text = (value) => <span className={code.string}>{JSON.stringify(String(value))}</span>;
  const technologies = project.technologies || [];

  const lines = [
    <><span className={code.keyword}>const</span> project = {"{"}</>,
    ...Object.entries(facts).filter(([, value]) => value)
      .map(([key, value]) => <>{"  "}{key}: {text(value)},</>),
    ...(technologies.length ? [
      <>{"  "}builtWith: [</>,
      ...technologies.map(name => <>{"    "}{text(name)},</>),
      <>{"  "}],</>,
    ] : []),
    <>{"};"}</>,
  ];

  return (
    <div className={styles.facts} role="group" aria-label="Project details">
      <div className={code.editorBar}><span>project.js</span></div>
      <pre className={code.code}>
        {lines.map((line, i) => (
          <span key={i} className={code.codeLine}><code>{line}</code></span>
        ))}
      </pre>
    </div>
  );
}

/** The project's screenshots. With more than one, each opens from its own file tab. */
function Preview({ title, images, url }) {
  const [selected, setSelected] = useState(0);
  const image = images[selected] || images[0];

  return (
    <div className={styles.preview}>
      <div className={styles.previewBar}>
        {images.length > 1 ? (
          <div className={styles.files} role="group" aria-label="Screenshots">
            {images.map((src, i) => (
              <button key={src} type="button" aria-pressed={src === image} onClick={() => setSelected(i)}>
                {fileName(src)}
              </button>
            ))}
          </div>
        ) : <span className={styles.file}>{fileName(image)}</span>}
        {url && (
          <a href={url} target="_blank" rel="noopener noreferrer">
            {shortUrl(url)} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </div>
      <div className={styles.canvas}>
        <img key={image} src={image} alt={`${title}, screenshot ${images.indexOf(image) + 1} of ${images.length}`} />
      </div>
    </div>
  );
}

function Row({ title, children }) {
  return (
    <AnimatedSection>
      <section className={styles.row}>
        <h2>{title}</h2>
        <div>{children}</div>
      </section>
    </AnimatedSection>
  );
}

/** Each problem with what was done about it, as removed and added lines in a code change. */
function Fixes({ items }) {
  return (
    <ul className={styles.fixes}>
      {items.map(({ problem, fix }) => (
        <li key={problem}>
          <p className={styles.problem}><span className={styles.sign}>Problem</span>{problem}</p>
          <p className={styles.fix}><span className={styles.sign}>Fix</span>{fix}</p>
        </li>
      ))}
    </ul>
  );
}

function Tools({ names }) {
  return (
    <ul className={styles.tools}>
      {names.map((name) => {
        const { Icon = Code, color } = resolveTechMeta(name);
        return <li key={name}><span style={{ color }}><Icon size={24} /></span>{name}</li>;
      })}
    </ul>
  );
}

/** What was added and when, like a list of commits. */
function Timeline({ entries }) {
  return (
    <ol className={styles.timeline}>
      {entries.map(({ date, text }) => (
        <li key={text}><span className={styles.date}>{date}</span><span>{text}</span></li>
      ))}
    </ol>
  );
}

function NumberedList({ items }) {
  return <ol className={styles.numbered}>{items.map(item => <li key={item}>{item}</li>)}</ol>;
}

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = usePublicData(() => publicProjectService.getById(id), [id]);
  const projects = usePublicData(() => publicProjectService.getAll());

  useEffect(() => {
    if (project) document.title = `${project.title} | Aastha Nikhare`;
  }, [project]);

  if (!project) {
    return (
      <div className={`container ${styles.missing}`}>
        <Search size={80} greet />
        <h1>Project not found</h1>
        <p>It may have moved, or the link may be wrong.</p>
        <Link to="/projects" className={styles.back}><ArrowLeft size={16} /> All projects</Link>
      </div>
    );
  }

  const liveUrl = realUrl(project.liveUrl);
  const githubUrl = realUrl(project.githubUrl);
  const summary = project.shortSummary || project.description;
  const overview = project.fullDescription || project.longDescription || project.description;
  const problem = project.problem || project.challenges;
  const solution = project.solution || project.solutions;
  const responsibilities = asList(project.responsibilities);
  const features = asList(project.features);
  const highlights = asList(project.highlights);
  const solved = asList(project.solved);
  const timeline = asList(project.timeline);
  const technologies = asList(project.technologies);
  const images = [...new Set([project.coverImage || project.image, ...asList(project.galleryImages)].filter(Boolean))];

  const index = projects.findIndex(item => item.id === project.id);
  const neighbor = (offset) => {
    const item = index < 0 ? null : projects[index + offset];
    return item && { to: `/projects/${item.slug || item.id}`, title: item.title };
  };

  return (
    <article className={styles.page}>
      <header className={`container ${styles.header}`}>
        <div className={styles.intro}>
          <Link to="/projects" className={styles.back}><ArrowLeft size={16} /> All projects</Link>
          <h1>{project.title}</h1>
          <p>{summary}</p>
          {(liveUrl || githubUrl) && (
            <div className={styles.actions}>
              {liveUrl && (
                <TagButton as="a" href={liveUrl} className={styles.action} target="_blank" rel="noopener noreferrer">
                  Visit the site
                </TagButton>
              )}
              {githubUrl && (
                <TagButton as="a" tone={liveUrl ? "quiet" : "primary"} href={githubUrl}
                  className={styles.action} target="_blank" rel="noopener noreferrer">
                  {liveUrl && <FiGithub size={16} />} Read the code
                </TagButton>
              )}
            </div>
          )}
        </div>
        <ProjectFacts project={project} />
      </header>

      {images.length > 0 && (
        <div className="container">
          <AnimatedSection>
            <div className={styles.stage}>
              <Monitor size={64} className="character-perch" greet />
              <Preview key={project.id} title={project.title} images={images} url={liveUrl} />
            </div>
          </AnimatedSection>
        </div>
      )}

      <div className={`container ${styles.rows}`}>
        {overview && overview !== summary && <Row title="About the project"><p>{overview}</p></Row>}
        {problem && <Row title="The problem"><p>{problem}</p></Row>}
        {solution && <Row title="What I did about it"><p>{solution}</p></Row>}
        {responsibilities.length > 0 && <Row title="What I did"><NumberedList items={responsibilities} /></Row>}
        {solved.length > 0 && <Row title="Problems I solved"><Fixes items={solved} /></Row>}
        {features.length > 0 && (
          <Row title="What it does">
            <ul className={styles.features}>{features.map(item => <li key={item}>{item}</li>)}</ul>
          </Row>
        )}
        {timeline.length > 0 && <Row title="How it grew"><Timeline entries={timeline} /></Row>}
        {technologies.length > 0 && <Row title="Built with"><Tools names={technologies} /></Row>}
        {highlights.length > 0 && <Row title="Highlights"><NumberedList items={highlights} /></Row>}
      </div>

      <div className="container">
        <FileNav label="More projects" previous={neighbor(-1)} next={neighbor(1)} />
      </div>
    </article>
  );
}
