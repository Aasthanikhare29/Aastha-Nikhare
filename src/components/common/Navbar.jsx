import { useState, useEffect, useLayoutEffect } from "react";
import { flushSync } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "../icons/GeometricIcons";
import { Sun, Moon } from "../icons/SolidControls";
import lightLogo from "../../assets/images/an-light.png";
import darkLogo from "../../assets/images/an-dark.png";
import { workspaceFiles } from "./workspaceFiles";
import styles from "./Navbar.module.css";

function ThemeSwitch() {
  const root = document.documentElement;
  const [theme, setTheme] = useState(() => root.dataset.theme || "dark");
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
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(root).getPropertyValue("--canvas").trim();
  }, [root, theme]);

  function toggle(event) {
    root.dataset.themeSaved = "true";
    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const rect = event.currentTarget.getBoundingClientRect();
      root.style.setProperty("--theme-x", (rect.left + rect.width / 2) + "px");
      root.style.setProperty("--theme-y", (rect.top + rect.height / 2) + "px");
      root.dataset.themeSwipe = next;
      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(next));
      });
      transition.finished.finally(() => {
        if (root.dataset.themeSwipe === next) delete root.dataset.themeSwipe;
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
      {next === "light" ? <Sun size={28} /> : <Moon size={28} />}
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
