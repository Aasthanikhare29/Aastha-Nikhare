import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { flushSync } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "../icons/GeometricIcons";
import lightLogo from "../../assets/images/an-light.png";
import darkLogo from "../../assets/images/an-dark.png";
import { workspaceFiles } from "./workspaceFiles";
import styles from "./Navbar.module.css";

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
    // During a rewind the live page must keep the incoming colors until the mask closes.
    if (swipe.current?.rewinding) return;
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(root).getPropertyValue("--canvas").trim();
  }, [root, theme]);

  function toggle(event) {
    root.dataset.themeSaved = "true";
    const running = swipe.current;
    const animate = document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (animate && running?.mask?.playState === "running") {
      running.rewinding = !running.rewinding;
      running.mask.reverse();
      setTheme(next);
    } else if (animate) {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.style.setProperty("--reveal-origin", x + "px " + y + "px");
      root.style.setProperty("--reveal-radius", Math.ceil(radius) + "px");
      root.dataset.themeSwipe = next;
      const current = { rewinding: false };
      swipe.current = current;
      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(next));
      });
      transition.ready.then(() => {
        current.mask = document.getAnimations().find(a => a.animationName === "theme-reveal");
        current.mask?.finished.then(() => {
          if (current.rewinding && swipe.current === current) {
            root.dataset.theme = theme;
            const meta = document.querySelector('meta[name="theme-color"]');
            if (meta) meta.content = getComputedStyle(root).getPropertyValue("--canvas").trim();
          }
        }, () => {});
      }, () => {});
      transition.finished.finally(() => {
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
      <span data-theme-sky={theme} className={styles.sky} aria-hidden="true">
        <svg viewBox="0 0 44 44" className={styles.night}>
          <path fill="currentColor" d="M10 9l.7 2.3L13 12l-2.3.7L10 15l-.7-2.3L7 12l2.3-.7ZM33 16l.6 2 2 .6-2 .6-.6 2-.6-2-2-.6 2-.6Z" />
          <circle cx="12" cy="32" r=".7" fill="currentColor" />
          <circle cx="28" cy="7" r=".7" fill="currentColor" />
          <circle cx="37" cy="28" r=".6" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 44 44" className={styles.moon}>
          <path fill="currentColor" d="M25 12a10.5 10.5 0 1 0 7 15A10 10 0 0 1 25 12Z" />
        </svg>
        <svg viewBox="0 0 44 44" className={styles.sun} stroke="currentColor"
          strokeWidth="2.5" strokeLinecap="round" fill="none">
          <circle cx="22" cy="22" r="5.5" />
          <path d="M22 9v3m0 20v3M9 22h3m20 0h3M13 13l2 2m14 14 2 2M13 31l2-2m14-14 2-2" />
        </svg>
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
