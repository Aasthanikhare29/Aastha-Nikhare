/* oxlint-disable react/only-export-components -- The control factory exports React components. */
// Controls stay plain so they read at a glance: one main stroke, one accent stroke.
function control({ main, accent }) {
  return function Control({ size = 24, width = size, height = size, className, style, "aria-hidden": hidden = true }) {
    return (
      <svg width={width} height={height} viewBox="0 0 24 24" className={className} style={style}
        aria-hidden={hidden} focusable="false" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {accent && <path d={accent} stroke="var(--control-accent)" />}
        {main && <path d={main} stroke="var(--control-main)" />}
      </svg>
    );
  };
}

const circle = "M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19Z";

export const ArrowRight = control({ main: "M13 5L20 12L13 19", accent: "M3 12H18" });
export const ArrowLeft = control({ main: "M11 5L4 12L11 19", accent: "M21 12H6" });
export const ArrowUp = control({ main: "M5 11L12 4L19 11", accent: "M12 21V6" });
export const ArrowDown = control({ main: "M5 13L12 20L19 13", accent: "M12 3V18" });
export const ArrowUpRight = control({ main: "M8 5H19V16", accent: "M5 19L17 7" });
export const ChevronRight = control({ main: "M8 4L16 12L8 20" });
export const ChevronLeft = control({ main: "M16 4L8 12L16 20" });
export const ChevronDown = control({ main: "M4 8L12 16L20 8" });
export const Menu = control({ main: "M4 6H20M4 18H20", accent: "M4 12H14" });
export const X = control({ main: "M5 5L19 19M19 5L5 19" });
export const Check = control({ main: "M4 13L9.5 18.5L20 6" });
export const CircleCheck = control({ main: circle, accent: "M7.5 12.5L10.8 15.8L16.5 9" });
export const AlertCircle = control({ main: circle, accent: "M12 7V13M12 17V17.01" });
export const AlertTriangle = control({ main: "M12 3L22 20H2Z", accent: "M12 9V13M12 16.500V16.51" });
export const Info = control({ main: circle, accent: "M12 11.500V17M12 7V7.01" });
export const Download = control({ main: "M7 10L12 15L17 10M4 20H20", accent: "M12 3V14" });
export const ExternalLink = control({ main: "M10 5H4V20H19V14", accent: "M11 13L20 4M14 4H20V10" });
export const Reply = control({ main: "M9 5L3 11L9 17", accent: "M4 11H14Q21 11 21 19" });
export const RotateCcw = control({ main: "M5 7A9 9 0 1 1 3 14", accent: "M4 2V8H10" });
export const Hand = control({
  main: "M7 13V6.500A1.7 1.7 0 0 1 10.4 6.500V4.500A1.7 1.7 0 0 1 13.8 4.500V6A1.7 1.7 0 0 1 17.2 6V13Q17.2 21 11.5 21Q8 21 6 17L3.5 13.500Q4 11 7 13",
  accent: "M20 3L21.5 1.800M21 7H23",
});
