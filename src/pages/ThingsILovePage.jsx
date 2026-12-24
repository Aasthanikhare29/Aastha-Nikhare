import { useEffect, useLayoutEffect, useRef, useState } from "react";
import paletteImage from "../assets/images/interests/palette.webp";
import layoutsImage from "../assets/images/interests/layouts.webp";
import figmaImage from "../assets/images/interests/figma.webp";
import puzzleImage from "../assets/images/interests/puzzle.webp";
import debuggingImage from "../assets/images/interests/debugging.webp";
import inspirationImage from "../assets/images/interests/inspiration.webp";
import coffeeImage from "../assets/images/interests/coffee.webp";
import readingImage from "../assets/images/interests/reading.webp";
import teamworkImage from "../assets/images/interests/teamwork.webp";
import styles from "./ThingsILovePage.module.css";

const groups = [
  {
    title: "Making",
    interests: [
      { image: paletteImage, motion: "sweep", glyph: "✦", origin: ["67%", "37%"], text: "Designing colorful interfaces", desc: "I find joy in crafting vibrant, user-friendly UIs that feel alive." },
      { image: layoutsImage, motion: "sweep", glyph: "✧", origin: ["68%", "33%"], text: "Building responsive layouts", desc: "There's something satisfying about making designs work on every screen." },
      { image: figmaImage, motion: "lift", glyph: "✦", origin: ["66%", "35%"], text: "Organizing ideas in Figma", desc: "Turning scattered ideas into structured, visual plans is my happy place." },
    ],
  },
  {
    title: "Figuring things out",
    interests: [
      { image: puzzleImage, motion: "pop", glyph: "✧", origin: ["52%", "43%"], text: "Learning new frontend techniques", desc: "Always exploring fresh approaches and tools to level up my craft." },
      { image: debuggingImage, motion: "sweep", glyph: "✦", origin: ["41%", "36%"], text: "Solving UI bugs", desc: "Debugging pixel-perfect issues is oddly therapeutic once solved." },
      { image: inspirationImage, motion: "pop", glyph: "✧", origin: ["56%", "34%"], text: "Exploring beautiful websites", desc: "I love stumbling upon well-crafted sites that inspire my next project." },
    ],
  },
  {
    title: "Away from the canvas",
    interests: [
      { image: coffeeImage, motion: "lift", glyph: "♪", origin: ["68%", "42%"], text: "Coffee and creative playlists", desc: "The perfect duo for long design and coding sessions." },
      { image: readingImage, motion: "lift", glyph: "❋", origin: ["68%", "38%"], text: "Reading design articles", desc: "Staying updated with trends and insights fuels my creativity." },
      { image: teamworkImage, motion: "pop", glyph: "✦", origin: ["52%", "49%"], text: "Collaborating with teams", desc: "Great products come from great teamwork and shared vision." },
    ],
  },
];

function IllustratedInterest({ interest, preview = false }) {
  const [play, setPlay] = useState(0);
  const { image, motion, glyph, origin, text, desc } = interest;

  return (
    <li className={styles.interest}>
      <button
        type="button"
        className={styles.illustration}
        aria-label={`Animate illustration for ${text}`}
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const { left, top } = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty("--light-x", `${event.clientX - left}px`);
          event.currentTarget.style.setProperty("--light-y", `${event.clientY - top}px`);
        }}
        onClick={() => setPlay((count) => count + 1)}
      >
        <span key={play} className={styles.scene} data-motion={play ? motion : undefined}>
          <img src={image} alt="" width="416" height="416" loading={preview ? "eager" : "lazy"} />
          {play > 0 && (
            <span className={styles.effect} style={{ "--x": origin[0], "--y": origin[1] }} aria-hidden="true">
              {glyph}
            </span>
          )}
        </span>
        <span className={styles.play} aria-hidden="true">▷</span>
      </button>
      <div className={styles.caption}>
        <h3>{text}</h3>
        <p>{desc}</p>
      </div>
    </li>
  );
}

function BookCover() {
  return (
    <span className={styles.coverDesign}>
      <span className={styles.coverArt}><img src={paletteImage} alt="" width="416" height="416" /></span>
      <span className={styles.coverTitle}>A Few Things<br />That Make Me Happy</span>
      <span className={styles.coverAction}>Open book <span aria-hidden="true">↗</span></span>
    </span>
  );
}

function BookSpread({ page, preview = false }) {
  const { title, interests } = groups[page];

  return (
    <section className={styles.group} data-page={page} aria-labelledby={preview ? undefined : "hobby-book-spread"}>
      <h2 id={preview ? undefined : "hobby-book-spread"}>{title}</h2>
      <ul className={styles.interests} role="list">
        {interests.map((interest) => <IllustratedInterest key={interest.text} interest={interest} preview={preview} />)}
      </ul>
    </section>
  );
}

const paperStrips = Array.from({ length: 10 }, (_, index) => index);

function CurvedLeaf({ page, next, direction, onFinish }) {
  const leafRef = useRef(null);
  const backward = direction === "backward";

  useLayoutEffect(() => {
    const leaf = leafRef.current;
    const width = leaf.getBoundingClientRect().width / paperStrips.length;
    const sign = backward ? -1 : 1;
    const frames = paperStrips.map(() => []);

    // Each strip starts at the previous strip’s edge, so the sheet can bend without stretching.
    for (let frame = 0; frame <= 32; frame += 1) {
      const progress = frame / 32;
      const eased = (1 - Math.cos(Math.PI * progress)) / 2;
      const curl = Math.PI * Math.min(eased, 1 - eased) * 0.82;
      let x = 0;
      let z = 0;

      paperStrips.forEach((index) => {
        const angle = Math.PI * eased + curl * (index / (paperStrips.length - 1) - 0.35);
        const shift = sign * (x - index * width);
        frames[index].push({ transform: `translate3d(${shift}px, 0, ${z}px) rotateY(${-sign * angle}rad)` });
        x += width * Math.cos(angle);
        z += width * Math.sin(angle);
      });
    }

    const animations = Array.from(leaf.children, (strip, index) => strip.animate(frames[index], {
      duration: 850,
      fill: "forwards",
    }));
    Promise.all(animations.map((animation) => animation.finished)).then(onFinish, () => {});
    return () => animations.forEach((animation) => animation.cancel());
  }, [backward, onFinish]);

  return (
    <div ref={leafRef} className={styles.turningLeaf} style={{ "--strip-count": paperStrips.length }}>
      {paperStrips.map((index) => {
        const frontIndex = backward ? paperStrips.length - 1 - index : index;
        const backIndex = paperStrips.length - 1 - frontIndex;

        return (
          <div key={index} className={styles.paperStrip} style={{ "--strip-position": `${index / paperStrips.length * 100}%` }}>
            <div className={styles.leafFront}>
              <div className={styles.leafCanvas} style={{ left: `${-frontIndex * 100}%` }}><BookSpread page={page} preview /></div>
            </div>
            <div className={styles.leafBack}>
              <div className={styles.leafCanvas} style={{ left: `${-backIndex * 100}%` }}><BookSpread page={next} preview /></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function HobbyBook() {
  const [page, setPage] = useState(null);
  const [turn, setTurn] = useState(null);
  const coverRef = useRef(null);
  const closeRef = useRef(null);
  const hasOpened = useRef(false);
  const isOpen = page !== null;

  useEffect(() => {
    if (isOpen) {
      hasOpened.current = true;
      closeRef.current?.focus();
    } else if (hasOpened.current) {
      coverRef.current?.focus();
    }
  }, [isOpen]);

  function turnPage(offset) {
    const next = page + offset;
    if (turn || next < 0 || next >= groups.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPage(next);
      return;
    }
    setTurn({ next, direction: offset < 0 ? "backward" : "forward" });
  }

  function finishTurn() {
    setPage(turn.next);
    setTurn(null);
  }

  if (!isOpen) {
    return (
      <button ref={coverRef} type="button" className={styles.closedCover}
        aria-label="Open A few things that make me happy" onClick={() => setPage(0)}>
        <BookCover />
      </button>
    );
  }

  return (
    <div className={styles.openBook}>
      <div className={styles.openingCover} aria-hidden="true">
        <div className={styles.coverFront}><BookCover /></div>
        <div className={styles.coverLining} />
      </div>
      <div className={styles.binding}>
        <nav className={styles.bookControls} aria-label="Sketchbook pages">
          <button ref={closeRef} type="button" onClick={() => { setTurn(null); setPage(null); }}>Close book</button>
          <div className={styles.pageTurns}>
            <button type="button" aria-label="Previous page" aria-disabled={!!turn || page === 0} onClick={() => turnPage(-1)}>←</button>
            <span role="status" aria-label={`Page ${page + 1} of ${groups.length}: ${groups[page].title}`}>{page + 1} / {groups.length}</span>
            <button type="button" aria-label="Next page" aria-disabled={!!turn || page === groups.length - 1} onClick={() => turnPage(1)}>→</button>
          </div>
        </nav>
        <div className={styles.leaves} data-turn={turn?.direction}>
          <div inert={!!turn}><BookSpread key={page} page={page} /></div>
          {turn && (
            <div inert aria-hidden="true" className={styles.turnVisuals}>
              <div className={styles.revealed}><BookSpread page={turn.next} preview /></div>
              <CurvedLeaf page={page} next={turn.next} direction={turn.direction} onFinish={finishTurn} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ThingsILovePage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className="visually-hidden">A few things that make me happy</h1>
        <HobbyBook />
      </div>
    </div>
  );
}
