import { useState } from "react";

export type LanguageCode = "de" | "en" | "pl";

interface LanguageOption {
  code: LanguageCode;
  label: string;
  flag: string;
  nativeName: string;
}

const LANGUAGES: LanguageOption[] = [
  { code: "de", label: "DE", flag: "🇩🇪", nativeName: "Deutsch" },
  { code: "en", label: "EN", flag: "🇬🇧", nativeName: "English" },
  { code: "pl", label: "PL", flag: "🇵🇱", nativeName: "Polski" },
];

export default function LanguageSelector() {
  const [currentLang, setCurrentLang] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem("fontes_lang");
    return (saved as LanguageCode) || "de";
  });

  const handleSelect = (code: LanguageCode) => {
    setCurrentLang(code);
    localStorage.setItem("fontes_lang", code);
  };

  return (
    <div className="flex items-center gap-1 font-sans" aria-label="Sprachauswahl">
      {LANGUAGES.map((lang) => {
        const isSelected = lang.code === currentLang;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => handleSelect(lang.code)}
            title={`${lang.nativeName} (${lang.label})`}
            aria-label={`${lang.nativeName} (${lang.label})`}
            className={`flex h-[2.35rem] min-w-[2.35rem] items-center justify-center rounded-xl px-2 text-base transition-all cursor-pointer ${
              isSelected
                ? "bg-[#0A1C3A] text-white border-2 border-sky-400 shadow-xs scale-105"
                : "bg-white/80 hover:bg-white text-[#0A1C3A] border border-slate-200/90 hover:border-slate-400 opacity-80 hover:opacity-100"
            }`}
          >
            <span className="text-base leading-none select-none">{lang.flag}</span>
          </button>
        );
      })}
    </div>
  );
}
