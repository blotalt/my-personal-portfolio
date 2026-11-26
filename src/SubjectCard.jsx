import { useLang } from "./i18n";
import "./SubjectCard.css";

/*
 * The hero photo as a "vigilante ID" under investigation: a surveillance file card with a
 * circular photo, a rotating targeting ring, a scan line, a face-lock box, a redacted alias
 * (revealed on hover) and an UNDER INVESTIGATION stamp that lands after the name decodes.
 * All the motion is decoration and switches off for visitors who prefer reduced motion.
 */

const COPY = {
  title: { en: "Vigilante ID", km: "អត្តសញ្ញាណ Vigilante" },
  match: { en: "Match", km: "ត្រូវគ្នា" },
  subject: { en: "Subject", km: "បុគ្គល" },
  alias: { en: "Alias", km: "ឈ្មោះក្លែង" },
  base: { en: "Base", km: "មូលដ្ឋាន" },
  baseValue: { en: "Phnom Penh, KH", km: "ភ្នំពេញ កម្ពុជា" },
  status: { en: "Status", km: "ស្ថានភាព" },
  active: { en: "Active", km: "សកម្ម" },
  caseNo: { en: "Case", km: "ករណី" },
  stamp: { en: "Under investigation", km: "កំពុងស៊ើបអង្កេត" },
};

const TICKS = [0, 90, 180, 270];

export default function SubjectCard({ photo, alt, name, alias }) {
  const { tr, num } = useLang();
  return (
    <figure className="hp-id">
      <div className="hp-id-head">
        <span className="hp-id-title">{tr(COPY.title)}</span>
        <span className="hp-id-rec" aria-hidden="true">
          <i /> REC
        </span>
      </div>

      <div className="hp-id-photo">
        <img src={photo} alt={alt} width="959" height="1280" />
        <span className="hp-id-scan" aria-hidden="true" />
        <svg className="hp-id-ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle className="hp-id-ring-dash" cx="50" cy="50" r="48" />
          <circle className="hp-id-ring-arc" cx="50" cy="50" r="45" />
          {TICKS.map((deg) => (
            <line key={deg} x1="50" y1="0" x2="50" y2="7" transform={`rotate(${deg} 50 50)`} />
          ))}
        </svg>
        <span className="hp-id-lock" aria-hidden="true">
          <span className="hp-id-match">
            {tr(COPY.match)} {num(97)}%
          </span>
        </span>
      </div>

      <dl className="hp-id-fields">
        <dt>{tr(COPY.subject)}</dt>
        <dd lang="en">{name}</dd>
        <dt>{tr(COPY.alias)}</dt>
        <dd lang="en">
          <span className="hp-id-redact">{alias}</span>
        </dd>
        <dt>{tr(COPY.base)}</dt>
        <dd>{tr(COPY.baseValue)}</dd>
        <dt>{tr(COPY.status)}</dt>
        <dd className="hp-id-status">
          <i aria-hidden="true" />
          {tr(COPY.active)}
        </dd>
      </dl>

      <div className="hp-id-foot" aria-hidden="true">
        <span className="hp-id-barcode" />
        <span>
          {tr(COPY.caseNo)} #{num("2026-0042")}
        </span>
      </div>

      <figcaption className="hp-id-stamp">{tr(COPY.stamp)}</figcaption>
    </figure>
  );
}
