import PageTop from "./PageTop";
import Stats from "../Stats";
import EvidenceStack from "../EvidenceStack";
import { useLang } from "../i18n";
import "./Chamber.css";

// The team repository lives under Vr3ak's account; I'm the top committer there.
const GITHUB = "https://github.com/Vr3ak/chamber-ecom";

const COPY = {
  eyebrow: { en: "Full-stack e-commerce", km: "វេបពាណិជ្ជកម្ម Full-stack" },
  meta: {
    en: "Team project • 3 developers • June–July 2026",
    km: "គម្រោងក្រុម • អ្នកអភិវឌ្ឍ ៣ នាក់ • មិថុនា–កក្កដា ២០២៦",
  },
  desc: {
    en: "An online sneaker and running-shoe store built with Laravel, React and TypeScript. Shoppers browse men's, women's and kids' shoes, filter by size, colour, brand and price, keep a wishlist, pay by scanning a KHQR code with a Cambodian banking app, and follow their order until it arrives. Staff run the store from an admin dashboard: products and stock, orders, customers and reviews.",
    km: "ហាងលក់ស្បែកជើងប៉ាតា និងស្បែកជើងរត់តាមអនឡាញ ដែលបង្កើតឡើងដោយ Laravel React និង TypeScript។ អ្នកទិញអាចរុករកស្បែកជើងបុរស នារី និងកុមារ តម្រងតាមទំហំ ពណ៌ ម៉ាក និងតម្លៃ រក្សាទុកក្នុងបញ្ជីប្រាថ្នា បង់ប្រាក់ដោយស្កេនកូដ KHQR ជាមួយកម្មវិធីធនាគារនៅកម្ពុជា និងតាមដានការបញ្ជាទិញរបស់ខ្លួនរហូតដល់ពេលទទួលបាន។ បុគ្គលិកគ្រប់គ្រងហាងតាមរយៈផ្ទាំងគ្រប់គ្រង៖ ផលិតផល និងស្តុក ការបញ្ជាទិញ អតិថិជន និងការវាយតម្លៃ។",
  },
  github: { en: "View on GitHub", km: "មើលនៅលើ GitHub" },
  shotsTitle: { en: "Screenshots", km: "រូបថតអេក្រង់" },
  note: {
    en: "Screenshots from the app running locally with seeded sample data. Product photos aren't in the repository, so the app's own gradient tiles stand in for them, and real brand names in the sample data were swapped for made-up ones.",
    km: "រូបថតអេក្រង់ទាំងនេះ ថតពីកម្មវិធីដែលដំណើរការលើម៉ាស៊ីនផ្ទាល់ខ្លួន ជាមួយទិន្នន័យគំរូ។ រូបថតផលិតផលមិនមាននៅក្នុង repository ទេ ដូច្នេះប្រអប់ពណ៌ gradient របស់កម្មវិធីត្រូវបានប្រើជំនួស ហើយឈ្មោះម៉ាកពិតៗនៅក្នុងទិន្នន័យគំរូ ត្រូវបានប្តូរជាឈ្មោះសមមតិ។",
  },
  flowTitle: { en: "From cart to doorstep", km: "ពីកន្ត្រកទំនិញ ដល់មាត់ទ្វារ" },
  builtTitle: { en: "What I built", km: "ផ្នែកដែលខ្ញុំបានបង្កើត" },
  builtIntro: {
    en: "Three of us built Chamber. I built the back end, and my two teammates built the interface from our Figma design. In the final week I also connected several storefront and admin pages to the back end.",
    km: "ពួកយើងបីនាក់បានបង្កើត Chamber។ ខ្ញុំបានបង្កើតផ្នែកខាងក្រោយ ហើយសមាជិកក្រុមពីរនាក់ទៀតបានបង្កើតចំណុចប្រទាក់តាមការរចនា Figma របស់ពួកយើង។ នៅសប្តាហ៍ចុងក្រោយ ខ្ញុំក៏បានភ្ជាប់ទំព័រហាង និងទំព័រគ្រប់គ្រងមួយចំនួនទៅនឹងផ្នែកខាងក្រោយផងដែរ។",
  },
  statsTitle: { en: "By the numbers", km: "តាមតួលេខ" },
};

// Deck order; 1.webp is also the card image on the home page.
const SHOT_SIZE = { width: 1584, height: 900 };
const SHOTS = [
  {
    src: "/images/chamber/1.webp",
    caption: {
      en: "The storefront home page, built from the team's Figma design.",
      km: "ទំព័រដើមរបស់ហាង ដែលបង្កើតតាមការរចនា Figma របស់ក្រុម។",
    },
  },
  {
    src: "/images/chamber/2.webp",
    caption: {
      en: "Men's shoes filtered to size 10 and sorted by price. Filtering and sorting run on the server.",
      km: "ស្បែកជើងបុរស ដែលតម្រងតាមទំហំ ១០ និងតម្រៀបតាមតម្លៃ។ ការតម្រង និងការតម្រៀបដំណើរការនៅលើម៉ាស៊ីនមេ។",
    },
  },
  {
    src: "/images/chamber/3.webp",
    caption: {
      en: "A product page. Every colour and size is its own variant with its own stock.",
      km: "ទំព័រផលិតផល។ ពណ៌ និងទំហំនីមួយៗ គឺជាវ៉ារ្យ៉ង់ដាច់ដោយឡែក ដែលមានស្តុករៀងៗខ្លួន។",
    },
  },
  {
    src: "/images/chamber/4.webp",
    caption: {
      en: "Paying with KHQR. The code follows the Bakong standard; confirming the payment is simulated for the demo.",
      km: "ការបង់ប្រាក់ដោយ KHQR។ កូដនេះអនុវត្តតាមស្តង់ដារ Bakong ប៉ុន្តែការបញ្ជាក់ការបង់ប្រាក់ គឺជាការសាកល្បងសម្រាប់ការបង្ហាញប៉ុណ្ណោះ។",
    },
  },
  {
    src: "/images/chamber/5.webp",
    caption: {
      en: "Anyone with the order number can follow its fulfilment timeline. The customer is emailed at each key step.",
      km: "អ្នកដែលមានលេខបញ្ជាទិញ អាចតាមដានដំណើរការនៃការបញ្ជាទិញបាន។ អតិថិជនទទួលបានអ៊ីមែលនៅរាល់ជំហានសំខាន់ៗ។",
    },
  },
  {
    src: "/images/chamber/6.webp",
    caption: {
      en: "The admin dashboard: revenue from paid orders, order status and top sellers.",
      km: "ផ្ទាំងគ្រប់គ្រង៖ ចំណូលពីការបញ្ជាទិញដែលបានបង់ប្រាក់ ស្ថានភាពការបញ្ជាទិញ និងផលិតផលលក់ដាច់ជាងគេ។",
    },
  },
  {
    src: "/images/chamber/7.webp",
    caption: {
      en: "Staff move an order from paid to packed to shipped, and add a tracking number.",
      km: "បុគ្គលិកផ្លាស់ប្តូរស្ថានភាពការបញ្ជាទិញ ពីបានបង់ប្រាក់ ទៅវេចខ្ចប់ ទៅដឹកជញ្ជូន ហើយបញ្ចូលលេខតាមដាន។",
    },
  },
  {
    src: "/images/chamber/8.webp",
    caption: {
      en: "Stock for each colour and size. Checkout takes the bought pair out of stock.",
      km: "ស្តុកសម្រាប់ពណ៌ និងទំហំនីមួយៗ។ ពេលទូទាត់ប្រាក់ ចំនួនស្បែកជើងដែលបានទិញត្រូវដកចេញពីស្តុកដោយស្វ័យប្រវត្តិ។",
    },
  },
];
const DECK = SHOTS.map((s) => ({ ...s, ...SHOT_SIZE }));

const FLOW = [
  {
    title: { en: "Browse", km: "រុករក" },
    desc: {
      en: "Search and filter by size, colour, brand and price.",
      km: "ស្វែងរក និងតម្រងតាមទំហំ ពណ៌ ម៉ាក និងតម្លៃ។",
    },
  },
  {
    title: { en: "Check out", km: "ទូទាត់ប្រាក់" },
    desc: {
      en: "The order is built from the signed-in shopper's own cart, never from IDs the browser sends.",
      km: "ការបញ្ជាទិញត្រូវបានបង្កើតពីកន្ត្រកទំនិញរបស់អ្នកទិញដែលបានចូលគណនី មិនមែនពីលេខសម្គាល់ដែលកម្មវិធីរុករកផ្ញើមកនោះទេ។",
    },
  },
  {
    title: { en: "Pay", km: "បង់ប្រាក់" },
    desc: {
      en: "A KHQR code carrying the order total that expires after 15 minutes.",
      km: "កូដ KHQR ដែលមានចំនួនទឹកប្រាក់សរុប ហើយផុតកំណត់ក្រោយ ១៥ នាទី។",
    },
  },
  {
    title: { en: "Fulfil", km: "រៀបចំ និងដឹកជញ្ជូន" },
    desc: {
      en: "Staff advance the order: paid, packed, shipped, delivered.",
      km: "បុគ្គលិកប្តូរស្ថានភាពការបញ្ជាទិញ៖ បានបង់ប្រាក់ វេចខ្ចប់ ដឹកជញ្ជូន និងប្រគល់ជូន។",
    },
  },
  {
    title: { en: "Track", km: "តាមដាន" },
    desc: {
      en: "The customer sees every step and gets an email when it moves.",
      km: "អតិថិជនមើលឃើញគ្រប់ជំហាន ហើយទទួលបានអ៊ីមែលពេលស្ថានភាពផ្លាស់ប្តូរ។",
    },
  },
];

// Taken from my own commits in the repository.
const BUILT = [
  {
    title: { en: "The data model", km: "ម៉ូដែលទិន្នន័យ" },
    desc: {
      en: "20 of the store's 21 models, with their migrations and seeders: products and their colour-and-size variants, brands, categories, reviews, orders, payments, carts, wishlists, addresses and order tracking.",
      km: "ម៉ូដែលចំនួន ២០ ក្នុងចំណោម ២១ របស់ហាង ព្រមទាំង migration និង seeder៖ ផលិតផល និងវ៉ារ្យ៉ង់តាមពណ៌និងទំហំ ម៉ាក ប្រភេទ ការវាយតម្លៃ ការបញ្ជាទិញ ការបង់ប្រាក់ កន្ត្រកទំនិញ បញ្ជីប្រាថ្នា អាសយដ្ឋាន និងការតាមដានការបញ្ជាទិញ។",
    },
  },
  {
    title: { en: "Catalogue and search", km: "កាតាឡុក និងការស្វែងរក" },
    desc: {
      en: "Product listing and detail endpoints with search, filters for size, colour, brand and price, and sorting.",
      km: "Endpoint សម្រាប់បញ្ជីផលិតផល និងព័ត៌មានលម្អិត ដែលមានការស្វែងរក ការតម្រងតាមទំហំ ពណ៌ ម៉ាក និងតម្លៃ ព្រមទាំងការតម្រៀប។",
    },
  },
  {
    title: { en: "Orders and KHQR", km: "ការបញ្ជាទិញ និង KHQR" },
    desc: {
      en: "Order creation, stock updates, and a KHQR service that builds the Bakong payload by hand: tag-length-value fields, a 15-minute expiry and a CRC-16 checksum, rendered as a QR code.",
      km: "ការបង្កើតការបញ្ជាទិញ ការធ្វើបច្ចុប្បន្នភាពស្តុក និងសេវា KHQR ដែលបង្កើតទិន្នន័យ Bakong ដោយខ្លួនឯង៖ វាលទិន្នន័យ tag-length-value រយៈពេលផុតកំណត់ ១៥ នាទី និង checksum CRC-16 រួចបង្ហាញជាកូដ QR។",
    },
  },
  {
    title: { en: "Order tracking", km: "ការតាមដានការបញ្ជាទិញ" },
    desc: {
      en: "A fulfilment timeline that records every status change and emails the customer when the order is confirmed, shipped and delivered.",
      km: "ដំណើរការនៃការបញ្ជាទិញ ដែលកត់ត្រារាល់ការផ្លាស់ប្តូរស្ថានភាព ហើយផ្ញើអ៊ីមែលទៅអតិថិជននៅពេលការបញ្ជាទិញត្រូវបានបញ្ជាក់ ដឹកជញ្ជូន និងប្រគល់ជូន។",
    },
  },
  {
    title: { en: "The admin back end", km: "ផ្នែកខាងក្រោយសម្រាប់អ្នកគ្រប់គ្រង" },
    desc: {
      en: "Dashboard figures and endpoints for products, variants, brands, categories, colours, sizes, orders, customers and reviews, behind Sanctum tokens plus admin and super-admin checks.",
      km: "តួលេខលើផ្ទាំងគ្រប់គ្រង និង endpoint សម្រាប់ផលិតផល វ៉ារ្យ៉ង់ ម៉ាក ប្រភេទ ពណ៌ ទំហំ ការបញ្ជាទិញ អតិថិជន និងការវាយតម្លៃ ដែលការពារដោយ token របស់ Sanctum និងការត្រួតពិនិត្យសិទ្ធិ admin និង super-admin។",
    },
  },
  {
    title: { en: "Cart, wishlist and addresses", km: "កន្ត្រកទំនិញ បញ្ជីប្រាថ្នា និងអាសយដ្ឋាន" },
    desc: {
      en: "Each is tied to the signed-in user. The browser never gets to say whose cart it is.",
      km: "នីមួយៗភ្ជាប់ទៅនឹងអ្នកប្រើដែលបានចូលគណនី។ កម្មវិធីរុករកមិនអាចកំណត់ថាកន្ត្រកទំនិញនោះជារបស់នរណាបានទេ។",
    },
  },
  {
    title: { en: "Tests", km: "ការធ្វើតេស្ត" },
    desc: {
      en: "Feature tests for the cart, wishlist, addresses, admin panel, sorting and the whole storefront flow. The full suite of 164 tests passes.",
      km: "Feature test សម្រាប់កន្ត្រកទំនិញ បញ្ជីប្រាថ្នា អាសយដ្ឋាន ផ្ទាំងគ្រប់គ្រង ការតម្រៀប និងដំណើរការទាំងមូលរបស់ហាង។ តេស្តទាំង ១៦៤ សុទ្ធតែឆ្លងកាត់។",
    },
  },
];

// Counted from the repository: app/Models, `php artisan test`, `php artisan route:list`, GitHub contributors.
const STATS = [
  {
    label: { en: "Models I built", km: "ម៉ូដែលដែលខ្ញុំបង្កើត" },
    value: 20,
    desc: { en: "Of the store's 21 data models.", km: "ក្នុងចំណោមម៉ូដែលទិន្នន័យទាំង ២១ របស់ហាង។" },
  },
  {
    label: { en: "Tests passing", km: "តេស្តដែលឆ្លងកាត់" },
    value: 164,
    desc: { en: "The full suite, with 633 assertions.", km: "តេស្តទាំងអស់ ដែលមានការផ្ទៀងផ្ទាត់ចំនួន ៦៣៣។" },
  },
  {
    label: { en: "API routes", km: "API route" },
    value: 65,
    desc: { en: "Public catalogue reads plus the token-protected admin API.", km: "ការអានកាតាឡុកជាសាធារណៈ និង API សម្រាប់អ្នកគ្រប់គ្រងដែលការពារដោយ token។" },
  },
  {
    label: { en: "My commits", km: "Commit របស់ខ្ញុំ" },
    value: 16,
    desc: { en: "The most of the three people on the team.", km: "ច្រើនជាងគេក្នុងចំណោមសមាជិកក្រុមទាំងបីនាក់។" },
  },
];

export default function Chamber() {
  const { tr, num } = useLang();

  return (
    <div className="hp">
      <section className="hp-sec">
        <div className="hp-wrap">
          <PageTop />

          <div style={{ marginTop: "2rem" }}>
            <p className="hp-eyebrow">{tr(COPY.eyebrow)}</p>
            <h1 className="hp-h2">Chamber</h1>
            <p className="hp-proj-meta">{tr(COPY.meta)}</p>
            <p className="hp-about-text">{tr(COPY.desc)}</p>

            <div className="hp-cta-row">
              <a className="hp-btn hp-btn-primary" href={GITHUB} target="_blank" rel="noopener noreferrer">
                {tr(COPY.github)}
              </a>
            </div>

            <ul className="hp-chips" style={{ marginTop: "2rem" }}>
              <li>Laravel</li>
              <li>React</li>
              <li>TypeScript</li>
              <li>Inertia</li>
              <li>Tailwind CSS</li>
              <li>MySQL</li>
              <li>Sanctum</li>
              <li>KHQR</li>
            </ul>

            <EvidenceStack shots={DECK} title={COPY.shotsTitle} note={COPY.note} />

            <h2 className="ch-h2">{tr(COPY.flowTitle)}</h2>
            <ol className="ch-flow">
              {FLOW.map((step, i) => (
                <li key={step.title.en} className="ch-step">
                  <span className="ch-step-num" aria-hidden="true">
                    {num(i + 1)}
                  </span>
                  <h3 className="ch-step-title">{tr(step.title)}</h3>
                  <p className="ch-step-desc">{tr(step.desc)}</p>
                </li>
              ))}
            </ol>

            <h2 className="ch-h2">{tr(COPY.builtTitle)}</h2>
            <p className="hp-about-text">{tr(COPY.builtIntro)}</p>
            <ul className="ch-built">
              {BUILT.map((b) => (
                <li key={b.title.en} className="ch-built-item">
                  <h3 className="ch-built-title">{tr(b.title)}</h3>
                  <p className="ch-built-desc">{tr(b.desc)}</p>
                </li>
              ))}
            </ul>

            <h2 className="ch-h2">{tr(COPY.statsTitle)}</h2>
            <Stats items={STATS} title={COPY.statsTitle} />
          </div>
        </div>
      </section>
    </div>
  );
}
