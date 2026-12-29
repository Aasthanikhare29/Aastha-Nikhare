import styles from "./ProjectDrawings.module.css";

// Line drawings for the project page. They are decoration, so screen readers skip them all.
const round = (n) => Math.round(n * 10) / 10;
const point = (x, y, angle, distance) => [round(x + Math.cos(angle) * distance), round(y + Math.sin(angle) * distance)];

function Drawing({ width, height, className = "", children }) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={`${styles.drawing} ${className}`} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export function Flower({ x, y, r, petals = 6 }) {
  return (
    <g>
      {Array.from({ length: petals }, (_, i) => {
        const angle = (i / petals) * 360 + 12;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${angle})`}>
            <path className={styles.paper} d={`M0 0C${-r * .62} ${-r * .5} ${-r * .42} ${-r * 1.05} 0 ${-r}C${r * .42} ${-r * 1.05} ${r * .62} ${-r * .5} 0 0Z`} />
            <path d={`M0 ${-r * .38}V${-r * .66}`} />
          </g>
        );
      })}
      <circle className={styles.gold} cx={x} cy={y} r={r * .24} />
    </g>
  );
}

export function Leaf({ x, y, size, turn }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path className={styles.paper} d={`M0 0C${size * .3} ${-size * .42} ${size * .8} ${-size * .38} ${size} 0C${size * .75} ${size * .32} ${size * .3} ${size * .3} 0 0Z`} />
      <path d={`M0 0H${size * .72}`} />
    </g>
  );
}

export function Sparkle({ x, y, r }) {
  const q = r * .22;
  return <path className={styles.ink} d={`M${x} ${y - r}L${x + q} ${y - q}L${x + r} ${y}L${x + q} ${y + q}L${x} ${y + r}L${x - q} ${y + q}L${x - r} ${y}L${x - q} ${y - q}Z`} />;
}

/** The project's main screen on a hand-drawn monitor, in bloom. */
export function MonitorDrawing({ image, title }) {
  const sparkles = Array.from({ length: 23 }, (_, i) => {
    const [x, y] = point(230, 186, Math.PI * (1.02 + (i / 22) * .96), 174);
    return <Sparkle key={i} x={x} y={y} r={i % 3 ? 4 : 7} />;
  });

  return (
    <Drawing width={460} height={372} className={styles.monitor}>
      {sparkles}
      <path className={styles.paper} d="M198 290L190 330H270L262 290Z" />
      <path d="M160 332Q230 324 300 332" />
      <rect className={styles.paper} x="74" y="78" width="312" height="214" rx="10" />
      <rect className={styles.screen} x="85" y="89" width="290" height="181" rx="3" />
      {image
        ? <image href={image} x="86" y="90" width="288" height="179" preserveAspectRatio="xMidYMin slice" />
        : <text className={styles.code} x="230" y="188" fontSize="26">{`<${title.split(" ")[0]} />`}</text>}
      <circle cx="230" cy="281" r="3" />

      <Leaf x={352} y={70} size={46} turn={-58} />
      <Leaf x={398} y={118} size={42} turn={24} />
      <Leaf x={322} y={84} size={40} turn={-152} />
      <Flower x={386} y={84} r={33} />
      <Flower x={346} y={98} r={22} petals={5} />
      <Flower x={402} y={136} r={19} petals={5} />

      <path d="M44 350C100 338 150 352 206 344M416 350C360 338 310 352 254 344M96 343l-14-13M132 346l-10 13M364 343l14-13M328 346l10 13" />
      <Leaf x={206} y={344} size={26} turn={160} />
      <Leaf x={254} y={344} size={26} turn={20} />
      <Flower x={230} y={342} r={20} petals={5} />
    </Drawing>
  );
}

/** Watering a potted project with semicolons. */
export function PlantDrawing() {
  return (
    <Drawing width={400} height={350} className={styles.plant}>
      <path d="M20 326H384" />

      <g transform="rotate(24 100 104)">
        <path d="M54 84C14 74 14 146 56 134" />
        <path className={styles.paper} d="M58 70H142L150 146H50Z" />
        <path className={styles.paper} d="M147 122L204 78L212 88L149 140Z" />
        <path className={styles.paper} d="M198 68L222 96L214 102L190 74Z" />
        <path d="M58 70C74 44 126 44 142 70" />
        <text className={styles.code} x="100" y="116" fontSize="24">git</text>
      </g>
      <g className={styles.drops}>
        <text x="200" y="176">;</text>
        <text x="207" y="196">;</text>
        <text x="194" y="214">;</text>
        <text x="203" y="234">;</text>
      </g>

      <path d="M282 246C280 200 288 150 276 96M288 246C296 210 322 180 330 146M276 246C268 222 252 206 246 186" />
      <Leaf x={283} y={196} size={42} turn={-28} />
      <Leaf x={282} y={222} size={48} turn={196} />
      <Leaf x={296} y={226} size={54} turn={-8} />
      <Flower x={276} y={84} r={40} petals={9} />
      <Flower x={334} y={134} r={32} petals={8} />
      <Flower x={244} y={172} r={22} petals={6} />

      <path className={styles.paper} d="M232 244H336L322 326H246Z" />
      <path className={styles.paper} d="M224 236H344V256H224Z" />
      <text className={styles.code} x="284" y="300" fontSize="25">{"</>"}</text>
    </Drawing>
  );
}

/** A bulb whose filament is a pair of braces. */
export function BulbDrawing() {
  return (
    <Drawing width={120} height={120} className={styles.bulb}>
      <g transform="rotate(-14 60 60)">
        <path className={styles.paper} d="M47 80C46 68 34 62 34 46A26 26 0 0 1 86 46C86 62 74 68 73 80Z" />
        <path d="M47 86H73M49 92H71M54 98H66" />
        <text className={styles.code} x="60" y="56" fontSize="22">{"{}"}</text>
      </g>
      <path d="M10 44H22M18 14L28 23M52 2L54 14M92 10L85 20M100 40L112 36" />
    </Drawing>
  );
}

/** A desk to finish on: a notebook of code, a warm mug on some books, and a flower. */
export function DeskDrawing() {
  return (
    <Drawing width={300} height={150} className={styles.desk}>
      <path className={styles.paper} d="M14 126H138V149H14Q6 149 6 137.5T14 126Z" />
      <path d="M138 131H20M138 144H20M30 126V149" />
      <path className={styles.tint} d="M24 102H122Q130 102 130 114T122 126H24Z" />
      <text className={styles.code} x="74" y="118.5" fontSize="12">README.md</text>

      <path d="M84 76H92Q102 76 102 85T92 94H83" />
      <path className={styles.paper} d="M48 68H84V92Q84 102 74 102H58Q48 102 48 92Z" />
      <text className={styles.code} x="66" y="91" fontSize="15">{"{}"}</text>
      <path className={styles.steam} d="M58 59C53 52 63 48 58 40M73 59C68 52 78 48 73 40" />

      <path className={styles.paper} d="M164 24H236Q242 24 242 30V143Q242 149 236 149H164Z" />
      <path className={styles.tint} d="M162 18H226Q232 18 232 24V143Q232 149 226 149H162Q156 149 156 143V24Q156 18 162 18Z" />
      <path d="M218 18V149" />
      <path className={styles.ring} d="M150 34H164M150 50H164M150 66H164M150 82H164M150 98H164M150 114H164M150 130H164" />
      <path className={styles.paper} d="M172 38H210V100H172Z" />
      <g className={styles.lines}>
        <path d="M178 50H192" />
        <path data-tone="blue" d="M183 61H203" />
        <path data-tone="gold" d="M183 72H197" />
        <path data-tone="green" d="M183 83H201" />
        <path d="M178 93H185" />
      </g>

      <path d="M271 118C269 100 273 86 270 70" />
      <Leaf x={271} y={106} size={20} turn={-34} />
      <Leaf x={271} y={98} size={18} turn={212} />
      <Flower x={270} y={62} r={19} petals={7} />
      <path className={styles.paper} d="M256 118H286L282 149H260Z" />
      <path className={styles.paper} d="M253 112H289V121H253Z" />
    </Drawing>
  );
}

/** A rule with a scribbled pulse in the middle. */
export function Scribble({ tone }) {
  return (
    <div className={styles.rule} data-tone={tone} aria-hidden="true">
      <svg viewBox="0 0 76 64" focusable="false">
        <path d="M4 32C8 24 10 42 14 36S18 14 22 22S24 54 29 46S31 4 37 8S37 62 42 58S43 4 48 8S50 50 55 44S57 20 61 26S66 42 72 34" />
      </svg>
    </div>
  );
}
