import { useEffect, useRef, useState } from "react";
import { useLang } from "./i18n";
import "./EvidenceStack.css";

/*
 * Screenshot deck for the project pages (adapted from Documents/stack-scroll-main).
 * The section pins while you scroll: the cards rise into a stack, then each top card
 * flies up and off, revealing the next screenshot. No GSAP or Lenis: one sticky stage
 * and a scroll handler that sets each card's transform.
 * Narrow screens and reduced motion get a plain list of captioned screenshots instead.
 * Every screenshot opens full size in a new tab, so visitors can inspect the evidence.
 */

const COPY = {
  hint: { en: "Keep scrolling to flip through", km: "បន្តរំកិល ដើម្បីមើលរូបបន្ទាប់" },
  open: { en: "Open full size", km: "បើកទំហំពេញ" },
};

const PEEK = 34; // px each card below the top one peeks out
const SCALE_STEP = 0.045;
const MAX_DEPTH = 4; // cards deeper than this are hidden
const RISE = 1; // timeline units for the opening rise
const HOLD = 0.35; // pause after the rise and at the end
const UNIT = 0.62; // one timeline unit = this much of the viewport height in scroll
const MIN_WIDTH = 760;

const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (t) => Math.min(1, Math.max(0, t));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

function pose(depth) {
  const d = Math.min(depth, MAX_DEPTH);
  return { y: d * PEEK, scale: 1 - d * SCALE_STEP };
}

export default function EvidenceStack({ shots, title, note }) {
  const { tr, num } = useLang();
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const [deck, setDeck] = useState(false);
  const [current, setCurrent] = useState(0);
  const n = shots.length;
  const total = RISE + HOLD + (n - 1) + HOLD;

  // deck on wide screens without reduced motion; list otherwise
  useEffect(() => {
    const wide = window.matchMedia(`(min-width: ${MIN_WIDTH}px)`);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const decide = () => setDeck(wide.matches && !reduce.matches);
    decide();
    wide.addEventListener("change", decide);
    reduce.addEventListener("change", decide);
    return () => {
      wide.removeEventListener("change", decide);
      reduce.removeEventListener("change", decide);
    };
  }, []);

  useEffect(() => {
    if (!deck) return;
    const section = sectionRef.current;
    let raf = 0;

    function update() {
      raf = 0;
      const vh = window.innerHeight;
      const span = section.offsetHeight - vh;
      const p = span > 0 ? clamp01(-section.getBoundingClientRect().top / span) : 0;
      const T = p * total;
      const rise = easeOut(clamp01(T / RISE));
      const f = Math.min(n - 1, Math.max(0, T - RISE - HOLD)); // flip progress 0..n-1
      const top = Math.floor(f);
      const frac = f - top;
      const showing = Math.min(n - 1, Math.round(f)); // the card the counter names

      cardsRef.current.forEach((card, j) => {
        if (!card) return;
        let y;
        let scale;
        let rot = 0;
        let depth;
        if (j < top) {
          y = -1.15 * vh;
          scale = 0.94;
          rot = -25;
          depth = -1;
        } else if (j === top && top < n - 1) {
          const from = pose(0);
          y = lerp(from.y, -1.15 * vh, frac);
          scale = lerp(from.scale, 0.94, frac);
          rot = -25 * frac;
          depth = 0;
        } else {
          // waiting in the stack: slide up one place while the card above flies off
          const d = j - top;
          const a = pose(d);
          const b = pose(Math.max(0, d - 1));
          y = lerp(a.y, b.y, frac);
          scale = lerp(a.scale, b.scale, frac);
          depth = d - frac;
        }
        // opening rise: cards start low and settle into the stack
        if (rise < 1) {
          const start = 0.72 * vh + j * PEEK;
          y = lerp(start, y, rise);
          scale = lerp(scale * 0.9, scale, rise);
        }
        card.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        card.style.opacity = depth > MAX_DEPTH ? "0" : "1";
        card.style.setProperty("--depth", Math.max(0, depth).toFixed(3));
        card.classList.toggle("is-top", j === showing);
      });

      setCurrent((c) => (c === showing ? c : showing));
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [deck, n, total]);

  const figure = (s, i) => (
    <figure className="hp-ev-figure">
      <a className="hp-ev-media" href={s.src} target="_blank" rel="noreferrer" title={tr(COPY.open)}>
        <img src={s.src} alt={tr(s.caption)} width={s.width} height={s.height} loading={i < 2 ? "eager" : "lazy"} />
      </a>
      <figcaption className="hp-ev-caption">{tr(s.caption)}</figcaption>
    </figure>
  );

  if (!deck) {
    return (
      <section className="hp-ev-list" aria-label={tr(title)}>
        <h2 className="hp-ev-title">{tr(title)}</h2>
        <ol className="hp-ev-items">
          {shots.map((s, i) => (
            <li key={s.src}>{figure(s, i)}</li>
          ))}
        </ol>
        {note && <p className="hp-ev-note">{tr(note)}</p>}
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="hp-ev"
      aria-label={tr(title)}
      style={{ height: `calc(100vh + ${(total * UNIT * 100).toFixed(1)}vh)` }}
    >
      <div className="hp-ev-stage">
        <header className="hp-ev-head">
          <h2 className="hp-ev-title">{tr(title)}</h2>
          <p className="hp-ev-count" aria-hidden="true">
            {num(current + 1)} / {num(n)}
          </p>
        </header>

        <ol className="hp-ev-deck">
          {shots.map((s, i) => (
            <li
              key={s.src}
              className="hp-ev-card"
              ref={(el) => (cardsRef.current[i] = el)}
              style={{ zIndex: n - i }}
            >
              {figure(s, i)}
            </li>
          ))}
        </ol>

        <p className="hp-ev-foot">
          {note && <span className="hp-ev-note">{tr(note)}</span>}
          <span className="hp-ev-hint">{tr(COPY.hint)}</span>
        </p>
      </div>
    </section>
  );
}
