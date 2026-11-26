import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "./i18n";
import "./ProjectStack.css";

/*
 * Stacking project cards (adapted from the ScrollStack + StarBorder idea).
 * Each card sticks under the nav, the next one slides over it, and covered cards
 * shrink and dim slightly so the pile reads as layers. Plain position: sticky does
 * the stacking; a small scroll handler only sets --p (0..1) for the shrink.
 * If a card is taller than the screen (small or short screens), stacking turns off
 * so no text gets hidden under the next card.
 */

const COPY = {
  view: { en: "View project", km: "មើលគម្រោង" },
};

const STEP_PX = 18; // how much of each covered card peeks out above the next one
const MIN_WIDTH = 760;

function StarBorder({ as: Tag = "div", className = "", children, ...rest }) {
  return (
    <Tag className={`hp-star ${className}`} {...rest}>
      <span className="hp-star-glow" aria-hidden="true" />
      <span className="hp-star-inner">{children}</span>
    </Tag>
  );
}

function Card({ item, index }) {
  const { tr } = useLang();
  return (
    <li className="hp-stack-item" style={{ "--i": index }}>
      <StarBorder className="hp-stack-card">
        <div className="hp-stack-head">
          <div>
            <p className="hp-stack-cat">{tr(item.category)}</p>
            <h3 className="hp-stack-title">{tr(item.title)}</h3>
            <p className="hp-stack-meta">{tr(item.meta)}</p>
          </div>
          {item.to && (
            <StarBorder as={Link} to={item.to} className="hp-star-btn">
              {tr(COPY.view)}
              <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
            </StarBorder>
          )}
        </div>

        <div className={`hp-stack-body${item.image ? " has-image" : ""}`}>
          {item.image && (
            <img
              className="hp-stack-img"
              src={item.image}
              alt={tr(item.alt)}
              width="1919"
              height="901"
              loading="lazy"
            />
          )}
          <div className="hp-stack-text">
            <p className="hp-stack-desc">{tr(item.desc)}</p>
            <ul className="hp-inline">
              {item.stack.map((s) => (
                <li key={tr(s)}>{tr(s)}</li>
              ))}
            </ul>
          </div>
        </div>
      </StarBorder>
    </li>
  );
}

export default function ProjectStack({ items }) {
  const { lang } = useLang();
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const cards = [...list.querySelectorAll(".hp-stack-item")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const stickyTop = () => parseFloat(getComputedStyle(list).getPropertyValue("--stack-top")) || 88;

    function layout() {
      const top = stickyTop();
      const fits =
        window.innerWidth >= MIN_WIDTH &&
        cards.every((c, i) => c.offsetHeight <= window.innerHeight - top - i * STEP_PX - 16);
      list.classList.toggle("is-stacked", fits);
      update();
    }

    function update() {
      raf = 0;
      const stacked = list.classList.contains("is-stacked") && !reduce.matches;
      const top = stickyTop();
      cards.forEach((card, i) => {
        let p = 0;
        const next = cards[i + 1];
        if (stacked && next) {
          const h = card.offsetHeight;
          const myTop = top + i * STEP_PX;
          const nextY = next.getBoundingClientRect().top;
          p = (myTop + h - nextY) / Math.max(1, h - STEP_PX);
          p = Math.min(1, Math.max(0, p));
        }
        card.style.setProperty("--p", p.toFixed(3));
      });
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const ro = new ResizeObserver(layout);
    cards.forEach((c) => ro.observe(c));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    reduce.addEventListener("change", layout);
    layout();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      reduce.removeEventListener("change", layout);
    };
  }, [items, lang]);

  return (
    <ol className="hp-stack" ref={listRef}>
      {items.map((item, i) => (
        <Card key={typeof item.title === "string" ? item.title : item.title.en} item={item} index={i} />
      ))}
    </ol>
  );
}
