import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { flushSync } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "../icons/GeometricIcons";
import lightLogo from "../../assets/images/an-light.png";
import darkLogo from "../../assets/images/an-dark.png";
import { workspaceFiles } from "./workspaceFiles";
import styles from "./Navbar.module.css";

const LINES = 14;
const CARET = 14;
// In milliseconds. Kept here because the build rewrites times in the stylesheet, such as 900ms to .9s.
const CHANGE_TIME = 900;
// Just past the far edge, so the cursor color never shows around the page.
const EDGE = "calc(100% + 2px)";

/** Where the change has got to: `line` lines are done, and the next is done up to `x`. */
function changeFrames() {
  const incoming = [];
  const outgoing = [];
  const add = (line, x, offset) => {
    const top = `${(line / LINES) * 100}%`;
    const bottom = `${((line + 1) / LINES) * 100}%`;
    // The gap between the two shapes is the cursor. The old page runs 1px under the new one to hide the seam.
    const under = (y) => `calc(${y} - 1px)`;
    const after = `calc(${x} + ${CARET}px)`;
    incoming.push({ offset, clipPath: `polygon(-2px -2px, ${EDGE} -2px, ${EDGE} ${top}, ${x} ${top}, ${x} ${bottom}, -2px ${bottom})` });
    outgoing.push({ offset, clipPath: `polygon(${after} ${under(top)}, ${EDGE} ${under(top)}, ${EDGE} ${EDGE}, -2px ${EDGE}, -2px ${under(bottom)}, ${after} ${under(bottom)})` });
  };
  for (let line = 0; line < LINES; line++) {
    add(line, "0%", line / LINES);
    add(line, "100%", (line + 1) / LINES);
  }
  return { incoming, outgoing };
}

/** Rewrites the page in its new colors line by line, the way a selection moves through text. */
function playChange(root) {
  const { incoming, outgoing } = changeFrames();
  const play = (frames, layer) => root.animate(frames, {
    duration: CHANGE_TIME, fill: "both", pseudoElement: `::view-transition-${layer}(root)`,
  });
  return [play(incoming, "new"), play(outgoing, "old")];
}

// Pixel icons on a 9 by 9 grid. Each run is x, y, width.
const pixels = (runs) => runs.map(([x, y, width]) => `M${x} ${y}h${width}v1h-${width}z`).join("");
const MOON = pixels([[3, 0, 2], [2, 1, 2], [1, 2, 3], [1, 3, 3], [1, 4, 3], [1, 5, 4], [7, 5, 1], [2, 6, 6], [3, 7, 4]]);
const SUN = pixels([[4, 0, 1], [1, 1, 1], [7, 1, 1], [3, 2, 3], [2, 3, 5], [0, 4, 1], [2, 4, 5], [8, 4, 1], [2, 5, 5], [3, 6, 3], [1, 7, 1], [7, 7, 1], [4, 8, 1]]);

function ThemeSwitch() {
  const root = document.documentElement;
  const [theme, setTheme] = useState(() => root.dataset.theme || "dark");
  const swipe = useRef(null);
  const next = theme === "dark" ? "light" : "dark";

  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: light)");
    function sync() {
      if (!root.dataset.themeSaved) setTheme(system.matches ? "light" : "dark");
    }
    sync();
    system.addEventListener("change", sync);
    return () => system.removeEventListener("change", sync);
  }, [root]);

  useLayoutEffect(() => {
    // During a rewind the live page must keep the incoming colors until the change is undone.
    if (swipe.current?.rewinding) return;
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(root).getPropertyValue("--canvas").trim();
  }, [root, theme]);

  function toggle() {
    const running = swipe.current;
    // The last click hasn't shown yet, which can take a moment on a slow device.
    if (running && !running.layers) return;
    root.dataset.themeSaved = "true";
    const animate = document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (animate && running?.layers?.[0].playState === "running") {
      running.rewinding = !running.rewinding;
      running.layers.forEach((layer) => layer.reverse());
      setTheme(next);
    } else if (animate) {
      root.dataset.themeSwipe = next;
      const current = { rewinding: false };
      swipe.current = current;
      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(next));
      });
      transition.ready.then(() => {
        current.layers = playChange(root);
        current.layers[0].finished.then(() => {
          if (current.rewinding && swipe.current === current) {
            root.dataset.theme = theme;
            const meta = document.querySelector('meta[name="theme-color"]');
            if (meta) meta.content = getComputedStyle(root).getPropertyValue("--canvas").trim();
          }
        }, () => {});
      }, () => {});
      transition.finished.finally(() => {
        current.layers?.forEach((layer) => layer.cancel());
        if (swipe.current !== current) return;
        swipe.current = null;
        delete root.dataset.themeSwipe;
      });
    } else {
      setTheme(next);
    }
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // The switch still works when storage is unavailable.
    }
  }

  return (
    <button type="button" className={styles.themeSwitch} onClick={toggle}
      aria-label={`Switch to ${next} mode`}>
      <span data-theme-switch={theme} className={styles.track} aria-hidden="true">
        <span className={styles.block} />
        <svg viewBox="0 0 9 9"><path d={MOON} /></svg>
        <svg viewBox="0 0 9 9"><path d={SUN} /></svg>
      </span>
    </button>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const location = useLocation();

  // Close mobile menu on navigation
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (!isOpen) return;
    const desktop = window.matchMedia("(width > 900px)");
    const close = () => setIsOpen(false);
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const links = (
    <div className={styles.navLinks}>
      {workspaceFiles.map(({ path, name }) => {
        const folder = name.endsWith("/");
        const [base, extension] = folder ? [name] : name.split(".");
        const active = location.pathname === path || location.pathname.startsWith(path + "/");
        return (
          <Link key={path} to={path} aria-current={active ? "page" : undefined}
            onClick={() => setIsOpen(false)}>
            <span className={styles.marker} data-kind={folder ? "folder" : extension} aria-hidden="true" />
            {base}{extension && <span className={styles.extension}>.{extension}</span>}
          </Link>
        );
      })}
    </div>
  );

  return (
    <nav className={styles.navbar} aria-label="Main navigation">
      <div className={styles.navInner}>
        <Link to="/" aria-label="Go to home">
          <img src={lightLogo} alt="Aastha Nikhare" className={styles.logoImg} />
          <img src={darkLogo} alt="Aastha Nikhare" className={styles.logoImg} />
        </Link>
        {links}
        <ThemeSwitch />
        <button className={styles.hamburger} onClick={() => setIsOpen(true)}
          aria-label="Open menu" aria-expanded={isOpen}>
          <HiMenu size={26} />
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div className={styles.mobileMenu}
            onClick={(event) => {
              if (event.target === event.currentTarget) setIsOpen(false);
            }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className={styles.mobileMenuInner}
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ duration: 0.22 }}>
              <button className={styles.hamburger} onClick={() => setIsOpen(false)} aria-label="Close menu">
                <HiX size={26} />
              </button>
              {links}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
