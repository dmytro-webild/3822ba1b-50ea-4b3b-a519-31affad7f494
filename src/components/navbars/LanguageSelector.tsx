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

  // Sprachbuttons vorerst im UI ausblenden, Übersetzungsfunktion im Hintergrund erhalten
  return (
    <div className="hidden" aria-hidden="true">
      {LANGUAGES.map((lang) => (
        <button
          key={lang.code}
          type="button"
          onClick={() => handleSelect(lang.code)}
          data-selected={lang.code === currentLang}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
