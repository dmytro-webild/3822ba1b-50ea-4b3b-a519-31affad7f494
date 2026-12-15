import { useState, useRef, useEffect } from "react";
import { useLanguage, LANGUAGES, type LanguageCode } from "@/context/LanguageContext";
import { ChevronDown, Globe } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LanguageSelectorProps {
  compact?: boolean;
}

export default function LanguageSelector({ compact = false }: LanguageSelectorProps) {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentOption = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left font-[family-name:var(--font-label)]" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-[2.35rem] items-center gap-1.5 rounded-xl bg-white/90 backdrop-blur-md px-2.5 sm:px-3 text-[#0A1C3A] border border-slate-200/90 font-bold hover:bg-[#0A1C3A] hover:text-white hover:border-sky-400 hover:border-2 transition-all shadow-xs text-xs sm:text-sm active:scale-95"
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Sprache wählen / Select language"
      >
        <Globe className="w-3.5 h-3.5 text-sky-500 shrink-0" />
        <span className="text-sm leading-none">{currentOption.flag}</span>
        <span className="uppercase tracking-wider font-extrabold text-xs">{currentOption.label}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: compact ? 4 : -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: compact ? 4 : -4 }}
            transition={{ duration: 0.15, ease: [0.19, 1, 0.22, 1] }}
            className={`absolute right-0 z-50 w-48 rounded-xl bg-[#0A1C3A] border border-slate-700/80 shadow-2xl backdrop-blur-xl py-1.5 overflow-hidden font-[family-name:var(--font-body)] ${
              compact ? "bottom-full mb-2" : "top-full mt-2"
            }`}
          >
            <div className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-sky-400 border-b border-slate-700/60 mb-1 font-[family-name:var(--font-label)] flex items-center justify-between">
              <span>Sprache / Language</span>
              <span className="text-[9px] text-slate-400 font-normal">10</span>
            </div>
            <div className="max-h-64 overflow-y-auto space-y-0.5 custom-scrollbar px-1">
              {LANGUAGES.map((lang) => {
                const isSelected = lang.code === language;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleSelect(lang.code)}
                    className={`flex w-full items-center justify-between px-2.5 py-1.5 text-xs rounded-lg transition-colors text-left ${
                      isSelected
                        ? "bg-sky-500/20 text-sky-300 font-bold border border-sky-400/40"
                        : "text-slate-200 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-sm">{lang.flag}</span>
                      <span className="font-medium">{lang.nativeName}</span>
                    </span>
                    <span className="text-[10px] font-mono opacity-60 uppercase tracking-wide">{lang.code}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
