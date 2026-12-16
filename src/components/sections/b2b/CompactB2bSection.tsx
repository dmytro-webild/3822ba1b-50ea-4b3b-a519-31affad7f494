import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Siren,
  Hospital,
  Shield,
  Dumbbell,
  Building2,
  Utensils,
  AlertTriangle,
  Compass,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  type LucideIcon
} from "lucide-react";
import Media from "@/components/kit/Media";
import { useLanguage } from "@/context/LanguageContext";

export interface CategoryItem {
  id: string;
  title: string;
  icon: LucideIcon;
  image: string;
  subcategories: string[];
  description: string;
}

export interface SupplySolutionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: "einsatzkraefte",
    title: "Einsatzkräfte",
    icon: Siren,
    image: "https://images.pexels.com/photos/10092912/pexels-photo-10092912.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=10092912",
    subcategories: ["Feuerwehr", "Rettungsdienst", "Polizei", "Katastrophenschutz"],
    description: "Maximale Belastungsfähigkeit & schnelle Hydration im 24/7 Schichteinsatz für Feuerwehr, Polizei & Rettungskräfte."
  },
  {
    id: "krankenhaeuser",
    title: "Krankenhäuser",
    icon: Hospital,
    image: "https://images.pexels.com/photos/31499386/pexels-photo-31499386.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=31499386",
    subcategories: ["Kliniken", "Arztpraxen", "Pflegeeinrichtungen", "Klinikpersonal"],
    description: "Reine und verlässliche Getränkeversorgung für Patienten, medizinisches Personal und Pflegekräfte."
  },
  {
    id: "militaer",
    title: "Militär",
    icon: Shield,
    image: "https://images.pexels.com/photos/28288637/pexels-photo-28288637.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=28288637",
    subcategories: ["Heer", "Marine", "Luftwaffe", "Versorgung & Sanitätsdienst"],
    description: "Höchste Belastungsfähigkeit & mentale Ausdauer unter extremen Einsatz- und Trainingsbedingungen für Streitkräfte."
  },
  {
    id: "sport",
    title: "Sport",
    icon: Dumbbell,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=compress&w=800&q=80",
    subcategories: ["Boxstudios", "Fitnessstudios", "Tanzstudios", "Coaches & Personal Trainer"],
    description: "Zelluläre Erfrischung und schnelle Regeneration vor, während & nach dem Workout für Athleten und Fitnessstudios."
  },
  {
    id: "unternehmen",
    title: "Unternehmen",
    icon: Building2,
    image: "https://images.pexels.com/photos/32845687/pexels-photo-32845687.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=32845687",
    subcategories: ["Büros & Verwaltung", "Produktion & Industrie", "Mitarbeiter & Besucher", "Kantinen & Mensen"],
    description: "Geistige Frische bei der Arbeit & verlässliche Mitarbeiterversorgung in Konferenzräumen, Büros & Produktion."
  },
  {
    id: "gastronomie",
    title: "Gastronomie",
    icon: Utensils,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=compress&w=800&q=80",
    subcategories: ["Restaurants", "Hotels", "Bars & Lounges", "Cafés & Catering"],
    description: "Exklusiver Getränkegenuss für Tischgäste, Hotel-Minibars, Lounges und gehobene Gastronomie."
  },
  {
    id: "notfallversorgung",
    title: "Notfallversorgung",
    icon: AlertTriangle,
    image: "https://images.pexels.com/photos/7005294/pexels-photo-7005294.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=7005294",
    subcategories: ["Schutzräume", "Sicherheitstrakte", "Notfalllager", "Betriebliche Krisenvorsorge"],
    description: "Langzeitstabile und verlässliche Vorsorge für Krisenfälle, Schutzbunker und Sicherheitszonen."
  },
  {
    id: "freizeit",
    title: "Freizeit",
    icon: Compass,
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795131470431-6qvssxou.png",
    subcategories: ["Outdoor & Reisen", "Wassersport & Segeln", "Golf & Tennis", "Wintersport"],
    description: "Erfrischende Begleiter für Outdoor-Aktivitäten, Wassersport, Wintersport und aktive Freizeitgestaltung."
  }
];

const SUPPLY_SOLUTIONS: SupplySolutionItem[] = [
  {
    id: "h2-water",
    title: "H₂ Hydrogen Water – Clean Pure",
    subtitle: "Clean Pure",
    description: "Natürliches Quellwasser mit gelöstem molekularem Wasserstoff.",
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1796400334508-ectq7xri.png"
  },
  {
    id: "premium-juice",
    title: "Premium Juice – Nature Pure",
    subtitle: "Nature Pure",
    description: "Premium-Fruchtsäfte für Mitarbeiter, Kunden und Gäste.",
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795134073186-opauqy4r.png"
  },
  {
    id: "kombiloesung",
    title: "Kombilösung",
    subtitle: "H₂ & Säfte Mix",
    description: "H₂-Wasser und Premium-Säfte in einer individuellen Getränkelösung.",
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1796139880310-b9wf8z2x.png"
  },
  {
    id: "getraenkeschraenke",
    title: "Getränkeschränke",
    subtitle: "Premium Kühlung",
    description: "Getränkeschränke mit fünf Premium-Säften und H₂-Wasser. Individuell auf Anfrage.",
    image: "https://img.b2bpic.net/free-photo/tricolor-juice-three-different-fruits_114579-19806.jpg"
  }
];

export default function CompactB2bSection() {
  // Category carousel state
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState<number>(0);
  
  // Selected supply solution state
  const [selectedSolutionId, setSelectedSolutionId] = useState<string>("h2-water");

  const currentCategory = CATEGORIES[selectedCategoryIndex];
  const currentSolution = SUPPLY_SOLUTIONS.find((s) => s.id === selectedSolutionId) || SUPPLY_SOLUTIONS[0];
  const { t } = useLanguage();
  const catTitle = (c: CategoryItem) => t(`b2b.cat.${c.id}.title`, c.title);
  const solTitle = (s: SupplySolutionItem) => t(`b2b.sol.${s.id}.title`, s.title);

  const handlePrevCategory = () => {
    setSelectedCategoryIndex((prev) => (prev === 0 ? CATEGORIES.length - 1 : prev - 1));
  };

  const handleNextCategory = () => {
    setSelectedCategoryIndex((prev) => (prev === CATEGORIES.length - 1 ? 0 : prev + 1));
  };

  // Build inquiry contact link passing category and solution as query params
  const inquiryLink = `/kontakt?tab=b2b&industry=${encodeURIComponent(currentCategory.title)}&solution=${encodeURIComponent(currentSolution.title)}#form-card`;

  return (
    <section className="py-10 sm:py-16 px-4 sm:px-6 bg-[#f0f7ff] text-[#0A1C3A] font-sans border-y border-slate-200">
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12">
        
        {/* ==========================================
            SECTION HEADER
           ========================================== */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white text-[#0A1C3A] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full border border-sky-200 shadow-xs">
            <Building2 className="w-4 h-4 text-sky-600" />
            <span>{t("b2b.badge", "Gewerbliche Getränkeversorgung")}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#0A1C3A]">
            {t("b2b.title", "ANWENDUNGSBEREICH")}
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
            {t("b2b.intro", "Zuverlässige Getränkeversorgung für Mitarbeiter, Kunden, Gäste und Einsatzkräfte. Entdecke unsere individuellen Lösungen für unterschiedliche Branchen.")}
          </p>
        </div>

        {/* ==========================================
            PART 1 – ANWENDUNGSBEREICHE (CAROUSEL)
           ========================================== */}
        <div className="bg-white rounded-3xl p-5 sm:p-8 border border-slate-200 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#0A1C3A] text-white flex items-center justify-center text-xs font-black">
                01
              </span>
              <h3 className="text-base sm:text-lg font-black uppercase tracking-tight text-[#0A1C3A]">
                {t("b2b.areasHeading", "h2 Wasser kann man in allen anwendungsbereichen optimal verwenden und integrieren")}
              </h3>
            </div>
            
            {/* Category Counter / Indicators */}
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <span className="text-[#0A1C3A] font-extrabold">{selectedCategoryIndex + 1}</span>
              <span>/</span>
              <span>{CATEGORIES.length}</span>
            </div>
          </div>

          {/* Category Selection Pills Header (Horizontal scrollable selector) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none select-none">
            {CATEGORIES.map((cat, idx) => {
              const IconComp = cat.icon;
              const isSelected = selectedCategoryIndex === idx;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategoryIndex(idx)}
                  className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                    isSelected
                      ? "bg-[#0A1C3A] text-white shadow-md border border-[#0A1C3A]"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                  }`}
                >
                  <IconComp className={`w-3.5 h-3.5 ${isSelected ? "text-[#E5B842]" : "text-slate-500"}`} />
                  <span>{catTitle(cat)}</span>
                </button>
              );
            })}
          </div>

          {/* CAROUSEL CARD DISPLAY (Single Active Category) */}
          <div className="relative bg-[#f8fafc] rounded-2xl border border-slate-200 overflow-hidden shadow-inner p-5 sm:p-7">
            
            {/* Navigation Arrows (Absolute Side Controls on Desktop, Top/Inline Controls) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Category Image Box */}
              <div className="md:col-span-5 relative h-56 sm:h-64 rounded-xl overflow-hidden border border-slate-200 shadow-md bg-slate-200 group">
                <Media
                  src={currentCategory.image}
                  alt={catTitle(currentCategory)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1C3A]/90 via-[#0A1C3A]/30 to-transparent" />
                
                {/* Category Badge & Icon */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#E5B842] text-[#0A1C3A] flex items-center justify-center font-black shadow-sm">
                      {<currentCategory.icon className="w-4 h-4" />}
                    </div>
                    <span className="text-base font-black uppercase tracking-wide">
                      {catTitle(currentCategory)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Category Details Column */}
              <div className="md:col-span-7 space-y-4 flex flex-col justify-between h-full">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-sky-700 bg-sky-100 px-3 py-1 rounded-full border border-sky-200">
                      {t("b2b.industryCount", "Branche {n} von {total}", { n: selectedCategoryIndex + 1, total: CATEGORIES.length })}
                    </span>

                    {/* Desktop Arrows */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handlePrevCategory}
                        aria-label={t("b2b.prevIndustry", "Vorherige Branche")}
                        className="w-8 h-8 rounded-full bg-white hover:bg-[#0A1C3A] hover:text-white text-[#0A1C3A] border border-slate-300 flex items-center justify-center shadow-xs transition cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={handleNextCategory}
                        aria-label={t("b2b.nextIndustry", "Nächste Branche")}
                        className="w-8 h-8 rounded-full bg-white hover:bg-[#0A1C3A] hover:text-white text-[#0A1C3A] border border-slate-300 flex items-center justify-center shadow-xs transition cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-[#0A1C3A] uppercase tracking-tight">
                    {catTitle(currentCategory)}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                    {t(`b2b.cat.${currentCategory.id}.desc`, currentCategory.description)}
                  </p>
                </div>

                {/* 4 Subcategories List */}
                <div className="space-y-2 pt-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0A1C3A] block">
                    {t("b2b.subareas", "Unterbereiche & Einsatzgebiete:")}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {currentCategory.subcategories.map((sub, sIdx) => (
                      <div
                        key={sIdx}
                        className="bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-2xs flex items-center gap-2 text-xs font-bold text-[#0A1C3A]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E5B842] shrink-0" />
                        <span className="truncate">{t(`b2b.cat.${currentCategory.id}.sub${sIdx}`, sub)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Industry Selection Sync Bar */}
                <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-200/80">
                  <span className="font-semibold">{t("b2b.selectedIndustry", "Ausgewählte Branche:")}</span>
                  <span className="font-extrabold text-[#0A1C3A] bg-amber-100 px-2.5 py-0.5 rounded border border-amber-300">
                    {catTitle(currentCategory)}
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* ==========================================
            PART 2 – UNSERE VERSORGUNGSLÖSUNGEN
           ========================================== */}
        <div className="bg-white rounded-3xl p-5 sm:p-8 border border-slate-200 shadow-xl space-y-6">
          <div className="space-y-1 text-center md:text-left border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2 mb-1 justify-center md:justify-start">
              <span className="w-6 h-6 rounded-lg bg-[#0A1C3A] text-white flex items-center justify-center text-xs font-black">
                02
              </span>
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {t("b2b.solutionsEyebrow", "Unsere Versorgungslösungen")}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight">
              {t("b2b.solutionsTitle", "Welche Getränkelösung passt zu deinem Unternehmen?")}
            </h3>
          </div>

          {/* 4 Compact Selectable Solution Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SUPPLY_SOLUTIONS.map((sol) => {
              const isSelected = selectedSolutionId === sol.id;
              return (
                <div
                  key={sol.id}
                  onClick={() => setSelectedSolutionId(sol.id)}
                  className={`cursor-pointer rounded-2xl p-4 transition-all duration-300 flex flex-col justify-between border relative group ${
                    isSelected
                      ? "bg-white border-2 border-[#0A1C3A] shadow-lg ring-2 ring-[#E5B842]/40"
                      : "bg-[#f8fafc] border-slate-200 hover:border-slate-300 hover:bg-white shadow-xs"
                  }`}
                >
                  {/* Selected Badge Indicator */}
                  {isSelected && (
                    <div className="absolute top-2.5 right-2.5 bg-[#0A1C3A] text-[#E5B842] p-1 rounded-full shadow-xs">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  )}

                  <div className="space-y-3">
                    {/* Small Recognisable Product Image */}
                    <div className="h-28 w-full rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center p-2 overflow-hidden group-hover:scale-[1.02] transition-transform">
                      <Media
                        src={sol.image}
                        alt={solTitle(sol)}
                        className="max-h-full max-w-full object-contain filter drop-shadow-sm"
                      />
                    </div>

                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200 inline-block mb-1">
                        {t(`b2b.sol.${sol.id}.subtitle`, sol.subtitle)}
                      </span>
                      <h4 className="text-sm font-black text-[#0A1C3A] leading-snug">
                        {solTitle(sol)}
                      </h4>
                      <p className="text-xs text-slate-600 font-medium leading-relaxed mt-1">
                        {t(`b2b.sol.${sol.id}.desc`, sol.description)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold">
                    <span className={isSelected ? "text-[#0A1C3A]" : "text-slate-500"}>
                      {isSelected ? t("b2b.selected", "Ausgewählt") : t("b2b.select", "Auswählen")}
                    </span>
                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        isSelected ? "bg-[#0A1C3A] border-[#0A1C3A]" : "border-slate-300"
                      }`}
                    >
                      {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-[#E5B842]" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ==========================================
            PART 3 – ZUKUNFT (STATIC BANNER FOR KEGS & FÄSSER)
           ========================================== */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 bg-[#f8fafc] p-6 rounded-2xl border border-slate-200">
            
            {/* Banner Text Content */}
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider bg-rose-100 text-rose-700 border border-rose-300 px-3 py-1 rounded-full flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
                  {t("b2b.inDevelopment", "In Entwicklung – derzeit nicht erhältlich.")}
                </span>
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full">
                  {t("b2b.futureConcept", "Zukunftskonzept")}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-[#0A1C3A] uppercase tracking-tight pt-1">
                {t("b2b.futureTitle", "In Zukunft: Getränke-Kegs & Fässer")}
              </h3>

              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                {t("b2b.futureText", "Getränkelösungen mit größeren Füllmengen für Gastronomie, Unternehmen und professionelle Versorgung.")}
              </p>
            </div>

            {/* Final CTA Button transferring selected industry and solution */}
            <Link
              to={inquiryLink}
              className="w-full sm:w-auto bg-[#0A1C3A] hover:bg-[#12284c] text-white px-8 py-4 rounded-full font-black uppercase text-xs sm:text-sm tracking-wider shadow-lg transition transform active:scale-95 flex items-center justify-center gap-2.5 shrink-0 border border-slate-800"
            >
              <Sparkles className="w-4 h-4 text-[#E5B842]" />
              <span>{t("b2b.requestOffer", "Individuelles Angebot anfragen")}</span>
              <ArrowRight className="w-4 h-4 text-sky-400" />
            </Link>

          </div>

          {/* Selected Summary Info Footnote */}
          <div className="bg-sky-50/80 p-3.5 rounded-xl border border-sky-200/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-semibold text-slate-700">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
              <span>
                {t("b2b.currentSelection", "Aktuelle Auswahl für dein Angebot:")} <strong className="text-[#0A1C3A] font-extrabold">{catTitle(currentCategory)}</strong> &amp; <strong className="text-[#0A1C3A] font-extrabold">{solTitle(currentSolution)}</strong>
              </span>
            </div>
            <Link
              to={inquiryLink}
              className="text-[#0A1C3A] font-extrabold hover:underline flex items-center gap-1 text-[11px] uppercase tracking-wide"
            >
              <span>{t("b2b.toForm", "Direkt zum Formular")}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
