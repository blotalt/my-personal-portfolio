import { useEffect, useMemo, useState } from "react";
import { LangContext, LANGS } from "./i18n";

const STORAGE_KEY = "lang";

const TITLE = {
  en: "Chhayhour Ly, software engineer",
  km: "Chhayhour Ly, វិស្វករផ្នែកទន់",
};

// A saved choice wins; otherwise follow the browser (Khmer browsers start in Khmer).
function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    // storage blocked (private mode): fall back to the browser language
  }
  return navigator.language?.toLowerCase().startsWith("km") ? "km" : "en";
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TITLE[lang];
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // not persisted; the choice still holds for this visit
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang]);
  return <LangContext value={value}>{children}</LangContext>;
}
