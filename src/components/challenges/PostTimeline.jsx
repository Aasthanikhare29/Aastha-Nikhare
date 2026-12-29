import { Link } from "react-router-dom";
import { PostHeading } from "./PostSections";
import styles from "./PostTimeline.module.css";

const formatter = (options) => new Intl.DateTimeFormat("en", { ...options, timeZone: "UTC" });
const monthOf = formatter({ month: "long", year: "numeric" });
const dayOf = formatter({ month: "short", day: "numeric" });
const format = (formatDate, date) => (Number.isNaN(Date.parse(date)) ? "" : formatDate.format(Date.parse(date)));

/** The posts written around this one, in order, grouped by month. */
export default function PostTimeline({ posts, current }) {
  if (posts.length < 2) return null;

  const months = [];
  for (const post of posts) {
    const name = format(monthOf, post.date) || "No date";
    if (months.at(-1)?.name !== name) months.push({ name, posts: [] });
    months.at(-1).posts.push(post);
  }

  return (
    <nav className={styles.timeline} aria-labelledby="post-timeline">
      <PostHeading id="post-timeline" text="Post timeline" />
      <div className={styles.months} style={{ "--posts": posts.length }}>
        {months.map(({ name, posts: inMonth }) => (
          <section key={name} style={{ "--span": inMonth.length }}>
            <h3>{name}</h3>
            <ul>
              {inMonth.map((post) => {
                const here = post.slug === current;
                const card = (
                  <>
                    <span className={styles.category}>{post.category}</span>
                    <span className={styles.title}>{post.title}</span>
                    {here && <span className={styles.here}>You&apos;re reading this</span>}
                  </>
                );
                return (
                  <li key={post.slug} data-here={here || undefined}>
                    <time dateTime={post.date || undefined}>{format(dayOf, post.date)}</time>
                    {here
                      ? <div className={styles.card} aria-current="page">{card}</div>
                      : <Link className={styles.card} to={`/blog/${post.slug}`}>{card}</Link>}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </nav>
  );
}
