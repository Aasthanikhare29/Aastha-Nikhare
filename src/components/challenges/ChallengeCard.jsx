import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Calendar, Clock, ArrowRight } from "../icons/GeometricIcons";
import { formatPostDate } from "../../utils/formatPostDate";
import PostArt from "./PostArt";
import styles from "./ChallengeCard.module.css";

const pastelAccents = [
  "var(--pink)",
  "var(--peach)",
  "var(--mint)",
  "var(--lavender)",
  "var(--blue)",
  "var(--yellow)",
  "var(--coral)",
];

const difficultyColors = {
  Easy: { bg: "var(--mint)", color: "var(--mint-deep)" },
  Medium: { bg: "var(--yellow)", color: "var(--yellow-deep)" },
  Hard: { bg: "var(--coral)", color: "var(--color-error)" },
};

export default function ChallengeCard({ challenge, index = 0 }) {
  const accent = pastelAccents[index % pastelAccents.length];
  const diff = difficultyColors[challenge.difficulty];
  const date = challenge.period || formatPostDate(challenge.date);

  return (
    <motion.article
      className={styles.card}
      style={{ "--card-accent": accent }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <Link to={`/blog/${challenge.slug}`} className={styles.link}>
        <div className={styles.imageWrap}>
          {challenge.coverImage ? (
            <img
              src={challenge.coverImage}
              alt={challenge.title}
              className={styles.image}
              loading="lazy"
            />
          ) : <PostArt post={challenge} className={styles.image} />}
          {diff && (
            <span className={styles.difficulty} style={{ background: diff.bg, color: diff.color }}>
              {challenge.difficulty}
            </span>
          )}
          <span className={styles.timeLimit}>
            <Clock size={12} />
            {challenge.timeLimit}
          </span>
        </div>
        <div className={styles.content}>
          <div className={styles.meta}>
            <span className={styles.category}><BookOpen size={15} />{challenge.category}</span>
            <span className={styles.date}><Calendar size={15} />{date}</span>
          </div>
          <h3 className={styles.title}>{challenge.title}</h3>
          <p className={styles.excerpt}>{challenge.excerpt}</p>
          <div className={styles.footer}>
            <div className={styles.author}>
              {challenge.authorImage && (
                <img
                  src={challenge.authorImage}
                  alt={challenge.author}
                  className={styles.authorImage}
                />
              )}
              <span className={styles.authorName}>{challenge.author}</span>
            </div>
            <span className={styles.readMore}>
              {diff ? "Solve challenge" : "Read post"} <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
