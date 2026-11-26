import PageTop from "./PageTop";
import Stats from "../Stats";
import EvidenceStack from "../EvidenceStack";
import { useLang } from "../i18n";
import "./SchoolSystem.css";

const GITHUB = "https://github.com/blotalt/school_system";

const COPY = {
  eyebrow: { en: "Full-stack web application", km: "កម្មវិធីវេប Full-stack" },
  title: { en: "School Management System", km: "ប្រព័ន្ធគ្រប់គ្រងសាលារៀន" },
  meta: {
    en: "Team project • 6 developers • July 2026",
    km: "គម្រោងក្រុម • អ្នកអភិវឌ្ឍ ៦ នាក់ • កក្កដា ២០២៦",
  },
  desc: {
    en: "A school management system for Cambodian public schools, from grade 1 to grade 12, built in Laravel with three separate portals. Admins manage students, teachers, classes, timetables, exams and announcements. Teachers take attendance, set homework, enter grades and request their teaching schedule. Students see their timetable, grades, homework and attendance, and hand in homework online. Every screen works in both English and Khmer.",
    km: "ប្រព័ន្ធគ្រប់គ្រងសាលារៀនសម្រាប់សាលារៀនរដ្ឋនៅកម្ពុជា ចាប់ពីថ្នាក់ទី១ ដល់ថ្នាក់ទី១២ ដែលបង្កើតឡើងដោយ Laravel និងមានផ្ទាំងដាច់ដោយឡែកចំនួនបី។ អ្នកគ្រប់គ្រងអាចគ្រប់គ្រងសិស្ស គ្រូ ថ្នាក់រៀន កាលវិភាគ ការប្រឡង និងសេចក្តីប្រកាស។ គ្រូអាចស្រង់វត្តមាន ដាក់កិច្ចការផ្ទះ បញ្ចូលពិន្ទុ និងស្នើកាលវិភាគបង្រៀនរបស់ខ្លួន។ សិស្សអាចមើលកាលវិភាគ ពិន្ទុ កិច្ចការផ្ទះ និងវត្តមានរបស់ខ្លួន ព្រមទាំងប្រគល់កិច្ចការផ្ទះតាមអនឡាញ។ គ្រប់អេក្រង់ទាំងអស់អាចប្រើបានទាំងភាសាអង់គ្លេស និងភាសាខ្មែរ។",
  },
  goalTitle: { en: "The goal", km: "គោលដៅ" },
  goal: {
    en: "Help Cambodia's public schools, from grade 1 to grade 12, run their school system better: one place for students, teachers, classes, attendance, grades and homework, in Khmer as well as English.",
    km: "ជួយសាលារៀនរដ្ឋនៅកម្ពុជា ចាប់ពីថ្នាក់ទី១ ដល់ថ្នាក់ទី១២ ឱ្យគ្រប់គ្រងប្រព័ន្ធសាលារៀនបានកាន់តែប្រសើរ៖ កន្លែងតែមួយសម្រាប់សិស្ស គ្រូ ថ្នាក់រៀន វត្តមាន ពិន្ទុ និងកិច្ចការផ្ទះ ជាភាសាខ្មែរ និងភាសាអង់គ្លេស។",
  },
  github: { en: "View on GitHub", km: "មើលនៅលើ GitHub" },
  shotsTitle: { en: "Screenshots", km: "រូបថតអេក្រង់" },
  note: {
    en: "Screenshots from the app running locally with seeded sample data. The names are made up.",
    km: "រូបថតអេក្រង់ទាំងនេះ ថតពីកម្មវិធីដែលដំណើរការលើម៉ាស៊ីនផ្ទាល់ខ្លួន ជាមួយទិន្នន័យគំរូ។ ឈ្មោះទាំងអស់ជាឈ្មោះសមមតិ។",
  },
  portalsTitle: { en: "Three portals, one system", km: "ផ្ទាំងបី ប្រព័ន្ធតែមួយ" },
  builtTitle: { en: "What I built", km: "ផ្នែកដែលខ្ញុំបានបង្កើត" },
  builtIntro: {
    en: "Six of us built this in about two weeks. I owned the repository, so besides my own features I reviewed and merged everyone's branches.",
    km: "ពួកយើងប្រាំមួយនាក់បានបង្កើតគម្រោងនេះក្នុងរយៈពេលប្រហែលពីរសប្តាហ៍។ ខ្ញុំជាម្ចាស់ repository ដូច្នេះក្រៅពីមុខងាររបស់ខ្ញុំផ្ទាល់ ខ្ញុំក៏បានពិនិត្យ និង merge branch របស់សមាជិកទាំងអស់ផងដែរ។",
  },
  statsTitle: { en: "By the numbers", km: "តាមតួលេខ" },
};

// Shown in this order in the screenshot deck; 1.webp is also the card image on the home page.
const SHOT_SIZE = { width: 1584, height: 900 };
const SHOTS = [
  {
    src: "/images/school-system/1.webp",
    caption: {
      en: "The admin dashboard: school-wide totals and attendance for every class.",
      km: "ផ្ទាំងគ្រប់គ្រងរបស់អ្នកគ្រប់គ្រង៖ ចំនួនសរុបទូទាំងសាលា និងអត្រាវត្តមានរបស់ថ្នាក់នីមួយៗ។",
    },
  },
  {
    src: "/images/school-system/2.webp",
    caption: {
      en: "The weekly timetable for each class. Admins approve a schedule before teachers see it.",
      km: "កាលវិភាគប្រចាំសប្តាហ៍របស់ថ្នាក់នីមួយៗ។ អ្នកគ្រប់គ្រងត្រូវអនុម័តកាលវិភាគ មុនពេលគ្រូអាចមើលឃើញ។",
    },
  },
  {
    src: "/images/school-system/3.webp",
    caption: {
      en: "Student records with Khmer and Latin names, filtered by grade and track.",
      km: "បញ្ជីសិស្ស ដែលមានឈ្មោះជាអក្សរខ្មែរ និងអក្សរឡាតាំង អាចតម្រងតាមកម្រិតថ្នាក់ និងផ្នែកសិក្សា។",
    },
  },
  {
    src: "/images/school-system/4.webp",
    caption: {
      en: "Teachers take attendance by class and day, then export it to Excel or PDF.",
      km: "គ្រូស្រង់វត្តមានតាមថ្នាក់ និងតាមថ្ងៃ រួចនាំចេញជា Excel ឬ PDF។",
    },
  },
  {
    src: "/images/school-system/5.webp",
    caption: {
      en: "A whole class's exam scores on one page, with Excel and PDF export.",
      km: "ពិន្ទុប្រឡងរបស់ថ្នាក់ទាំងមូលនៅលើទំព័រតែមួយ ព្រមទាំងអាចនាំចេញជា Excel និង PDF។",
    },
  },
  {
    src: "/images/school-system/6.webp",
    caption: {
      en: "Search students, teachers, classes and exams from any page, using the keyboard to move through results.",
      km: "ស្វែងរកសិស្ស គ្រូ ថ្នាក់ និងការប្រឡងបានពីគ្រប់ទំព័រ ហើយអាចប្រើក្តារចុចដើម្បីរុករកលទ្ធផល។",
    },
  },
  {
    src: "/images/school-system/7.webp",
    caption: {
      en: "In-app notifications for new homework, grades and announcements.",
      km: "ការជូនដំណឹងក្នុងកម្មវិធី សម្រាប់កិច្ចការផ្ទះថ្មី ពិន្ទុ និងសេចក្តីប្រកាស។",
    },
  },
  {
    src: "/images/school-system/8.webp",
    caption: {
      en: "The student portal in Khmer. Each user's language is saved to their account.",
      km: "ផ្ទាំងសិស្សជាភាសាខ្មែរ។ ភាសាដែលអ្នកប្រើម្នាក់ៗជ្រើសរើស ត្រូវបានរក្សាទុកក្នុងគណនីរបស់ពួកគេ។",
    },
  },
];

const DECK = SHOTS.map((s) => ({ ...s, ...SHOT_SIZE }));

const PORTALS = [
  {
    title: { en: "Admin", km: "អ្នកគ្រប់គ្រង" },
    items: [
      { en: "Manage students, teachers and classes", km: "គ្រប់គ្រងសិស្ស គ្រូ និងថ្នាក់រៀន" },
      { en: "Build and approve weekly timetables", km: "រៀបចំ និងអនុម័តកាលវិភាគប្រចាំសប្តាហ៍" },
      { en: "Create exams and review every class's scores", km: "បង្កើតការប្រឡង និងពិនិត្យពិន្ទុរបស់គ្រប់ថ្នាក់" },
      { en: "Track attendance and post announcements", km: "តាមដានវត្តមាន និងផ្សព្វផ្សាយសេចក្តីប្រកាស" },
    ],
  },
  {
    title: { en: "Teacher", km: "គ្រូ" },
    items: [
      { en: "Take daily attendance for each class", km: "ស្រង់វត្តមានប្រចាំថ្ងៃសម្រាប់ថ្នាក់នីមួយៗ" },
      {
        en: "Set homework with file attachments and grade what students hand in",
        km: "ដាក់កិច្ចការផ្ទះជាមួយឯកសារភ្ជាប់ និងដាក់ពិន្ទុលើកិច្ចការដែលសិស្សប្រគល់",
      },
      { en: "Enter exam scores in a gradebook", km: "បញ្ចូលពិន្ទុប្រឡងក្នុងសៀវភៅពិន្ទុ" },
      { en: "Mark their availability and request a schedule", km: "កំណត់ពេលទំនេររបស់ខ្លួន និងស្នើកាលវិភាគបង្រៀន" },
    ],
  },
  {
    title: { en: "Student", km: "សិស្ស" },
    items: [
      { en: "See their timetable and today's classes", km: "មើលកាលវិភាគ និងម៉ោងសិក្សាថ្ងៃនេះ" },
      { en: "Check grades and attendance, and download them", km: "ពិនិត្យពិន្ទុ និងវត្តមាន ហើយទាញយកបាន" },
      { en: "Hand in homework online", km: "ប្រគល់កិច្ចការផ្ទះតាមអនឡាញ" },
      {
        en: "Get notified about new homework, grades and announcements",
        km: "ទទួលការជូនដំណឹងអំពីកិច្ចការផ្ទះថ្មី ពិន្ទុ និងសេចក្តីប្រកាស",
      },
    ],
  },
];

// Taken from my own commits in the repository.
const BUILT = [
  {
    title: { en: "Auth and roles", km: "ការផ្ទៀងផ្ទាត់ និងតួនាទី" },
    desc: {
      en: "Login, password reset, the admin, teacher and student roles, and middleware that keeps each portal to its own role. It was the first feature in, and everything else was built on it.",
      km: "ការចូលប្រើ ការកំណត់ពាក្យសម្ងាត់ឡើងវិញ តួនាទីអ្នកគ្រប់គ្រង គ្រូ និងសិស្ស ព្រមទាំង middleware ដែលកំណត់ឱ្យផ្ទាំងនីមួយៗប្រើបានតែតួនាទីរបស់វា។ នេះជាមុខងារដំបូងគេ ហើយមុខងារផ្សេងទៀតទាំងអស់ត្រូវបានបង្កើតនៅលើវា។",
    },
  },
  {
    title: { en: "Wiring it together", km: "ភ្ជាប់អ្វីៗទាំងអស់ចូលគ្នា" },
    desc: {
      en: "Merged the team's feature branches, resolved conflicts, and connected the teacher and student pages to real data. They had started out as static mockups.",
      km: "Merge branch មុខងាររបស់ក្រុម ដោះស្រាយ conflict និងភ្ជាប់ទំព័រគ្រូ និងទំព័រសិស្សទៅនឹងទិន្នន័យពិត។ ទំព័រទាំងនោះដំបូងឡើយគ្រាន់តែជាគំរូ static ប៉ុណ្ណោះ។",
    },
  },
  {
    title: { en: "Exams and homework", km: "ការប្រឡង និងកិច្ចការផ្ទះ" },
    desc: {
      en: "Admin exam management, homework file attachments, student submissions and teacher grading. Teachers can only create exams for the subjects they're assigned to.",
      km: "ការគ្រប់គ្រងការប្រឡងសម្រាប់អ្នកគ្រប់គ្រង ឯកសារភ្ជាប់នៃកិច្ចការផ្ទះ ការប្រគល់កិច្ចការរបស់សិស្ស និងការដាក់ពិន្ទុរបស់គ្រូ។ គ្រូអាចបង្កើតការប្រឡងបានតែសម្រាប់មុខវិជ្ជាដែលខ្លួនត្រូវបានចាត់តាំងប៉ុណ្ណោះ។",
    },
  },
  {
    title: { en: "Notifications", km: "ការជូនដំណឹង" },
    desc: {
      en: "Six kinds of in-app notification, saved in the database, behind a bell with an unread count and a mark-all-read button.",
      km: "ការជូនដំណឹងក្នុងកម្មវិធីចំនួនប្រាំមួយប្រភេទ ដែលរក្សាទុកក្នុងមូលដ្ឋានទិន្នន័យ ជាមួយកណ្តឹងដែលបង្ហាញចំនួនមិនទាន់អាន និងប៊ូតុងសម្គាល់ថាបានអានទាំងអស់។",
    },
  },
  {
    title: { en: "Exports", km: "ការនាំចេញ" },
    desc: {
      en: "CSV and PDF downloads for attendance, gradebooks and student grades, sharing one reusable trait. The CSVs carry a UTF-8 marker so Khmer names open correctly in Excel.",
      km: "ការទាញយកជា CSV និង PDF សម្រាប់វត្តមាន សៀវភៅពិន្ទុ និងពិន្ទុសិស្ស ដោយប្រើ trait តែមួយដែលអាចប្រើឡើងវិញបាន។ ឯកសារ CSV មានសញ្ញា UTF-8 ដើម្បីឱ្យឈ្មោះជាភាសាខ្មែរបង្ហាញត្រឹមត្រូវនៅក្នុង Excel។",
    },
  },
  {
    title: { en: "Search", km: "ការស្វែងរក" },
    desc: {
      en: "A search bar in each portal with keyboard navigation and a loading state. Every result is escaped before it is shown, so a name can't inject HTML into the page.",
      km: "របារស្វែងរកនៅក្នុងផ្ទាំងនីមួយៗ ដែលអាចរុករកដោយក្តារចុច និងមានស្ថានភាពកំពុងផ្ទុក។ លទ្ធផលនីមួយៗត្រូវបាន escape មុនពេលបង្ហាញ ដូច្នេះឈ្មោះណាមួយមិនអាចបញ្ចូល HTML ទៅក្នុងទំព័របានទេ។",
    },
  },
  {
    title: { en: "English and Khmer", km: "ភាសាអង់គ្លេស និងភាសាខ្មែរ" },
    desc: {
      en: "Translation files for every screen, a middleware that applies the right language, and each user's choice saved to their account.",
      km: "ឯកសារបកប្រែសម្រាប់គ្រប់អេក្រង់ middleware ដែលកំណត់ភាសាឱ្យត្រឹមត្រូវ និងការជ្រើសរើសភាសារបស់អ្នកប្រើម្នាក់ៗដែលរក្សាទុកក្នុងគណនីរបស់ពួកគេ។",
    },
  },
];

// Counted from the repository (app/Models, git shortlog).
const STATS = [
  {
    label: { en: "Portals", km: "ផ្ទាំង" },
    value: PORTALS.length,
    desc: { en: "Admin, teacher and student, each with its own pages.", km: "អ្នកគ្រប់គ្រង គ្រូ និងសិស្ស ដែលនីមួយៗមានទំព័រផ្ទាល់ខ្លួន។" },
  },
  {
    label: { en: "Languages", km: "ភាសា" },
    value: 2,
    desc: { en: "English and Khmer on every screen.", km: "ភាសាអង់គ្លេស និងភាសាខ្មែរ នៅគ្រប់អេក្រង់។" },
  },
  {
    label: { en: "Data models", km: "ម៉ូដែលទិន្នន័យ" },
    value: 14,
    desc: {
      en: "From students and classes to exam results and homework submissions.",
      km: "ចាប់ពីសិស្ស និងថ្នាក់រៀន រហូតដល់លទ្ធផលប្រឡង និងកិច្ចការផ្ទះដែលបានប្រគល់។",
    },
  },
  {
    label: { en: "My commits", km: "Commit របស់ខ្ញុំ" },
    value: 35,
    desc: { en: "The most of the six people on the team.", km: "ច្រើនជាងគេក្នុងចំណោមសមាជិកក្រុមទាំងប្រាំមួយនាក់។" },
  },
];

export default function SchoolSystem() {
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

            <div className="ss-goal">
              <h2 className="ss-goal-title">{tr(COPY.goalTitle)}</h2>
              <p className="ss-goal-text">{tr(COPY.goal)}</p>
            </div>

            <div className="hp-cta-row">
              <a className="hp-btn hp-btn-primary" href={GITHUB} target="_blank" rel="noopener noreferrer">
                {tr(COPY.github)}
              </a>
            </div>

            <ul className="hp-chips" style={{ marginTop: "2rem" }}>
              <li>Laravel</li>
              <li>PHP</li>
              <li>MySQL</li>
              <li>Blade</li>
              <li>JavaScript</li>
              <li>dompdf</li>
            </ul>

            <EvidenceStack shots={DECK} title={COPY.shotsTitle} note={COPY.note} />

            <h2 className="ss-h2">{tr(COPY.portalsTitle)}</h2>
            <div className="ss-portals">
              {PORTALS.map((p) => (
                <div key={p.title.en} className="ss-portal">
                  <h3 className="hp-h3">{tr(p.title)}</h3>
                  <ul className="ss-list">
                    {p.items.map((item) => (
                      <li key={item.en}>{tr(item)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h2 className="ss-h2">{tr(COPY.builtTitle)}</h2>
            <p className="hp-about-text">{tr(COPY.builtIntro)}</p>
            <ul className="ss-built">
              {BUILT.map((b) => (
                <li key={b.title.en} className="ss-built-item">
                  <h3 className="ss-built-title">{tr(b.title)}</h3>
                  <p className="ss-built-desc">{tr(b.desc)}</p>
                </li>
              ))}
            </ul>

            <h2 className="ss-h2">{tr(COPY.statsTitle)}</h2>
            <Stats items={STATS} title={COPY.statsTitle} />
          </div>
        </div>
      </section>
    </div>
  );
}
