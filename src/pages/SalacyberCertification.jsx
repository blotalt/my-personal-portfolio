import PageTop from "./PageTop";
import { UI, useLang } from "../i18n";

const COPY = {
  title: {
    en: "SALACYBER Network & Cybersecurity Foundation",
    km: "មូលដ្ឋានគ្រឹះបណ្តាញ និងសន្តិសុខសាយប័រ SALACYBER",
  },
  meta: { en: "SALACYBER • October 2025", km: "SALACYBER • ខែតុលា ឆ្នាំ២០២៥" },
  desc: {
    en: "Successfully completed the SALACYBER Network and Cybersecurity Foundation certification program. The course covered fundamental networking concepts, cybersecurity principles, common attack vectors, security best practices, and defensive techniques, providing a strong foundation for future cybersecurity studies and hands-on security practice.",
    km: "បានបញ្ចប់ដោយជោគជ័យនូវកម្មវិធីវិញ្ញាបនបត្រ មូលដ្ឋានគ្រឹះបណ្តាញ និងសន្តិសុខសាយប័រ របស់ SALACYBER។ វគ្គសិក្សានេះគ្របដណ្តប់លើគោលគំនិតមូលដ្ឋាននៃបណ្តាញ គោលការណ៍សន្តិសុខសាយប័រ វិធីវាយប្រហារទូទៅ ការអនុវត្តល្អបំផុតផ្នែកសន្តិសុខ និងបច្ចេកទេសការពារ ដែលផ្តល់នូវមូលដ្ឋានគ្រឹះដ៏រឹងមាំសម្រាប់ការសិក្សាសន្តិសុខសាយប័រនាពេលអនាគត និងការអនុវត្តផ្នែកសន្តិសុខជាក់ស្តែង។",
  },
  chips: [
    { en: "Cybersecurity", km: "សន្តិសុខសាយប័រ" },
    { en: "Networking", km: "បណ្តាញ" },
    { en: "Security Fundamentals", km: "មូលដ្ឋានសន្តិសុខ" },
    { en: "Threat Awareness", km: "ការយល់ដឹងពីការគំរាមកំហែង" },
    { en: "Defensive Security", km: "សន្តិសុខការពារ" },
  ],
};

export default function SalacyberCertification() {
  const { tr } = useLang();
  return (
    <div className="hp">
      <section className="hp-sec">
        <div className="hp-wrap">

          <PageTop />

          <div style={{ marginTop: "2rem" }}>
            <p className="hp-eyebrow">{tr(UI.certification)}</p>

            <h1 className="hp-h2">{tr(COPY.title)}</h1>

            <p className="hp-proj-meta">{tr(COPY.meta)}</p>

            <p className="hp-about-text">{tr(COPY.desc)}</p>

            <div className="hp-cta-row">

              <a
                className="hp-btn hp-btn-primary"
                href="/certificates/salacyber-foundation.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                {tr(UI.viewCertificate)}
              </a>

              <a
                className="hp-btn hp-btn-ghost"
                href="/certificates/salacyber-foundation.pdf"
                download
              >
                {tr(UI.downloadCertificate)}
              </a>

            </div>

            <ul className="hp-chips" style={{ marginTop: "2rem" }}>
              {COPY.chips.map((c) => (
                <li key={c.en}>{tr(c)}</li>
              ))}
            </ul>

          </div>

        </div>
      </section>
    </div>
  );
}