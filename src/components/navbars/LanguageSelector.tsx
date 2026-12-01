import { useState, useRef, useEffect } from "react";
import { Globe, Check, ChevronDown } from "lucide-react";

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
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (code: LanguageCode) => {
    setCurrentLang(code);
    localStorage.setItem("fontes_lang", code);
    setIsOpen(false);
  };

  const activeOption = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

  return (
    <div className="relative font-sans" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-[2.35rem] items-center gap-1.5 rounded-xl bg-white/90 backdrop-blur-md text-[#0A1C3A] hover:bg-white border border-slate-200/90 px-3 font-extrabold text-xs tracking-wider shadow-xs transition cursor-pointer"
        aria-label="Sprache wählen / Select Language"
      >
        <Globe className="w-3.5 h-3.5 text-sky-600" />
        <span className="text-sm leading-none">{activeOption.flag}</span>
        <span className="font-black text-xs text-[#0A1C3A]">{activeOption.label}</span>
        <ChevronDown className="w-3 h-3 text-slate-400" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-36 bg-white border border-slate-200 shadow-2xl rounded-2xl p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-2 py-1 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest border-b border-slate-100 mb-1">
            Sprache / Language
          </div>
          {LANGUAGES.map((lang) => {
            const isSelected = lang.code === currentLang;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleSelect(lang.code)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition text-left ${
                  isSelected
                    ? "bg-[#0A1C3A] text-white"
                    : "text-slate-800 hover:bg-slate-100"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm">{lang.flag}</span>
                  <span>{lang.nativeName}</span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-sky-400" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
