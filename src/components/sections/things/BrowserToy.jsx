import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { browserSize, clamp } from "./desk";
import styles from "../ThingsILove.module.css";

const MIN = 36;
const MAX = 100;

// The page inside reflows with container queries, so it reacts to this frame,
// not to the real viewport.
export default function BrowserToy() {
  const [percent, setPercent] = useState(MAX);
  const [pixels, setPixels] = useState(null);
  const trackRef = useRef(null);
  const viewportRef = useRef(null);
  const demoRef = useRef(null);
  const seen = useInView(trackRef, { once: true, amount: 0.6 });

  // Show what the handle does once, then leave it to the visitor.
  useEffect(() => {
    if (!seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    demoRef.current = animate(0, 1, {
      duration: 3.4,
      delay: 0.9,
      ease: "easeInOut",
      onUpdate: (t) => setPercent(Math.round(MAX - (MAX - MIN) * Math.sin(Math.PI * t))),
    });
    return () => demoRef.current.stop();
  }, [seen]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const observer = new ResizeObserver(([entry]) => setPixels(Math.round(entry.contentRect.width)));
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  function dragTo(clientX) {
    demoRef.current?.stop();
    const { left, width } = trackRef.current.getBoundingClientRect();
    if (width) setPercent(clamp(Math.round(((clientX - left) / width) * 100), MIN, MAX));
  }

  function onKeyDown(event) {
    const step = event.shiftKey ? 10 : 4;
    const next = {
      ArrowLeft: percent - step, ArrowDown: percent - step,
      ArrowRight: percent + step, ArrowUp: percent + step,
      Home: MIN, End: MAX, PageDown: percent - 20, PageUp: percent + 20,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    event.stopPropagation();
    demoRef.current?.stop();
    setPercent(clamp(next, MIN, MAX));
  }

  const size = browserSize(pixels);
  const label = pixels ? `${pixels}px, ${size} layout` : `${percent}% width`;

  return (
    <div className={styles.browserToy}>
      <div ref={trackRef} className={styles.browserTrack}>
        <div className={styles.browser} style={{ width: `${percent}%` }}>
          <div className={styles.browserBar} aria-hidden="true">
            <span /><span /><span />
            <span className={styles.browserUrl}>{pixels ?? "–"}px · {size}</span>
          </div>
          <div ref={viewportRef} className={styles.browserViewport} aria-hidden="true">
            <div className={styles.mockPage} data-size={size}>
              <span className={styles.mockNav}><i /><b /><b /><b /></span>
              <span className={styles.mockHero}><i /><b /></span>
              <span className={styles.mockCards}><i /><i /><i /></span>
            </div>
          </div>
          <span
            className={styles.browserHandle}
            role="slider"
            tabIndex={0}
            aria-label="Browser width"
            aria-valuemin={MIN}
            aria-valuemax={MAX}
            aria-valuenow={percent}
            aria-valuetext={label}
            onKeyDown={onKeyDown}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture?.(event.pointerId);
              dragTo(event.clientX);
            }}
            onPointerMove={(event) => {
              if (event.currentTarget.hasPointerCapture?.(event.pointerId)) dragTo(event.clientX);
            }}
          />
        </div>
      </div>
      <p className={styles.toyReadout} aria-hidden="true">Drag the edge: {label}</p>
    </div>
  );
}
