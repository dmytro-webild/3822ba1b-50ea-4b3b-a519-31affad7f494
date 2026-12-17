import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import MoreArrowPill from "@/components/kit/MoreArrowPill";
import { ShieldCheck, Droplets, Sparkles, Mountain, Flame, CheckCircle2, Quote, X, Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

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
    title: "Molekularer Wasserstoff",
    subtitle: "2,91 mg/l – rund 0,73 mg H₂ pro Dose, laboranalytisch ermittelt.",
    popupContent:
      "Reines Quellwasser angereichert mit 2,8 mg/L molekularem Wasserstoff. Hochstabil und in jeder Charge messbar.",
    icon: Droplets,
    floatDuration: 3.8,
  },
  {
    id: "quelle",
    title: "Natürliches Quellwasser",
    subtitle: "Aus 136 Metern Tiefe.",
    popupContent:
      "Gefiltert durch tiefe Gesteinsschichten. Reinste Quellwasserqualität, unverfälscht und natürlich rein.",
    icon: Mountain,
    floatDuration: 4.4,
  },
  {
    id: "durchmesser",
    title: "3 JAHRE H₂-STABILITÄTsgarantie",
    subtitle: "Wasserstoffgehalt von ca. 2,8 mg/l auch nach 36 Monaten.",
    popupContent:
      "Stabilität in der geschlossenen Dose · Der Hersteller hat die Stabilität des gelösten Wasserstoffs in geschlossenen Dosen über einen Zeitraum von bis zu drei Jahren untersucht.",
    icon: Sparkles,
    floatDuration: 4.0,
  },
];

const RIGHT_BUBBLES: BubbleItem[] = [
  {
    id: "bpani",
    title: "BPA-NI-INNEN-BESCHICHTUNG",
    subtitle: "Ohne absichtlichen BPA-Zusatz",
    popupContent:
      "Modernste Innenbeschichtung ohne absichtlichen BPA-Zusatz garantiert maximale Reinheit und unbeeinträchtigten Geschmack.",
    icon: ShieldCheck,
    floatDuration: 3.6,
  },
  {
    id: "laborgeprueft",
    title: "Unabhänges prüflabor",
    subtitle: "Vom Produzenten unabhängig: VŠCHT – Universität für Chemie und Technologie Prag Kralupy.",
    popupContent:
      "Jede einzelne Abfüllung unterliegt strengen unabhängigen Laboranalysen zur Sicherung höchster Qualitätsstandards.",
    icon: CheckCircle2,
    floatDuration: 4.2,
  },
  {
    id: "reinheit",
    title: "H₂-PASSPort ",
    subtitle: 'Die „Geburtsurkunde“ jeder Dose – mit dem dort erstellten Prüfbericht, direkt per QR-Code abrufbar; transparente und rückverfolgbare Qualitätsdaten.',
    popupContent:
      'Die "Geburtsurkunde" jeder Dose - mit dem dort erstellten Prüfbericht, direkt per QR Code abrufbar, transparente und rückverlogbare Qualitätsdaten.',
    icon: Flame,
    floatDuration: 4.6,
  },
];

const HeroWordmarkProduct = ({
  title = "H2 - HYDROGEN WATER",
  subtitle: subtitleProp,
  description: descriptionProp,
  tagline: taglineProp,
  primaryButton: primaryButtonProp,
  quoteText: quoteTextProp,
  quoteAuthor = "Dr. Tyler W. LeBaron, MSc, PhD (USA)",
  quoteAuthorTitle: quoteAuthorTitleProp,
  introDelay = 0,
  productImageSrc = "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795132125149-eraq7h8f.png",
  productImageAlt: productImageAltProp,
  ariaLabel,
  className,
}: HeroWordmarkProductProps) => {
  const { t } = useLanguage();
  const subtitle = subtitleProp ?? t("hero.subtitle", "CLEAN & PURE – HYDRATION EINER NEUEN GENERATION");
  const description = descriptionProp ?? t("hero.description", "Reines Quellwasser, angereichert mit 2,8 mg/L molekularem Wasserstoff. Inspiriert von der Natur, wissenschaftlich erforscht und durch innovative Verpackungstechnologie geschützt.");
  const tagline = taglineProp ?? t("hero.tagline", "Ohne Zucker · Ohne Koffein · Ohne Stimulanzien");
  const primaryButton = primaryButtonProp ?? { text: t("hero.primaryButton", "Jetzt Shop entdecken"), href: "https://shop.fontes-vitae.com" };
  const quoteText = quoteTextProp ?? t("hero.quoteText", '"Es ist ein göttliches Molekül. Es ist unglaublich. Gott sprach ein Wort, und die Welt ward – dieses Wort wäre Wasserstoff."');
  const quoteAuthorTitle = quoteAuthorTitleProp ?? t("hero.quoteAuthorTitle", "Biochemiker und Physiologe, Gründer des Molecular Hydrogen Institute (MHI).");
  const productImageAlt = productImageAltProp ?? t("hero.productImageAlt", "FONTES VITAE H2 Wasserstoff Dose");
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
                y: [0, -4, 0],
              })
        }
        transition={
          reduce
            ? { opacity: { duration: slow, ease, delay: 0 }, scale: { duration: slow, ease, delay: 0 } }
            : {
                opacity: { duration: slow, ease, delay: 0 },
                scale: { duration: slow, ease, delay: 0 },
                y: {
                  duration: bubble.floatDuration,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                },
              }
        }
        className={cn(
          "relative backdrop-blur-md bg-white/95 border border-white/95 shadow-lg rounded-lg xs:rounded-xl sm:rounded-2xl p-1 xs:p-1.5 sm:p-3 lg:p-4 text-[#0A1C3A] hover:bg-white hover:border-sky-400 hover:scale-105 transition-all duration-300 cursor-pointer flex items-center gap-1 xs:gap-1.5 sm:gap-3 lg:gap-4 w-full max-w-[100px] min-[360px]:max-w-[115px] xs:max-w-[145px] sm:max-w-[220px] md:max-w-[280px] lg:max-w-[320px] group",
          alignment === "left" ? "text-right flex-row-reverse self-end" : "text-left flex-row self-start"
        )}
      >
        <div className="w-5 h-5 xs:w-6 xs:h-6 sm:w-9 sm:h-9 lg:w-11 lg:h-11 rounded-md xs:rounded-lg sm:rounded-xl bg-[#0A1C3A]/10 text-[#0A1C3A] group-hover:bg-[#0A1C3A] group-hover:text-white flex items-center justify-center shrink-0 transition-colors shadow-xs">
          <IconComponent className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4.5 sm:h-4.5 lg:w-5.5 lg:h-5.5" />
        </div>
        <div className="flex flex-col min-w-0 flex-1 overflow-hidden">
          <span
            className={cn(
              "font-extrabold text-[8px] min-[360px]:text-[9px] xs:text-[10.5px] sm:text-xs lg:text-sm uppercase tracking-tight text-[#0A1C3A] leading-[1.15] whitespace-normal break-words",
              alignment === "left" ? "text-right" : "text-left"
            )}
          >
            {t(`hero.bubble.${bubble.id}.title`, bubble.title)}
          </span>
          <span
            className={cn(
              "text-[7px] min-[360px]:text-[7.5px] xs:text-[8.5px] sm:text-[10px] lg:text-xs text-slate-500 font-semibold group-hover:text-[#0A1C3A] transition-colors leading-[1.15] mt-0.5 whitespace-normal break-words",
              alignment === "left" ? "text-right" : "text-left"
            )}
          >
            {t(`hero.bubble.${bubble.id}.subtitle`, bubble.subtitle)}
          </span>
        </div>
        {/* Visible Info (i) Icon top corner */}
        <div
          className={cn(
            "absolute -top-1 flex items-center justify-center w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 rounded-full bg-[#0A1C3A]/10 text-[#0A1C3A] border border-[#0A1C3A]/20 group-hover:bg-[#0A1C3A] group-hover:text-white group-hover:border-[#0A1C3A] transition-all shadow-xs",
            alignment === "left" ? "-left-1 xs:-left-1.5 sm:-left-2" : "-right-1 xs:-right-1.5 sm:-right-2"
          )}
        >
          <Info className="w-2 h-2 xs:w-2.5 xs:h-2.5 sm:w-3 sm:h-3 lg:w-3.5 lg:h-3.5 stroke-[2.5]" />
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
      <div className="relative z-10 max-w-6xl mx-auto px-2 sm:px-4 w-full flex flex-col items-center gap-4 mt-2 md:mt-4">
        {/* Responsive Symmetrical Grid Layout across all screen sizes */}
        <div className="relative w-full max-w-5xl flex items-center justify-center py-2 sm:py-4 min-h-[300px] xs:min-h-[340px] sm:min-h-[460px] md:min-h-[520px]">
          {/* Dashed Connecting Lines SVG Overlay */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
            aria-hidden="true"
          >
            {/* Left Connecting Lines */}
            <line x1="26%" y1="18%" x2="43%" y2="28%" stroke="#0A1C3A" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="4 4" />
            <circle cx="43%" cy="28%" r="3.5" fill="#0A1C3A" fillOpacity="0.6" />

            <line x1="26%" y1="50%" x2="42%" y2="50%" stroke="#0A1C3A" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="4 4" />
            <circle cx="42%" cy="50%" r="3.5" fill="#0A1C3A" fillOpacity="0.6" />

            <line x1="26%" y1="82%" x2="43%" y2="72%" stroke="#0A1C3A" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="4 4" />
            <circle cx="43%" cy="72%" r="3.5" fill="#0A1C3A" fillOpacity="0.6" />

            {/* Right Connecting Lines */}
            <line x1="74%" y1="18%" x2="57%" y2="28%" stroke="#0A1C3A" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="4 4" />
            <circle cx="57%" cy="28%" r="3.5" fill="#0A1C3A" fillOpacity="0.6" />

            <line x1="74%" y1="50%" x2="58%" y2="50%" stroke="#0A1C3A" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="4 4" />
            <circle cx="58%" cy="50%" r="3.5" fill="#0A1C3A" fillOpacity="0.6" />

            <line x1="74%" y1="82%" x2="57%" y2="72%" stroke="#0A1C3A" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="4 4" />
            <circle cx="57%" cy="72%" r="3.5" fill="#0A1C3A" fillOpacity="0.6" />
          </svg>

          {/* Symmetrical 3-Column Layout: Left Bubbles | Product Can Center | Right Bubbles */}
          <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1 xs:gap-2 sm:gap-6 lg:gap-12 w-full max-w-5xl mx-auto z-10 px-0.5 sm:px-2">
            {/* 3 Left Bubbles */}
            <div className="flex flex-col justify-between items-end gap-2.5 xs:gap-3.5 sm:gap-6 lg:gap-8 h-full py-1 sm:py-2">
              {LEFT_BUBBLES.map((bubble) => renderBubbleButton(bubble, "left"))}
            </div>

            {/* Product Can Center (Exakt mittig) */}
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.95 }}
              animate={show({ opacity: 1, scale: 1, y: 0 })}
              transition={{
                opacity: { duration: slow, ease, delay: 0 },
                scale: { duration: slow, ease, delay: 0 },
              }}
              className="relative z-10 flex items-center justify-center px-1 sm:px-2 shrink-0"
            >
              <img
                src={productImageSrc}
                alt={productImageAlt}
                className="w-auto h-[190px] xs:h-[230px] sm:h-[340px] md:h-[440px] lg:h-[500px] max-w-full object-contain filter drop-shadow-2xl"
              />
            </motion.div>

            {/* 3 Right Bubbles */}
            <div className="flex flex-col justify-between items-start gap-2.5 xs:gap-3.5 sm:gap-6 lg:gap-8 h-full py-1 sm:py-2">
              {RIGHT_BUBBLES.map((bubble) => renderBubbleButton(bubble, "right"))}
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
              aria-label={t("hero.close", "Schließen")}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#0A1C3A] text-white flex items-center justify-center shadow-md shrink-0">
                <activeBubble.icon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 block">
                  {t("hero.qualityPromise", "FONTES VITAE Qualitätsversprechen")}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-[#0A1C3A] uppercase tracking-tight">
                  {t(`hero.bubble.${activeBubble.id}.title`, activeBubble.title)}
                </h3>
              </div>
            </div>

            <p className="text-sm sm:text-base font-semibold text-slate-700 leading-relaxed pt-4 border-t border-slate-200">
              {t(`hero.bubble.${activeBubble.id}.popup`, activeBubble.popupContent)}
            </p>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setActiveBubble(null)}
                className="bg-[#0A1C3A] hover:bg-[#12284c] text-white text-xs font-extrabold uppercase tracking-wider px-6 py-3 rounded-xl shadow-md transition"
              >
                {t("hero.close", "Schließen")}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default HeroWordmarkProduct;
