import { headingId } from "../../utils/headingId";
import { scrollBehavior } from "../../utils/scrollBehavior";
import PostArt from "./PostArt";
import styles from "./PostDevices.module.css";

/** The post open on a laptop: its cover if it has one, or else its drawing. */
export function Laptop({ post }) {
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.laptop}>
        <div className={styles.lid}>
          <div className={styles.screen}>
            {post.coverImage ? <img src={post.coverImage} alt="" /> : <PostArt post={post} />}
          </div>
        </div>
        <div className={styles.base}>
          <div className={styles.keys} />
          <div className={styles.trackpad} />
        </div>
      </div>
      <div className={styles.shadow} />
    </div>
  );
}

/** The post's contents, on a phone. */
export function Phone({ items }) {
  function jump(event, id) {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    window.history.replaceState(window.history.state, "", `#${id}`);
    target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  }

  return (
    <nav className={styles.phone} aria-label="On this page">
      <div className={styles.phoneScreen}>
        <p>On this page</p>
        <ul>
          {items.map((title) => {
            const id = headingId(title);
            return <li key={id}><a href={`#${id}`} onClick={(e) => jump(e, id)}>{title.replace(/[`*]/g, "")}</a></li>;
          })}
        </ul>
      </div>
    </nav>
  );
}
