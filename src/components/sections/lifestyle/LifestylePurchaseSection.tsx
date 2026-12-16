import { useState } from "react";
import {
  ChevronDown,
  ShoppingBag,
  Clock,
  ArrowRight,
  Leaf
} from "lucide-react";
import Media from "@/components/kit/Media";

const CAN_IMAGE_URL = "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1796400334508-ectq7xri.png";

interface LifestyleItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const LIFESTYLE_ITEMS: LifestyleItem[] = [
  {
    id: "morgens",
    title: "Morgens",
    description: "Der ideale Frische-Start in den Tag. Spürbare zelluläre Hydration & Klarheit direkt nach dem Aufstehen.",
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797383876410-v4xnzh1x.png",
    imageAlt: "Morgens Frühstück mit FONTES VITAE H2 Wasser"
  },
  {
    id: "bei-der-arbeit",
    title: "Bei der Arbeit",
    description: "Fokus und geistige Schärfe bei intensiver Forschung & Bildschirmarbeit – Frische ohne Nachmittagstief.",
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797383876409-xx5z6vyg.png",
    imageAlt: "Bei der Arbeit im Labor mit FONTES VITAE H2 Wasser"
  },
  {
    id: "beim-sport",
    title: "Beim Sport",
    description: "Zelluläre Erfrischung vor, während & nach dem Workout. Unterstützt Ausdauer und eine effiziente Erholung.",
    image: "https://img.b2bpic.net/free-photo/side-view-woman-drinking-water_23-2149436762.jpg",
    imageAlt: "Side view woman drinking water"
  },
  {
    id: "am-abend",
    title: "Am Abend",
    description: "Reiner Genuss für unterwegs, Reisen & entspannte Abende. Natürliches H₂-Quellwasser in seiner reinsten Form.",
    image: "https://img.b2bpic.net/free-photo/front-view-girl-with-champagne-glass_23-2148270843.jpg",
    imageAlt: "Front view girl with champagne glass"
  }
];

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: "Wie viel Wasser sollte ich täglich trinken?",
    answer: "Die allgemeine Empfehlung liegt bei etwa 1,5 bis 2,5 Litern Wasser pro Tag, um den Flüssigkeitshaushalt des Körpers in Balance zu halten. Je nach körperlicher Aktivität, Sport und Außentemperatur kann der Bedarf höher ausfallen. FONTES VITAE H₂-Quellwasser eignet sich perfekt als täglicher funktionaler Begleiter für zelluläre Erfrischung."
  },
  {
    id: 2,
    question: "Wie viel molekularen Wasserstoff nehme ich auf?",
    answer: "FONTES VITAE H₂-Wasser wird mit einer optimalen Konzentration von 2,8 mg/L gelöstem molekularen Wasserstoff abgefüllt. Mit einer Dose (250 ml) nimmst du somit ca. 0,7 mg reinste H₂-Moleküle auf. Dank unserer innovativen BPANI-Dosenbeschichtung bleibt die H₂-Konzentration in der verschlossenen Dose bis zu 36 Monate lang geschützt."
  },
  {
    id: 3,
    question: "Muss ich die Dose sofort austrinken?",
    answer: "Nach dem Öffnen der Dose entweicht der gelöste molekulare Wasserstoff allmählich im Laufe der Zeit. Für die maximale Konzentration und optimale Frische wird empfohlen, das Wasser innerhalb von 30 bis 60 Minuten nach dem Öffnen zu genießen."
  }
];

export default function LifestylePurchaseSection() {
  const [selectedCardIndex, setSelectedCardIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 bg-transparent text-[#0A1C3A] font-sans">
      <div className="max-w-5xl mx-auto space-y-12 sm:space-y-16">
        
        {/* ==========================================
            1. DEIN TAG. DEIN WASSER. (LIFESTYLE & FAQ)
           ========================================== */}
        <div className="space-y-6 sm:space-y-8">
          {/* Section Header */}
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300 shadow-xs">
              H₂ IN DEINEM ALLTAG
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C3A] tracking-tight">
              Dein Tag. Dein Wasser.
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
              Entdecke, wie einfach sich molekularer Wasserstoff in deinen Alltag integrieren lässt.
            </p>
          </div>

          {/* 4 Compact Landscape Images Row (Desktop: 4 columns, Mobile: 2x2 grid) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {LIFESTYLE_ITEMS.map((item, idx) => {
              const isSelected = selectedCardIndex === idx;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedCardIndex(idx)}
                  className="group cursor-pointer flex flex-col space-y-2"
                >
                  <div
                    className={`relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-200 transition-all duration-300 ${
                      isSelected
                        ? "ring-4 ring-sky-500 border-2 border-sky-600 shadow-lg scale-[1.02]"
                        : "border border-slate-300 opacity-90 hover:opacity-100 hover:border-slate-400"
                    }`}
                  >
                    <Media
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="text-center text-xs sm:text-sm font-black text-[#0A1C3A] uppercase tracking-wide">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>

          {/* Shared Description Field Directly Below the 4 Images */}
          <div className="bg-white border border-slate-300 rounded-2xl p-4 sm:p-5 text-center max-w-2xl mx-auto shadow-sm transition-all duration-300">
            <span className="text-[11px] font-extrabold text-sky-600 uppercase tracking-wider block mb-1">
              {LIFESTYLE_ITEMS[selectedCardIndex].title}
            </span>
            <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
              {LIFESTYLE_ITEMS[selectedCardIndex].description}
            </p>
          </div>

          {/* Three Compact FAQ Dropdowns */}
          <div className="max-w-2xl mx-auto space-y-3 pt-2">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl border border-slate-300 shadow-xs hover:shadow-md overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 font-extrabold text-[#0A1C3A] hover:bg-slate-50 transition-colors focus:outline-none cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-md bg-[#0A1C3A]/10 text-[#0A1C3A] flex items-center justify-center text-[11px] font-black shrink-0">
                        0{faq.id}
                      </span>
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0A1C3A] transition-transform duration-300 shrink-0 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-xs text-slate-700 leading-relaxed border-t border-slate-100 pt-3 font-medium">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>


        {/* ==========================================
            2. SICHERE DIR DEINEN VORRAT. (PURCHASE BANNER & ABO)
           ========================================== */}
        <div className="space-y-4">
          {/* Main Horizontal Purchase Container */}
          <div className="bg-white rounded-3xl border border-slate-300 shadow-xl overflow-hidden p-5 sm:p-7">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Product Can Image on Left */}
              <div className="md:col-span-4 flex items-center justify-center bg-slate-50 rounded-2xl p-6 border border-slate-200 relative group">
                <Media
                  src={CAN_IMAGE_URL}
                  alt="FONTES VITAE H2 Wasserstoff Dose"
                  className="h-52 sm:h-60 object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.25)] group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Purchase Options on Right */}
              <div className="md:col-span-8 space-y-4">
                <div>
                  <span className="text-[#0A1C3A] text-[10px] sm:text-xs font-extrabold tracking-widest uppercase bg-slate-100 px-3 py-1 rounded-full border border-slate-300 inline-block">
                    H₂ HYDROGEN WATER – CLEAN PURE
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight mt-1.5">
                    Sichere dir deinen Vorrat.
                  </h2>
                </div>

                {/* 3 Purchase Options Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  
                  {/* Option 1: Probierpaket */}
                  <div className="bg-slate-50 border border-slate-300 rounded-2xl p-4 flex flex-col justify-between hover:border-slate-400 transition-all shadow-xs">
                    <div className="space-y-1 mb-3">
                      <span className="text-[10px] font-bold text-sky-700 uppercase tracking-wider">
                        Probierpaket
                      </span>
                      <div className="text-base font-black text-[#0A1C3A]">
                        6 × 250 ml
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        1,5 Liter Gesamtinhalt
                      </div>
                    </div>
                    <a
                      href="https://shop.fontes-vitae.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[#0A1C3A] text-white font-extrabold text-xs py-2.5 px-3 rounded-xl shadow-xs hover:bg-[#122B54] transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-sky-300" />
                      Shop
                    </a>
                  </div>

                  {/* Option 2: Genusspaket */}
                  <div className="bg-slate-50 border border-slate-300 rounded-2xl p-4 flex flex-col justify-between hover:border-slate-400 transition-all shadow-xs">
                    <div className="space-y-1 mb-3">
                      <span className="text-[10px] font-bold text-sky-700 uppercase tracking-wider">
                        Genusspaket
                      </span>
                      <div className="text-base font-black text-[#0A1C3A]">
                        12 × 250 ml
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        3 Liter Gesamtinhalt
                      </div>
                    </div>
                    <a
                      href="https://shop.fontes-vitae.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[#0A1C3A] text-white font-extrabold text-xs py-2.5 px-3 rounded-xl shadow-xs hover:bg-[#122B54] transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-sky-300" />
                      Shop
                    </a>
                  </div>

                  {/* Option 3: Vorratspaket (Subtle Golden Border) */}
                  <div className="bg-amber-50/50 border-2 border-amber-400 rounded-2xl p-4 flex flex-col justify-between shadow-sm relative">
                    <div className="absolute -top-2.5 right-3 bg-amber-400 text-[#0A1C3A] text-[9px] font-black uppercase px-2 py-0.5 rounded-full shadow-xs">
                      Beliebt
                    </div>
                    <div className="space-y-1 mb-3">
                      <span className="text-[10px] font-black text-amber-800 uppercase tracking-wider">
                        Vorratspaket
                      </span>
                      <div className="text-base font-black text-[#0A1C3A]">
                        24 × 250 ml
                      </div>
                      <div className="text-[11px] text-amber-900/80 font-medium">
                        6 Liter Gesamtinhalt
                      </div>
                    </div>
                    <a
                      href="https://shop.fontes-vitae.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-amber-400 text-[#0A1C3A] font-black text-xs py-2.5 px-3 rounded-xl shadow-xs hover:bg-amber-300 transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#0A1C3A]" />
                      Shop
                    </a>
                  </div>

                </div>
              </div>

            </div>
          </div>

          {/* Compact Subscription Info Bar Directly Underneath */}
          <div className="bg-[#0A1C3A] text-white rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md border border-[#0A1C3A] text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-bold">
              <Clock className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Lieber regelmäßig geliefert?</span>
            </div>
            <div className="bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs font-black uppercase tracking-wider px-3.5 py-1 rounded-full shrink-0">
              Flexibles Wasser-Abo in Planung.
            </div>
          </div>
        </div>


        {/* ==========================================
            3. PREMIUM SÄFTE – PURE NATUR (PROMOTIONAL BANNER)
           ========================================== */}
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-amber-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-700/50 relative overflow-hidden">
          {/* Subtle Background Glow Accent */}
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-white/20 inline-flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-amber-300" />
                Erlesene Qualität
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
                PREMIUM SÄFTE – PURE NATUR
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed font-medium">
                Ergänzend zu unserem molekularen Wasserstoffwasser bieten wir naturbelassene Premium-Säfte aus besten Früchten für vitale Frische.
              </p>
            </div>

            <a
              href="https://shop.fontes-vitae.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-emerald-950 hover:bg-amber-300 transition-all font-black text-xs sm:text-sm px-6 py-3.5 rounded-full uppercase tracking-wider inline-flex items-center gap-2 shadow-lg shrink-0 cursor-pointer"
            >
              <span>Jetzt Saftwelt entdecken</span>
              <ArrowRight className="w-4 h-4 text-emerald-900" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
