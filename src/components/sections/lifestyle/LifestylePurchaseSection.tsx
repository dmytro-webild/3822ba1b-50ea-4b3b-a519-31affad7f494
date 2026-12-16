import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Clock,
  ArrowRight,
  Leaf,
  Droplet,
  Atom,
  Calendar,
  Timer
} from "lucide-react";
import Media from "@/components/kit/Media";
import { useLanguage } from "@/context/LanguageContext";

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
    image: "https://images.pexels.com/photos/9207391/pexels-photo-9207391.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=9207391",
    imageAlt: "Side view woman drinking water"
  },
  {
    id: "am-abend",
    title: "Am Abend",
    description: "Reiner Genuss für unterwegs, Reisen & entspannte Abende. Natürliches H₂-Quellwasser in seiner reinsten Form.",
    image: "https://images.pexels.com/photos/4881611/pexels-photo-4881611.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=4881611",
    imageAlt: "Front view girl with champagne glass"
  }
];

interface InfoCard {
  id: number;
  icon: typeof Droplet;
  question: string;
  stat: string;
  description: string;
}

const INFO_CARDS: InfoCard[] = [
  {
    id: 1,
    icon: Droplet,
    question: "Wie viel Wasser sollte ich täglich trinken?",
    stat: "Ca. 1,5 Liter",
    description: "Die DGE empfiehlt Erwachsenen täglich rund 1,5 Liter Getränke. Bei Sport und Hitze kann der Bedarf steigen."
  },
  {
    id: 2,
    icon: Atom,
    question: "Wie hoch ist der Wasserstoffgehalt?",
    stat: "2,8 mg/L H₂",
    description: "Natürliches Quellwasser, angereichert mit molekularem Wasserstoff und trinkfertig abgefüllt."
  },
  {
    id: 3,
    icon: Calendar,
    question: "Wie viel H₂-Wasser kann ich täglich trinken?",
    stat: "2–3 Dosen",
    description: "Integriere beispielsweise zwei bis drei Dosen über den Tag verteilt in deine persönliche Trinkroutine. Eine feste H₂-Tagesdosis ist nicht vorgegeben."
  },
  {
    id: 4,
    icon: Timer,
    question: "Muss ich die Dose sofort austrinken?",
    stat: "80 % nach 6 Stunden*",
    description: "Nein. Nach sechs Stunden wurden im Test noch 80 % des ursprünglichen H₂-Gehalts gemessen."
  }
];

export default function LifestylePurchaseSection() {
  const { t } = useLanguage();
  const [selectedCardIndex, setSelectedCardIndex] = useState(0);

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 bg-transparent text-[#0A1C3A] font-sans">
      <div className="max-w-5xl mx-auto space-y-12 sm:space-y-16">
        
        {/* ==========================================
            1. DEIN TAG. DEIN WASSER. (LIFESTYLE & INFO CARDS)
           ========================================== */}
        <div className="space-y-6 sm:space-y-8">
          {/* Section Header */}
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300 shadow-xs">
              {t("lifestyle.eyebrow", "H₂ IN DEINEM ALLTAG")}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C3A] tracking-tight">
              {t("lifestyle.title", "Dein Tag. Dein Wasser.")}
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
              {t("lifestyle.intro", "Entdecke, wie einfach sich molekularer Wasserstoff in deinen Alltag integrieren lässt.")}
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
                        ? "ring-4 ring-[#0A1C3A] border-2 border-[#0A1C3A] shadow-lg scale-[1.02]"
                        : "border border-slate-300 opacity-90 hover:opacity-100 hover:border-slate-400"
                    }`}
                  >
                    <Media
                      src={item.image}
                      alt={t(`lifestyle.card.${item.id}.alt`, item.imageAlt)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="text-center text-xs sm:text-sm font-black text-[#0A1C3A] uppercase tracking-wide">
                    {t(`lifestyle.card.${item.id}.title`, item.title)}
                  </h3>
                </div>
              );
            })}
          </div>

          {/* Shared Description Field Directly Below the 4 Images */}
          <div className="bg-white border border-slate-300 rounded-2xl p-4 sm:p-5 text-center max-w-2xl mx-auto shadow-sm transition-all duration-300">
            <span className="text-[11px] font-extrabold text-[#0A1C3A] uppercase tracking-wider block mb-1">
              {t(`lifestyle.card.${LIFESTYLE_ITEMS[selectedCardIndex].id}.title`, LIFESTYLE_ITEMS[selectedCardIndex].title)}
            </span>
            <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
              {t(`lifestyle.card.${LIFESTYLE_ITEMS[selectedCardIndex].id}.description`, LIFESTYLE_ITEMS[selectedCardIndex].description)}
            </p>
          </div>

          {/* Four Compact Static Information Cards */}
          <div className="space-y-2 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {INFO_CARDS.map((card) => {
                const IconComponent = card.icon;
                return (
                  <div
                    key={card.id}
                    className="bg-white border border-slate-300 rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-3 shadow-xs"
                  >
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0 text-sky-600">
                        <IconComponent className="w-4 h-4 text-sky-600" />
                      </div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-[#0A1C3A] leading-snug">
                        {t(`lifestyle.info.${card.id}.question`, card.question)}
                      </h4>
                    </div>
                    <div className="space-y-1 pt-1">
                      <div className="text-base sm:text-lg font-black text-amber-600 tracking-tight">
                        {t(`lifestyle.info.${card.id}.stat`, card.stat)}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-medium">
                        {t(`lifestyle.info.${card.id}.description`, card.description)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium italic pt-1">
              {t("lifestyle.info.footnote", "* Gemäß vorliegender Messreihe unter Testbedingungen.")}
            </p>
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
                  alt={t("lifestyle.buy.canAlt", "FONTES VITAE H2 Wasserstoff Dose")}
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
                    {t("lifestyle.buy.title", "Sichere dir deinen Vorrat.")}
                  </h2>
                </div>

                {/* 3 Purchase Options Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  
                  {/* Option 1: Probierpaket */}
                  <div className="bg-slate-50 border border-slate-300 rounded-2xl p-4 flex flex-col justify-between hover:border-slate-400 transition-all shadow-xs">
                    <div className="space-y-1 mb-3">
                      <span className="text-[10px] font-bold text-sky-700 uppercase tracking-wider">
                        {t("lifestyle.buy.trial.name", "Probierpaket")}
                      </span>
                      <div className="text-base font-black text-[#0A1C3A]">
                        6 × 250 ml
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        {t("lifestyle.buy.trial.total", "1,5 Liter Gesamtinhalt")}
                      </div>
                    </div>
                    <a
                      href="https://shop.fontes-vitae.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[#0A1C3A] text-white font-extrabold text-xs py-2.5 px-3 rounded-xl shadow-xs hover:bg-[#122B54] transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-sky-300" />
                      {t("lifestyle.buy.shop", "Shop")}
                    </a>
                  </div>

                  {/* Option 2: Genusspaket */}
                  <div className="bg-slate-50 border border-slate-300 rounded-2xl p-4 flex flex-col justify-between hover:border-slate-400 transition-all shadow-xs">
                    <div className="space-y-1 mb-3">
                      <span className="text-[10px] font-bold text-sky-700 uppercase tracking-wider">
                        {t("lifestyle.buy.mid.name", "Genusspaket")}
                      </span>
                      <div className="text-base font-black text-[#0A1C3A]">
                        12 × 250 ml
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        {t("lifestyle.buy.mid.total", "3 Liter Gesamtinhalt")}
                      </div>
                    </div>
                    <a
                      href="https://shop.fontes-vitae.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[#0A1C3A] text-white font-extrabold text-xs py-2.5 px-3 rounded-xl shadow-xs hover:bg-[#122B54] transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-sky-300" />
                      {t("lifestyle.buy.shop", "Shop")}
                    </a>
                  </div>

                  {/* Option 3: Vorratspaket (Subtle Golden Border) */}
                  <div className="bg-white border-2 border-amber-400 rounded-2xl p-4 flex flex-col justify-between shadow-sm relative">
                    <div className="absolute -top-2.5 right-3 bg-[#0A1C3A] text-white text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full shadow-xs">
                      {t("lifestyle.buy.popular", "Beliebt")}
                    </div>
                    <div className="space-y-1 mb-3">
                      <span className="text-[10px] font-black text-[#0A1C3A] uppercase tracking-wider">
                        {t("lifestyle.buy.big.name", "Vorratspaket")}
                      </span>
                      <div className="text-base font-black text-[#0A1C3A]">
                        24 × 250 ml
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        {t("lifestyle.buy.big.total", "6 Liter Gesamtinhalt")}
                      </div>
                    </div>
                    <a
                      href="https://shop.fontes-vitae.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[#0A1C3A] text-white font-extrabold text-xs py-2.5 px-3 rounded-xl shadow-xs hover:bg-[#122B54] transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-sky-300" />
                      {t("lifestyle.buy.shop", "Shop")}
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
              <span>{t("lifestyle.buy.regular", "Lieber regelmäßig geliefert?")}</span>
            </div>
            <div className="bg-slate-800 text-sky-300 border border-slate-700 text-xs font-black uppercase tracking-wider px-3.5 py-1 rounded-full shrink-0">
              {t("lifestyle.buy.subscription", "Flexibles Wasser-Abo in Planung.")}
            </div>
          </div>
        </div>


        {/* ==========================================
            3. PREMIUM SÄFTE – PURE NATUR (PROMOTIONAL BANNER)
           ========================================== */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-300 text-[#0A1C3A] relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-[#0A1C3A] text-[10px] sm:text-xs font-extrabold tracking-widest uppercase bg-slate-100 px-3 py-1 rounded-full border border-slate-300 inline-flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-[#0A1C3A]" />
                {t("lifestyle.juices.badge", "Erlesene Qualität")}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight uppercase">
                PREMIUM - NATURE DRINKS
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                {t("lifestyle.juices.text", "Ergänzend zu unserem molekularen Wasserstoffwasser bieten wir naturbelassene Premium-Säfte aus besten Früchten für vitale Frische.")}
              </p>
            </div>

            <Link
              to="/saefte"
              className="bg-[#0A1C3A] text-white hover:bg-[#122B54] transition-all font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-full uppercase tracking-wider inline-flex items-center gap-2 shadow-md shrink-0 cursor-pointer"
            >
              <span>{t("lifestyle.juices.cta", "UNSERE ERFRISCHUNGSGETRÄNKE ENTDECKEN")}</span>
              <ArrowRight className="w-4 h-4 text-sky-300" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
