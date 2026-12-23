import { useEffect, useRef, useState } from "react";
import characters from "./characters";
import "./Character.css";

const REACTION_MS = 1350;
const EYE_TRAVEL = 2.6;

const isReduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

/**
 * One of the little characters. From 40px up it has arms and legs, rests, watches
 * the pointer and reacts. It reacts to the nearest link, button or
 * [data-character-host], or to itself. Smaller ones are still.
 * `greet` plays the reaction on arrival; a number waits that many milliseconds first.
 */
export default function Character({
  name, size = 24, width = size, height = size, live = typeof size !== "number" || size >= 40,
  greet = false, className = "", style, "aria-hidden": hidden = true,
}) {
  const { html, box } = characters[name];
  const ref = useRef(null);
  const [reacting, setReacting] = useState(greet === true && live);

  useEffect(() => {
    if (!live || typeof greet !== "number") return undefined;
    const timer = setTimeout(() => setReacting(true), greet);
    return () => clearTimeout(timer);
  }, [greet, live]);

  useEffect(() => {
    if (!reacting) return undefined;
    const timer = setTimeout(() => setReacting(false), REACTION_MS);
    return () => clearTimeout(timer);
  }, [reacting]);

  useEffect(() => {
    if (!live) return undefined;
    const svg = ref.current;
    const host = svg.closest("a, button, [data-character-host]") ?? svg;
    const react = () => setReacting(true);
    const events = ["pointerenter", "click", "focusin"];
    events.forEach((event) => host.addEventListener(event, react));
    return () => events.forEach((event) => host.removeEventListener(event, react));
  }, [live]);

  useEffect(() => {
    if (!live || isReduced()) return undefined;
    const eyes = ref.current.querySelectorAll(".look");
    let frame = 0;
    function watch({ clientX, clientY }) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = ref.current.getBoundingClientRect();
        const x = clientX - rect.x - rect.width / 2;
        const y = clientY - rect.y - rect.height / 2;
        const distance = Math.hypot(x, y) || 1;
        const reach = (Math.min(1, distance / 90) * EYE_TRAVEL) / distance;
        eyes.forEach((eye) => { eye.style.transform = `translate(${x * reach}px, ${y * reach}px)`; });
      });
    }
    window.addEventListener("pointermove", watch, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", watch);
    };
  }, [live, name]);

  return (
    <svg ref={ref} width={width} height={height} viewBox={live ? "0 0 96 92" : box}
      className={`character ${className}`.trim()} style={style} aria-hidden={hidden} focusable="false"
      data-character={name} data-live={live || undefined} data-reacting={(live && reacting) || undefined}
      data-tiny={(!live && size < 20) || undefined}
      dangerouslySetInnerHTML={html} />
  );
}
