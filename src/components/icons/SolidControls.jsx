function control({ fill, shape, detail, rotation = 0 }) {
  return function SolidControl({ size = 24, width = size, height = size, className, style, "aria-hidden": hidden = true }) {
    return (
      <svg width={width} height={height} viewBox="0 0 24 24" className={className} style={style}
        aria-hidden={hidden} focusable="false">
        <g transform={rotation ? `rotate(${rotation} 12 12)` : undefined}>
          <path d={shape} fill={fill} stroke="var(--palette-icon-ink)" strokeWidth="1.7" strokeLinejoin="round" />
          {detail && <path d={detail} fill="var(--palette-icon-ink)" />}
        </g>
      </svg>
    );
  };
}

const cyan = "var(--palette-icon-cyan)";
const yellow = "var(--palette-icon-sun)";
const green = "var(--palette-icon-green)";
const coral = "var(--palette-icon-coral)";
const paper = "var(--palette-icon-paper)";
const arrow = "M2.5 9H13V4L22 12 13 20V15H2.5Z";
const chevron = "M7 3.5 16 12 7 20.5 4 17 10 12 4 7Z";
const round = "M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Z";
const exclamation = "M10.7 6.5h2.6l-.4 7h-1.8Zm0 9h2.6v2.5h-2.6Z";

export const ArrowRight = control({ fill: cyan, shape: arrow });
export const ArrowLeft = control({ fill: cyan, shape: arrow, rotation: 180 });
export const ArrowDown = control({ fill: cyan, shape: arrow, rotation: 90 });
export const ArrowUpRight = control({ fill: cyan, shape: arrow, rotation: -45 });
export const ChevronRight = control({ fill: paper, shape: chevron });
export const ChevronLeft = control({ fill: paper, shape: chevron, rotation: 180 });
export const ChevronDown = control({ fill: paper, shape: chevron, rotation: 90 });
export const AlertCircle = control({ fill: coral, shape: round, detail: exclamation });
export const AlertTriangle = control({ fill: yellow, shape: "M12 2 22 21H2Z", detail: "M10.8 9h2.4l-.4 5h-1.6Zm0 6.5h2.4v2.4h-2.4Z" });
export const Info = control({ fill: cyan, shape: round, detail: "M10.6 6h2.8v2.7h-2.8Zm0 4.3h2.8V18h-2.8Z" });
export const Check = control({ fill: green, shape: "m3 12 3-3 4 4 8-8 3 3-11 12Z" });
export const Clock = control({ fill: yellow, shape: round, detail: "M11 5.5h2v6l3.7 2.3-1.1 1.8-4.6-2.8Z" });
export const Download = control({ fill: cyan, shape: "M9.5 2h5v8H19l-7 6-7-6h4.5ZM3 16h3v3h12v-3h3v6H3Z" });
export const ExternalLink = control({ fill: cyan, shape: "M13 2h9v9h-3V7L11 15 9 13l8-8h-4ZM3 5h7v3H6v11h11v-5h3v8H3Z" });
export const Hand = control({ fill: yellow, shape: "M6 12V6a1.4 1.4 0 0 1 2.8 0v4-7a1.4 1.4 0 0 1 2.8 0v7-6a1.4 1.4 0 0 1 2.8 0v6-4a1.4 1.4 0 0 1 2.8 0v7l1.5-1.5c1.5-1.4 3.4.5 2 2l-4 5.2V22H9v-3l-5.5-5.6c-1.2-1.6.5-3 1.8-1.9Z" });
export const Menu = control({ fill: paper, shape: "M3 4h18v3H3Zm0 6.5h18v3H3ZM3 17h18v3H3Z" });
export const Reply = control({ fill: cyan, shape: "M10 3 2 11l8 8v-5h4c4 0 6 2 8 6v-4a7 7 0 0 0-7-7h-5Z" });
export const X = control({ fill: coral, shape: "m5 2 7 7 7-7 3 3-7 7 7 7-3 3-7-7-7 7-3-3 7-7-7-7Z" });
export const Terminal = control({ fill: green, shape: "M3 3h18v18H3Z", detail: "m6 7 5 5-5 5-1.5-1.5L8 12 4.5 8.5Zm6 7h6v2h-6Z" });
export const MousePointerClick = control({ fill: yellow, shape: "M4 2v16l4-4 3 7 3-1.5-3-7h6Z", detail: "M19 3h2v2h-2Zm1 4h2v2h-2Z" });
export const RotateCcw = control({ fill: green, shape: "M7 5a8.5 8.5 0 1 1-3 11l3-1.5A5 5 0 1 0 10 8l3 3H3V1Z" });

export const Sun = control({
  fill: yellow,
  shape: "M12 1 15 5 20 4 19 9 23 12 19 15 20 20 15 19 12 23 9 19 4 20 5 15 1 12 5 9 4 4 9 5Z",
  detail: "M12 7a5 5 0 1 1 0 10 5 5 0 1 1 0-10Zm0 1.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 1 0 0-6.8Z",
});
export const Moon = control({
  fill: "var(--palette-icon-moon)",
  shape: "M11 2A10 10 0 1 0 22 14 8 8 0 0 1 11 2ZM18 2 19.2 5.8 23 7 19.2 8.2 18 12 16.8 8.2 13 7 16.8 5.8Z",
});
