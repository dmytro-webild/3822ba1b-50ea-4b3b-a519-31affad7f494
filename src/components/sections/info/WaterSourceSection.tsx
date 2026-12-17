import { useLanguage } from "@/context/LanguageContext";
import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";
import {
  Droplet,
  Mountain,
  FlaskConical,
  ShieldCheck,
  Activity,
  Layers,
  Hexagon,
  Sparkles,
  Info,
} from "lucide-react";

const SCHEMATIC_IMAGE_URL =
  "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797414446074-qcth7h66.png";

const CALCIUM_KNEE_IMAGE = "https://img.b2bpic.net/free-photo/vintage-style-anatomy-drawing_23-2151782921.jpg";

interface TableRow {
  parameter: string;
  symbol: string;
  value: string;
  reference: string;
}

const LEFT_TABLE_ROWS: TableRow[] = [
  { parameter: "Calcium", symbol: "Ca²⁺", value: "109 mg/L", reference: "—" },
  { parameter: "Magnesium", symbol: "Mg²⁺", value: "14 mg/L", reference: "—" },
  { parameter: "Natrium", symbol: "Na⁺", value: "7,5 mg/L", reference: "200 mg/L" },
  { parameter: "Kalium", symbol: "K⁺", value: "3,3 mg/L", reference: "—" },
  { parameter: "Chlorid", symbol: "Cl⁻", value: "17,7 mg/L", reference: "250 mg/L" },
];

const RIGHT_TABLE_ROWS: TableRow[] = [
  { parameter: "Sulfat", symbol: "SO₄²⁻", value: "66,4 mg/L", reference: "250 mg/L" },
  { parameter: "Eisen", symbol: "Fe", value: "0,04 mg/L", reference: "0,20 mg/L" },
  { parameter: "Mangan", symbol: "Mn", value: "0,00 mg/L", reference: "0,05 mg/L" },
  { parameter: "pH-Wert", symbol: "pH", value: "7,3", reference: "6,5–9,5" },
  { parameter: "Nitrat", symbol: "NO₃⁻", value: "12,7 mg/L", reference: "50 mg/L" },
  { parameter: "Nitrit", symbol: "NO₂⁻", value: "<0,05 mg/L", reference: "0,50 mg/L" },
];

export default function WaterSourceSection() {
  const { t, language } = useLanguage();
  const num = (v: string) => (language === "en" ? v.replace(/,/g, ".") : v);

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 text-[#0A1C3A] font-sans">
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-14">
        {/* Section Header */}
        <Reveal variant="up" className="text-center space-y-2 max-w-3xl mx-auto">
          <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300 shadow-xs">
            {t("watersource.badge", "DIE HERKUNFT UNSERES WASSERS")}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C3A] tracking-tight leading-tight">
            {t("watersource.title", "Unser Quellwasser aus 136 Metern Tiefe.")}
          </h2>
        </Reveal>

        {/* 1. TOP ROW: Text on Left | Source Graphic on Right */}
        <Reveal variant="up" delay={0.1} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
          {/* Left Column: Text */}
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-black text-[#0A1C3A] tracking-tight flex items-center gap-2">
              <Droplet className="w-6 h-6 text-sky-600 shrink-0 fill-sky-100" />
              {t("watersource.leftTitle", "Von der Quelle bis zur Dose.")}
            </h3>
            <div className="space-y-3 text-slate-700 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
              <p>
                {t(
                  "watersource.leftP1",
                  "Tief unter der Oberfläche Böhmens, geschützt durch natürliche Gesteinsschichten, liegt der Ursprung unseres Wassers."
                )}
              </p>
              <p>
                {t(
                  "watersource.leftP2",
                  "Auf seinem Weg durch die geologischen Schichten wird das Wasser auf natürliche Weise gefiltert und mit Mineralstoffen angereichert."
                )}
              </p>
              <p>
                {t(
                  "watersource.leftP3",
                  "Was die Natur geschaffen hat, verbindet unser europäischer Produktionspartner mit moderner Verfahrenstechnik: der Anreicherung mit hochreinem molekularem Wasserstoff."
                )}
              </p>
            </div>
          </div>

          {/* Right Column: Animated Source Illustration */}
          <div className="relative rounded-2xl bg-gradient-to-b from-sky-50 via-slate-50 to-sky-100 p-4 border border-sky-200/80 overflow-hidden shadow-inner">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-extrabold text-[#0A1C3A] uppercase tracking-wider flex items-center gap-1.5">
                <Mountain className="w-4 h-4 text-sky-600" />
                {t("watersource.compareTitle", "Höhen- & Tiefenvergleich")}
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-slate-600 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-md border border-slate-300 shadow-xs">
                {t("watersource.schematic", "Schematische Darstellung")}
              </span>
            </div>
            <Media
              src={SCHEMATIC_IMAGE_URL}
              alt={t(
                "watersource.imageAlt",
                "Geologische Schnittzeichnung der 136m Tiefenquelle und Vergleich mit dem Gallileo Hochhaus Frankfurt"
              )}
              className="w-full h-auto rounded-xl border border-slate-200 shadow-xs bg-white object-contain"
            />
          </div>
        </Reveal>

        {/* 2. CENTERED COMPACT MINERAL ANALYSIS TABLE */}
        <Reveal variant="up" delay={0.15} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Table Header Banner */}
          <div className="bg-[#0A1C3A] text-white px-6 py-4 flex items-center justify-between">
            <h3 className="text-base sm:text-lg font-black uppercase tracking-tight flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-sky-400 shrink-0" />
              {t("watersource.tableBadge", "Chemische Messwerte & Referenzwerte")}
            </h3>
            <span className="text-xs text-sky-200 font-medium hidden sm:inline-block">
              Středočeské vodárny, a.s.
            </span>
          </div>

          {/* Side-by-Side 2-Column Table preserving all 11 rows */}
          <div className="p-4 sm:p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Left Sub-table */}
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#f4f6f8] text-[#0A1C3A] uppercase font-black text-[10px] sm:text-xs tracking-wider border-b border-slate-200">
                      <th className="py-2.5 px-3.5">{t("watersource.thParameter", "PARAMETER")}</th>
                      <th className="py-2.5 px-3">{t("watersource.thSymbol", "SYMBOL")}</th>
                      <th className="py-2.5 px-3 text-right">{t("watersource.thValue", "MESSWERT")}</th>
                      <th className="py-2.5 px-3 text-right">{t("watersource.thReference", "REFERENZ")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800 font-medium">
                    {LEFT_TABLE_ROWS.map((row) => (
                      <tr key={row.parameter} className="hover:bg-sky-50/50 transition">
                        <td className="py-2.5 px-3.5 font-bold text-[#0A1C3A]">{t(`watersource.param.${row.parameter}`, row.parameter)}</td>
                        <td className="py-2.5 px-3 font-mono text-slate-500 text-xs">{row.symbol}</td>
                        <td className="py-2.5 px-3 font-extrabold text-[#0A1C3A] text-right">{num(row.value)}</td>
                        <td className="py-2.5 px-3 text-right text-slate-500">{num(row.reference)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Right Sub-table */}
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#f4f6f8] text-[#0A1C3A] uppercase font-black text-[10px] sm:text-xs tracking-wider border-b border-slate-200">
                      <th className="py-2.5 px-3.5">{t("watersource.thParameter", "PARAMETER")}</th>
                      <th className="py-2.5 px-3">{t("watersource.thSymbol", "SYMBOL")}</th>
                      <th className="py-2.5 px-3 text-right">{t("watersource.thValue", "MESSWERT")}</th>
                      <th className="py-2.5 px-3 text-right">{t("watersource.thReference", "REFERENZ")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800 font-medium">
                    {RIGHT_TABLE_ROWS.map((row) => (
                      <tr key={row.parameter} className="hover:bg-sky-50/50 transition">
                        <td className="py-2.5 px-3.5 font-bold text-[#0A1C3A]">{t(`watersource.param.${row.parameter}`, row.parameter)}</td>
                        <td className="py-2.5 px-3 font-mono text-slate-500 text-xs">{row.symbol}</td>
                        <td className="py-2.5 px-3 font-extrabold text-[#0A1C3A] text-right">{num(row.value)}</td>
                        <td className="py-2.5 px-3 text-right text-slate-500">{num(row.reference)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Table Footnote */}
            <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex flex-wrap justify-between gap-2">
              <span>{t("watersource.source", "Quelle: H₂ Passport, Středočeské vodárny, a.s. (Mittelböhmische Wasserwerke AG, Tschechien).")}</span>
              <span className="font-semibold text-slate-600">{t("watersource.tested", "Geprüft nach SNEU-Trinkwasserstandards.")}</span>
            </div>
          </div>
        </Reveal>

        {/* 3. THREE HIGHLIGHT CARDS BELOW TABLE */}
        <Reveal variant="up" delay={0.2} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200 p-5 rounded-2xl text-center shadow-xs flex flex-col items-center justify-center space-y-1">
            <div className="w-10 h-10 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center mb-1">
              <Mountain className="w-5 h-5" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight">136 m</div>
            <div className="text-xs font-black text-slate-600 uppercase tracking-wider">
              {t("watersource.stat1Label", "QUELLTIEFE")}
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded-2xl text-center shadow-xs flex flex-col items-center justify-center space-y-1">
            <div className="w-10 h-10 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center mb-1">
              <Droplet className="w-5 h-5 fill-sky-100" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight">{num("7,3")}</div>
            <div className="text-xs font-black text-slate-600 uppercase tracking-wider">
              {t("watersource.stat2Label", "pH-MESSWERT")}
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded-2xl text-center shadow-xs flex flex-col items-center justify-center space-y-1">
            <div className="w-10 h-10 rounded-full bg-amber-50 text-[#B8860B] flex items-center justify-center mb-1">
              <Hexagon className="w-5 h-5" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight">
              109 <span className="text-base font-bold">mg/L</span>
            </div>
            <div className="text-xs font-black text-slate-600 uppercase tracking-wider">
              {t("watersource.stat3Label", "CALCIUM")}
            </div>
          </div>
        </Reveal>

        {/* 4. MINERAL INFORMATION CARDS (HIGHLIGHTING CALCIUM) */}
        <Reveal variant="up" delay={0.25} className="space-y-6 pt-4">
          <div className="text-center space-y-2 max-w-3xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight">
              {t("watersource.mineralsTitle", "Die natürlichen Mineralstoffe unseres Wassers.")}
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm font-medium">
              {t(
                "watersource.mineralsSubtitle",
                "Was Mineralstoffe für den menschlichen Organismus bedeuten und welche Aufgaben sie erfüllen."
              )}
            </p>
          </div>

          {/* Cards Grid: Left Highlighted Calcium Card | Right 2x3 Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1.3fr] gap-6 items-stretch">
            {/* Left Card: Calcium (Highlighted Card) */}
            <div className="bg-[#FEF9E7] border border-[#F3E4B7] rounded-3xl p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Media
                      src={CALCIUM_KNEE_IMAGE}
                      alt="Calcium Knochen & Gelenke"
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border border-[#E9D99F] shadow-xs shrink-0"
                    />
                    <div>
                      <h4 className="text-xl sm:text-2xl font-black text-[#0A1C3A] flex items-center gap-2">
                        {t("watersource.calcium.title", "Calcium (Ca)")}
                      </h4>
                      <p className="text-xs font-extrabold text-[#B8860B] uppercase tracking-wider">
                        {t("watersource.calcium.subtitle", "Ein essenzieller Mineralstoff")}
                      </p>
                    </div>
                  </div>
                  <span className="bg-[#F6E8B6] text-[#8C6400] text-sm sm:text-base font-black px-3 py-1 rounded-full border border-[#E6D294] shrink-0">
                    {t("watersource.calcium.badge", "109 mg/L")}
                  </span>
                </div>

                <p className="text-slate-800 text-xs sm:text-sm leading-relaxed font-medium">
                  {t(
                    "watersource.calcium.desc",
                    "Calcium ist ein wichtiger Bestandteil von Knochen und Zähnen. Darüber hinaus spielt es eine Rolle bei der Muskelfunktion, der Signalübertragung zwischen Nervenzellen und der Blutgerinnung."
                  )}
                </p>
              </div>

              {/* Pill Cards inside Calcium Card */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-white/80 border border-[#EBE0B6] p-3 rounded-2xl flex flex-col items-center text-center shadow-xs">
                  <span className="text-[10px] sm:text-xs font-bold text-slate-600 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#B8860B]" />
                    {t("watersource.calcium.doseLabel", "Pro 250-ml-Dose")}
                  </span>
                  <span className="text-sm sm:text-base font-black text-[#0A1C3A] mt-0.5">
                    {num(t("watersource.calcium.doseValue", "27,25 mg"))}
                  </span>
                </div>

                <div className="bg-white/80 border border-[#EBE0B6] p-3 rounded-2xl flex flex-col items-center text-center shadow-xs">
                  <span className="text-[10px] sm:text-xs font-bold text-slate-600 flex items-center gap-1">
                    <Droplet className="w-3.5 h-3.5 text-[#B8860B]" />
                    {t("watersource.calcium.literLabel", "Pro Liter Quellwasser")}
                  </span>
                  <span className="text-sm sm:text-base font-black text-[#0A1C3A] mt-0.5">
                    {num(t("watersource.calcium.literValue", "109 mg"))}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Grid: 6 Mineral Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* 1. Magnesium */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <h5 className="font-extrabold text-sm sm:text-base text-[#0A1C3A]">
                      {t("watersource.magnesium.title", "Magnesium (Mg)")}
                    </h5>
                  </div>
                  <span className="text-xs font-black text-[#0A1C3A] bg-slate-100 px-2.5 py-0.5 rounded-full">
                    {t("watersource.magnesium.value", "14 mg/L")}
                  </span>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed font-medium">
                  {t(
                    "watersource.magnesium.desc",
                    "Beteiligt an zahlreichen enzymatischen Prozessen, dem Energiestoffwechsel und der Muskelfunktion."
                  )}
                </p>
              </div>

              {/* 2. Kalium */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                      <Activity className="w-4 h-4" />
                    </div>
                    <h5 className="font-extrabold text-sm sm:text-base text-[#0A1C3A]">
                      {t("watersource.kalium.title", "Kalium (K)")}
                    </h5>
                  </div>
                  <span className="text-xs font-black text-[#0A1C3A] bg-slate-100 px-2.5 py-0.5 rounded-full">
                    {num(t("watersource.kalium.value", "3,3 mg/L"))}
                  </span>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed font-medium">
                  {t(
                    "watersource.kalium.desc",
                    "Ein Elektrolyt, der an der elektrischen Signalübertragung von Nerven- und Muskelzellen beteiligt ist."
                  )}
                </p>
              </div>

              {/* 3. Natrium */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                      <Droplet className="w-4 h-4 fill-sky-100" />
                    </div>
                    <h5 className="font-extrabold text-sm sm:text-base text-[#0A1C3A]">
                      {t("watersource.natrium.title", "Natrium (Na)")}
                    </h5>
                  </div>
                  <span className="text-xs font-black text-[#0A1C3A] bg-slate-100 px-2.5 py-0.5 rounded-full">
                    {num(t("watersource.natrium.value", "7,5 mg/L"))}
                  </span>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed font-medium">
                  {t(
                    "watersource.natrium.desc",
                    "Beteiligt an der Regulation des Flüssigkeitshaushalts und der Weiterleitung von Nervenimpulsen."
                  )}
                </p>
              </div>

              {/* 4. Chlorid */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                      <Hexagon className="w-4 h-4" />
                    </div>
                    <h5 className="font-extrabold text-sm sm:text-base text-[#0A1C3A]">
                      {t("watersource.chlorid.title", "Chlorid (Cl)")}
                    </h5>
                  </div>
                  <span className="text-xs font-black text-[#0A1C3A] bg-slate-100 px-2.5 py-0.5 rounded-full">
                    {num(t("watersource.chlorid.value", "17,7 mg/L"))}
                  </span>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed font-medium">
                  {t(
                    "watersource.chlorid.desc",
                    "Ein Elektrolyt, der unter anderem für den Flüssigkeits- und Säure-Basen-Haushalt bedeutsam ist."
                  )}
                </p>
              </div>

              {/* 5. Sulfat */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                      <Layers className="w-4 h-4" />
                    </div>
                    <h5 className="font-extrabold text-sm sm:text-base text-[#0A1C3A]">
                      {t("watersource.sulfat.title", "Sulfat (SO₄)")}
                    </h5>
                  </div>
                  <span className="text-xs font-black text-[#0A1C3A] bg-slate-100 px-2.5 py-0.5 rounded-full">
                    {num(t("watersource.sulfat.value", "66,4 mg/L"))}
                  </span>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed font-medium">
                  {t(
                    "watersource.sulfat.desc",
                    "Ein natürlich vorkommender Bestandteil vieler Gesteinsformationen und mineralhaltiger Wässer."
                  )}
                </p>
              </div>

              {/* 6. pH-Wert */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                      <FlaskConical className="w-4 h-4" />
                    </div>
                    <h5 className="font-extrabold text-sm sm:text-base text-[#0A1C3A]">
                      {t("watersource.ph.title", "pH-Wert")}
                    </h5>
                  </div>
                  <span className="text-xs font-black text-[#0A1C3A] bg-slate-100 px-2.5 py-0.5 rounded-full">
                    {num(t("watersource.ph.value", "7,3"))}
                  </span>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed font-medium">
                  {t(
                    "watersource.ph.desc",
                    "Beschreibt den Säuregrad des Wassers. Ein pH-Wert von 7,3 liegt im leicht basischen Bereich."
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Disclaimer */}
          <div className="text-center pt-2">
            <p className="text-[11px] text-slate-500 font-medium inline-flex items-center justify-center gap-1">
              <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              {t(
                "watersource.disclaimer",
                "Die Erläuterungen beschreiben allgemeine physiologische Funktionen der Mineralstoffe, nicht nachgewiesene gesundheitliche Wirkungen des Getränks."
              )}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
