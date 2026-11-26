import PageTop from "./PageTop";
import { useLang } from "../i18n";

const COPY = {
  eyebrow: { en: "Case study", km: "ករណីសិក្សា" },
  title: { en: "Gym System Analysis", km: "ការវិភាគប្រព័ន្ធកន្លែងហាត់ប្រាណ" },
  meta: { en: "CS233 Team Project • 8 Engineers", km: "គម្រោងក្រុម CS233 • វិស្វករ ៨ នាក់" },
  desc: {
    en: "A systems-analysis study of a small gym's paper-based workflow. I analyzed the current process using BPMN in Camunda and designed Context, Level-0, and Level-1 DFDs for a proposed digital gym management system with QR check-in and an analytics dashboard.",
    km: "ការសិក្សាវិភាគប្រព័ន្ធលើដំណើរការការងារដែលប្រើក្រដាស របស់កន្លែងហាត់ប្រាណតូចមួយ។ ខ្ញុំបានវិភាគដំណើរការបច្ចុប្បន្នដោយប្រើ BPMN ក្នុង Camunda ហើយបានរចនា DFD កម្រិត Context កម្រិត 0 និងកម្រិត 1 សម្រាប់ប្រព័ន្ធគ្រប់គ្រងកន្លែងហាត់ប្រាណឌីជីថលដែលបានស្នើឡើង ដែលមានការចុះវត្តមានដោយស្កេន QR និងផ្ទាំងវិភាគទិន្នន័យ។",
  },
  view: { en: "View report", km: "មើលរបាយការណ៍" },
  download: { en: "Download PDF", km: "ទាញយក PDF" },
};

export default function GymSystemAnalysis() {
  const { tr } = useLang();
  return (
    <div className="hp">
      <section className="hp-sec">
        <div className="hp-wrap">

          <PageTop />

          <div style={{ marginTop: "2rem" }}>
            <p className="hp-eyebrow">{tr(COPY.eyebrow)}</p>

            <h1 className="hp-h2">{tr(COPY.title)}</h1>

            <p className="hp-proj-meta">{tr(COPY.meta)}</p>

            <p className="hp-about-text">{tr(COPY.desc)}</p>

            <div className="hp-cta-row">

              <a
                className="hp-btn hp-btn-primary"
                href="/pdf/CS233-Group7_ [STUDY_TITLE_ GYM].pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                {tr(COPY.view)}
              </a>

              <a
                className="hp-btn hp-btn-ghost"
                href="/pdf/CS233-Group7_ [STUDY_TITLE_ GYM].pdf"
                download
              >
                {tr(COPY.download)}
              </a>

            </div>

            <ul className="hp-chips" style={{ marginTop: "2rem" }}>
              <li>BPMN</li>
              <li>DFD</li>
              <li>Camunda</li>
              <li>Fishbone</li>
            </ul>

          </div>

        </div>
      </section>
    </div>
  );
}