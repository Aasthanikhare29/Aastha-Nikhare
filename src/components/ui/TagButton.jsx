import "./TagButton.css";

/**
 * The site's button. Primary buttons read as a code tag: <Send message />.
 * On hover, focus or press, a highlight steps across like selected text.
 */
export default function TagButton({
  as: Component = "button",
  tone = "primary",
  className = "",
  children,
  ...rest
}) {
  const face = tone === "primary" ? (
    <>
      <span className="tag-button__bracket" aria-hidden="true">&lt;</span>
      <span className="tag-button__label">{children}</span>
      <span className="tag-button__bracket" aria-hidden="true">/&gt;</span>
    </>
  ) : <span className="tag-button__label">{children}</span>;

  return (
    <Component
      {...(Component === "button" ? { type: "button" } : null)}
      {...rest}
      className={`tag-button ${className}`.trim()}
      data-tone={tone}
    >
      {face}
      {/* The same label in selected colors, uncovered by the highlight. */}
      <span className="tag-button__selected" aria-hidden="true">{face}</span>
    </Component>
  );
}
