import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "../icons/GeometricIcons";
import { formatPostDate } from "../../utils/formatPostDate";
import styles from "./RelatedChallenges.module.css";

export default function RelatedChallenges({ posts }) {
  if (!posts?.length) return null;

  return (
    <section aria-labelledby="related-posts">
      <h2 id="related-posts" className={styles.heading}><BookOpen size={48} /> Keep reading</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/blog/${post.slug}`} className={styles.link}>
              <span>
                <strong>{post.title}</strong>
                <small>{[formatPostDate(post.date), post.category].filter(Boolean).join(" / ")}</small>
              </span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
