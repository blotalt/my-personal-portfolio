import { useEffect, useRef, useState } from "react";
import { useLang } from "./i18n";
import "./Stats.css";

/*
 * Count-up figures (adapted from the MagicBento "More about me" grid).
 * Every number is passed in from the portfolio's own data, so it stays true as that
 * data changes. Each one counts up whenever it scrolls into view (again after you
 * scroll away and come back), and shows Khmer numerals in Khmer mode.
 */

const DURATION = 1200;

// Counts up each time the figure comes into view. Once it has left the screen
// completely it resets to 0, so scrolling back plays the count again.
function useCountUp(value) {
  const ref = useRef(null);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [shown, setShown] = useState(reduce ? value : 0);

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    let raf = 0;
    let played = false;

    const play = () => {
      cancelAnimationFrame(raf);
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / DURATION);
        const eased = 1 - Math.pow(1 - t, 3);
        setShown(Math.round(eased * value));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const ob = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5 && !played) {
          played = true;
          play();
        } else if (!entry.isIntersecting && played) {
          played = false;
          cancelAnimationFrame(raf);
          setShown(0);
        }
      },
      { threshold: [0, 0.5] }
    );
    if (el) ob.observe(el);
    return () => {
      ob.disconnect();
      cancelAnimationFrame(raf);
    };
    // depends only on the value: switching language must not restart the count
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return [ref, shown];
}

function Stat({ item }) {
  const { tr, num } = useLang();
  const [ref, shown] = useCountUp(item.value);
  return (
    <div className="hp-stat" ref={ref}>
      <dt className="hp-stat-label">{tr(item.label)}</dt>
      <dd className="hp-stat-figure">
        {/* screen readers get the final number, not every step of the count */}
        <span aria-hidden="true">
          {num(shown)}
          {item.suffix}
        </span>
        <span className="hp-sr">
          {num(item.value)}
          {item.suffix}
        </span>
      </dd>
      <dd className="hp-stat-desc">{tr(item.desc)}</dd>
    </div>
  );
}

export default function Stats({ items, title }) {
  const { tr } = useLang();
  return (
    <div className="hp-stats" role="group" aria-label={tr(title)}>
      <dl className="hp-stats-grid">
        {items.map((item) => (
          <Stat key={item.label.en} item={item} />
        ))}
      </dl>
    </div>
  );
}
