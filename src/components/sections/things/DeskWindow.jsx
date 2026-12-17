import { useEffect, useRef } from "react";
import { animate, motion, useDragControls, useInView, useMotionValue } from "framer-motion";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import styles from "../ThingsILove.module.css";

// On wide screens each toy is a window that can be dragged, raised and minimized.
// On small screens the windows become a plain stack, and the title bar does nothing.
export default function DeskWindow({ app, order, z, open, front, tidyCount, deskRef, onRaise, onMinimize, children }) {
  const { id, Icon, title, skill, note } = app;
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const controls = useDragControls();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    if (!tidyCount) return;
    const move = { type: "spring", stiffness: 260, damping: 26, duration: reduced ? 0 : undefined };
    const moves = reduced ? [x.set(0), y.set(0)] : [animate(x, 0, move), animate(y, 0, move)];
    return () => moves.forEach((item) => item?.stop());
  }, [tidyCount, reduced, x, y]);

  return (
    <motion.article
      ref={ref}
      className={styles.window}
      data-app={id}
      data-seen={seen}
      data-open={open}
      data-front={front}
      inert={!open}
      aria-labelledby={`toy-${id}`}
      style={{ x, y, zIndex: z, "--order": order }}
      drag
      dragListener={false}
      dragControls={controls}
      dragConstraints={deskRef}
      dragElastic={0.06}
      dragMomentum={false}
      onPointerDownCapture={onRaise}
      onFocusCapture={onRaise}
    >
      <header
        className={styles.titleBar}
        onPointerDown={(event) => {
          if (event.target.closest("button")) return;
          if (getComputedStyle(ref.current).position === "absolute") controls.start(event);
        }}
      >
        <span className={styles.toyIcon} aria-hidden="true"><Icon size={14} /></span>
        <h3 id={`toy-${id}`}>{title}</h3>
        <button type="button" className={styles.minimize} aria-label={`Minimize ${title}`} onClick={onMinimize}>
          <span aria-hidden="true" />
        </button>
      </header>
      <div className={styles.windowBody}>
        <p className={styles.blurb}>{note} <span className={styles.skill}>{skill}</span></p>
        {children}
      </div>
    </motion.article>
  );
}
