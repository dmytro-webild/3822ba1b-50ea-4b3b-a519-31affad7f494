import { useState, useRef, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ShoppingBag,
  Sun,
  Briefcase,
  Dumbbell,
  Sparkles,
  Check,
  Clock
} from "lucide-react";
import Media from "@/components/kit/Media";

const CAN_IMAGE_URL = "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1796400334508-ectq7xri.png";

interface LifestyleCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  bgImage: string;
  icon: typeof Sun;
  badgeColor: string;
  hasIntegratedCan?: boolean;
}

const LIFESTYLE_CARDS: LifestyleCard[] = [
  {
    id: "morgens",
    tag: "07:00 UHR",
    title: "Morgens",
    description: "Der ideale Frische-Start in den Tag. Spürbare zelluläre Hydration & Klarheit direkt nach dem Aufstehen.",
    bgImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797383876410-v4xnzh1x.png",
    icon: Sun,
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-400/30",
    hasIntegratedCan: true,
  },
  {
    id: "im-beruf",
    tag: "13:00 UHR",
    title: "Im Beruf",
    description: "Fokus und geistige Schärfe bei intensiver Forschung & Bildschirmarbeit – Frische ohne Nachmittagstief.",
    bgImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797383876409-xx5z6vyg.png",
    icon: Briefcase,
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-400/30",
    hasIntegratedCan: true,
  },
  {
    id: "beim-sport",
    tag: "17:00 UHR",
    title: "Beim Sport",
    description: "Zelluläre Erfrischung vor, während & nach dem Workout. Unterstützt Ausdauer und eine effiziente Erholung.",
    bgImage: "https://img.b2bpic.net/free-photo/medium-shot-woman-drinking-water_23-2149386021.jpg",
    icon: Dumbbell,
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
    hasIntegratedCan: false,
  },
  {
    id: "in-der-freizeit",
    tag: "20:00 UHR",
    title: "In der Freizeit",
    description: "Reiner Genuss für unterwegs, Reisen & entspannte Abende. Natürliches H₂-Quellwasser in seiner reinsten Form.",
    bgImage: "https://img.b2bpic.net/free-photo/woman-enjoying-their-sunny-holiday_23-2149283980.jpg",
    icon: Sparkles,
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-400/30",
    hasIntegratedCan: false,
  },
];

export default function LifestylePurchaseSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleScroll = () => {
    if (!carouselRef.current) return;
    const scrollLeft = carouselRef.current.scrollLeft;
    const cardWidth = carouselRef.current.firstElementChild?.getBoundingClientRect().width || 300;
    const newIndex = Math.round(scrollLeft / (cardWidth + 24));
    if (newIndex >= 0 && newIndex < LIFESTYLE_CARDS.length) {
      setActiveIndex(newIndex);
    }
  };

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToCard = (index: number) => {
    if (!carouselRef.current) return;
    const card = carouselRef.current.children[index] as HTMLElement;
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
      setActiveIndex(index);
    }
  };

  const nextSlide = () => {
    const nextIdx = (activeIndex + 1) % LIFESTYLE_CARDS.length;
    scrollToCard(nextIdx);
  };

  const prevSlide = () => {
    const prevIdx = (activeIndex - 1 + LIFESTYLE_CARDS.length) % LIFESTYLE_CARDS.length;
    scrollToCard(prevIdx);
  };

  return (
    <section className="py-10 sm:py-16 px-4 sm:px-6 bg-transparent text-[#0A1C3A] font-sans">
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
        
        {/* --- SECTION 1: LIFESTYLE CAROUSEL --- */}
        <div className="space-y-6 sm:space-y-8">
          {/* Section Header */}
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300 shadow-xs">
              H₂ IN DEINEM ALLTAG
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C3A] tracking-tight">
              Dein Tag. Dein Wasser.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
              Entdecke, wie einfach sich molekularer Wasserstoff in deinen Alltag integrieren lässt.
            </p>
          </div>

          {/* Carousel Wrapper */}
          <div className="relative group">
            {/* Scroll Navigation Buttons */}
            <button
              onClick={prevSlide}
              aria-label="Vorherige Karte"
              className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white hover:bg-[#0A1C3A] hover:text-white border border-slate-300 shadow-lg text-[#0A1C3A] flex items-center justify-center transition duration-300 focus:outline-none hidden sm:flex cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Nächste Karte"
              className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white hover:bg-[#0A1C3A] hover:text-white border border-slate-300 shadow-lg text-[#0A1C3A] flex items-center justify-center transition duration-300 focus:outline-none hidden sm:flex cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Carousel Container: 4:5 Instagram Portrait Ratio cards */}
            <div
              ref={carouselRef}
              className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none py-2 px-1 select-none scroll-smooth"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              {LIFESTYLE_CARDS.map((card) => {
                const IconComp = card.icon;
                return (
                  <div
                    key={card.id}
                    className="snap-start shrink-0 w-[280px] sm:w-[320px] md:w-[350px] bg-[#0A1C3A] rounded-3xl overflow-hidden border border-slate-800 shadow-xl group/card relative flex flex-col justify-between"
                  >
                    {/* 4:5 Aspect Ratio Container */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-950">
                      {/* Background Lifestyle Image */}
                      <Media
                        src={card.bgImage}
                        alt={`FONTES VITAE Wasserstoff Wasser - ${card.title}`}
                        className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-700 ease-out"
                      />

                      {/* Dark Gradient Overlay for optimal readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1C3A] via-[#0A1C3A]/50 to-transparent" />

                      {/* Top Tag & Format Badge */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                        <span className={`text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border backdrop-blur-md flex items-center gap-1.5 ${card.badgeColor}`}>
                          <IconComp className="w-3.5 h-3.5" />
                          {card.tag}
                        </span>

                        <span className="bg-white/15 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/20 uppercase tracking-widest">
                          4:5 Format
                        </span>
                      </div>

                      {/* Integrated Original H2 Can Overlay (for cards without built-in can in the image) */}
                      {!card.hasIntegratedCan && (
                        <div className="absolute bottom-24 right-3 z-10 w-24 sm:w-28 drop-shadow-[0_15px_15px_rgba(0,0,0,0.6)] group-hover/card:translate-y-[-4px] transition-transform duration-500">
                          <Media
                            src={CAN_IMAGE_URL}
                            alt="FONTES VITAE H2 Dose"
                            className="w-full h-auto object-contain filter drop-shadow(0 10px 10px rgba(0,0,0,0.5))"
                          />
                        </div>
                      )}

                      {/* Bottom Text Content */}
                      <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-10 space-y-1.5 text-white">
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                            {card.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium max-w-[82%]">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center items-center gap-2 mt-5">
              {LIFESTYLE_CARDS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollToCard(idx)}
                  aria-label={`Gehe zu Karte ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx ? "w-8 bg-[#0A1C3A]" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* --- SECTION 2: COMPACT FAQ DROPDOWNS --- */}
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="text-center mb-6">
            <h3 className="text-xl sm:text-2xl font-black text-[#0A1C3A] tracking-tight">
              Häufig gestellte Fragen zur täglichen Hydration
            </h3>
          </div>

          {/* FAQ 1 */}
          <div className="bg-white rounded-2xl border border-slate-300 shadow-md hover:shadow-lg overflow-hidden transition-all duration-300">
            <button
              onClick={() => toggleFaq(1)}
              className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-black text-[#0A1C3A] hover:bg-slate-50 transition-colors focus:outline-none cursor-pointer"
            >
              <span className="text-sm sm:text-base flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-[#0A1C3A]/10 text-[#0A1C3A] flex items-center justify-center text-xs font-black shrink-0">
                  01
                </span>
                „Wie viel Wasser sollte ich täglich trinken?“
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#0A1C3A] transition-transform duration-300 shrink-0 ${
                  openFaq === 1 ? "rotate-180" : ""
                }`}
              />
            </button>
            {openFaq === 1 && (
              <div className="px-5 pb-5 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-3 font-medium">
                <p>
                  Die allgemeine Empfehlung der Gesundheitsexperten liegt bei etwa <strong>1,5 bis 2,5 Litern Wasser pro Tag</strong>, um den Flüssigkeitshaushalt des Körpers in Balance zu halten. Je nach körperlicher Aktivität, Sport und Außentemperatur kann der Bedarf höher ausfallen. FONTES VITAE H₂-Quellwasser eignet sich perfekt als täglicher funktionaler Begleiter für zelluläre Erfrischung.
                </p>
              </div>
            )}
          </div>

          {/* FAQ 2 */}
          <div className="bg-white rounded-2xl border border-slate-300 shadow-md hover:shadow-lg overflow-hidden transition-all duration-300">
            <button
              onClick={() => toggleFaq(2)}
              className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-black text-[#0A1C3A] hover:bg-slate-50 transition-colors focus:outline-none cursor-pointer"
            >
              <span className="text-sm sm:text-base flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-[#0A1C3A]/10 text-[#0A1C3A] flex items-center justify-center text-xs font-black shrink-0">
                  02
                </span>
                „Wie viel molekularen Wasserstoff nehme ich auf?“
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#0A1C3A] transition-transform duration-300 shrink-0 ${
                  openFaq === 2 ? "rotate-180" : ""
                }`}
              />
            </button>
            {openFaq === 2 && (
              <div className="px-5 pb-5 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-3 font-medium">
                <p>
                  FONTES VITAE H₂-Wasser wird mit einer optimalen Konzentration von <strong>2,8 mg/L gelöstem molekularen Wasserstoff</strong> abgefüllt. Mit einer Dose (250 ml) nimmst du somit ca. <strong>0,7 mg reinste H₂-Moleküle</strong> auf. Dank unserer innovativen BPANI-Dosenbeschichtung bleibt die H₂-Konzentration in der verschlossenen Dose bis zu 36 Monate lang geschützt.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* --- SECTION 3: PURCHASE OPTIONS --- */}
        <div className="space-y-8 pt-4">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300 shadow-xs">
              H₂ HYDROGEN WATER – CLEAN PURE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C3A] tracking-tight">
              Sichere dir deinen Vorrat
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto font-medium">
              Wähle dein bevorzugtes Paket für tägliche zelluläre Hydration.
            </p>
          </div>

          {/* Three Purchase Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
            {/* Card 1: Probierpaket */}
            <div className="bg-white rounded-3xl border border-slate-300 p-6 sm:p-7 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group">
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-sky-700 uppercase tracking-wider bg-sky-50 px-3 py-1 rounded-full border border-sky-200 inline-block">
                    Zum Kennenlernen
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#0A1C3A] uppercase tracking-tight pt-2">
                    Probierpaket
                  </h3>
                  <div className="text-2xl font-black text-[#0A1C3A]">
                    6 × 250 ml
                  </div>
                </div>

                <div className="relative h-44 bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center p-3">
                  <Media
                    src={CAN_IMAGE_URL}
                    alt="Probierpaket FONTES VITAE 6x 250ml"
                    className="h-full object-contain filter drop-shadow(0 8px 10px rgba(0,0,0,0.15)) group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 right-2.5 bg-[#0A1C3A] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    6 Dosen
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-700 font-medium pt-1">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    Ideal zum Testen der zellulären Wirkung
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    2,8 mg/L gelöster molekularer Wasserstoff
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    100% BPANI-freie Spezialdose
                  </li>
                </ul>
              </div>

              <div className="pt-6">
                <a
                  href="https://shop.fontes-vitae.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#0A1C3A] text-white font-extrabold text-sm py-3.5 px-5 rounded-full shadow-md hover:bg-[#122B54] transition-all flex items-center justify-center gap-2 group-hover:shadow-lg cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-sky-400" />
                  Jetzt Probierpaket bestellen
                </a>
              </div>
            </div>

            {/* Card 2: Genusspaket (EMPFEHLUNG) */}
            <div className="bg-[#0A1C3A] text-white rounded-3xl border-2 border-[#0A1C3A] p-6 sm:p-7 shadow-2xl flex flex-col justify-between relative group scale-102 md:scale-105 z-10">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-400 text-[#0A1C3A] text-[11px] font-black uppercase tracking-wider px-4 py-1 rounded-full shadow-md">
                Empfohlene Wahl
              </div>

              <div className="space-y-4 pt-1">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-sky-300 uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full border border-white/20 inline-block">
                    Für 2 Wochen Frische
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight pt-2">
                    Genusspaket
                  </h3>
                  <div className="text-2xl font-black text-amber-300">
                    12 × 250 ml
                  </div>
                </div>

                <div className="relative h-44 bg-white/5 rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center p-3">
                  <Media
                    src={CAN_IMAGE_URL}
                    alt="Genusspaket FONTES VITAE 12x 250ml"
                    className="h-full object-contain filter drop-shadow(0 8px 15px rgba(0,0,0,0.4)) group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 right-2.5 bg-amber-400 text-[#0A1C3A] text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                    12 Dosen
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-200 font-medium pt-1">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    Perfekte Dosis für 14 Tage tägliche Energie
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    2,8 mg/L H₂ gelöst in reines Quellwasser
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    Beliebteste Wahl unserer Stammkunden
                  </li>
                </ul>
              </div>

              <div className="pt-6">
                <a
                  href="https://shop.fontes-vitae.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-amber-400 text-[#0A1C3A] font-black text-sm py-3.5 px-5 rounded-full shadow-md hover:bg-amber-300 transition-all flex items-center justify-center gap-2 group-hover:shadow-lg cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#0A1C3A]" />
                  Jetzt Genusspaket bestellen
                </a>
              </div>
            </div>

            {/* Card 3: Vorratspaket */}
            <div className="bg-white rounded-3xl border border-slate-300 p-6 sm:p-7 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group">
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 inline-block">
                    Bestes Preis-Leistungs-Verhältnis
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#0A1C3A] uppercase tracking-tight pt-2">
                    Vorratspaket
                  </h3>
                  <div className="text-2xl font-black text-[#0A1C3A]">
                    24 × 250 ml
                  </div>
                </div>

                <div className="relative h-44 bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center p-3">
                  <Media
                    src={CAN_IMAGE_URL}
                    alt="Vorratspaket FONTES VITAE 24x 250ml"
                    className="h-full object-contain filter drop-shadow(0 8px 10px rgba(0,0,0,0.15)) group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 right-2.5 bg-[#0A1C3A] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    24 Dosen
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-700 font-medium pt-1">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    Monatsvorrat für maximale Zellgesundheit
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    Höchste Ersparnis pro Dose
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    Dauerhaft 36 Monate haltbar & geschützt
                  </li>
                </ul>
              </div>

              <div className="pt-6">
                <a
                  href="https://shop.fontes-vitae.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#0A1C3A] text-white font-extrabold text-sm py-3.5 px-5 rounded-full shadow-md hover:bg-[#122B54] transition-all flex items-center justify-center gap-2 group-hover:shadow-lg cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-sky-400" />
                  Jetzt Vorratspaket bestellen
                </a>
              </div>
            </div>
          </div>

          {/* Notice for Abo */}
          <div className="text-center pt-2">
            <div className="inline-flex items-center gap-2 bg-white text-[#0A1C3A] text-xs font-bold px-4 py-2 rounded-full border border-slate-300 shadow-xs">
              <Clock className="w-4 h-4 text-[#0A1C3A]" />
              <span>Getränke-Abo in Planung.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
