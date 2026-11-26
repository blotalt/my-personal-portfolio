import PageTop from "./PageTop";
import EvidenceStack from "../EvidenceStack";
import { useLang } from "../i18n";

const COPY = {
  eyebrow: { en: "Full-stack web application", km: "កម្មវិធីវេប Full-stack" },
  meta: { en: "CS262 Team Project • 8 Engineers", km: "គម្រោងក្រុម CS262 • វិស្វករ ៨ នាក់" },
  desc: {
    en: "KhmerRice is a Laravel + MySQL web application designed to help users explore Cambodian rice varieties, monitor market prices, browse agricultural news, and learn about Cambodia's rice industry. I contributed to the variety filtering system, AJAX-powered search, Bootstrap modal interactions, and backend database integration.",
    km: "KhmerRice គឺជាកម្មវិធីវេបដែលបង្កើតឡើងដោយ Laravel + MySQL ដើម្បីជួយអ្នកប្រើប្រាស់ស្វែងយល់ពីពូជស្រូវកម្ពុជា តាមដានតម្លៃទីផ្សារ អានព័ត៌មានកសិកម្ម និងសិក្សាអំពីវិស័យស្រូវអង្កររបស់កម្ពុជា។ ខ្ញុំបានចូលរួមបង្កើតប្រព័ន្ធតម្រងពូជស្រូវ ការស្វែងរកដោយប្រើ AJAX អន្តរកម្ម modal របស់ Bootstrap និងការភ្ជាប់មូលដ្ឋានទិន្នន័យនៅផ្នែកខាងក្រោយ។",
  },
  github: { en: "View on GitHub", km: "មើលនៅលើ GitHub" },
  shotsTitle: { en: "Screenshots", km: "រូបថតអេក្រង់" },
  note: {
    en: "Screenshots from the app running locally during the course, with test data.",
    km: "រូបថតអេក្រង់ទាំងនេះ ថតពីកម្មវិធីដែលដំណើរការលើម៉ាស៊ីនផ្ទាល់ខ្លួនក្នុងអំឡុងវគ្គសិក្សា ជាមួយទិន្នន័យសាកល្បង។",
  },
};

// In the order they appear in the screenshot deck.
const SHOTS = [
  {
    src: "/images/khmerrice/1.png", width: 1919, height: 901,
    caption: {
      en: "The home page: rice prices from Cambodia's provincial markets, with links to prices and varieties.",
      km: "ទំព័រដើម៖ តម្លៃស្រូវពីទីផ្សារតាមខេត្តនានានៅកម្ពុជា ព្រមទាំងតំណភ្ជាប់ទៅតម្លៃ និងពូជស្រូវ។",
    },
  },
  {
    src: "/images/khmerrice/2.png", width: 1919, height: 919,
    caption: {
      en: "The About block and footer, listing the main rice varieties such as Phka Rumduol and Sen Kra Ob.",
      km: "ផ្នែកអំពី និងផ្នែកខាងក្រោមទំព័រ ដែលរាយពូជស្រូវសំខាន់ៗ ដូចជា ផ្ការំដួល និងសែនក្រអូប។",
    },
  },
  {
    src: "/images/khmerrice/3.png", width: 1771, height: 846,
    caption: {
      en: "The About page, explaining what the platform is for and who it serves.",
      km: "ទំព័រអំពី ដែលពន្យល់ពីគោលបំណងរបស់វេបសាយ និងអ្នកដែលវាបម្រើ។",
    },
  },
  {
    src: "/images/khmerrice/4.png", width: 1919, height: 911,
    caption: {
      en: "Managing market prices: create, edit or delete a price record by variety, province and market.",
      km: "ការគ្រប់គ្រងតម្លៃទីផ្សារ៖ បង្កើត កែប្រែ ឬលុបកំណត់ត្រាតម្លៃ តាមពូជស្រូវ ខេត្ត និងទីផ្សារ។",
    },
  },
  {
    src: "/images/khmerrice/5.png", width: 1320, height: 911,
    caption: {
      en: "Adding a rice variety: Khmer name, category, growing provinces, yield, season, export demand and a cover photo.",
      km: "ការបន្ថែមពូជស្រូវ៖ ឈ្មោះជាភាសាខ្មែរ ប្រភេទ ខេត្តដែលដាំដុះ ទិន្នផល រដូវ តម្រូវការនាំចេញ និងរូបភាពគម្រប។",
    },
  },
  {
    src: "/images/khmerrice/6.png", width: 1874, height: 909,
    caption: {
      en: "Writing a market news post with a photo, and marking it as trending.",
      km: "ការសរសេរអត្ថបទព័ត៌មានទីផ្សារ ជាមួយរូបភាព ហើយសម្គាល់ថាជាប្រធានបទពេញនិយម។",
    },
  },
  {
    src: "/images/khmerrice/7.png", width: 1919, height: 855,
    caption: {
      en: "The published post, tagged Trending, ready to edit or delete.",
      km: "អត្ថបទដែលបានផ្សព្វផ្សាយ មានស្លាកពេញនិយម ហើយអាចកែប្រែ ឬលុបបាន។",
    },
  },
  {
    src: "/images/khmerrice/8.png", width: 1381, height: 548,
    caption: {
      en: "Star ratings and comments, which each user can edit or delete.",
      km: "ការវាយតម្លៃជាផ្កាយ និងមតិយោបល់ ដែលអ្នកប្រើម្នាក់ៗអាចកែប្រែ ឬលុបបាន។",
    },
  },
  {
    src: "/images/khmerrice/9.png", width: 1917, height: 1034,
    caption: {
      en: "The variety form filled in, Khmer name included, on the local test server.",
      km: "ទម្រង់ពូជស្រូវដែលបានបំពេញរួច រួមទាំងឈ្មោះជាភាសាខ្មែរ នៅលើម៉ាស៊ីនសាកល្បងផ្ទាល់ខ្លួន។",
    },
  },
];

export default function KhmerRice() {
  const { tr } = useLang();
  return (
    <div className="hp">
      <section className="hp-sec">
        <div className="hp-wrap">
          <PageTop />

          <div style={{ marginTop: "2rem" }}>
            <p className="hp-eyebrow">{tr(COPY.eyebrow)}</p>
            <h1 className="hp-h2">KhmerRice</h1>
            <p className="hp-proj-meta">{tr(COPY.meta)}</p>
            <p className="hp-about-text">{tr(COPY.desc)}</p>

            <div className="hp-cta-row">
              <a
                className="hp-btn hp-btn-primary"
                href="https://github.com/blotalt/cs262mtgroup5.git"
                target="_blank"
                rel="noopener noreferrer"
              >
                {tr(COPY.github)}
              </a>
            </div>

            <ul className="hp-chips" style={{ marginTop: "2rem" }}>
              <li>Laravel</li>
              <li>PHP</li>
              <li>MySQL</li>
              <li>Bootstrap</li>
              <li>AJAX</li>
            </ul>

            <EvidenceStack shots={SHOTS} title={COPY.shotsTitle} note={COPY.note} />
          </div>
        </div>
      </section>
    </div>
  );
}
