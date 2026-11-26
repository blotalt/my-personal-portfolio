import { useState } from "react";
import { UI, useLang } from "./i18n";
import "./LanguageToggle.css";

/*
 * English / Khmer switch, drawn as the day / night toggle
 * (from Documents/Interactive Toggle Button).
 * Day sky = English, night sky = ខ្មែរ. The knob sits on the side of the active language,
 * and the labels on either side say which is which.
 */

const BIRDS = ["b1", "b2", "b3"];
const SHOOTING = ["s1", "s2", "s3"];
const CLOUDS = [0, 1, 2, 3]; // two pairs, so the strip can loop seamlessly

function randomStars(count) {
  return Array.from({ length: count }, () => ({
    left: `${(Math.random() * 100).toFixed(1)}%`,
    top: `${(Math.random() * 100).toFixed(1)}%`,
  }));
}

export default function LanguageToggle() {
  const { lang, setLang, tr } = useLang();
  const [stars] = useState(() => randomStars(14));
  const km = lang === "km";
  const name = `${tr(UI.language)}${km ? "៖ ខ្មែរ" : ": Khmer"}`;

  return (
    <div className="hp-lt">
      <span
        className={`hp-lt-label${km ? "" : " is-on"}`}
        lang="en"
        aria-hidden="true"
        onClick={() => setLang("en")}
      >
        EN
      </span>

      <button
        type="button"
        role="switch"
        aria-checked={km}
        aria-label={name}
        className={`hp-lt-switch${km ? " is-on" : ""}`}
        onClick={() => setLang(km ? "en" : "km")}
      >
        <span className="hp-lt-track" aria-hidden="true">
          <span className="hp-lt-stars">
            {stars.map((s, i) => (
              <span key={i} style={s} />
            ))}
          </span>

          <span className="hp-lt-shooting">
            {SHOOTING.map((s) => (
              <span key={s} className={`hp-lt-shoot ${s}`} />
            ))}
          </span>

          <span className="hp-lt-moon">🌙</span>
          <span className="hp-lt-sun" />

          <span className="hp-lt-birds">
            {BIRDS.map((b) => (
              <svg key={b} className={`hp-lt-bird ${b}`} viewBox="0 0 14 8">
                <path className="hp-lt-wing" d="M0 6 Q7 -2 14 6 Q7 3 0 6Z" fill="#eef6ff" />
              </svg>
            ))}
          </span>

          <span className="hp-lt-clouds">
            <span className="hp-lt-cloud-track">
              {CLOUDS.map((c) => (
                <img key={c} src="/toggle/cloud.webp" alt="" draggable="false" />
              ))}
            </span>
          </span>
        </span>

        <span className="hp-lt-knob" aria-hidden="true" />
      </button>

      <span
        className={`hp-lt-label${km ? " is-on" : ""}`}
        lang="km"
        aria-hidden="true"
        onClick={() => setLang("km")}
      >
        ខ្មែរ
      </span>
    </div>
  );
}
