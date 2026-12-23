export function createBrandTile(Logo, fill) {
  return function BrandTile({ size = 24, width = size, height = size, className, style, "aria-hidden": hidden = true }) {
    return (
      <svg width={width} height={height} viewBox="0 0 24 24" className={className} style={style}
        aria-hidden={hidden} focusable="false">
        <rect x="1.5" y="1.5" width="21" height="21" rx="5.5" fill={fill} stroke="var(--palette-icon-ink)" strokeWidth="1.7" />
        <g transform="translate(5.5 5.5)">
          <Logo size={13} style={{ color: "var(--palette-icon-ink)" }} />
        </g>
      </svg>
    );
  };
}
