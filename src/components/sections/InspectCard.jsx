import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Portrait from "../common/Portrait";
import TagButton from "../ui/TagButton";
import styles from "./InspectCard.module.css";

const type = ["font", "size", "weight", "color"];
const layers = [
  { id: "card", label: "Card", specs: ["box", "padding", "gap", "radius", "fill"] },
  { id: "portrait", label: "Portrait", specs: ["box", "radius", "fill"] },
  { id: "name", label: "Name", specs: ["box", ...type] },
  { id: "role", label: "Role", specs: ["box", ...type] },
  { id: "facts", label: "Facts", specs: ["box", "gap", "size", "color"] },
  { id: "button", label: "Button", specs: ["box", "padding", "radius", "fill", "color"] },
];

function toHex(color) {
  const parts = color.match(/[\d.]+/g);
  if (!color.startsWith("rgb") || !parts) return color;
  return "#" + parts.slice(0, 3).map(part => Math.round(part).toString(16).padStart(2, "0")).join("");
}

// Every value comes from the rendered element, so the panel always matches the card.
function measure(element, specs) {
  const css = getComputedStyle(element);
  const read = {
    box: () => ["size", `${Math.round(element.offsetWidth)} × ${Math.round(element.offsetHeight)}`],
    padding: () => ["padding", css.padding],
    gap: () => ["gap", css.rowGap],
    radius: () => ["border-radius", css.borderRadius],
    fill: () => ["background", toHex(css.backgroundColor), true],
    font: () => ["font-family", css.fontFamily.split(",")[0].replaceAll('"', "")],
    size: () => ["font-size", css.fontSize],
    weight: () => ["font-weight", css.fontWeight],
    color: () => ["color", toHex(css.color), true],
  };
  return specs.map(spec => read[spec]());
}

export default function InspectCard({ profile }) {
  const frameRef = useRef(null);
  const [selected, setSelected] = useState("card");
  const [details, setDetails] = useState({ rows: [], rect: null });

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const element = frame.querySelector(`[data-layer="${selected}"]`);
    const { specs } = layers.find(({ id }) => id === selected);

    function update() {
      const outer = frame.getBoundingClientRect();
      const inner = element.getBoundingClientRect();
      setDetails({
        rows: measure(element, specs),
        rect: { left: inner.left - outer.left, top: inner.top - outer.top, width: inner.width, height: inner.height },
      });
    }

    update();
    const size = new ResizeObserver(update);
    size.observe(frame);
    size.observe(element);
    const theme = new MutationObserver(update);
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => {
      size.disconnect();
      theme.disconnect();
    };
  }, [selected]);

  function pick(event) {
    const layer = event.target.closest("[data-layer]")?.dataset.layer;
    if (layer) setSelected(layer);
  }

  const name = profile.fullName || "Aastha Nikhare";

  return (
    <div className={styles.inspector} role="group" aria-label="Profile card with design specs">
      <div className={styles.canvas} ref={frameRef} onPointerOver={pick} onClick={pick}>
        <div className={styles.card} data-layer="card">
          <Portrait className={styles.portrait} src={profile.profileImage} name={name} data-layer="portrait" />
          <h3 className={styles.name} data-layer="name">{name}</h3>
          <p className={styles.role} data-layer="role">{profile.professionalTitle || "UI and Frontend Developer"}</p>
          <ul className={styles.facts} data-layer="facts">
            <li>Based in {profile.location || "Nagpur, India"}</li>
            <li>B.Tech Computer Science</li>
            <li>{profile.funFacts?.[0] || "Powered by curiosity and creativity"}</li>
          </ul>
          <TagButton as={Link} className={styles.button} to="/contact" data-layer="button">Say hello</TagButton>
        </div>
        {details.rect && <span className={styles.outline} style={details.rect} aria-hidden="true" />}
      </div>

      <div className={styles.panel}>
        <div className={styles.layers} role="group" aria-label="Layers">
          {layers.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={selected === id} onClick={() => setSelected(id)}>
              {label}
            </button>
          ))}
        </div>
        <dl className={styles.specs}>
          {details.rows.map(([property, value, swatch]) => (
            <div key={property}>
              <dt>{property}</dt>
              <dd>
                {swatch && <i style={{ background: value }} aria-hidden="true" />}
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
