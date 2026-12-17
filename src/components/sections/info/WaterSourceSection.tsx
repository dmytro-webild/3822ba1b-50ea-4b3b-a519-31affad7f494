import { useState } from "react";
import { ChevronDown, ChevronUp, ShieldCheck, Mountain, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface MineralRow {
  parameter: string;
  symbol: string;
  value: string;
  reference: string;
}

const WATER_ANALYSIS_DATA: MineralRow[] = [
  { parameter: "Calcium", symbol: "Ca²⁺", value: "109 mg/L", reference: "—" },
  { parameter: "Magnesium", symbol: "Mg²⁺", value: "14 mg/L", reference: "—" },
  { parameter: "Natrium", symbol: "Na⁺", value: "7,5 mg/L", reference: "200 mg/L" },
  { parameter: "Kalium", symbol: "K⁺", value: "3,3 mg/L", reference: "—" },
  { parameter: "Chlorid", symbol: "Cl⁻", value: "17,7 mg/L", reference: "250 mg/L" },
  { parameter: "Sulfat", symbol: "SO₄²⁻", value: "66,4 mg/L", reference: "250 mg/L" },
  { parameter: "Eisen", symbol: "Fe", value: "0,04 mg/L", reference: "0,20 mg/L" },
  { parameter: "Mangan", symbol: "Mn", value: "0,00 mg/L", reference: "0,05 mg/L" },
  { parameter: "pH-Wert", symbol: "pH", value: "7,3", reference: "6,5–9,5" },
  { parameter: "Nitrat", symbol: "NO₃⁻", value: "12,7 mg/L", reference: "50 mg/L" },
  { parameter: "Nitrit", symbol: "NO₂⁻", value: "<0,05 mg/L", reference: "0,50 mg/L" },
];

export default function WaterSourceSection() {
  const [isTableOpen, setIsTableOpen] = useState(true);
  const { t, language } = useLanguage();
  const num = (v: string) => (language === "en" ? v.replace(/,/g, ".") : v);

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 bg-transparent text-[#0A1C3A] font-sans">
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        {/* Section Header */}
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300 shadow-xs">
            {t("watersource.badge", "Die Herkunft unseres Wassers")}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C3A] tracking-tight leading-tight">
            {t("watersource.title", "Unser Quellwasser aus 136 Metern Tiefe.")}
          </h2>
        </div>

        {/* Compact Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
          
          {/* LEFT COLUMN: Cross-section Graphic + Text + Statistics */}
          <div className="space-y-6 bg-white p-5 sm:p-6 rounded-3xl border border-slate-300 shadow-md">
            
            {/* Professional Static Cross-Section Illustration */}
            <div className="relative rounded-2xl bg-gradient-to-b from-sky-50 via-slate-50 to-sky-100 p-3 sm:p-4 border border-sky-200/80 overflow-hidden shadow-inner">
              
              {/* Badge: Schematische Darstellung */}
              <div className="absolute top-3 right-3 z-20">
                <span className="text-[10px] sm:text-xs font-bold text-slate-600 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-md border border-slate-300 shadow-xs">
                  {t("watersource.schematic", "Schematische Darstellung")}
                </span>
              </div>

              {/* Graphic Title */}
              <div className="mb-2 pl-1">
                <span className="text-[11px] font-extrabold text-[#0A1C3A] uppercase tracking-wider flex items-center gap-1.5">
                  <Mountain className="w-3.5 h-3.5 text-sky-600" /> {t("watersource.compareTitle", "Height & Depth Comparison")}
                </span>
              </div>

              {/* Download (3) Graphic Diagram Image */}
              <img
                src="https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797414446074-qcth7h66.png"
                alt={t("watersource.imageAlt", "Geologische Schnittzeichnung der 136m Tiefenquelle und Vergleich mit dem Gallileo Hochhaus Frankfurt")}
                className="w-full h-auto rounded-xl border border-slate-200 shadow-xs bg-white object-contain"
              />
            </div>

            {/* Böhmental Description Block */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xl font-black text-[#0A1C3A] tracking-tight flex items-center gap-2">
                <MapPin className="w-5 h-5 text-sky-600 shrink-0" />
                {t("watersource.storyTitle", "„Von der Quelle bis zur Dose“")}
              </h3>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
                {t("watersource.storyText", "Tief unter der Oberfläche Böhmens, geschützt durch natürliche Gesteinsschichten, liegt der Ursprung unseres Wassers.Auf seinem Weg durch die geologischen Schichten wird das Wasser auf natürliche Weise gefiltert und mit Mineralstoffen angereichert. Die Natur prägt seinen unverwechselbaren mineralischen Charakter.Aus 136 Metern Tiefe gewonnen, besitzt dieses Quellwasser eine ausgewogene mineralische Zusammensetzung mit Calcium, Magnesium, den weiteren Mineralien und einem natürlichen pH-Wert von 7,3.Doch hier endet seine Geschichte nicht. Was die Natur geschaffen hat, verbindet unser europäischer Produktionspartner mit moderner Verfahrenstechnik: der Anreicherung mit hochreinem molekularem Wasserstoff.Von der Tiefe der Natur zur Präzision moderner Technologie.")}
              </p>
            </div>

            {/* Three Compact Statistics */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2">
              <div className="bg-sky-50/80 border border-sky-200/80 p-3 rounded-2xl text-center shadow-xs">
                <div className="text-lg sm:text-2xl font-black text-[#0A1C3A] tracking-tight">
                  136 m
                </div>
                <div className="text-[10px] sm:text-xs font-bold text-slate-600 uppercase tracking-wider mt-0.5">
                  {t("watersource.statDepth", "Quelltiefe")}
                </div>
              </div>

              <div className="bg-sky-50/80 border border-sky-200/80 p-3 rounded-2xl text-center shadow-xs">
                <div className="text-lg sm:text-2xl font-black text-[#0A1C3A] tracking-tight">
                  {num("7,3")}
                </div>
                <div className="text-[10px] sm:text-xs font-bold text-slate-600 uppercase tracking-wider mt-0.5">
                  {t("watersource.statPh", "pH-Messwert*")}
                </div>
              </div>

              <div className="bg-sky-50/80 border border-sky-200/80 p-3 rounded-2xl text-center shadow-xs">
                <div className="text-lg sm:text-2xl font-black text-[#0A1C3A] tracking-tight">
                  109 <span className="text-xs font-bold">mg/L</span>
                </div>
                <div className="text-[10px] sm:text-xs font-bold text-slate-600 uppercase tracking-wider mt-0.5">
                  {t("watersource.statCalcium", "Calcium*")}
                </div>
              </div>
            </div>

            <p className="text-[10px] sm:text-xs text-slate-500 font-medium italic pt-1">
              {t("watersource.footnote", "* Gemäß vorliegenden Quellangaben: Wasseranalytischer Prüfbericht der Středočeské vodárny, a.s. (Mittelböhmische Wasserwerke AG, Tschechien).")}
            </p>
          </div>

          {/* RIGHT COLUMN: Mineral Profile & Water Analysis Table (Collapsible) */}
          <div className="bg-white rounded-3xl border border-slate-300 shadow-md overflow-hidden">
            
            {/* Interactive Collapsible Header */}
            <button
              type="button"
              onClick={() => setIsTableOpen((prev) => !prev)}
              className="w-full bg-[#0A1C3A] text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#08162e] transition cursor-pointer"
              aria-expanded={isTableOpen}
            >
              <div>
                <h3 className="text-base sm:text-lg font-black uppercase tracking-tight flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-sky-400 shrink-0" />
                  {t("watersource.tableTitle", "Mineralstoffprofil & Wasseranalyse")}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5 font-normal">
                  {t("watersource.tableSubtitle", "Chemische Messwerte & Referenzwerte")}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[10px] font-extrabold uppercase bg-sky-500/20 text-sky-300 border border-sky-400/30 px-2.5 py-1 rounded-full hidden xs:inline-block">
                  {isTableOpen ? t("watersource.collapse", "Einklappen") : t("watersource.expand", "Ausklappen")}
                </span>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                  {isTableOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </div>
            </button>

            {/* Collapsible Content */}
            {isTableOpen && (
              <div className="p-4 sm:p-5 space-y-4 animate-in fade-in duration-200">
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#f4f6f8] text-[#0A1C3A] uppercase font-black tracking-wider border-b border-slate-200">
                        <th className="py-2.5 px-3.5">{t("watersource.thParameter", "Parameter")}</th>
                        <th className="py-2.5 px-3">{t("watersource.thSymbol", "Symbol")}</th>
                        <th className="py-2.5 px-3 text-right sm:text-left">{t("watersource.thValue", "Messwert")}</th>
                        <th className="py-2.5 px-3 text-right">{t("watersource.thReference", "Referenz")}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-800 font-medium">
                      {WATER_ANALYSIS_DATA.map((row) => (
                        <tr key={row.parameter} className="hover:bg-sky-50/50 transition">
                          <td className="py-2.5 px-3.5 font-bold text-[#0A1C3A]">{t(`watersource.param.${row.parameter}`, row.parameter)}</td>
                          <td className="py-2.5 px-3 font-mono text-slate-500 text-[11px]">{row.symbol}</td>
                          <td className="py-2.5 px-3 font-extrabold text-[#0A1C3A] text-right sm:text-left">{num(row.value)}</td>
                          <td className="py-2.5 px-3 text-right text-slate-500">{num(row.reference)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Source Note */}
                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-700">
                    {t("watersource.source", "Quelle: H₂ Passport, Středočeské vodárny, a.s. (Mittelböhmische Wasserwerke AG, Tschechien).")}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {t("watersource.tested", "Geprüft nach SR/EU-Trinkwasserstandards")}
                  </span>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
