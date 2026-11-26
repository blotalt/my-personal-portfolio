import { createContext, useContext } from "react";

/*
 * English / Khmer switching.
 * Translatable text is written as a pair: { en: "Work", km: "ការងារ" }.
 * Plain strings (tech names like "React", proper nouns) are the same in both languages.
 */

export const LANGS = ["en", "km"];

export const LangContext = createContext({ lang: "en", setLang: () => {} });

const KHMER_DIGITS = "០១២៣៤៥៦៧៨៩";

export function khmerDigits(text) {
  return String(text).replace(/[0-9]/g, (d) => KHMER_DIGITS[d]);
}

export function useLang() {
  const { lang, setLang } = useContext(LangContext);
  // tr: pick the current language from a { en, km } pair; plain strings pass through
  const tr = (value) =>
    value && typeof value === "object" && !Array.isArray(value) ? value[lang] ?? value.en : value;
  // num: Khmer numerals in Khmer mode (years, counters)
  const num = (value) => (lang === "km" ? khmerDigits(value) : String(value));
  return { lang, setLang, tr, num };
}

// Strings shared by several pages
export const UI = {
  back: { en: "Back to portfolio", km: "ត្រឡប់ទៅទំព័រដើម" },
  language: { en: "Language", km: "ភាសា" },
  certification: { en: "Certification", km: "វិញ្ញាបនបត្រ" },
  viewCertificate: { en: "View certificate", km: "មើលវិញ្ញាបនបត្រ" },
  downloadCertificate: { en: "Download certificate", km: "ទាញយកវិញ្ញាបនបត្រ" },
  etecDec2025: { en: "ETEC Center • December 2025", km: "មជ្ឈមណ្ឌល ETEC • ខែធ្នូ ឆ្នាំ២០២៥" },
};
