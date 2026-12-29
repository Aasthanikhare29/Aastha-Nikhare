import { Flower, Leaf, Sparkle } from "../projects/ProjectDrawings";
import styles from "./PostArt.module.css";

// One line drawing per post, on a 400 by 250 page. Badges sit in the top corners, so keep those clear.

function Window({ x, y, w, h, children, className = styles.paper }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className={className} width={w} height={h} rx="5" />
      <path d={`M0 14H${w}`} />
      <path className={styles.dots} d="M8 7h.01M15 7h.01M22 7h.01" />
      {children}
    </g>
  );
}

/** Lines of text or code. Each row is x, y, width and an optional color. */
function Rows({ rows }) {
  return <g className={styles.rows}>{rows.map(([x, y, w, tone]) => <path key={`${x}-${y}`} data-tone={tone} d={`M${x} ${y}h${w}`} />)}</g>;
}

function Tick({ x, y, tone = "green", r = 11 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle className={styles[tone]} r={r} />
      <path d={`M${-r * .42} 0L${-r * .08} ${r * .36}L${r * .48} ${-r * .34}`} />
    </g>
  );
}

/** Two eyes and a smile. */
function Face({ x, y }) {
  return <path d={`M${x - 8} ${y}v3M${x + 8} ${y}v3M${x - 4} ${y + 7}q4 4 8 0`} />;
}

function Arrow({ d, head }) {
  return <><path d={d} /><path d={head} /></>;
}

const Ground = ({ y = 218 }) => <path d={`M34 ${y}H366`} />;

const scenes = {
  journey: ["lavender", (
    <>
      <path className={styles.dashed} d="M96 176C132 236 164 214 176 170S224 92 262 120" />
      <path className={styles.paper} d="M40 110L98 98L110 172L52 184Z" />
      <path d="M36 122h9M39 137h9M41 152h9M44 167h9" />
      <text x="78" y="147" fontSize="15">Java</text>
      <circle className={styles.gold} cx="128" cy="208" r="8" /><circle className={styles.blue} cx="172" cy="184" r="8" /><circle className={styles.green} cx="206" cy="124" r="8" />
      <path d="M206 116V84" /><path className={styles.lavender} d="M206 84L230 92L206 101Z" />
      <Window x={256} y={92} w={106} h={78}><text x="53" y="54" fontSize="28">₹</text></Window>
      <path className={styles.paper} d="M298 170h22l4 20h-30Z" /><path d="M280 191h58" />
      <Flower x={360} y={90} r={16} petals={5} />
      <Sparkle x={60} y={78} r={6} /><Sparkle x={150} y={104} r={5} /><Sparkle x={244} y={214} r={6} />
    </>
  )],
  pricing: ["gold", (
    <>
      <path className={styles.green} d="M24 218L92 112L126 160L152 128L206 218Z" />
      <path className={styles.paper} d="M92 112L112 141L98 136L88 146L76 137Z" />
      <path className={styles.lavender} d="M58 218L94 166L130 218Z" /><path className={styles.paper} d="M94 166V218L110 218Z" />
      <path className={styles.paper} d="M226 48H346V212l-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8Z" />
      <Rows rows={[[242, 72, 40], [318, 72, 14, "gold"], [242, 92, 52], [318, 92, 14, "gold"], [242, 112, 34], [318, 112, 14, "gold"], [242, 132, 46], [318, 132, 14, "gold"]]} />
      <path className={styles.dashed} d="M240 150H332" />
      <text x="258" y="182" fontSize="15">Total</text><text x="318" y="183" fontSize="19">₹</text>
      <circle className={styles.gold} cx="212" cy="84" r="13" /><circle className={styles.gold} cx="198" cy="92" r="13" />
      <Ground />
    </>
  )],
  professions: ["lavender", (
    <>
      <Window x={40} y={50} w={96} h={74}><path className={styles.blue} d="M24 28q12-6 24 2q12-8 24-2v30q-12-6-24 2q-12-8-24-2Z" /><path d="M48 30v30" /></Window>
      <Window x={152} y={50} w={96} h={74}><path className={styles.green} d="M42 26h12v10h10v12h-10v10h-12v-10h-10v-12h10Z" /></Window>
      <Window x={264} y={50} w={96} h={74}><path className={styles.gold} d="M26 32h10l5-7h14l5 7h10v28H26Z" /><circle className={styles.paper} cx="48" cy="45" r="8" /></Window>
      <Window x={40} y={140} w={96} h={74}><path className={styles.gold} d="M28 60L28 26L64 60Z" /><path d="M37 51V45L43 51Z" /></Window>
      <Window x={152} y={140} w={96} h={74}><path d="M40 58V30L62 25V52" /><ellipse className={styles.red} cx="35" cy="58" rx="6" ry="4.5" /><ellipse className={styles.red} cx="57" cy="53" rx="6" ry="4.5" /></Window>
      <Window x={264} y={140} w={96} h={74}><Flower x={48} y={44} r={19} petals={8} /></Window>
    </>
  )],
  editor: ["lavender", (
    <>
      <Window x={62} y={46} w={276} h={164}>
        <path d="M66 14V164" />
        <Rows rows={[[14, 32, 34], [14, 48, 26, "gold"], [14, 64, 38], [14, 80, 28, "blue"], [84, 34, 30], [120, 34, 56, "blue"], [98, 52, 74, "green"], [98, 70, 46, "gold"], [98, 88, 88], [84, 106, 22]]} />
        <path className={styles.goldLine} d="M112 100v13" />
      </Window>
      <path className={styles.lavender} d="M244 210V176a32 32 0 0 1 64 0v34Z" /><Face x={276} y={172} />
      <path d="M262 196l-8 0M290 196l8 0M276 144V130" /><circle className={styles.gold} cx="276" cy="126" r="5" />
      <Sparkle x={42} y={90} r={7} /><Sparkle x={360} y={104} r={8} /><Sparkle x={356} y={176} r={5} />
      <Ground y={210} />
    </>
  )],
  compare: ["blue", (
    <>
      <path d="M200 60V204M164 212h72M94 86L306 78" />
      <path className={styles.gold} d="M200 48l9 14h-18Z" />
      <path d="M94 86L62 150M94 86L126 150M306 78L274 142M306 78L338 142" />
      <path className={styles.lavender} d="M52 150H136Q130 176 94 176T52 150Z" /><path className={styles.green} d="M264 142H348Q342 168 306 168T264 142Z" />
      <rect className={styles.paper} x="70" y="106" width="48" height="44" rx="4" /><rect className={styles.paper} x="282" y="98" width="48" height="44" rx="4" />
      <Rows rows={[[78, 118, 24], [78, 130, 32, "gold"], [78, 141, 18], [290, 110, 32, "blue"], [290, 122, 22], [290, 133, 28, "green"]]} />
      <Tick x={118} y={106} r={9} /><Tick x={330} y={98} r={9} />
      <path className={styles.paper} d="M184 204h32v8h-32Z" />
    </>
  )],
  community: ["green", (
    <>
      <path className={styles.paper} d="M48 48H226q8 0 8 8V96q0 8-8 8H92L74 120V104H48q-8 0-8-8V56q0-8 8-8Z" />
      <circle className={styles.gold} cx="64" cy="76" r="12" /><Rows rows={[[88, 68, 116], [88, 84, 78, "blue"]]} />
      <path d="M66 128V148Q66 160 78 160H104M66 148V192Q66 204 78 204H140" />
      <rect className={styles.paper} x="106" y="136" width="134" height="42" rx="8" /><circle className={styles.lavender} cx="126" cy="157" r="10" /><Rows rows={[[146, 151, 74], [146, 163, 48, "green"]]} />
      <rect className={styles.paper} x="142" y="188" width="98" height="32" rx="8" /><circle className={styles.blue} cx="160" cy="204" r="8" /><Rows rows={[[178, 204, 44]]} />
      <rect className={styles.lavender} x="266" y="78" width="96" height="116" rx="7" />
      <path d="M298 132v-12a16 16 0 0 1 32 0v12" /><rect className={styles.gold} x="288" y="130" width="52" height="38" rx="5" /><path d="M314 145v9" />
      <Sparkle x={258} y={66} r={6} /><Sparkle x={374} y={68} r={5} />
    </>
  )],
  film: ["gold", (
    <>
      <path className={styles.lavender} d="M60 92L222 60L228 84L66 116Z" />
      <path d="M86 87L102 109M118 81L134 103M150 74L166 97M182 68L198 90" />
      <rect className={styles.paper} x="66" y="116" width="166" height="98" rx="4" />
      <circle className={styles.gold} cx="149" cy="165" r="27" /><path className={styles.paper} d="M141 151L163 165L141 179Z" />
      <circle className={styles.paper} cx="298" cy="134" r="50" /><circle className={styles.blue} cx="298" cy="106" r="12" /><circle className={styles.blue} cx="298" cy="162" r="12" /><circle className={styles.blue} cx="270" cy="134" r="12" /><circle className={styles.blue} cx="326" cy="134" r="12" /><circle cx="298" cy="134" r="5" />
      <path d="M298 184Q300 214 366 208M298 184Q286 224 366 218" /><path d="M322 208v11M340 209v10" />
      <Ground y={222} />
    </>
  )],
  company: ["blue", (
    <>
      <Window x={52} y={44} w={236} h={160}>
        <path d="M50 14V160" />
        <g transform="translate(14 26)"><rect className={styles.gold} width="22" height="13" rx="2" /><rect y="21" className={styles.blue} width="22" height="13" rx="2" /><rect y="42" className={styles.green} width="22" height="13" rx="2" /><rect y="63" className={styles.lavender} width="22" height="13" rx="2" /><rect y="84" className={styles.red} width="22" height="13" rx="2" /><rect y="105" className={styles.paper} width="22" height="13" rx="2" /></g>
        <path d="M68 84H222" /><path className={styles.lavender} d="M80 84V62h16v22ZM106 84V48h16v36ZM132 84V56h16v28ZM158 84V36h16v48ZM184 84V26h16v58Z" />
        <rect className={styles.paper} x="68" y="98" width="70" height="48" rx="4" /><rect className={styles.paper} x="150" y="98" width="70" height="48" rx="4" />
        <Rows rows={[[78, 112, 42], [78, 126, 28, "green"], [160, 112, 34, "gold"], [160, 126, 46]]} />
      </Window>
      <path className={styles.gold} d="M270 142H340L352 154V214H270Z" /><path className={styles.paper} d="M286 142H326V164H286Z" /><path d="M314 147v11" /><path className={styles.paper} d="M282 180H340V214H282Z" /><Rows rows={[[292, 192, 38], [292, 203, 26, "blue"]]} />
      <Sparkle x={330} y={86} r={8} /><Sparkle x={350} y={112} r={5} />
    </>
  )],
  careers: ["green", (
    <>
      <path className={styles.gold} d="M158 74H214L236 96V188H158Z" /><path className={styles.paper} d="M214 74V96H236Z" />
      <text x="196" y="146" fontSize="19">{"{ }"}</text>
      <path className={styles.dashed} d="M152 108H122M152 160H122M242 108H272M242 160H272" />
      <path d="M130 102l-8 6 8 6M130 154l-8 6 8 6M264 102l8 6-8 6M264 154l8 6-8 6" />
      <Window x={40} y={64} w={76} h={62}><Rows rows={[[10, 28, 52], [10, 40, 36, "blue"], [10, 51, 46]]} /></Window>
      <Window x={40} y={142} w={76} h={62}><rect className={styles.lavender} x="10" y="24" width="56" height="28" rx="3" /></Window>
      <Window x={278} y={64} w={76} h={62}><Rows rows={[[10, 28, 30, "gold"], [10, 40, 52], [10, 51, 40]]} /></Window>
      <rect className={styles.paper} x="282" y="142" width="62" height="70" rx="4" /><circle className={styles.blue} cx="300" cy="162" r="8" /><Rows rows={[[316, 158, 18], [316, 167, 12], [294, 184, 38, "green"], [294, 197, 28]]} />
      <path d="M340 134v22a7 7 0 0 0 14 0v-18a4.5 4.5 0 0 0-9 0v16" />
    </>
  )],
  payment: ["lavender", (
    <>
      <rect className={styles.paper} x="70" y="44" width="92" height="172" rx="13" /><path d="M106 53h20" />
      <text x="116" y="96" fontSize="25">₹</text><Rows rows={[[88, 114, 56], [96, 127, 40, "blue"]]} />
      <rect className={styles.gold} x="86" y="146" width="60" height="22" rx="4" /><path d="M104 157h24M122 152l6 5-6 5" />
      <path d="M106 206h20" />
      <Arrow d="M176 100Q212 78 246 96" head="M237 86l9 10-13 2" /><Arrow d="M246 164Q212 184 176 162" head="M187 173l-11-11 14-1" />
      <text x="211" y="78" fontSize="21">?</text><Tick x={211} y={194} />
      <rect className={styles.paper} x="256" y="70" width="86" height="34" rx="5" /><rect className={styles.paper} x="256" y="110" width="86" height="34" rx="5" /><rect className={styles.paper} x="256" y="150" width="86" height="34" rx="5" />
      <circle className={styles.green} cx="272" cy="87" r="5" /><circle className={styles.green} cx="272" cy="127" r="5" /><circle className={styles.gold} cx="272" cy="167" r="5" />
      <Rows rows={[[288, 87, 38], [288, 127, 38], [288, 167, 38]]} /><path d="M299 184v24M270 208h58" />
    </>
  )],
  trek: ["green", (
    <>
      <Window x={40} y={56} w={138} h={150}>
        <Rows rows={[[14, 30, 38], [14, 66, 30], [14, 102, 44]]} />
        <rect className={styles.tint} x="14" y="38" width="108" height="16" rx="3" /><rect className={styles.tint} x="14" y="74" width="108" height="16" rx="3" />
        <path d="M14 116h108" /><circle className={styles.gold} cx="78" cy="116" r="7" />
        <rect className={styles.gold} x="82" y="128" width="40" height="14" rx="3" />
      </Window>
      <Arrow d="M188 132H214" head="M206 125l8 7-8 7" />
      <Window x={224} y={56} w={138} h={150}>
        <path className={styles.blue} d="M1 15H137V96H1Z" /><circle className={styles.gold} cx="106" cy="36" r="10" />
        <path className={styles.green} d="M1 96L44 42L68 74L88 52L137 96Z" /><path className={styles.paper} d="M44 42L57 59L46 56L36 61L32 57Z" />
        <path className={styles.dashed} d="M20 95Q50 78 70 88T112 84" /><Rows rows={[[14, 112, 76], [14, 126, 108, "blue"], [14, 139, 58]]} />
      </Window>
      <g transform="translate(166 196) rotate(-42)"><path className={styles.gold} d="M0 -6H52V6H0Z" /><path className={styles.paper} d="M0 -6L-14 0L0 6Z" /><path d="M44 -6V6" /></g>
    </>
  )],
  coffee: ["gold", (
    <>
      <path className={styles.steam} d="M116 88C106 76 126 68 116 54M144 88C134 76 154 68 144 54" />
      <path d="M170 116H184Q206 116 206 138T182 160H168" /><path className={styles.paper} d="M88 100H172V172Q172 204 140 204H120Q88 204 88 172Z" /><path className={styles.gold} d="M88 100H172V118Q130 128 88 118Z" />
      <Face x={130} y={146} /><path d="M72 212H190" />
      <path className={styles.lavender} d="M246 148L222 130V182L246 166ZM322 148L346 130V182L322 166Z" /><path d="M236 150L226 144M236 164L226 170M332 150L342 144M332 164L342 170" />
      <rect className={styles.red} x="244" y="124" width="80" height="66" rx="20" /><Face x={284} y={148} />
      <path className={styles.red} d="M213 82c-6-10-20-2-13 8l13 13l13-13c7-10-7-18-13-8Z" />
      <Ground y={212} /><Sparkle x={262} y={90} r={7} /><Sparkle x={318} y={96} r={5} /><Sparkle x={64} y={108} r={6} />
    </>
  )],
  system: ["blue", (
    <>
      <rect className={styles.gold} x="44" y="164" width="70" height="44" rx="4" /><rect className={styles.lavender} x="120" y="164" width="104" height="44" rx="4" />
      <rect className={styles.green} x="44" y="114" width="104" height="44" rx="4" /><rect className={styles.blue} x="154" y="114" width="70" height="44" rx="4" />
      <rect className={styles.paper} x="84" y="64" width="102" height="44" rx="4" />
      <Rows rows={[[56, 180, 34], [56, 193, 22], [134, 180, 62], [134, 193, 44], [58, 130, 72], [58, 143, 50], [168, 136, 40], [98, 80, 54], [98, 93, 72]]} />
      <Window x={250} y={88} w={104} h={120}><rect className={styles.paper} x="10" y="24" width="84" height="22" rx="3" /><rect className={styles.green} x="10" y="52" width="50" height="22" rx="3" /><rect className={styles.blue} x="66" y="52" width="28" height="22" rx="3" /><rect className={styles.gold} x="10" y="80" width="28" height="28" rx="3" /><rect className={styles.lavender} x="44" y="80" width="50" height="28" rx="3" /></Window>
      <path className={styles.lavender} d="M302 44L350 62L302 80L254 62Z" /><path className={styles.lavender} d="M278 72V88Q302 100 326 88V72L302 80Z" /><path d="M350 62V88" /><circle className={styles.gold} cx="350" cy="92" r="4" />
      <Ground y={208} />
    </>
  )],
  themes: ["lavender", (
    <>
      <rect className={styles.light} x="142" y="42" width="116" height="176" rx="15" />
      <path className={styles.dark} d="M200 42h43a15 15 0 0 1 15 15v146a15 15 0 0 1-15 15h-43Z" />
      <circle className={styles.gold} cx="171" cy="86" r="11" /><path className={styles.onLight} d="M171 67v4M171 101v4M152 86h4M186 86h4M158 73l3 3M181 96l3 3M158 99l3-3M181 76l3-3" />
      <path className={styles.moon} d="M233 74a13 13 0 1 0 9 20a12 12 0 0 1-9-20Z" />
      <g className={styles.rows}><path data-tone="ink" d="M156 126h32M156 142h22M156 158h28" /><path data-tone="cream" d="M212 126h32M212 142h22M212 158h28" /></g>
      <rect className={styles.gold} x="154" y="178" width="92" height="20" rx="4" />
      <Arrow d="M132 130H72" head="M84 121l-12 9 12 9" /><Arrow d="M268 130H328" head="M316 121l12 9-12 9" />
      <path d="M60 104V156M340 104V156" />
      <Leaf x={92} y={210} size={34} turn={-40} /><Leaf x={92} y={210} size={28} turn={-130} /><Sparkle x={306} y={78} r={7} /><Sparkle x={324} y={196} r={5} /><Sparkle x={92} y={80} r={5} />
    </>
  )],
  debounce: ["gold", (
    <>
      <path d="M44 172H356" /><path d="M66 172V122M84 172V122M100 172V122M122 172V122M138 172V122" /><circle className={styles.red} cx="66" cy="114" r="8" /><circle className={styles.red} cx="84" cy="114" r="8" /><circle className={styles.red} cx="100" cy="114" r="8" /><circle className={styles.red} cx="122" cy="114" r="8" /><circle className={styles.red} cx="138" cy="114" r="8" />
      <path className={styles.dashed} d="M150 192H286" /><path d="M150 186v12M286 186v12" />
      <circle className={styles.paper} cx="218" cy="110" r="34" /><path d="M218 88V110L234 120M210 68h16M218 68v8" />
      <path d="M298 172V100" /><Tick x={298} y={84} r={18} /><Sparkle x={332} y={66} r={6} />
    </>
  )],
  list: ["blue", (
    <>
      <rect className={styles.paper} x="128" y="40" width="144" height="180" rx="12" />
      <g><rect className={styles.tint} x="142" y="56" width="116" height="32" rx="4" /><rect className={styles.tint} x="142" y="96" width="116" height="32" rx="4" /><rect className={styles.tint} x="142" y="136" width="116" height="32" rx="4" /></g>
      <circle className={styles.gold} cx="158" cy="72" r="8" /><circle className={styles.green} cx="158" cy="112" r="8" /><circle className={styles.lavender} cx="158" cy="152" r="8" /><Rows rows={[[176, 72, 64], [176, 112, 48], [176, 152, 58]]} />
      <path className={styles.goldLine} d="M212 184a14 14 0 1 1-12-4" />
      <Arrow d="M304 74V178" head="M294 167l10 11 10-11" /><Sparkle x={92} y={98} r={7} /><Sparkle x={82} y={164} r={5} />
    </>
  )],
  accordion: ["green", (
    <>
      <rect className={styles.paper} x="88" y="52" width="224" height="30" rx="4" /><rect className={styles.paper} x="88" y="90" width="224" height="78" rx="4" /><path className={styles.lavender} d="M92 90H308q4 0 4 4V120H88V94q0-4 4-4Z" /><rect className={styles.paper} x="88" y="176" width="224" height="30" rx="4" />
      <path d="M288 64l7 7 7-7M288 108l7-7 7 7M288 188l7 7 7-7" /><Rows rows={[[104, 67, 90], [104, 105, 116], [104, 136, 178, "green"], [104, 152, 130, "blue"], [104, 191, 76]]} />
    </>
  )],
  promise: ["lavender", (
    <>
      <path d="M96 72H168Q214 72 226 116M96 128H222M96 184H168Q214 184 226 140" /><path d="M212 119l12 9-12 9" />
      <circle className={styles.gold} cx="78" cy="72" r="18" /><circle className={styles.blue} cx="78" cy="128" r="18" /><circle className={styles.green} cx="78" cy="184" r="18" />
      <text x="78" y="78" fontSize="16">1</text><text x="78" y="134" fontSize="16">2</text><text x="78" y="190" fontSize="16">3</text>
      <rect className={styles.paper} x="234" y="98" width="122" height="60" rx="6" /><text x="295" y="135" fontSize="21">[1,2,3]</text><Tick x={354} y={98} />
    </>
  )],
  modal: ["blue", (
    <>
      <Window x={56} y={48} w={288} h={166} className={styles.tint}><Rows rows={[[18, 34, 80], [18, 50, 120], [18, 142, 96], [190, 34, 70], [206, 142, 58]]} /></Window>
      <rect className={styles.paper} x="122" y="86" width="156" height="98" rx="6" /><path d="M258 98l8 8M266 98l-8 8" /><Rows rows={[[138, 106, 70], [138, 124, 112, "blue"], [138, 138, 84, "blue"]]} />
      <rect className={styles.gold} x="210" y="154" width="54" height="18" rx="3" /><path className={styles.goldLine} d="M204 148H270V178H204Z" /><rect className={styles.paper} x="146" y="154" width="50" height="18" rx="3" />
    </>
  )],
  scroll: ["gold", (
    <>
      <g className={styles.faint}><path d="M130 44H270M130 60H270M130 200H270M130 216H270" /></g>
      <rect className={styles.paper} x="104" y="74" width="192" height="112" rx="6" />
      <rect className={styles.lavender} x="118" y="86" width="150" height="24" rx="3" /><rect className={styles.blue} x="118" y="118" width="150" height="24" rx="3" /><rect className={styles.green} x="118" y="150" width="150" height="24" rx="3" />
      <path d="M282 86V174" /><path className={styles.goldLine} d="M282 112V128" />
      <Arrow d="M328 178V82" head="M319 92l9-10 9 10" /><text x="62" y="136" fontSize="19">100k</text>
    </>
  )],
};

// Posts written in the admin have no drawing of their own, so they borrow one that suits.
const byCategory = { css: "themes", javascript: "promise", react: "system", payments: "payment", performance: "scroll", "ui design": "compare" };

/** A drawing for a post. It is decoration, because the title is always beside it. */
export default function PostArt({ post, className = "" }) {
  const name = scenes[post.art] ? post.art : byCategory[post.category?.toLowerCase()] ?? "editor";
  const [tone, scene] = scenes[name];
  return (
    <svg viewBox="0 0 400 250" className={`${styles.art} ${className}`} data-tone={tone} data-art={name}
      aria-hidden="true" focusable="false">
      {scene}
    </svg>
  );
}
