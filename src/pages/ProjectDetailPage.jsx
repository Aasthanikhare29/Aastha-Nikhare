import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, FiGithub, Code, Search } from "../components/icons/GeometricIcons";
import AnimatedSection from "../components/common/AnimatedSection";
import FileNav from "../components/common/FileNav";
import TagButton from "../components/ui/TagButton";
import { publicBlogService } from "../services/publicBlogService";
import { publicProjectService } from "../admin/services/adminDataService";
import { resolveTechMeta } from "../data/techStack";
import { usePublicData } from "../hooks/usePublicData";
import DesignProcess from "../components/projects/DesignProcess";
import { BulbDrawing, DeskDrawing, MonitorDrawing, PlantDrawing, Scribble } from "../components/projects/ProjectDrawings";
import styles from "./ProjectDetailPage.module.css";

const realUrl = (url) => (url && url !== "#" ? url : null);
const shortUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const asList = (value) => (Array.isArray(value) ? value : value ? [value] : []);
const fileName = (path) => decodeURIComponent(path.split(/[?#]/)[0].split("/").pop());

/** When it was made: the first and last dates of its timeline, or whatever dates it has. */
function toDates({ timeline, startDate, year }) {
  const dates = asList(timeline).map(({ date }) => date).filter(Boolean);
  if (dates.length) return [...new Set([dates[0], dates.at(-1)])].join(" to ");
  return year || startDate?.slice(0, 4);
}

/** When it was made, who made it and what with. A column with nothing to say is left out. */
function ProjectFacts({ project }) {
  const technologies = asList(project.technologies);
  const columns = [
    { title: "Timeline", lines: [toDates(project), project.duration] },
    {
      title: project.role ? "Role" : "Team",
      lines: [project.role, project.team, project.pullRequests && `${project.pullRequests} pull requests`],
    },
  ].map(({ title, lines }) => ({ title, lines: lines.filter(Boolean) })).filter(({ lines }) => lines.length);

  if (!columns.length && !technologies.length) return null;

  return (
    <>
      <Scribble />
      <div className={styles.facts}>
        {columns.map(({ title, lines }) => (
          <section key={title}>
            <h2><mark>{title}</mark></h2>
            {lines.map((line) => <p key={line}>{line}</p>)}
          </section>
        ))}
        {technologies.length > 0 && (
          <section>
            <h2><mark>Tools</mark></h2>
            <Tools names={technologies} />
          </section>
        )}
      </div>
    </>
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

function Block({ title, wide, children }) {
  return (
    <section className={styles.block} data-wide={wide || undefined}>
      <h2><mark>{title}</mark></h2>
      {children}
    </section>
  );
}

/** Each problem with what was done about it, as removed and added lines in a code change. */
function Fixes({ items }) {
  return (
    <ul className={styles.fixes}>
      {items.map(({ problem, fix }) => (
        <li key={problem || fix}>
          {problem && <p className={styles.problem}><span className={styles.sign}>Problem</span>{problem}</p>}
          {fix && <p className={styles.fix}><span className={styles.sign}>Fix</span>{fix}</p>}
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

function Posts({ posts }) {
  return (
    <ul className={styles.posts}>
      {posts.map(({ slug, title, excerpt, timeLimit }) => (
        <li key={slug}>
          <Link to={`/blog/${slug}`}>
            <h3>{title}</h3>
            <p>{excerpt}</p>
            <span>{timeLimit}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = usePublicData(() => publicProjectService.getById(id), [id]);
  const projects = usePublicData(() => publicProjectService.getAll());
  const posts = usePublicData(() => publicBlogService.getByProject(id), [id]);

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
  const solved = [
    ...(problem || solution ? [{ problem, fix: solution }] : []),
    ...asList(project.solved),
  ];
  const timeline = asList(project.timeline);
  const images = [...new Set([project.coverImage || project.image, ...asList(project.galleryImages)].filter(Boolean))];

  const words = (project.category || "Case study").split(/\s+/);
  const letters = Math.max(...words.map(({ length }) => length), 6);

  const index = projects.findIndex(item => item.id === project.id);
  const neighbor = (offset) => {
    const item = index < 0 ? null : projects[index + offset];
    return item && { to: `/projects/${item.slug || item.id}`, title: item.title };
  };

  return (
    <article className={`container ${styles.article}`}>
      <div className={styles.page}>
        <Link to="/projects" className={styles.back}><ArrowLeft size={16} /> All projects</Link>

        <header className={styles.hero}>
          <div className={styles.intro}>
            <MonitorDrawing image={images[0]} title={project.title} />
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
          <p className={styles.category} style={{ "--letters": letters }}>
            {words.map((word, i) => <span key={i}>{word} </span>)}
          </p>
        </header>

        {overview && overview !== summary && (
          <AnimatedSection>
            <section className={styles.about}>
              <div>
                <h2>About {project.title}</h2>
                <p>{overview}</p>
                <BulbDrawing />
              </div>
              <PlantDrawing />
            </section>
          </AnimatedSection>
        )}

        <ProjectFacts project={project} />

        <Scribble tone="blue" />
        <section className={styles.process}>
          <h2><mark>Design process</mark></h2>
          <p>How I turn ideas into interfaces.</p>
          <DesignProcess />
        </section>

        <Scribble tone="gold" />
        {images.length > 0 && <Preview key={project.id} title={project.title} images={images} url={liveUrl} />}

        <div className={styles.blocks}>
          {solved.length > 0 && <Block title="Problems I solved" wide><Fixes items={solved} /></Block>}
          {responsibilities.length > 0 && <Block title="What I did"><NumberedList items={responsibilities} /></Block>}
          {features.length > 0 && <Block title="What it does"><NumberedList items={features} /></Block>}
          {highlights.length > 0 && <Block title="Highlights"><NumberedList items={highlights} /></Block>}
          {timeline.length > 0 && <Block title="How it grew" wide><Timeline entries={timeline} /></Block>}
          {posts.length > 0 && <Block title="What I wrote about it" wide><Posts posts={posts} /></Block>}
        </div>

        <div className={styles.end}>
          <DeskDrawing />
          <FileNav label="More projects" previous={neighbor(-1)} next={neighbor(1)} />
        </div>
      </div>
    </article>
  );
}
