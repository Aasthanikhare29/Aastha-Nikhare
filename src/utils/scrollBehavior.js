/** The behavior for scripted scrolling: no animation when the visitor asked for reduced motion. */
export function scrollBehavior() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
}
