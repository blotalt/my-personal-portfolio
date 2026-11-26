import PageTop from "./PageTop";
import { UI, useLang } from "../i18n";

const COPY = {
  title: { en: "Front-End Web Development", km: "ការអភិវឌ្ឍវេប Front-End" },
  desc: {
    en: "Successfully completed front-end web development training covering HTML5, CSS3, Bootstrap, JavaScript, and React. The program focused on building responsive websites, reusable components, and modern web applications.",
    km: "បានបញ្ចប់ដោយជោគជ័យនូវវគ្គបណ្តុះបណ្តាលការអភិវឌ្ឍវេប Front-End ដែលគ្របដណ្តប់លើ HTML5, CSS3, Bootstrap, JavaScript និង React។ កម្មវិធីសិក្សានេះផ្តោតលើការបង្កើតគេហទំព័រដែលបត់បែនតាមទំហំអេក្រង់ សមាសធាតុដែលអាចប្រើឡើងវិញបាន និងកម្មវិធីវេបទំនើប។",
  },
};

export default function FrontendCertification() {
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
                href="/certificates/frontend-certificate.jpg"
                target="_blank"
                rel="noopener noreferrer"
              >
                {tr(UI.viewCertificate)}
              </a>

              <a
                className="hp-btn hp-btn-ghost"
                href="/certificates/frontend-certificate.jpg"
                download
              >
                {tr(UI.downloadCertificate)}
              </a>

            </div>

            <ul className="hp-chips" style={{ marginTop: "2rem" }}>
              <li>HTML5</li>
              <li>CSS3</li>
              <li>Bootstrap</li>
              <li>JavaScript</li>
              <li>React</li>
            </ul>

          </div>

        </div>
      </section>
    </div>
  );
}