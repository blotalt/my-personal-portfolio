import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
// Your face photo — swap src/assets/hero.png for your selfie (same filename).
import heroImg from "./assets/hero.png";
import MatrixRain from "./MatrixRain";
import LanguageToggle from "./LanguageToggle";
import ProjectStack from "./ProjectStack";
import SkillRows from "./SkillRows";
import Stats from "./Stats";
import ContactForm from "./ContactForm";
import SubjectCard from "./SubjectCard";
import CipherFlag from "./CipherFlag";
import { useLang } from "./i18n";

// The "Download CV" button appears once the compiled CV is saved as cv/Chhayhour_Ly_CV.pdf
// (compile cv/Chhayhour_Ly_CV.tex in Overleaf). No PDF, no button, so it is never a dead link.
const CV_URL = Object.values(
  import.meta.glob("../cv/*.pdf", { eager: true, query: "?url", import: "default" })
)[0];

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/*  Text is written as { en, km } pairs. Plain strings (tech names,    */
/*  brand names) stay the same in both languages.                      */
/* ------------------------------------------------------------------ */

const EMAIL = "baska7gzihkara71@gmail.com";
const TELEGRAM = "WINSTON_GILBERT";
const TELEGRAM_URL = `https://t.me/${TELEGRAM}`;
const FLAG = "software engineer/IT";

const TEAM_OF_8 = { en: "8 engineers", km: "មានវិស្វករ ៨ នាក់" };

const STACK = [
  {
    label: { en: "Frontend", km: "ផ្នែកខាងមុខ" },
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    label: { en: "Backend", km: "ផ្នែកខាងក្រោយ" },
    items: ["Laravel", "PHP", "MySQL", "phpMyAdmin"],
  },
  {
    label: { en: "Data structures", km: "រចនាសម្ព័ន្ធទិន្នន័យ" },
    items: ["Linked list", "Tree", "Queue", "Stack", "Graph"],
  },
  {
    label: { en: "Tools", km: "ឧបករណ៍" },
    items: ["Git & GitHub", "Figma", "Linux / WSL", "VMware", "Packet Tracer"],
  },
];

const FEATURED = {
  category: { en: "Full-stack web", km: "វេប Full-stack" },
  title: { en: "School Management System", km: "ប្រព័ន្ធគ្រប់គ្រងសាលារៀន" },
  meta: { en: "Team project, 6 developers", km: "គម្រោងក្រុម មានអ្នកអភិវឌ្ឍ ៦ នាក់" },
  desc: {
    en: "A Laravel school system built to help Cambodia's public schools, from grade 1 to grade 12, run day to day, with separate admin, teacher and student portals in English and Khmer. I built the login and role foundation, merged the team's work, and added exams, homework hand-in, notifications, CSV/PDF exports and search.",
    km: "ប្រព័ន្ធគ្រប់គ្រងសាលារៀនដែលបង្កើតដោយ Laravel ដើម្បីជួយសាលារៀនរដ្ឋនៅកម្ពុជា ចាប់ពីថ្នាក់ទី១ ដល់ថ្នាក់ទី១២ ក្នុងការគ្រប់គ្រងប្រចាំថ្ងៃ មានផ្ទាំងដាច់ដោយឡែកសម្រាប់អ្នកគ្រប់គ្រង គ្រូ និងសិស្ស ជាភាសាអង់គ្លេស និងភាសាខ្មែរ។ ខ្ញុំបានបង្កើតមូលដ្ឋាននៃការចូលប្រើ និងតួនាទី merge ការងាររបស់ក្រុម ហើយបន្ថែមការប្រឡង ការប្រគល់កិច្ចការផ្ទះ ការជូនដំណឹង ការនាំចេញជា CSV/PDF និងការស្វែងរក។",
  },
  stack: ["Laravel", "PHP", "MySQL", "JavaScript"],
  to: "/projects/school-system",
  image: "/images/school-system/1.webp",
  alt: {
    en: "School Management System admin dashboard: school-wide totals and attendance per class",
    km: "ផ្ទាំងគ្រប់គ្រងរបស់ប្រព័ន្ធគ្រប់គ្រងសាលារៀន៖ ចំនួនសរុបទូទាំងសាលា និងវត្តមានតាមថ្នាក់",
  },
};

const PROJECTS = [
  {
    category: { en: "Full-stack e-commerce", km: "វេបពាណិជ្ជកម្ម Full-stack" },
    title: "Chamber",
    meta: { en: "Team project, 3 developers", km: "គម្រោងក្រុម មានអ្នកអភិវឌ្ឍ ៣ នាក់" },
    desc: {
      en: "A sneaker and running-shoe store built with Laravel, React and TypeScript: size, colour and price filters, stock per colour and size, KHQR payments, order tracking and an admin dashboard. I built the back end: the data model, catalogue API, orders, the KHQR payment service, order tracking and the admin API, with 164 passing tests.",
      km: "ហាងលក់ស្បែកជើងប៉ាតា និងស្បែកជើងរត់ ដែលបង្កើតឡើងដោយ Laravel React និង TypeScript៖ ការតម្រងតាមទំហំ ពណ៌ និងតម្លៃ ស្តុកតាមពណ៌និងទំហំ ការបង់ប្រាក់ដោយ KHQR ការតាមដានការបញ្ជាទិញ និងផ្ទាំងគ្រប់គ្រង។ ខ្ញុំបានបង្កើតផ្នែកខាងក្រោយ៖ ម៉ូដែលទិន្នន័យ API កាតាឡុក ការបញ្ជាទិញ សេវាបង់ប្រាក់ KHQR ការតាមដានការបញ្ជាទិញ និង API សម្រាប់អ្នកគ្រប់គ្រង ជាមួយតេស្តចំនួន ១៦៤ ដែលឆ្លងកាត់ទាំងអស់។",
    },
    stack: ["Laravel", "React", "TypeScript", "Inertia", "MySQL", "KHQR"],
    to: "/projects/chamber",
    image: "/images/chamber/1.webp",
    alt: {
      en: "Chamber storefront home page: a sneaker shop with a 'Step Into Your Stride' hero",
      km: "ទំព័រដើមរបស់ហាង Chamber៖ ហាងស្បែកជើងប៉ាតា ដែលមានចំណងជើង 'Step Into Your Stride'",
    },
  },
  {
    category: { en: "Full-stack web", km: "វេប Full-stack" },
    title: "KhmerRice",
    meta: { en: `CS262 team project, ${TEAM_OF_8.en}`, km: `គម្រោងក្រុម CS262 ${TEAM_OF_8.km}` },
    desc: {
      en: "A Cambodian rice-market web app for browsing varieties and tracking prices. I built the variety filtering, AJAX-powered search, paginated market news, and the Bootstrap modal flows on a Laravel + MySQL backend.",
      km: "កម្មវិធីវេបទីផ្សារស្រូវអង្ករកម្ពុជា សម្រាប់រុករកពូជស្រូវ និងតាមដានតម្លៃ។ ខ្ញុំបានបង្កើតមុខងារតម្រងពូជស្រូវ ការស្វែងរកដោយប្រើ AJAX ព័ត៌មានទីផ្សារដែលបែងចែកជាទំព័រ និងលំហូរ modal របស់ Bootstrap លើផ្នែកខាងក្រោយ Laravel + MySQL។",
    },
    stack: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    to: "/projects/khmerrice",
    image: "/images/khmerrice/1.png",
    alt: {
      en: "KhmerRice home page: rice-price tracker with a paddy-field hero",
      km: "ទំព័រដើមរបស់ KhmerRice៖ កម្មវិធីតាមដានតម្លៃស្រូវ ជាមួយរូបភាពវាលស្រែ",
    },
  },
  {
    category: { en: "Systems analysis", km: "ការវិភាគប្រព័ន្ធ" },
    title: { en: "Gym System Analysis", km: "ការវិភាគប្រព័ន្ធកន្លែងហាត់ប្រាណ" },
    meta: { en: `CS233 team project, ${TEAM_OF_8.en}`, km: `គម្រោងក្រុម CS233 ${TEAM_OF_8.km}` },
    desc: {
      en: "A systems-analysis study of a small gym's paper-based workflow. I modeled the current process as BPMN diagrams in Camunda, then designed the context and level-0/1 DFDs for a proposed digital system with QR check-in and an analytics dashboard.",
      km: "ការសិក្សាវិភាគប្រព័ន្ធលើដំណើរការការងារដែលប្រើក្រដាស របស់កន្លែងហាត់ប្រាណតូចមួយ។ ខ្ញុំបានគូរដំណើរការបច្ចុប្បន្នជាដ្យាក្រាម BPMN ក្នុង Camunda បន្ទាប់មករចនា DFD កម្រិត context និងកម្រិត 0/1 សម្រាប់ប្រព័ន្ធឌីជីថលដែលបានស្នើឡើង ដែលមានការចុះវត្តមានដោយស្កេន QR និងផ្ទាំងវិភាគទិន្នន័យ។",
    },
    stack: ["BPMN", "DFD", "Camunda", "Fishbone"],
    to: "/projects/gym-system-analysis",
  },
  {
    category: { en: "Networking", km: "បណ្តាញ" },
    title: { en: "Routed Network Labs", km: "ការអនុវត្តបណ្តាញរ៉ោតទ័រ" },
    meta: "Cisco Packet Tracer",
    desc: {
      en: "Multi-router topologies configured from the CLI — single/multi-area OSPF, NAT/PAT, access control lists, and SSH — written up as formal lab reports.",
      km: "ការកំណត់រចនាសម្ព័ន្ធ topology ដែលមានរ៉ោតទ័រច្រើន តាមរយៈ CLI — OSPF តំបន់តែមួយ/ច្រើនតំបន់ NAT/PAT បញ្ជីគ្រប់គ្រងការចូលប្រើ (ACL) និង SSH — ហើយសរសេរជារបាយការណ៍ lab ផ្លូវការ។",
    },
    stack: ["Cisco", "OSPF", "NAT", "ACL"],
  },
  {
    category: { en: "UI/UX design", km: "ការរចនា UI/UX" },
    title: "SleepTrack",
    meta: { en: "Mobile app, in progress", km: "កម្មវិធីទូរស័ព្ទ កំពុងអភិវឌ្ឍ" },
    desc: {
      en: "A sleep-tracking app I'm designing in Figma — building out keyframed button animations and linking screens into a navigable prototype. Still a work in progress.",
      km: "កម្មវិធីតាមដានការគេង ដែលខ្ញុំកំពុងរចនាក្នុង Figma — បង្កើតចលនាប៊ូតុងដោយប្រើ keyframe និងភ្ជាប់អេក្រង់នានាឱ្យក្លាយជាគំរូដើម (prototype) ដែលអាចចុចរុករកបាន។ នៅកំពុងធ្វើនៅឡើយ។",
    },
    stack: ["Figma", "Prototyping", "UI/UX"],
  },
  {
    category: { en: "Hobby, outside programming", km: "ចំណូលចិត្ត ក្រៅពីការសរសេរកម្មវិធី" },
    title: { en: "CTF Challenges", km: "ការប្រកួត CTF" },
    meta: { en: "picoCTF and MPTC, for fun", km: "picoCTF និង MPTC ដើម្បីកម្សាន្ត" },
    desc: {
      en: "A hobby on the side that keeps my problem-solving sharp — working through cryptography, web, OSINT, and forensics puzzles in my spare time.",
      km: "ចំណូលចិត្តក្រៅម៉ោង ដែលជួយឱ្យជំនាញដោះស្រាយបញ្ហារបស់ខ្ញុំមុតស្រួចជានិច្ច — ដោះស្រាយល្បែងប្រាជ្ញាផ្នែក cryptography វេប OSINT និង forensics ក្នុងពេលទំនេរ។",
    },
    stack: ["Cryptography", "Web", "OSINT"],
  },
];

const HABITS = [
  {
    category: { en: "Web hacking", km: "សន្តិសុខវេប" },
    title: "PortSwigger Labs",
    meta: {
      en: "Web Security Academy, complete beginner",
      km: "Web Security Academy ជាអ្នកចាប់ផ្តើមដំបូង",
    },
    desc: {
      en: "I'm brand new to web hacking, so I'm working through PortSwigger's Web Security Academy from the basics up — reading each topic, then trying the lab myself to see how the vulnerability actually works.",
      km: "ខ្ញុំទើបតែចាប់ផ្តើមរៀន web hacking ដូច្នេះខ្ញុំកំពុងរៀនតាម Web Security Academy របស់ PortSwigger ពីមូលដ្ឋានឡើងទៅ — អានប្រធានបទនីមួយៗ រួចសាកល្បងធ្វើ lab ដោយខ្លួនឯង ដើម្បីយល់ពីរបៀបដែលចំណុចខ្សោយនោះដំណើរការពិតប្រាកដ។",
    },
    stack: [{ en: "Web security", km: "សន្តិសុខវេប" }, "Burp Suite", "SQL injection", "XSS"],
  },
  {
    category: { en: "For fun", km: "ដើម្បីកម្សាន្ត" },
    title: "TryHackMe",
    meta: {
      en: "My favorite rooms, in my spare time",
      km: "Room ដែលខ្ញុំចូលចិត្ត ក្នុងពេលទំនេរ",
    },
    desc: {
      en: "Where I go to have fun with security — picking the rooms I enjoy most and working through them hands-on in the browser labs.",
      km: "កន្លែងដែលខ្ញុំរីករាយជាមួយផ្នែកសន្តិសុខ — ជ្រើសរើស room ដែលខ្ញុំចូលចិត្តបំផុត ហើយអនុវត្តផ្ទាល់នៅក្នុង lab តាមកម្មវិធីរុករក (browser)។",
    },
    stack: ["Rooms", { en: "Hands-on labs", km: "ការអនុវត្តផ្ទាល់" }, "Linux"],
  },
  {
    category: { en: "Curiosity", km: "ការចង់ដឹងចង់ឃើញ" },
    title: { en: "Technical Research", km: "ការស្រាវជ្រាវបច្ចេកទេស" },
    meta: {
      en: "New technology, whenever something catches my eye",
      km: "បច្ចេកវិទ្យាថ្មីៗ រាល់ពេលដែលមានអ្វីទាក់ទាញចំណាប់អារម្មណ៍ខ្ញុំ",
    },
    desc: {
      en: "I love digging into how things work — reading up on technical topics, following new technology as it comes out, and trying it myself so I understand it rather than just knowing the name.",
      km: "ខ្ញុំចូលចិត្តស្វែងយល់ឱ្យស៊ីជម្រៅពីរបៀបដែលអ្វីៗដំណើរការ — អានអំពីប្រធានបទបច្ចេកទេស តាមដានបច្ចេកវិទ្យាថ្មីៗនៅពេលវាចេញមក ហើយសាកល្បងវាដោយខ្លួនឯង ដើម្បីឱ្យខ្ញុំយល់ពិតប្រាកដ ជាជាងគ្រាន់តែស្គាល់ឈ្មោះ។",
    },
    stack: [
      { en: "Research", km: "ការស្រាវជ្រាវ" },
      { en: "New tech", km: "បច្ចេកវិទ្យាថ្មី" },
      { en: "Self-learning", km: "ការរៀនដោយខ្លួនឯង" },
    ],
  },
];

// `note` is kept for reference but not shown on the page.
const SCHOOLS = [
  {
    when: { en: "2026 – now", km: "២០២៦ – បច្ចុប្បន្ន" },
    title: { en: "BSc Cybersecurity", km: "បរិញ្ញាបត្រ សន្តិសុខសាយប័រ" },
    place: { en: "CamTech University", km: "សាកលវិទ្យាល័យ CamTech" },
    note: {
      en: "Year 2. Transferred in from computer science and completing the year 1–2 cybersecurity courses.",
      km: "ឆ្នាំទី២។ ផ្ទេរមកពីផ្នែកវិទ្យាសាស្ត្រកុំព្យូទ័រ ហើយកំពុងបំពេញមុខវិជ្ជាសន្តិសុខសាយប័រឆ្នាំទី១–២។",
    },
  },
  {
    when: { en: "2024 – 2026", km: "២០២៤ – ២០២៦" },
    title: { en: "Computer Science (transferred)", km: "វិទ្យាសាស្ត្រកុំព្យូទ័រ (បានផ្ទេរ)" },
    place: { en: "Paragon International University", km: "សាកលវិទ្យាល័យអន្តរជាតិ Paragon" },
    note: {
      en: "Two years of coursework spanning data structures, applied statistics, digital logic, and computer networking.",
      km: "ការសិក្សារយៈពេលពីរឆ្នាំ ដែលគ្របដណ្តប់លើរចនាសម្ព័ន្ធទិន្នន័យ ស្ថិតិអនុវត្ត តក្កវិទ្យាឌីជីថល និងបណ្តាញកុំព្យូទ័រ។",
    },
  },
  {
    when: { en: "2024", km: "២០២៤" },
    title: { en: "High school graduate", km: "បញ្ចប់ការសិក្សាវិទ្យាល័យ" },
    place: { en: "BELTEI International School", km: "សាលាអន្តរជាតិ BELTEI" },
    note: {
      en: "Active in public speaking, Khmer debate, and English writing — competing in both languages.",
      km: "សកម្មក្នុងការនិយាយជាសាធារណៈ ការជជែកដេញដោលជាភាសាខ្មែរ និងការសរសេរជាភាសាអង់គ្លេស — ចូលរួមប្រកួតទាំងពីរភាសា។",
    },
  },
];

const CERTIFICATES = [
  {
    when: { en: "Dec 2025", km: "ធ្នូ ២០២៥" },
    title: { en: "Java & Front-End Web Development", km: "ការអភិវឌ្ឍ Java និងវេប Front-End" },
    place: { en: "ETEC Center", km: "មជ្ឈមណ្ឌល ETEC" },
    links: [
      { to: "/certificates/java", label: { en: "Java certificate", km: "វិញ្ញាបនបត្រ Java" } },
      { to: "/certificates/frontend", label: { en: "Front-end certificate", km: "វិញ្ញាបនបត្រ Front-end" } },
    ],
  },
  {
    when: { en: "Oct 2025", km: "តុលា ២០២៥" },
    title: { en: "Security & Networking Foundations", km: "មូលដ្ឋានគ្រឹះសន្តិសុខ និងបណ្តាញ" },
    place: "Salacyber",
    links: [{ to: "/certificates/salacyber", label: { en: "Salacyber certificate", km: "វិញ្ញាបនបត្រ Salacyber" } }],
  },
];

// Count-up figures in About. Every value comes from the data above, so they stay true.
const STUDY_SINCE = 2024; // started computer science at Paragon
const STATS_TITLE = { en: "At a glance", km: "ទិដ្ឋភាពទូទៅ" };
const STATS = [
  {
    label: { en: "Projects", km: "គម្រោង" },
    value: 1 + PROJECTS.length, // FEATURED (School Management System) + the rest of the Work list
    desc: {
      en: "Everything under Work, from team web apps to network labs.",
      km: "គ្រប់គម្រោងនៅក្នុងផ្នែកការងារ ចាប់ពីកម្មវិធីវេបជាក្រុម រហូតដល់ការអនុវត្តបណ្តាញ។",
    },
  },
  {
    label: { en: "Certificates", km: "វិញ្ញាបនបត្រ" },
    value: CERTIFICATES.reduce((n, c) => n + c.links.length, 0),
    desc: {
      en: "Java, front-end web development, and security and networking foundations.",
      km: "Java ការអភិវឌ្ឍវេប Front-end និងមូលដ្ឋានគ្រឹះសន្តិសុខ និងបណ្តាញ។",
    },
  },
  {
    label: { en: "Years of study", km: "ឆ្នាំនៃការសិក្សា" },
    value: new Date().getFullYear() - STUDY_SINCE,
    suffix: "+",
    desc: {
      en: "Computer science at Paragon, now cybersecurity at CamTech.",
      km: "វិទ្យាសាស្ត្រកុំព្យូទ័រនៅ Paragon ហើយឥឡូវសន្តិសុខសាយប័រនៅ CamTech។",
    },
  },
  {
    label: { en: "Languages", km: "ភាសា" },
    value: 2,
    desc: {
      en: "I work, write and present in Khmer and English.",
      km: "ខ្ញុំធ្វើការ សរសេរ និងធ្វើបទបង្ហាញជាភាសាខ្មែរ និងអង់គ្លេស។",
    },
  },
];

const BASED_IN = { en: "Based in", km: "ទីលំនៅ" };
const PHNOM_PENH = { en: "Phnom Penh, Cambodia", km: "ភ្នំពេញ កម្ពុជា" };
const OPEN_TO_INTERNSHIPS = { en: "Open to internships", km: "កំពុងស្វែងរកឱកាសកម្មសិក្សា" };

const FACTS = [
  [BASED_IN, PHNOM_PENH],
  [{ en: "Languages", km: "ភាសា" }, { en: "Khmer and English", km: "ខ្មែរ និងអង់គ្លេស" }],
  [{ en: "Builds", km: "បង្កើត" }, { en: "Full-stack web", km: "វេប Full-stack" }],
  [{ en: "Learning", km: "កំពុងរៀន" }, { en: "Web hacking with PortSwigger", km: "Web hacking ជាមួយ PortSwigger" }],
  [
    { en: "Off hours", km: "ពេលទំនេរ" },
    { en: "CTFs, TryHackMe, and researching new tech", km: "CTF TryHackMe និងការស្រាវជ្រាវបច្ចេកវិទ្យាថ្មី" },
  ],
  [{ en: "Status", km: "ស្ថានភាព" }, OPEN_TO_INTERNSHIPS],
];

const ABOUT = [
  {
    en: "I'm a second-year cybersecurity student at CamTech University in Phnom Penh, after two years of computer science at Paragon International University. I'm focused on software engineering — I like the whole stack, from designing an interface to wiring up the backend and getting it to actually run. Most of my work comes from coursework and team projects: a school management system, a rice-market web app, system-analysis studies, and network labs.",
    km: "ខ្ញុំជានិស្សិតឆ្នាំទីពីរ ផ្នែកសន្តិសុខសាយប័រ នៅសាកលវិទ្យាល័យ CamTech ក្នុងរាជធានីភ្នំពេញ បន្ទាប់ពីបានសិក្សាវិទ្យាសាស្ត្រកុំព្យូទ័ររយៈពេលពីរឆ្នាំ នៅសាកលវិទ្យាល័យអន្តរជាតិ Paragon។ ខ្ញុំផ្តោតលើវិស្វកម្មផ្នែកទន់ — ខ្ញុំចូលចិត្តគ្រប់ផ្នែកទាំងអស់ ចាប់ពីការរចនាចំណុចប្រទាក់ រហូតដល់ការភ្ជាប់ផ្នែកខាងក្រោយ និងធ្វើឱ្យវាដំណើរការបានពិតប្រាកដ។ ការងារភាគច្រើនរបស់ខ្ញុំ មកពីកិច្ចការសិក្សា និងគម្រោងក្រុម៖ ប្រព័ន្ធគ្រប់គ្រងសាលារៀន កម្មវិធីវេបទីផ្សារស្រូវអង្ករ ការសិក្សាវិភាគប្រព័ន្ធ និងការអនុវត្តបណ្តាញ។",
  },
  {
    en: "Capture-the-flag is a hobby I keep on the side to stay sharp, and I've just started learning web hacking from scratch through PortSwigger's labs, with TryHackMe for the rooms I enjoy most. I also love researching technical topics and learning about new technology as it comes out. I work in both Khmer and English, and I care about shipping things that run rather than demos that only look the part.",
    km: "Capture-the-flag (CTF) គឺជាចំណូលចិត្តក្រៅម៉ោង ដែលជួយឱ្យខ្ញុំរក្សាភាពមុតស្រួច ហើយខ្ញុំទើបតែចាប់ផ្តើមរៀន web hacking ពីសូន្យ តាមរយៈ lab របស់ PortSwigger និងប្រើ TryHackMe សម្រាប់ room ដែលខ្ញុំចូលចិត្តបំផុត។ ខ្ញុំក៏ចូលចិត្តស្រាវជ្រាវប្រធានបទបច្ចេកទេស និងរៀនអំពីបច្ចេកវិទ្យាថ្មីៗនៅពេលវាចេញមកដែរ។ ខ្ញុំធ្វើការបានទាំងភាសាខ្មែរ និងភាសាអង់គ្លេស ហើយខ្ញុំយកចិត្តទុកដាក់លើការបង្កើតអ្វីដែលដំណើរការបានពិតប្រាកដ ជាជាងគំរូបង្ហាញដែលគ្រាន់តែមើលទៅល្អ។",
  },
  {
    en: "I enjoy working with others to turn ideas into practical solutions. I believe discipline, clear communication, and teamwork are just as important as technical skills. When facing challenges, I like to analyze the problem, discuss different approaches, and find solutions that are efficient and easy for everyone on the team to understand and maintain. I'm always willing to learn from others, share what I know, and contribute to building projects that are reliable and meaningful.",
    km: "ខ្ញុំចូលចិត្តធ្វើការជាមួយអ្នកដទៃ ដើម្បីបំប្លែងគំនិតទៅជាដំណោះស្រាយជាក់ស្តែង។ ខ្ញុំជឿថា វិន័យ ការប្រាស្រ័យទាក់ទងច្បាស់លាស់ និងការងារជាក្រុម គឺសំខាន់ដូចគ្នានឹងជំនាញបច្ចេកទេសដែរ។ នៅពេលជួបបញ្ហាប្រឈម ខ្ញុំចូលចិត្តវិភាគបញ្ហា ពិភាក្សាពីវិធីសាស្ត្រផ្សេងៗ និងស្វែងរកដំណោះស្រាយដែលមានប្រសិទ្ធភាព ហើយងាយស្រួលសម្រាប់សមាជិកក្រុមទាំងអស់ក្នុងការយល់ និងថែទាំ។ ខ្ញុំតែងតែសុខចិត្តរៀនពីអ្នកដទៃ ចែករំលែកអ្វីដែលខ្ញុំដឹង និងចូលរួមកសាងគម្រោងដែលអាចទុកចិត្តបាន និងមានអត្ថន័យ។",
  },
];

// Section names: used by the nav and by each section's sticky label
const LABELS = {
  work: { en: "Work", km: "ការងារ" },
  toolkit: { en: "Toolkit", km: "ជំនាញ" },
  about: { en: "About", km: "អំពីខ្ញុំ" },
  habits: { en: "Habits", km: "ទម្លាប់" },
  education: { en: "Education", km: "ការសិក្សា" },
  contact: { en: "Contact", km: "ទំនាក់ទំនង" },
};

const COPY = {
  skip: { en: "Skip to work", km: "រំលងទៅការងារ" },
  sections: { en: "Sections", km: "ផ្នែក" },
  photoAlt: {
    en: "Chhayhour Ly at a laterite temple ruin",
    km: "Chhayhour Ly នៅប្រាសាទបុរាណធ្វើពីថ្មបាយក្រៀម",
  },
  lede: {
    en: "I'm a software engineer who builds web applications end to end — React on the surface, Laravel underneath. Second-year cybersecurity student at CamTech University, Phnom Penh.",
    km: "ខ្ញុំជាវិស្វករផ្នែកទន់ ដែលបង្កើតកម្មវិធីវេបពីដើមដល់ចប់ — React នៅផ្នែកខាងមុខ និង Laravel នៅផ្នែកខាងក្រោយ។ ជានិស្សិតឆ្នាំទីពីរ ផ្នែកសន្តិសុខសាយប័រ នៅសាកលវិទ្យាល័យ CamTech រាជធានីភ្នំពេញ។",
  },
  seeWork: { en: "See my work", km: "មើលស្នាដៃរបស់ខ្ញុំ" },
  emailMe: { en: "Email me", km: "ផ្ញើអ៊ីមែលមកខ្ញុំ" },
  downloadCv: { en: "Download CV", km: "ទាញយក CV" },
  workTitle: { en: "Things I've shipped and solved", km: "អ្វីដែលខ្ញុំបានបង្កើត និងដោះស្រាយ" },
  toolkitTitle: { en: "What I reach for", km: "ឧបករណ៍ដែលខ្ញុំប្រើជាប្រចាំ" },
  aboutTitle: { en: "From the interface to the backend", km: "ពីចំណុចប្រទាក់ ដល់ផ្នែកខាងក្រោយ" },
  habitsTitle: { en: "What I practice on the side", km: "អ្វីដែលខ្ញុំហ្វឹកហាត់ក្រៅម៉ោង" },
  educationTitle: { en: "How I got here", km: "ដំណើរមកដល់ថ្ងៃនេះ" },
  schools: { en: "Schools", km: "សាលារៀន" },
  certificates: { en: "Certificates", km: "វិញ្ញាបនបត្រ" },
  contactTitle: { en: "Let's build something worth shipping.", km: "តោះ បង្កើតអ្វីមួយដែលមានតម្លៃជាមួយគ្នា។" },
  contactSub: {
    en: "Open to internships, collaboration, and good engineering problems. The fastest way to reach me is email.",
    km: "ខ្ញុំស្វាគមន៍ឱកាសកម្មសិក្សា ការសហការ និងបញ្ហាវិស្វកម្មដែលគួរឱ្យចាប់អារម្មណ៍។ វិធីលឿនបំផុតដើម្បីទាក់ទងខ្ញុំគឺតាមអ៊ីមែល។",
  },
  phone: { en: "Phone", km: "ទូរស័ព្ទ" },
  telegram: { en: "Telegram", km: "តេឡេក្រាម" },
  qrAlt: { en: `Telegram QR code for @${TELEGRAM}`, km: `កូដ QR Telegram សម្រាប់ @${TELEGRAM}` },
  qrCaption: { en: "Scan to chat on Telegram", km: "ស្កេនដើម្បីជជែកតាម Telegram" },
  builtIn: { en: "Designed and built in Phnom Penh", km: "រចនា និងបង្កើតនៅភ្នំពេញ" },
};

/* ------------------------------------------------------------------ */
/*  Name decrypt: Khmer consonants resolve into the Latin name         */
/* ------------------------------------------------------------------ */

const KHMER = "កខគឃងចឆជឈញដឋឌឍណតថទធនបផពភមយរលវសហឡអ";
const NAME = ["Chhayhour", "Ly"];
const LEAD = 6; // frames before the first letter resolves
const STEP = 3; // frames between letters
const TICK = 42; // ms per frame

// Plays whenever the name comes into view: on load, and again each time you scroll
// back up to it. Once the name has left the screen it locks back into Khmer letters,
// ready to decrypt on the way back. Returns [ref for the first name line, frame].
function useDecrypt(total) {
  const ref = useRef(null);
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [frame, setFrame] = useState(reduce ? Infinity : 0);

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    let id = 0;
    let onScreen = false;
    const fontsReady = Promise.race([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      new Promise((r) => setTimeout(r, 900)),
    ]);

    const play = () => {
      clearInterval(id);
      let f = 0;
      setFrame(0);
      id = setInterval(() => {
        f += 1;
        if (f > LEAD + total * STEP) {
          clearInterval(id);
          id = 0;
          setFrame(Infinity);
        } else {
          setFrame(f);
        }
      }, TICK);
    };

    const ob = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !onScreen) {
          onScreen = true;
          fontsReady.then(() => {
            if (onScreen) play();
          });
        } else if (!entry.isIntersecting && onScreen) {
          onScreen = false;
          clearInterval(id);
          id = 0;
          setFrame(0);
        }
      },
      { rootMargin: "-64px 0px 0px 0px" } // the sticky nav covers the top 64px
    );
    if (el) ob.observe(el);
    return () => {
      ob.disconnect();
      clearInterval(id);
    };
    // set up once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, frame];
}

function CipherLine({ text, offset, frame }) {
  // the next letter to resolve glows white, like the head of a code-rain column
  const head = frame < LEAD ? -1 : Math.floor((frame - LEAD) / STEP) + 1;
  return [...text].map((c, i) => {
    const g = offset + i;
    const open = frame >= LEAD + g * STEP;
    const cls = open ? "hp-ch" : g === head ? "hp-ch is-locked is-head" : "hp-ch is-locked";
    return (
      <span key={i} className={cls}>
        {c}
        {!open && (
          <span className="hp-ch-k">{KHMER[Math.floor(Math.random() * KHMER.length)]}</span>
        )}
      </span>
    );
  });
}

/* ------------------------------------------------------------------ */
/*  Building blocks                                                    */
/* ------------------------------------------------------------------ */

// The sticky label shows the current language first and the other one underneath.
function Section({ id, title, children }) {
  const { lang, tr } = useLang();
  const other = lang === "km" ? "en" : "km";
  return (
    <section id={id} className="hp-sec">
      <div className="hp-wrap hp-sec-grid">
        <p className="hp-label">
          <span className="hp-label-main">{LABELS[id][lang]}</span>
          <span className="hp-label-alt" lang={other}>
            {LABELS[id][other]}
          </span>
        </p>
        <div className="hp-sec-body">
          <h2 className="hp-h2">{tr(title)}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

function Inline({ items, className = "hp-inline" }) {
  const { tr } = useLang();
  return (
    <ul className={className}>
      {items.map((s) => (
        <li key={tr(s)}>{tr(s)}</li>
      ))}
    </ul>
  );
}

function Entry({ item }) {
  const { tr } = useLang();
  const body = (
    <>
      <div className="hp-row-head">
        <h3 className="hp-row-title">
          {tr(item.title)}
          {item.to && <ArrowUpRight size={20} strokeWidth={2.2} aria-hidden="true" />}
        </h3>
        <p className="hp-row-meta">
          {tr(item.category)}
          <br />
          {tr(item.meta)}
        </p>
      </div>
      <div>
        <p className="hp-row-desc">{tr(item.desc)}</p>
        <Inline items={item.stack} />
      </div>
    </>
  );
  return (
    <li className="hp-row">
      {item.to ? (
        <Link to={item.to} className="hp-row-inner is-link">
          {body}
        </Link>
      ) : (
        <div className="hp-row-inner">{body}</div>
      )}
    </li>
  );
}

function Timeline({ items }) {
  const { tr } = useLang();
  return (
    <ol className="hp-tl">
      {items.map((item) => (
        <li key={tr(item.title)} className="hp-tl-item">
          <span className="hp-tl-when">{tr(item.when)}</span>
          <div>
            <h4 className="hp-tl-title">{tr(item.title)}</h4>
            <p className="hp-tl-place">{tr(item.place)}</p>
            {item.links && (
              <p className="hp-tl-links">
                {item.links.map((l) => (
                  <Link key={l.to} to={l.to} className="hp-textlink">
                    {tr(l.label)}
                  </Link>
                ))}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Portfolio() {
  const { tr, num } = useLang();
  const [nameRef, frame] = useDecrypt(NAME.join("").length);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="hp">
      <MatrixRain />
      <a className="hp-skip" href="#work">
        {tr(COPY.skip)}
      </a>

      <header className={`hp-nav ${scrolled ? "is-stuck" : ""}`}>
        <div className="hp-wrap hp-nav-inner">
          <a className="hp-brand" href="#top">
            Chhayhour Ly
          </a>
          <nav className="hp-links" aria-label={tr(COPY.sections)}>
            {Object.entries(LABELS).map(([id, label]) => (
              <a key={id} href={`#${id}`} className="hp-link">
                {tr(label)}
              </a>
            ))}
          </nav>
          <LanguageToggle />
        </div>
      </header>

      <main>
        {/* HERO */}
        <section id="top" className="hp-hero">
          <div className="hp-wrap">
            <div className="hp-hero-inner">
              <h1 className="hp-sr">Chhayhour Ly</h1>
              <p className="hp-name" aria-hidden="true" ref={nameRef}>
                <CipherLine text={NAME[0]} offset={0} frame={frame} />
              </p>

              <div className="hp-hero-row">
                <p className="hp-name" aria-hidden="true">
                  <CipherLine text={NAME[1]} offset={NAME[0].length} frame={frame} />
                </p>

                <SubjectCard photo={heroImg} alt={tr(COPY.photoAlt)} name={NAME.join(" ")} alias="blotalt" />

                <div className="hp-hero-copy">
                  {/* the flag stays in English: it's CTF flag syntax, i.e. code */}
                  <CipherFlag text={FLAG} />
                  <p className="hp-lede">{tr(COPY.lede)}</p>
                  <div className="hp-cta-row">
                    <a className="hp-btn hp-btn-primary" href="#work">
                      {tr(COPY.seeWork)}
                    </a>
                    <a className="hp-btn hp-btn-ghost" href={`mailto:${EMAIL}`}>
                      {tr(COPY.emailMe)}
                    </a>
                    {CV_URL && (
                      <a className="hp-btn hp-btn-ghost" href={CV_URL} download="Chhayhour_Ly_CV.pdf">
                        {tr(COPY.downloadCv)}
                      </a>
                    )}
                  </div>
                  <p className="hp-status">
                    <i className="hp-dot" aria-hidden="true" /> {tr(OPEN_TO_INTERNSHIPS)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WORK */}
        <Section id="work" title={COPY.workTitle}>
          <ProjectStack items={[FEATURED, ...PROJECTS]} />
        </Section>

        {/* TOOLKIT */}
        <Section id="toolkit" title={COPY.toolkitTitle}>
          <SkillRows groups={STACK} />
        </Section>

        {/* ABOUT */}
        <Section id="about" title={COPY.aboutTitle}>
          <Stats items={STATS} title={STATS_TITLE} />
          <div className="hp-about">
            <div>
              {ABOUT.map((para) => (
                <p key={para.en} className="hp-about-text">
                  {tr(para)}
                </p>
              ))}
            </div>
            <dl className="hp-facts">
              {FACTS.map(([term, value]) => (
                <div key={term.en}>
                  <dt>{tr(term)}</dt>
                  <dd>{tr(value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        {/* HABITS */}
        <Section id="habits" title={COPY.habitsTitle}>
          <ul className="hp-rows">
            {HABITS.map((h) => (
              <Entry key={tr(h.title)} item={h} />
            ))}
          </ul>
        </Section>

        {/* EDUCATION */}
        <Section id="education" title={COPY.educationTitle}>
          <div className="hp-edu">
            <div>
              <h3 className="hp-h3">{tr(COPY.schools)}</h3>
              <Timeline items={SCHOOLS} />
            </div>
            <div>
              <h3 className="hp-h3">{tr(COPY.certificates)}</h3>
              <Timeline items={CERTIFICATES} />
            </div>
          </div>
        </Section>

        {/* CONTACT */}
        <Section id="contact" title={COPY.contactTitle}>
          <p className="hp-contact-sub">{tr(COPY.contactSub)}</p>
          <a className="hp-email" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <ContactForm to={EMAIL} />
          <div className="hp-contact-grid">
            <div>
              <dl className="hp-contact-list">
                <div>
                  <dt>{tr(COPY.phone)}</dt>
                  <dd>
                    <a className="hp-textlink" href="tel:+85578800234">
                      +855 78 800 234
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>{tr(COPY.telegram)}</dt>
                  <dd>
                    <a className="hp-textlink" href={TELEGRAM_URL} target="_blank" rel="noreferrer">
                      @{TELEGRAM}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>GitHub</dt>
                  <dd>
                    <a className="hp-textlink" href="https://github.com/blotalt" target="_blank" rel="noreferrer">
                      github.com/blotalt
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>{tr(BASED_IN)}</dt>
                  <dd>{tr(PHNOM_PENH)}</dd>
                </div>
              </dl>
            </div>
            <figure className="hp-qr">
              <div className="hp-qr-card">
                <img src="/images/telegramQR.png" alt={tr(COPY.qrAlt)} />
              </div>
              <figcaption>{tr(COPY.qrCaption)}</figcaption>
            </figure>
          </div>
        </Section>
      </main>

      <footer className="hp-footer">
        <div className="hp-wrap hp-footer-inner">
          <span>© {num(new Date().getFullYear())} Chhayhour Ly</span>
          <span>{tr(COPY.builtIn)}</span>
        </div>
      </footer>
    </div>
  );
}
