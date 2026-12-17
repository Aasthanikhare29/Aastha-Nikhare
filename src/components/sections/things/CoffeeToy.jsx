import { useEffect, useState } from "react";
import { PLAYLIST_URL, clamp, formatTime, playlist } from "./desk";
import styles from "../ThingsILove.module.css";

// Fill level follows how far the visitor has scrolled through the section.
function useScrollFill(targetRef) {
  const [fill, setFill] = useState(0.2);

  useEffect(() => {
    let frame = 0;
    function measure() {
      frame = 0;
      const target = targetRef.current;
      if (!target) return;
      const { top, height } = target.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      setFill(clamp((viewport - top) / (viewport + height), 0.08, 1));
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [targetRef]);

  return fill;
}

function Mug({ fill }) {
  const drop = Math.round((1 - fill) * 52);
  return (
    <svg className={styles.mug} viewBox="0 0 120 100" aria-hidden="true" data-full={fill > 0.92}>
      <defs>
        <clipPath id="desk-mug-inside"><path d="M22 22h60v48a14 14 0 0 1-14 14H36a14 14 0 0 1-14-14Z" /></clipPath>
      </defs>
      <g className={styles.steam}><path d="M42 16c-5-6 5-8 0-14" /><path d="M54 16c-5-6 5-8 0-14" /><path d="M66 16c-5-6 5-8 0-14" /></g>
      <g clipPath="url(#desk-mug-inside)">
        <g className={styles.coffeeLevel} style={{ transform: `translateY(${drop}px)` }}>
          <rect className={styles.coffee} x="18" y="26" width="70" height="80" />
          <path className={styles.crema} d="M18 26q8 -4 17 0t17 0t17 0t17 0v5H18Z" />
        </g>
      </g>
      <path className={styles.mugBody} d="M22 22h60v48a14 14 0 0 1-14 14H36a14 14 0 0 1-14-14Z" />
      <path className={styles.mugBody} d="M82 34h8a12 12 0 0 1 0 24h-8" />
    </svg>
  );
}

export default function CoffeeToy({ sectionRef }) {
  const fill = useScrollFill(sectionRef);
  const [track, setTrack] = useState(0);
  const [playing, setPlaying] = useState(false);
  const current = playlist[track];
  const skip = (offset) => setTrack((index) => (index + offset + playlist.length) % playlist.length);

  return (
    <div className={styles.coffeeToy}>
      <div className={styles.mugWrap}>
        <Mug fill={fill} />
        <p className={styles.toyReadout}>{Math.round(fill * 100)}% full. Keep scrolling.</p>
      </div>
      <div className={styles.player} data-playing={playing}>
        <span className={styles.deck} aria-hidden="true">
          <span key={track} className={styles.vinyl} />
          <span className={styles.tunes}><i>♪</i><i>♫</i><i>♪</i></span>
        </span>
        <div className={styles.trackInfo}>
          <small>Now coding to</small>
          <strong aria-live="polite">{current.title}</strong>
          <span className={styles.progress} aria-hidden="true">
            <span key={track} style={{ "--length": `${current.length}s` }} onAnimationEnd={() => skip(1)} />
          </span>
          <small aria-hidden="true">{formatTime(current.length)}</small>
        </div>
        <div className={styles.controls}>
          <button type="button" aria-label="Previous track" onClick={() => skip(-1)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3h2v10H3zM13 3v10L6 8z" /></svg>
          </button>
          <button type="button" aria-label={playing ? "Pause" : "Play"} aria-pressed={playing} onClick={() => setPlaying((value) => !value)}>
            {playing
              ? <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" /></svg>
              : <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11L13 8z" /></svg>}
          </button>
          <button type="button" aria-label="Next track" onClick={() => skip(1)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M11 3h2v10h-2zM3 3v10l7-5z" /></svg>
          </button>
          <span className={styles.eq} aria-hidden="true"><i /><i /><i /><i /></span>
        </div>
        {PLAYLIST_URL && (
          <a className={styles.textButton} href={PLAYLIST_URL} target="_blank" rel="noreferrer">Open playlist</a>
        )}
      </div>
    </div>
  );
}
