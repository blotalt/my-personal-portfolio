import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "./i18n";
import "./SkillRows.css";

/*
 * Toolkit rows (adapted from the FlowingMenu idea).
 * Each row always lists its skills. Hovering (or tapping, on touch screens) slides up
 * a green strip with the same skills scrolling across. The strip is decoration only,
 * so screen readers get the plain list.
 */

const REPEAT = 4; // copies of the skill list in the strip: half of them scroll out as the other half scrolls in

function Row({ group }) {
  const { tr } = useLang();
  const [open, setOpen] = useState(false);
  const loop = Array.from({ length: REPEAT }, () => group.items).flat();

  return (
    <div
      className={`hp-skill${open ? " is-open" : ""}`}
      onClick={() => setOpen((o) => !o)}
      onMouseLeave={() => setOpen(false)}
    >
      <dt className="hp-skill-label">
        {tr(group.label)}
        <ArrowUpRight className="hp-skill-arrow" size={22} strokeWidth={2.2} aria-hidden="true" />
      </dt>
      <dd className="hp-skill-items">
        <span className="hp-skill-text">{group.items.join(", ")}</span>
        {/* positioned against the whole row; lives in the dd so the dl stays valid HTML */}
        <span className="hp-skill-strip" aria-hidden="true">
          <span className="hp-skill-track" style={{ "--dur": `${Math.max(14, group.items.length * 4)}s` }}>
            {loop.map((s, i) => (
              <span key={i} className="hp-skill-chip">
                {s}
              </span>
            ))}
          </span>
        </span>
      </dd>
    </div>
  );
}

export default function SkillRows({ groups }) {
  return (
    <dl className="hp-skills">
      {groups.map((g) => (
        <Row key={g.label.en ?? g.label} group={g} />
      ))}
    </dl>
  );
}
