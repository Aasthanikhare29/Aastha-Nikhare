import { useParams, Link } from "react-router-dom";
import { useEffect, useMemo } from "react";
import { ArrowLeft, Search } from "../components/icons/GeometricIcons";
import { publicBlogService } from "../services/publicBlogService";
import { usePublicData } from "../hooks/usePublicData";
import ScrollProgress from "../components/challenges/ScrollProgress";
import PostSections from "../components/challenges/PostSections";
import PostTimeline from "../components/challenges/PostTimeline";
import { Laptop, Phone } from "../components/challenges/PostDevices";
import ShareButtons from "../components/challenges/ShareButtons";
import ChallengeAuthor from "../components/challenges/ChallengeAuthor";
import TagButton from "../components/ui/TagButton";
import BackToTop from "../components/challenges/BackToTop";
import { formatPostDate } from "../utils/formatPostDate";
import { toBlocks, toSections, toStats } from "../utils/postBlocks";
import styles from "./ChallengeDetails.module.css";

export default function ChallengeDetails() {
  const { slug } = useParams();
  const post = usePublicData(() => (slug ? publicBlogService.getBySlug(slug) : null), [slug]);
  const timeline = usePublicData(() => publicBlogService.getTimeline(slug), [slug]);

  const blocks = useMemo(() => toBlocks(post?.content ?? ""), [post]);
  const sections = useMemo(() => toSections(blocks), [blocks]);

  useEffect(() => {
    if (post) document.title = `${post.title} | Aastha Nikhare`;
  }, [post]);

  if (!post) {
    return (
      <div className={`container ${styles.missing}`}>
        <Search size={80} greet />
        <h1>Post not found</h1>
        <p>It may have moved, or the link may be wrong.</p>
        <Link to="/blog" className={styles.back}><ArrowLeft size={16} /> All posts</Link>
      </div>
    );
  }

  const titles = sections.map(({ title }) => title).filter(Boolean);
  const hasContents = titles.length > 1;
  const stats = toStats(post, blocks);

  return (
    <>
      <ScrollProgress />

      <article className={`container ${styles.article}`}>
        <div className={styles.page}>
          <div className={styles.strip}>
            <Link to="/blog" className={styles.back}><ArrowLeft size={16} /> All posts</Link>
            <span>{post.category}</span>
            {post.period
              ? <span>Work from {post.period}</span>
              : post.date && <time dateTime={post.date}>{formatPostDate(post.date)}</time>}
          </div>

          <div className={styles.hero}>
            <span className={styles.ghost} style={{ "--letters": Math.max(post.category.length, 5) }} aria-hidden="true">
              {post.category}
            </span>
            <Laptop key={post.slug} post={post} />
          </div>

          <header className={styles.overview} data-contents={hasContents}>
            <div>
              <h1>{post.title}</h1>
              {post.subtitle && <p className={styles.subtitle}>{post.subtitle}</p>}
              {post.excerpt && post.excerpt !== post.subtitle && <p className={styles.excerpt}>{post.excerpt}</p>}
              {post.project && (
                <TagButton as={Link} to={`/projects/${post.project}`} className={styles.project}>See the project</TagButton>
              )}
            </div>
            {hasContents && <Phone items={titles} />}
          </header>

          {stats.length > 1 && (
            <ul className={styles.stats}>
              {stats.map(({ value, label }) => <li key={label}><strong>{value}</strong> {label}</li>)}
            </ul>
          )}

          <PostSections key={post.slug} sections={sections} />

          <div className={styles.share}>
            <p>Share this post</p>
            <ShareButtons url={`${window.location.origin}/blog/${post.slug}`} title={post.title} />
          </div>

          <PostTimeline posts={timeline} current={post.slug} />
          <ChallengeAuthor author={post.author} authorImage={post.authorImage} tags={post.tags} />
        </div>
      </article>

      <BackToTop />
    </>
  );
}
