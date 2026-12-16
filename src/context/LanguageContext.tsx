/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { DICT } from "@/locales";

export type LanguageCode = "de" | "en" | "pl" | "nl" | "es";

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  flag: string;
  nativeName: string;
  locale: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "de", label: "DE", flag: "🇩🇪", nativeName: "Deutsch", locale: "de-DE" },
  { code: "en", label: "EN", flag: "🇬🇧", nativeName: "English", locale: "en-GB" },
  { code: "pl", label: "PL", flag: "🇵🇱", nativeName: "Polski", locale: "pl-PL" },
  { code: "nl", label: "NL", flag: "🇳🇱", nativeName: "Nederlands", locale: "nl-NL" },
  { code: "es", label: "ES", flag: "🇪🇸", nativeName: "Español", locale: "es-ES" },
];

const STORAGE_KEY = "fontes_lang";

type Vars = Record<string, string | number>;

let currentLanguage: LanguageCode = "de";

const baseTitle = typeof document !== "undefined" ? document.title : "FONTES VITAE";

function fill(text: string, vars?: Vars): string {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? String(vars[name]) : m));
}

export function translate(key: string, de: string, vars?: Vars, lang: LanguageCode = currentLanguage): string {
  if (lang === "de") return fill(de, vars);
  const value = DICT[lang]?.[key];
  if (value === undefined) {
    if (import.meta.env.DEV) console.warn(`[i18n] missing ${lang}:${key}`);
    return fill(de, vars);
  }
  return fill(value, vars);
}

export function getLanguage(): LanguageCode {
  return currentLanguage;
}

export function currentLocale(lang: LanguageCode = currentLanguage): string {
  return LANGUAGES.find((l) => l.code === lang)?.locale ?? "de-DE";
}

function initialLanguage(): LanguageCode {
  if (typeof window === "undefined") return "de";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && LANGUAGES.some((l) => l.code === saved)) return saved as LanguageCode;
  } catch {
    return "de";
  }
  return "de";
}

interface LanguageContextType {
  language: LanguageCode;
  locale: string;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string, de: string, vars?: Vars) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    currentLanguage = initialLanguage();
    return currentLanguage;
  });

  const setLanguage = useCallback((lang: LanguageCode) => {
    currentLanguage = lang;
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      return;
    }
  }, []);

  currentLanguage = language;

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.removeAttribute("dir");
    document.title = language === "de" ? baseTitle : translate("site.title", baseTitle, undefined, language);
  }, [language]);

  const t = useCallback((key: string, de: string, vars?: Vars) => translate(key, de, vars, language), [language]);

  return (
    <LanguageContext.Provider value={{ language, locale: currentLocale(language), setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
