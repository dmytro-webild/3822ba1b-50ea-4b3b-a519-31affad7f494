import { Zap, Share2, Layers } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function H2MoleculeScaleSection() {
  const { t } = useLanguage();
  return (
    <section className="py-10 sm:py-16 px-4 sm:px-6 bg-transparent text-[#0A1C3A] font-sans">
      <div className="max-w-5xl mx-auto space-y-8 sm:space-y-12">
        {/* Header Block with Pill Badge */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300 shadow-xs">
            {t("molecule.badge", "MOLEKULARER WASSERSTOFF")}
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0A1C3A] tracking-tight leading-tight">
            {t("molecule.titleLine1", "Ein winziges Molekül.")} <br />
            {t("molecule.titleLine2", "Ein großes wissenschaftliches Rätsel.")}
          </h2>

          <p className="text-slate-600 text-sm sm:text-base font-semibold leading-relaxed">
            {t("molecule.lead", "Zwei Atome. Eine außergewöhnlich starke Verbindung. Ein kinetischer Durchmesser von nur 0,289 Nanometern.")}
          </p>
        </div>

        {/* Was ist H2-Wasser? Subtext Block */}
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <h3 className="text-xl sm:text-2xl font-black text-[#0A1C3A]">
            {t("molecule.whatTitle", "Was ist H₂-Wasser?")}
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
            {t("molecule.whatText", "Molekularer Wasserstoff (H₂) ist das kleinste Molekül der Welt. Gelöst in natürlichem Quellwasser, fasziniert er durch seine physikalischen Eigenschaften und die wissenschaftlich untersuchten biologischen Zusammenhänge.")}
          </p>
        </div>

        {/* Luminous Reaction Graphic: H + H -> H2 */}
        <div className="relative rounded-3xl bg-gradient-to-r from-slate-950 via-[#0A1C3A] to-slate-950 p-6 sm:p-10 text-white shadow-2xl border border-sky-900/50 overflow-hidden">
          {/* Luminous background glow */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center justify-center space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 md:gap-8 py-2">
              {/* Atom H 1 */}
              <div className="flex items-center justify-center w-14 h-14 sm:w-18 sm:h-18 rounded-full bg-gradient-to-br from-sky-400 via-sky-600 to-blue-900 shadow-[0_0_25px_rgba(56,189,248,0.6)] border-2 border-sky-200 text-white font-black text-xl sm:text-2xl tracking-wider">
                H
              </div>

              {/* Plus sign */}
              <span className="text-slate-300 font-black text-2xl sm:text-3xl">+</span>

              {/* Atom H 2 */}
              <div className="flex items-center justify-center w-14 h-14 sm:w-18 sm:h-18 rounded-full bg-gradient-to-br from-sky-400 via-sky-600 to-blue-900 shadow-[0_0_25px_rgba(56,189,248,0.6)] border-2 border-sky-200 text-white font-black text-xl sm:text-2xl tracking-wider">
                H
              </div>

              {/* Luminous Arrow */}
              <div className="text-[#E5C158] text-2xl sm:text-4xl font-black px-1 sm:px-3 animate-pulse">
                ➔
              </div>

              {/* Bound Molecule H2 */}
              <div className="relative flex items-center justify-center pr-2">
                <div className="flex items-center -space-x-3 bg-gradient-to-r from-sky-500/30 to-amber-500/30 p-2 rounded-full border border-amber-400/40 shadow-[0_0_30px_rgba(229,193,88,0.5)]">
                  <div className="flex items-center justify-center w-14 h-14 sm:w-18 sm:h-18 rounded-full bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-900 border-2 border-sky-200 text-white font-black text-xl sm:text-2xl shadow-inner">
                    H
                  </div>
                  <div className="flex items-center justify-center w-14 h-14 sm:w-18 sm:h-18 rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-yellow-700 border-2 border-amber-200 text-[#0A1C3A] font-black text-xl sm:text-2xl shadow-inner">
                    H
                  </div>
                </div>
              </div>

              {/* H2 Label */}
              <span className="text-white font-black text-3xl sm:text-5xl tracking-tight ml-1">
                H<sub className="text-[#E5C158] text-2xl sm:text-3xl font-extrabold relative bottom-[-0.1em]">2</sub>
              </span>
            </div>

            <p className="text-[11px] sm:text-xs text-slate-400 font-medium tracking-wide">
              {t("molecule.schematic", "Schematische Darstellung zur Veranschaulichung.")}
            </p>
          </div>
        </div>

        {/* 3-Column Key Metric Dark Box */}
        <div className="bg-[#0A1C3A] text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-800">
            {/* Metric 1 */}
            <div className="flex items-center gap-4 pt-4 md:pt-0 md:px-4 first:pt-0 first:px-0">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-[#E5C158] flex items-center justify-center shrink-0">
                <Share2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#E5C158] tracking-tight">
                  {t("molecule.diameterValue", "0,289")}
                </div>
                <div className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                  {t("molecule.nanometres", "Nanometer")}
                </div>
                <div className="text-[11px] text-slate-400 font-medium mt-0.5">
                  {t("molecule.diameterLabel", "Kinetischer Durchmesser")}
                </div>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="flex items-center gap-4 pt-6 md:pt-0 md:px-6">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-[#E5C158] flex items-center justify-center shrink-0">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#E5C158] tracking-tight">
                  {t("molecule.countValue", "≈ 240.000")}
                </div>
                <div className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                  {t("molecule.countUnit", "H₂-Moleküle")}
                </div>
                <div className="text-[11px] text-slate-400 font-medium mt-0.5">
                  {t("molecule.countLabel", "Rechnerisch über eine Haarbreite")}
                </div>
              </div>
            </div>

            {/* Metric 3 */}
            <div className="flex items-center gap-4 pt-6 md:pt-0 md:px-6">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-[#E5C158] flex items-center justify-center shrink-0">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#E5C158] tracking-tight">
                  436
                </div>
                <div className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                  kJ/mol
                </div>
                <div className="text-[11px] text-slate-400 font-medium mt-0.5">
                  {t("molecule.bondLabel", "H–H-Bindungsenergie (Näherungswert)")}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Human Hair Comparison Light Card */}
        <div className="bg-gradient-to-r from-sky-50/70 via-white to-sky-50/70 rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left Visual: Hair Fiber & Molecule Chain */}
            <div className="flex flex-col items-center justify-center space-y-4">
              {/* Hair Strand Graphic */}
              <div className="w-full max-w-md space-y-3">
                {/* Hair cylinder */}
                <div className="relative h-12 sm:h-14 w-full rounded-full bg-gradient-to-r from-amber-950 via-amber-800 to-amber-950 shadow-inner border border-amber-900 overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-400/20 via-transparent to-transparent pointer-events-none" />
                  <span className="relative z-10 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-sm px-3 py-1 bg-black/30 rounded-full backdrop-blur-xs">
                    {t("molecule.hair", "Ein Haar: ca. 70.000 nm")}
                  </span>
                </div>

                {/* Scale Measurement Line with arrows */}
                <div className="relative flex items-center justify-between px-2 text-slate-500">
                  <div className="h-3 w-px bg-slate-400" />
                  <div className="h-px w-full bg-slate-300" />
                  <div className="h-3 w-px bg-slate-400" />
                </div>

                {/* Lined up H2 molecules under hair */}
                <div className="flex items-center justify-center gap-1.5 overflow-hidden py-1 px-2">
                  {Array.from({ length: 18 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-3 h-3 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 shadow-xs shrink-0 border border-amber-200"
                      title={t("molecule.moleculeTitle", "H₂ Molekül")}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Text */}
            <div className="space-y-3 border-t md:border-t-0 md:border-l border-sky-200/60 pt-6 md:pt-0 md:pl-8">
              <h4 className="text-xl sm:text-2xl font-black text-[#0A1C3A]">
                {t("molecule.howSmallTitle", "So klein ist H₂:")}
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {t("molecule.howSmallText", "Rechnerisch entsprechen einer Haarbreite von 70.000 Nanometern rund 240.000 Wasserstoffmoleküle, bezogen auf ihren kinetischen Durchmesser.")}
              </p>
              <p className="text-[11px] text-slate-400 font-medium">
                {t("molecule.schematic", "Schematische Darstellung zur Veranschaulichung.")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
