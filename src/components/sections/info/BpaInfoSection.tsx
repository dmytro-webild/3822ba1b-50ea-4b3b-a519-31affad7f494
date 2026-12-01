import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Check,
  FlaskConical,
  Mountain,
  Leaf,
  Layers,
  BookOpen,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

export default function BpaInfoSection() {
  const [showBpaDetails, setShowBpaDetails] = useState(false);
  const [showBpaniDetails, setShowBpaniDetails] = useState(false);

  return (
    <div className="mt-10 sm:mt-12 space-y-8 sm:space-y-10 font-sans text-[#0A1C3A]">
      {/* 1. TOP ROW: SIDE-BY-SIDE CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* CARD 1: WARUM IST BPA BEDENKLICH? */}
        <div className="bg-[#FFF8F0] border border-[#FED7AA] rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs space-y-5 transition duration-300">
          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#F97316] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-black uppercase tracking-tight text-[#0A1C3A]">
                  WARUM IST BPA BEDENKLICH?
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowBpaDetails((prev) => !prev)}
                className="bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-300/80 shadow-2xs flex items-center gap-1 transition shrink-0 cursor-pointer"
              >
                <span>{showBpaDetails ? 'Weniger anzeigen' : 'Mehr erfahren'}</span>
                {showBpaDetails ? (
                  <ChevronUp className="w-3.5 h-3.5 text-slate-600" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-slate-600" />
                )}
              </button>
            </div>

            {/* Paragraph Text */}
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-normal">
              Bisphenol A (BPA) wird u. a. in Epoxidharzen für Dosenbeschichtungen eingesetzt.
              Wissenschaftliche Studien zeigen, dass BPA hormonell wirksam sein kann (endokriner
              Disruptor) und mit möglichen Gesundheitsrisiken wie Störungen des Hormonhaushalts,
              Beeinträchtigungen der Fruchtbarkeit und Stoffwechselveränderungen in Verbindung
              gebracht wird.
            </p>

            {/* Collapsible Details */}
            {showBpaDetails && (
              <div className="pt-3 border-t border-amber-200/80 space-y-3 animate-fadeIn">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Die Europäische Behörde für Lebensmittelsicherheit (EFSA) und die ECHA stufen BPA
                  aufgrund kontinuierlicher Risikobewertungen kritisch ein. Bei herkömmlichen
                  Doseninnenlacken kann es unter Wärme oder Lagerung zur Stoffmigration kommen.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href="https://www.efsa.europa.eu/de/topics/topic/bisphenol"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 bg-white hover:bg-slate-100 text-[#0A1C3A] font-bold text-[11px] px-2.5 py-1 rounded-lg border border-slate-300 shadow-2xs"
                  >
                    <span>EFSA Dossier</span>
                    <ExternalLink className="w-3 h-3 text-slate-500" />
                  </a>
                  <a
                    href="https://pubmed.ncbi.nlm.nih.gov/?term=bisphenol+a+health+effects"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 bg-white hover:bg-slate-100 text-[#0A1C3A] font-bold text-[11px] px-2.5 py-1 rounded-lg border border-slate-300 shadow-2xs"
                  >
                    <span>PubMed Studien</span>
                    <ExternalLink className="w-3 h-3 text-slate-500" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="bg-white/95 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-200/90 shadow-2xs flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[3]" />
              Hormonell wirksam
            </span>
            <span className="bg-white/95 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-200/90 shadow-2xs flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[3]" />
              Wissenschaftlich untersucht
            </span>
            <span className="bg-white/95 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-200/90 shadow-2xs flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[3]" />
              EU-reguliert
            </span>
          </div>
        </div>

        {/* CARD 2: WARUM BPANI? */}
        <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs space-y-5 transition duration-300">
          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#10B981] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-black uppercase tracking-tight text-[#0A1C3A]">
                  WARUM BPANI?
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowBpaniDetails((prev) => !prev)}
                className="bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-300/80 shadow-2xs flex items-center gap-1 transition shrink-0 cursor-pointer"
              >
                <span>{showBpaniDetails ? 'Weniger anzeigen' : 'Mehr erfahren'}</span>
                {showBpaniDetails ? (
                  <ChevronUp className="w-3.5 h-3.5 text-slate-600" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-slate-600" />
                )}
              </button>
            </div>

            {/* Paragraph Text */}
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-normal">
              Unsere moderne BPANI-Beschichtung ist eine fortschrittliche Polymertechnologie, bei
              der BPA nicht absichtlich zugesetzt wird (BPA Non-Intent). Sie bildet eine
              zuverlässige Schutzbarriere zwischen Getränk und Aluminium, bewahrt die Qualität des
              Wassers und erfüllt höchste Lebensmittelsicherheitsstandards.
            </p>

            {/* Collapsible Details */}
            {showBpaniDetails && (
              <div className="pt-3 border-t border-emerald-200/80 space-y-2 animate-fadeIn">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Die mikrofeine Polymerschicht verhindert direkten Kontakt des Quellwassers mit der
                  Aluminiumwand der Dose. Dadurch bleibt der frische, rein mineralische Geschmack
                  erhalten und gelöstes Molekular-Wasserstoff (H₂) bleibt maximal stabil hinter der
                  Dichtsperre.
                </p>
              </div>
            )}
          </div>

          {/* Bottom Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="bg-white/95 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-200/90 shadow-2xs flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[3]" />
              Ohne absichtlichen BPA-Zusatz
            </span>
            <span className="bg-white/95 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-200/90 shadow-2xs flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[3]" />
              Sichere Schutzbarriere
            </span>
            <span className="bg-white/95 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-200/90 shadow-2xs flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[3]" />
              Geprüfte Qualität
            </span>
          </div>
        </div>
      </div>

      {/* 2. MIDDLE DIVIDER: UNSERE VORTEILE */}
      <div className="relative flex items-center justify-center my-6 sm:my-8">
        <div className="h-px bg-slate-300/80 flex-1" />
        <h3 className="px-6 text-xl sm:text-2xl font-black uppercase tracking-wider text-[#0A1C3A]">
          UNSERE VORTEILE
        </h3>
        <div className="h-px bg-slate-300/80 flex-1" />
      </div>

      {/* 3. 6-CARD GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs flex flex-col items-center text-center justify-between space-y-2 min-h-[135px]">
          <div className="w-10 h-10 rounded-full border border-sky-400 bg-sky-50 flex items-center justify-center text-[#0A1C3A] font-extrabold text-xs shadow-2xs shrink-0 mt-1">
            H₂
          </div>
          <div className="space-y-0.5 my-auto">
            <h4 className="text-xs sm:text-sm font-black text-[#0A1C3A]">2,8 mg/L H₂</h4>
            <p className="text-[11px] text-slate-500 font-medium">Hohe Konzentration</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs flex flex-col items-center text-center justify-between space-y-2 min-h-[135px]">
          <div className="w-10 h-10 rounded-full border border-slate-300 bg-slate-50 flex items-center justify-center text-[#0A1C3A] shadow-2xs shrink-0 mt-1">
            <ShieldCheck className="w-5 h-5 text-[#0A1C3A]" />
          </div>
          <div className="space-y-0.5 my-auto">
            <h4 className="text-xs sm:text-sm font-black text-[#0A1C3A]">BPANI-Schutz</h4>
            <p className="text-[11px] text-slate-500 font-medium">Ohne absichtlichen BPA-Zusatz</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs flex flex-col items-center text-center justify-between space-y-2 min-h-[135px]">
          <div className="w-10 h-10 rounded-full border border-slate-300 bg-slate-50 flex items-center justify-center text-[#0A1C3A] shadow-2xs shrink-0 mt-1">
            <FlaskConical className="w-5 h-5 text-[#0A1C3A]" />
          </div>
          <div className="space-y-0.5 my-auto">
            <h4 className="text-xs sm:text-sm font-black text-[#0A1C3A]">Laborgeprüfte Qualität</h4>
            <p className="text-[11px] text-slate-500 font-medium">Kontrollierte Sicherheit</p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs flex flex-col items-center text-center justify-between space-y-2 min-h-[135px]">
          <div className="w-10 h-10 rounded-full border border-slate-300 bg-slate-50 flex items-center justify-center text-[#0A1C3A] shadow-2xs shrink-0 mt-1">
            <Mountain className="w-5 h-5 text-[#0A1C3A]" />
          </div>
          <div className="space-y-0.5 my-auto">
            <h4 className="text-xs sm:text-sm font-black text-[#0A1C3A]">Natürliches Quellwasser</h4>
            <p className="text-[11px] text-slate-500 font-medium">Rein &amp; mineralreich</p>
          </div>
        </div>

        {/* Card 5 */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs flex flex-col items-center text-center justify-between space-y-2 min-h-[135px]">
          <div className="w-10 h-10 rounded-full border border-slate-300 bg-slate-50 flex items-center justify-center text-[#0A1C3A] shadow-2xs shrink-0 mt-1">
            <Leaf className="w-5 h-5 text-[#0A1C3A]" />
          </div>
          <div className="space-y-0.5 my-auto">
            <h4 className="text-xs sm:text-sm font-black text-[#0A1C3A]">Ohne Zusätze</h4>
            <p className="text-[11px] text-slate-500 font-medium">0 Zucker · 0 Koffein</p>
          </div>
        </div>

        {/* Card 6 */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs flex flex-col items-center text-center justify-between space-y-2 min-h-[135px]">
          <div className="w-10 h-10 rounded-full border border-slate-300 bg-slate-50 flex items-center justify-center text-[#0A1C3A] shadow-2xs shrink-0 mt-1">
            <Layers className="w-5 h-5 text-[#0A1C3A]" />
          </div>
          <div className="space-y-0.5 my-auto">
            <h4 className="text-xs sm:text-sm font-black text-[#0A1C3A]">Höchste Dosensicherheit</h4>
            <p className="text-[11px] text-slate-500 font-medium">Stabil, lichtgeschützt, rein</p>
          </div>
        </div>
      </div>

      {/* 4. DARK CTA BUTTON */}
      <div className="flex justify-center pt-2 sm:pt-4">
        <Link
          to="/wissenschaft"
          className="inline-flex items-center gap-3 bg-[#0A1C3A] hover:bg-[#122749] text-white font-black text-xs sm:text-sm uppercase tracking-wider px-7 sm:px-9 py-3.5 sm:py-4 rounded-full shadow-md hover:shadow-lg transition-all duration-300 group cursor-pointer border border-slate-700/50"
        >
          <BookOpen className="w-4 h-4 text-white shrink-0" />
          <span>WISSEN, STUDIEN &amp; ZERTIFIKATE ENTDECKEN</span>
          <ArrowRight className="w-4 h-4 text-white shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
