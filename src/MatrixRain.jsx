import { useEffect, useRef } from "react";

/*
 * Faint "digital rain" drawn on a fixed canvas behind the page.
 * - Decorative only: hidden from screen readers, ignores the mouse.
 * - Turned off for visitors who prefer reduced motion.
 * - Tweak the constants below to change the look.
 */

const FONT_SIZE = 16;            // px per glyph cell
const STEP_MS = 55;              // time between rain steps (lower = faster)
const FADE = 0.08;               // how fast trails fade (higher = shorter trails)
const OPACITY = 0.18;            // overall strength, keep low so text stays readable
const COLOR = "#00FF41";         // trail color
const HEAD_COLOR = "#C8FFD4";    // the bright leading glyph
// Khmer consonants and Khmer numerals (same alphabet the hero name decrypts from)
const GLYPHS = "កខគឃងចឆជឈញដឋឌឍណតថទធនបផពភមយរលវសហឡអ០១២៣៤៥៦៧៨៩";

export default function MatrixRain() {
  const ref = useRef(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let drops = [];
    let raf = 0;
    let last = 0;

    const pick = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${FONT_SIZE}px "Kantumruy Pro", "Khmer UI", "Leelawadee UI", sans-serif`;
      ctx.textBaseline = "top";
      const cols = Math.ceil(w / FONT_SIZE);
      const rows = Math.ceil(h / FONT_SIZE);
      // keep existing columns, start new ones at a random height
      drops = Array.from({ length: cols }, (_, i) =>
        drops[i] !== undefined ? drops[i] : Math.floor(Math.random() * -rows)
      );
    }

    function step() {
      const w = window.innerWidth;
      const h = window.innerHeight;

      // fade what is already drawn toward transparent (leaves trails)
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = `rgba(0,0,0,${FADE})`;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";

      for (let i = 0; i < drops.length; i++) {
        const y = drops[i] * FONT_SIZE;
        if (y >= 0) {
          const x = i * FONT_SIZE;
          // turn the previous head green, then draw a new bright head below it
          ctx.clearRect(x, y - FONT_SIZE, FONT_SIZE, FONT_SIZE);
          ctx.fillStyle = COLOR;
          ctx.fillText(pick(), x, y - FONT_SIZE);
          ctx.fillStyle = HEAD_COLOR;
          ctx.fillText(pick(), x, y);
        }
        // once past the bottom, restart at random so columns stay out of sync
        if (y > h && Math.random() > 0.975) drops[i] = 0;
        else drops[i]++;
      }
    }

    function loop(t) {
      if (t - last >= STEP_MS) {
        last = t;
        step();
      }
      raf = requestAnimationFrame(loop);
    }

    function start() {
      cancelAnimationFrame(raf);
      if (motion.matches) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      raf = requestAnimationFrame(loop);
    }

    resize();
    start();
    window.addEventListener("resize", resize);
    motion.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      motion.removeEventListener("change", start);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        opacity: OPACITY,
      }}
    />
  );
}
