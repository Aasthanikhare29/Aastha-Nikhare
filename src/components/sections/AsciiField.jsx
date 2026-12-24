import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";
import { alphabet } from "./heroAlphabet";

export default function AsciiField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const glyphs = alphabet.map(path => new Path2D(path));
    const hero = canvas.parentElement;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let width, height, cols, rows, density, frame, visible = false;
    let previous = 0, lastInput = -Infinity;
    const trail = [];

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const scale = Math.min(devicePixelRatio, 2);
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.scale(scale, scale);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 1.8;
      cols = Math.ceil(width / 10);
      rows = Math.ceil(height / 15);
      density = new Float32Array(cols * rows);
      trail.length = 0;
      lastInput = -Infinity;
    }

    function wander(t) {
      return [width * (.5 + .34 * Math.sin(t * 1.45)),
        height * (.52 + .32 * Math.sin(t * 2.17 + .85))];
    }

    function move(event) {
      if (motion.matches) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const now = performance.now();
      const last = trail.at(-1);
      if (last && now - lastInput < 120) {
        const steps = Math.ceil(Math.hypot(x - last.x, y - last.y) / 18);
        for (let i = 1; i < steps; i++) {
          trail.push({ x: last.x + (x - last.x) * i / steps, y: last.y + (y - last.y) * i / steps, now });
        }
      }
      if (!last || now - last.now > 24 || Math.hypot(last.x - x, last.y - y) > 5) {
        trail.push({ x, y, now });
      }
      lastInput = now;
    }

    function draw(now) {
      frame = requestAnimationFrame(draw);
      if (now - previous < 32) return;
      previous = now;
      if (now - lastInput > 1300) {
        for (let age = trail.length ? 0 : 1800; age >= 0; age -= 40) {
          const [x, y] = wander((now - age) / 1000);
          trail.push({ x, y, now: now - age });
        }
      }
      while (trail.length && (now - trail[0].now > 1900 || trail.length > 180)) trail.shift();
      density.fill(0);
      // Spread the trail into a grid and curl older samples away from the pointer.
      for (const point of trail) {
        const age = (now - point.now) / 1900;
        const cx = point.x + age * 76 * Math.sin(point.y / 70 + now / 650);
        const cy = point.y + age * 60 * Math.cos(point.x / 80 + now / 780);
        const radius = Math.min(width * .16, 96) * (.65 + age);
        for (let j = Math.max(0, Math.floor((cy - radius) / 15)); j < rows && j * 15 < cy + radius; j++) {
          for (let i = Math.max(0, Math.floor((cx - radius) / 10)); i < cols && i * 10 < cx + radius; i++) {
            const distance = ((i * 10 - cx) ** 2 + (j * 15 - cy) ** 2) / radius ** 2;
            const k = j * cols + i;
            density[k] = Math.max(density[k], (1 - distance) * (1 - age));
          }
        }
      }
      ctx.clearRect(0, 0, width, height);
      const palette = getComputedStyle(canvas);
      const ink = palette.getPropertyValue("--lavender-deep");
      const violet = palette.getPropertyValue("--violet");
      for (let k = 0; k < density.length; k++) {
        // Keep a stable, sparse pattern as the trail moves.
        if (density[k] < .04 || ((Math.imul(k, 0x9e3779b1) >>> 16) % 5) < 2) continue;
        const level = density[k] * (.8 + .2 * Math.sin(k * 72.1 + now / 330));
        ctx.strokeStyle = level > .48 ? ink : violet;
        ctx.globalAlpha = .76 * Math.sqrt(level);
        const index = (k * 17 + Math.floor(k / cols) * 7 + Math.floor(level * 5)) % glyphs.length;
        ctx.save();
        ctx.translate(k % cols * 10 - 2.7, Math.floor(k / cols) * 15 - 3.6);
        ctx.scale(.45, .45);
        ctx.stroke(glyphs[index]);
        ctx.restore();
      }
    }

    function sync() {
      cancelAnimationFrame(frame);
      resize();
      if (visible && !motion.matches) frame = requestAnimationFrame(draw);
    }
    const size = new ResizeObserver(resize);
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    size.observe(canvas);
    viewport.observe(canvas);
    motion.addEventListener("change", sync);
    hero.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      viewport.disconnect();
      motion.removeEventListener("change", sync);
      hero.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className={styles.field} aria-hidden="true" />;
}
