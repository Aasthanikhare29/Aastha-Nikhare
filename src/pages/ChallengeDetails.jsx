import { useParams, Link } from "react-router-dom";
import { useEffect, useMemo } from "react";
import { ArrowLeft, Search } from "../components/icons/GeometricIcons";
import { publicBlogService } from "../services/publicBlogService";
import { usePublicData } from "../hooks/usePublicData";
import ScrollProgress from "../components/challenges/ScrollProgress";
import TableOfContents from "../components/challenges/TableOfContents";
import PostContent from "../components/challenges/PostContent";
import ShareButtons from "../components/challenges/ShareButtons";
import ChallengeAuthor from "../components/challenges/ChallengeAuthor";
import ChallengeTags from "../components/challenges/ChallengeTags";
import RelatedChallenges from "../components/challenges/RelatedChallenges";
import BackToTop from "../components/challenges/BackToTop";
import FileNav from "../components/common/FileNav";
import { formatPostDate } from "../utils/formatPostDate";
import styles from "./ChallengeDetails.module.css";

const toLink = (post) => post && { to: `/blog/${post.slug}`, title: post.title };

export default function ChallengeDetails() {
  const { slug } = useParams();
  const post = usePublicData(() => (slug ? publicBlogService.getBySlug(slug) : null), [slug]);

  const { prev, next } = useMemo(
    () => (post ? publicBlogService.getAdjacent(post.slug) : { prev: null, next: null }),
    [post]
  );

  // The posts on either side already have their own links.
  const related = useMemo(
    () => (post ? publicBlogService.getRelated(post, 5) : [])
      .filter(({ slug: other }) => other !== prev?.slug && other !== next?.slug)
      .slice(0, 3),
    [post, prev, next]
  );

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

  const hasContents = post.tableOfContents.length > 1;

  return (
    <>
      <ScrollProgress />

      <article className={`container ${styles.article}`}>
        <header className={styles.header}>
          <Link to="/blog" className={styles.back}><ArrowLeft size={16} /> All posts</Link>
          <h1>{post.title}</h1>
          {post.subtitle && <p className={styles.subtitle}>{post.subtitle}</p>}
          <ul className={styles.meta}>
            {post.date && <li><time dateTime={post.date}>{formatPostDate(post.date)}</time></li>}
            <li>{post.timeLimit}</li>
            <li>{post.category}</li>
          </ul>
        </header>

        {post.coverImage && <img src={post.coverImage} alt="" className={styles.cover} />}

        <div className={styles.layout} data-contents={hasContents}>
          {hasContents && <aside><TableOfContents items={post.tableOfContents} /></aside>}

          <div className={styles.main}>
            <PostContent key={post.slug} content={post.content} />

            <div className={styles.end}>
              <ChallengeTags tags={post.tags} />
              <ShareButtons url={`${window.location.origin}/blog/${post.slug}`} title={post.title} />
            </div>

            <ChallengeAuthor author={post.author} authorImage={post.authorImage} />
            <FileNav label="More posts" previous={toLink(prev)} next={toLink(next)} />
            <RelatedChallenges posts={related} />
          </div>
        </div>
      </article>

      <BackToTop />
    </>
  );
}
