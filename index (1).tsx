import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { en, type Dictionary } from "./en";
import { es } from "./es";

export type Lang = "en" | "es";
export const DEFAULT_LANG: Lang = "en";
export const dictionaries: Record<Lang, Dictionary> = { en, es };

const STORAGE_KEY = "reclimlab-lang";

type I18nValue = { lang: Lang; t: Dictionary; setLang: (l: Lang) => void };
const I18nContext = createContext<I18nValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "es") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  }, []);

  return (
    <I18nContext.Provider value={{ lang, t: dictionaries[lang], setLang }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside LanguageProvider");
  return ctx;
}
