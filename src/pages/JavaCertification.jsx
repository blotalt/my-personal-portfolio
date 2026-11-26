import PageTop from "./PageTop";
import { UI, useLang } from "../i18n";

const COPY = {
  title: { en: "Java & Database Development", km: "ការអភិវឌ្ឍ Java និងមូលដ្ឋានទិន្នន័យ" },
  desc: {
    en: "Completed professional training in Java programming, Advanced Java, MySQL database development, JasperReports (iReport), and project-based software development. The course emphasized object-oriented programming, database connectivity, CRUD applications, and desktop software development using Java.",
    km: "បានបញ្ចប់វគ្គបណ្តុះបណ្តាលវិជ្ជាជីវៈលើការសរសេរកម្មវិធី Java, Advanced Java, ការអភិវឌ្ឍមូលដ្ឋានទិន្នន័យ MySQL, JasperReports (iReport) និងការអភិវឌ្ឍកម្មវិធីតាមរយៈគម្រោង។ វគ្គសិក្សានេះផ្តោតលើការសរសេរកម្មវិធីតម្រង់ទិសវត្ថុ (OOP) ការភ្ជាប់មូលដ្ឋានទិន្នន័យ កម្មវិធី CRUD និងការអភិវឌ្ឍកម្មវិធីកុំព្យូទ័រ (desktop) ដោយប្រើ Java។",
  },
  desktop: { en: "Desktop Development", km: "ការអភិវឌ្ឍកម្មវិធី Desktop" },
};

export default function JavaCertification() {
  const { tr } = useLang();
  return (
    <div className="hp">
      <section className="hp-sec">
        <div className="hp-wrap">

          <PageTop />

          <div style={{ marginTop: "2rem" }}>
            <p className="hp-eyebrow">{tr(UI.certification)}</p>

            <h1 className="hp-h2">{tr(COPY.title)}</h1>

            <p className="hp-proj-meta">{tr(UI.etecDec2025)}</p>

            <p className="hp-about-text">{tr(COPY.desc)}</p>

            <div className="hp-cta-row">

              <a
                className="hp-btn hp-btn-primary"
                href="/certificates/java-mysql-certificate.jpg"
                target="_blank"
                rel="noopener noreferrer"
              >
                {tr(UI.viewCertificate)}
              </a>

              <a
                className="hp-btn hp-btn-ghost"
                href="/certificates/java-mysql-certificate.jpg"
                download
              >
                {tr(UI.downloadCertificate)}
              </a>

            </div>

            <ul className="hp-chips" style={{ marginTop: "2rem" }}>
              <li>Java</li>
              <li>Advanced Java</li>
              <li>MySQL</li>
              <li>JasperReports</li>
              <li>{tr(COPY.desktop)}</li>
            </ul>

          </div>

        </div>
      </section>
    </div>
  );
}