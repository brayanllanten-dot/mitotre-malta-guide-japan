import React, { createContext, useContext, useState, useEffect } from "react";
import { type Lang, type Translations, allTranslations } from "./i18n";
import { type PageTranslations, pageTranslations } from "./i18n-pages";

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
  pt: PageTranslations;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "ja",
  setLang: () => {},
  t: allTranslations.ja,
  pt: pageTranslations.ja,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem("malta-lang") as Lang | null;
    return saved && allTranslations[saved] ? saved : "ja";
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("malta-lang", l);
  };

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang === "zh" ? "zh-Hans" : lang;
    document.body.style.fontFamily = allTranslations[lang].fontFamily;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: allTranslations[lang], pt: pageTranslations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
