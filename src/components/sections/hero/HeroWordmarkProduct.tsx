import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import MoreArrowPill from "@/components/kit/MoreArrowPill";
import { ShieldCheck, Droplets, Sparkles, Mountain, Flame, CheckCircle2, Quote, X, Info } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };
type Stat = { value: string; unit?: string; title: string };

type HeroWordmarkProductProps = {
  brand?: string;
  title?: React.ReactNode;
  subtitle?: string;
  description?: string;
  tagline?: string;
  primaryButton?: Button;
  items?: Stat[];
  marquee?: string;
  introDelay?: number;
  model?: unknown;
  media?: "model" | "image";
  productImageSrc?: string;
  productImageAlt?: string;
  quoteText?: string;
  quoteAuthor?: string;
  quoteAuthorTitle?: string;
  ariaLabel?: string;
  className?: string;
};

type BubbleItem = {
  id: string;
  title: string;
  subtitle: string;
  popupContent: string;
  icon: typeof ShieldCheck;
  floatDuration: number;
};

const LEFT_BUBBLES: BubbleItem[] = [
  {
    id: "h2-konzentration",
    title: "2,8 mg/L H₂",
    subtitle: "Messbarer molekularer Wasserstoff",
    popupContent:
      "Reines Quellwasser angereichert mit 2,8 mg/L molekularem Wasserstoff. Hochstabil und in jeder Charge messbar.",
    icon: Droplets,
    floatDuration: 3.8,
  },
  {
    id: "quelle",
    title: "Natürliches Quellwasser",
    subtitle: "Natürlich gefiltert",
    popupContent:
      "Gefiltert durch tiefe Gesteinsschichten. Reinste Quellwasserqualität, unverfälscht und natürlich rein.",
    icon: Mountain,
    floatDuration: 4.4,
  },
  {
    id: "durchmesser",
    title: "0,289 nm",
    subtitle: "Kinetischer Durchmesser des H₂-Moleküls",
    popupContent:
      "Der extrem kleine kinetische Durchmesser von 0,289 nm ermöglicht es dem Wasserstoffmolekül, zelluläre Strukturen optimal zu erreichen.",
    icon: Sparkles,
    floatDuration: 4.0,
  },
];

const RIGHT_BUBBLES: BubbleItem[] = [
  {
    id: "bpani",
    title: "BPANI-Schutzbeschichtung",
    subtitle: "Ohne absichtlichen BPA-Zusatz",
    popupContent:
      "Modernste Innenbeschichtung ohne absichtlichen BPA-Zusatz garantiert maximale Reinheit und unbeeinträchtigten Geschmack.",
    icon: ShieldCheck,
    floatDuration: 3.6,
  },
  {
    id: "laborgeprueft",
    title: "Laborgeprüfte Qualität",
    subtitle: "Kontrolle jeder Produktionscharge",
    popupContent:
      "Jede einzelne Abfüllung unterliegt strengen unabhängigen Laboranalysen zur Sicherung höchster Qualitätsstandards.",
    icon: CheckCircle2,
    floatDuration: 4.2,
  },
  {
    id: "reinheit",
    title: "0 Zucker · 0 Koffein",
    subtitle: "Reine, natürliche Hydration",
    popupContent:
      "Erfrischung pur – 100 % frei von Zucker, Kalorien, Koffein und synthetischen Stimulanzien.",
    icon: Flame,
    floatDuration: 4.6,
  },
];

const ALL_BUBBLES = [...LEFT_BUBBLES, ...RIGHT_BUBBLES];

const HeroWordmarkProduct = ({
  title = "H2 - HYDROGEN WATER",
  subtitle = "CLEAN & PURE – HYDRATION EINER NEUEN GENERATION",
  description = "Reines Quellwasser, angereichert mit 2,8 mg/L molekularem Wasserstoff. Inspiriert von der Natur, wissenschaftlich erforscht und durch innovative Verpackungstechnologie geschützt.",
  tagline = "Ohne Zucker · Ohne Koffein · Ohne Stimulanzien",
  primaryButton = { text: "Jetzt Shop entdecken", href: "https://shop.fontes-vitae.com" },
  quoteText = "„Es fühlt sich beinahe göttlich an. Es ist wie ein göttliches Molekül. Gott erschuf die Welt durch ein Wort – dieses Wort wäre Wasserstoff.“",
  quoteAuthor = "Dr. Tyler W. LeBaron, MSc, PhD (USA)",
  quoteAuthorTitle = "Biochemiker und Physiologe, Gründer des Molecular Hydrogen Institute (MHI).",
  introDelay = 0,
  productImageSrc = "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795132125149-eraq7h8f.png",
  productImageAlt = "FONTES VITAE H2 Wasserstoff Dose",
  ariaLabel,
  className,
}: HeroWordmarkProductProps) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const [go, setGo] = useState(introDelay <= 0);
  const [activeBubble, setActiveBubble] = useState<BubbleItem | null>(null);
  const show = <T,>(value: T) => (go ? value : undefined);

  useEffect(() => {
    if (go) return;
    const start = () => setGo(true);
    const fallback = window.setTimeout(start, (introDelay + 1.5) * 1000);
    window.addEventListener("kit:intro", start);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("kit:intro", start);
    };
  }, [go, introDelay]);

  const renderTitle = (input: React.ReactNode) => {
    if (typeof input === "string") {
      if (input.includes("H2")) {
        const parts = input.split("H2");
        return (
          <>
            {parts.map((part, index) => (
              <span key={index}>
                {part}
                {index < parts.length - 1 && (
                  <>
                    H<sub className="text-[#D4AF37] text-[0.6em] relative bottom-[-0.15em] font-extrabold">2</sub>
                  </>
                )}
              </span>
            ))}
          </>
        );
      }
    }
    return input;
  };

  const rawTitle = title || "H2 - HYDROGEN WATER";
  const formattedTitle = renderTitle(rawTitle);
  const sectionAriaLabel = ariaLabel ?? (typeof rawTitle === "string" ? rawTitle : "H2 - HYDROGEN WATER");

  const renderBubbleButton = (bubble: BubbleItem, alignment: "left" | "right") => {
    const IconComponent = bubble.icon;
    return (
      <motion.button
        key={bubble.id}
        type="button"
        onClick={() => setActiveBubble(bubble)}
        initial={reduce ? false : { opacity: 0, scale: 0.9 }}
        animate={
          reduce
            ? show({ opacity: 1, scale: 1, y: 0 })
            : show({
                opacity: 1,
                scale: 1,
                y: [0, -6, 0],
              })
        }
        transition={
          reduce
            ? { opacity: { duration: slow, ease, delay: 0.3 }, scale: { duration: slow, ease, delay: 0.3 } }
            : {
                opacity: { duration: slow, ease, delay: 0.3 },
                scale: { duration: slow, ease, delay: 0.3 },
                y: {
                  duration: bubble.floatDuration,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                },
              }
        }
        className={cn(
          "relative backdrop-blur-md bg-white/95 border border-white/95 shadow-xl rounded-2xl p-4 lg:p-5 text-[#0A1C3A] hover:bg-white hover:border-sky-400 hover:scale-105 transition-all duration-300 cursor-pointer flex items-center gap-4 w-full max-w-[280px] lg:max-w-[320px] group",
          alignment === "left" ? "text-right flex-row-reverse" : "text-left flex-row"
        )}
      >
        <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-[#0A1C3A]/10 text-[#0A1C3A] group-hover:bg-[#0A1C3A] group-hover:text-white flex items-center justify-center shrink-0 transition-colors shadow-xs">
          <IconComponent className="w-5 h-5 lg:w-6 lg:h-6" />
        </div>
        <div className="flex flex-col overflow-hidden flex-1">
          <span className="font-extrabold text-xs lg:text-sm uppercase tracking-tight text-[#0A1C3A] leading-tight whitespace-normal break-words">
            {bubble.title}
          </span>
          <span className="text-[11px] lg:text-xs text-slate-500 font-semibold group-hover:text-[#0A1C3A] transition-colors leading-tight mt-1 whitespace-normal break-words">
            {bubble.subtitle}
          </span>
        </div>
        {/* Visible Info (i) Icon top corner */}
        <div
          className={cn(
            "absolute -top-2 flex items-center justify-center w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-sky-500/20 text-sky-600 border border-sky-400/40 group-hover:bg-sky-500 group-hover:text-white group-hover:border-sky-500 transition-all shadow-xs",
            alignment === "left" ? "-left-2" : "-right-2"
          )}
        >
          <Info className="w-3 h-3 lg:w-3.5 lg:h-3.5 stroke-[2.5]" />
        </div>
      </motion.button>
    );
  };

  return (
    <section
      aria-label={sectionAriaLabel}
      className={cn(
        "relative flex flex-col items-center justify-start overflow-hidden bg-transparent text-[#0A1C3A] pt-16 pb-4 md:pt-20 lg:pt-22",
        className
      )}
    >
      {/* Prominent Headline & Subtext block at Top Center */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center flex flex-col items-center gap-3">
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: -16 }}
          animate={show({ opacity: 1, y: 0 })}
          transition={{ duration: slow, ease }}
          className="font-extrabold not-italic text-[#0A1C3A] text-center uppercase tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight"
        >
          {formattedTitle}
        </motion.h1>

        {subtitle && (
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={show({ opacity: 1, y: 0 })}
            transition={{ duration: slow, ease, delay: 0.08 }}
            className="text-base sm:text-lg md:text-xl font-extrabold text-[#0A1C3A] uppercase tracking-wider text-center"
          >
            {subtitle}
          </motion.h2>
        )}

        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={show({ opacity: 1, y: 0 })}
            transition={{ duration: slow, ease, delay: 0.12 }}
            className="max-w-2xl text-center text-xs sm:text-sm md:text-base font-medium text-slate-600 leading-relaxed"
          >
            {description}
          </motion.p>
        )}

        {tagline && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={show({ opacity: 1, y: 0 })}
            transition={{ duration: slow, ease, delay: 0.16 }}
            className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#0A1C3A] bg-white/70 backdrop-blur-md px-4 py-1.5 rounded-full border border-slate-200/80 shadow-xs"
          >
            {tagline}
          </motion.div>
        )}

        {primaryButton && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={show({ opacity: 1, y: 0 })}
            transition={{ duration: slow, ease, delay: 0.2 }}
            className="mt-1"
          >
            <MoreArrowPill text={primaryButton.text} href={primaryButton.href} />
          </motion.div>
        )}
      </div>

      {/* Main Container: Center Can + 6 Orbiting Glassmorphism Bubbles */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 w-full flex flex-col items-center gap-4 mt-2 md:mt-4">
        {/* Desktop & Tablet Container with Symmetrical Grid Layout */}
        <div className="relative w-full max-w-5xl flex items-center justify-center py-4 min-h-[460px] md:min-h-[520px]">
          {/* Dashed Connecting Lines SVG Overlay */}
          <svg
            className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
            aria-hidden="true"
          >
            {/* Left Connecting Lines */}
            <line x1="28%" y1="18%" x2="43%" y2="28%" stroke="#0A1C3A" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="4 4" />
            <circle cx="43%" cy="28%" r="4" fill="#0A1C3A" fillOpacity="0.6" />

            <line x1="28%" y1="50%" x2="42%" y2="50%" stroke="#0A1C3A" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="4 4" />
            <circle cx="42%" cy="50%" r="4" fill="#0A1C3A" fillOpacity="0.6" />

            <line x1="28%" y1="82%" x2="43%" y2="72%" stroke="#0A1C3A" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="4 4" />
            <circle cx="43%" cy="72%" r="4" fill="#0A1C3A" fillOpacity="0.6" />

            {/* Right Connecting Lines */}
            <line x1="72%" y1="18%" x2="57%" y2="28%" stroke="#0A1C3A" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="4 4" />
            <circle cx="57%" cy="28%" r="4" fill="#0A1C3A" fillOpacity="0.6" />

            <line x1="72%" y1="50%" x2="58%" y2="50%" stroke="#0A1C3A" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="4 4" />
            <circle cx="58%" cy="50%" r="4" fill="#0A1C3A" fillOpacity="0.6" />

            <line x1="72%" y1="82%" x2="57%" y2="72%" stroke="#0A1C3A" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="4 4" />
            <circle cx="57%" cy="72%" r="4" fill="#0A1C3A" fillOpacity="0.6" />
          </svg>

          {/* Symmetrical 3-Column Layout: Left Bubbles | Product Can Center | Right Bubbles */}
          <div className="hidden md:grid grid-cols-[1fr_auto_1fr] items-center gap-6 lg:gap-12 w-full max-w-5xl mx-auto z-10">
            {/* 3 Left Bubbles */}
            <div className="flex flex-col justify-between items-end gap-6 lg:gap-8 h-full py-2">
              {LEFT_BUBBLES.map((bubble) => renderBubbleButton(bubble, "left"))}
            </div>

            {/* Product Can Center (Exakt mittig) */}
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.95 }}
              animate={show({ opacity: 1, scale: 1, y: 0 })}
              transition={{
                opacity: { duration: slow, ease, delay: 0.2 },
                scale: { duration: slow, ease, delay: 0.2 },
              }}
              className="relative z-10 flex items-center justify-center px-2"
            >
              <img
                src={productImageSrc}
                alt={productImageAlt}
                className="w-auto h-[380px] md:h-[440px] lg:h-[500px] max-w-full object-contain filter drop-shadow-2xl"
              />
            </motion.div>

            {/* 3 Right Bubbles */}
            <div className="flex flex-col justify-between items-start gap-6 lg:gap-8 h-full py-2">
              {RIGHT_BUBBLES.map((bubble) => renderBubbleButton(bubble, "right"))}
            </div>
          </div>

          {/* Mobile Smartphone View (<768px): Can Centered Top + Compact Non-Overlapping Bubbles below */}
          <div className="flex flex-col items-center gap-4 w-full md:hidden mt-1 relative z-20">
            {/* Centered Can on Mobile */}
            <div className="relative flex items-center justify-center py-2">
              <img
                src={productImageSrc}
                alt={productImageAlt}
                className="w-auto h-[260px] sm:h-[320px] object-contain filter drop-shadow-xl"
              />
            </div>

            {/* Compact 2-Column Grid for Mobile Info Bubbles */}
            <div className="grid grid-cols-2 gap-2 sm:gap-2.5 w-full">
              {ALL_BUBBLES.map((bubble) => {
                const IconComponent = bubble.icon;
                return (
                  <button
                    key={`mobile-${bubble.id}`}
                    type="button"
                    onClick={() => setActiveBubble(bubble)}
                    className="backdrop-blur-md bg-white/95 border border-slate-200/90 shadow-sm rounded-xl p-2 sm:p-2.5 text-[#0A1C3A] active:bg-white flex items-start gap-2 text-left w-full relative group hover:border-[#0A1C3A] transition"
                  >
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#0A1C3A]/10 text-[#0A1C3A] flex items-center justify-center shrink-0 mt-0.5">
                      <IconComponent className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                    </div>
                    <div className="flex flex-col min-w-0 pr-4">
                      <span className="font-extrabold text-[11px] sm:text-xs uppercase tracking-tight text-[#0A1C3A] leading-tight whitespace-normal break-words">
                        {bubble.title}
                      </span>
                      <span className="text-[9px] sm:text-[10px] text-slate-500 font-semibold leading-tight mt-0.5 whitespace-normal break-words">
                        {bubble.subtitle}
                      </span>
                    </div>
                    {/* Visible Info (i) Icon top right on mobile */}
                    <div className="absolute top-1.5 right-1.5 flex items-center justify-center w-4 h-4 rounded-full bg-sky-500/20 text-sky-600 border border-sky-400/30">
                      <Info className="w-2.5 h-2.5 stroke-[2.5]" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Zentrierter Zitatbereich unterhalb der Getränkedose */}
      {quoteText && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={show({ opacity: 1, y: 0 })}
          transition={{ duration: slow, ease, delay: 0.35 }}
          className="relative z-10 w-full max-w-3xl mx-auto px-5 py-4 sm:py-5 mt-4 text-center bg-white/50 backdrop-blur-md rounded-3xl border border-white/80 shadow-lg"
        >
          <div className="flex justify-center mb-3 text-[#D4AF37] opacity-85" aria-hidden="true">
            <Quote className="w-8 h-8 sm:w-10 sm:h-10 transform -scale-x-100" />
          </div>

          <blockquote className="font-serif italic text-base sm:text-lg md:text-xl text-[#0A1C3A] leading-relaxed max-w-2xl mx-auto tracking-normal">
            {quoteText}
          </blockquote>

          {quoteAuthor && (
            <div className="mt-4 pt-4 border-t border-slate-200/60 max-w-md mx-auto">
              <p className="font-extrabold text-xs sm:text-sm text-[#0A1C3A] tracking-wider uppercase">
                {quoteAuthor}
              </p>
              {quoteAuthorTitle && (
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium leading-normal mt-0.5">
                  {quoteAuthorTitle}
                </p>
              )}
            </div>
          )}
        </motion.div>
      )}

      {/* Interactive Popup Modal when Clicking Floating Bubble */}
      {activeBubble && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveBubble(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-white/95 backdrop-blur-md rounded-2xl p-6 sm:p-7 shadow-2xl border border-slate-200 text-[#0A1C3A]"
          >
            <button
              onClick={() => setActiveBubble(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-[#0A1C3A] hover:bg-slate-100 transition"
              aria-label="Schließen"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#0A1C3A] text-white flex items-center justify-center shadow-md shrink-0">
                <activeBubble.icon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 block">
                  FONTES VITAE Qualitätsversprechen
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-[#0A1C3A] uppercase tracking-tight">
                  {activeBubble.title}
                </h3>
              </div>
            </div>

            <p className="text-sm sm:text-base font-semibold text-slate-700 leading-relaxed pt-4 border-t border-slate-200">
              {activeBubble.popupContent}
            </p>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setActiveBubble(null)}
                className="bg-[#0A1C3A] hover:bg-[#12284c] text-white text-xs font-extrabold uppercase tracking-wider px-6 py-3 rounded-xl shadow-md transition"
              >
                Schließen
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default HeroWordmarkProduct;
