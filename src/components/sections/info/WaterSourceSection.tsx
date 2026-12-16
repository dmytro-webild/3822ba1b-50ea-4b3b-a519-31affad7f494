import { useState } from "react";
import { ChevronDown, ChevronUp, ShieldCheck, Mountain, MapPin } from "lucide-react";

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

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 bg-transparent text-[#0A1C3A] font-sans">
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        {/* Section Header */}
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300 shadow-xs">
            Die Herkunft unseres Wassers
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C3A] tracking-tight leading-tight">
            Natürliches Quellwasser aus 136 Metern Tiefe.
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
                  Schematische Darstellung
                </span>
              </div>

              {/* Graphic Title */}
              <div className="mb-2 pl-1">
                <span className="text-[11px] font-extrabold text-[#0A1C3A] uppercase tracking-wider flex items-center gap-1.5">
                  <Mountain className="w-3.5 h-3.5 text-sky-600" /> Height &amp; Depth Comparison
                </span>
              </div>

              {/* SVG Graphic Diagram */}
              <svg
                viewBox="0 0 600 430"
                className="w-full h-auto rounded-xl border border-slate-200 shadow-xs bg-sky-900/5 select-none"
                aria-label="Geologische Schnittzeichnung der 136m Tiefenquelle und Vergleich mit dem Gallileo Hochhaus Frankfurt"
              >
                <defs>
                  {/* Sky gradient */}
                  <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e0f2fe" />
                    <stop offset="100%" stopColor="#bae6fd" />
                  </linearGradient>

                  {/* Surface layer gradient */}
                  <linearGradient id="surfaceGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#94a3b8" />
                    <stop offset="100%" stopColor="#64748b" />
                  </linearGradient>

                  {/* Clay barrier layer gradient */}
                  <linearGradient id="clayGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#475569" />
                    <stop offset="100%" stopColor="#334155" />
                  </linearGradient>

                  {/* Rock layer gradient */}
                  <linearGradient id="rockGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>

                  {/* Aquifer water layer gradient */}
                  <linearGradient id="aquiferGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0284c7" />
                    <stop offset="50%" stopColor="#0369a1" />
                    <stop offset="100%" stopColor="#0a1c3a" />
                  </linearGradient>

                  {/* Gold accent glow */}
                  <linearGradient id="goldGlow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#E5C158" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.4" />
                  </linearGradient>

                  {/* Gallileo Glass Gradient */}
                  <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.7" />
                    <stop offset="50%" stopColor="#0284c7" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#0a1c3a" stopOpacity="0.95" />
                  </linearGradient>
                </defs>

                {/* 1. SKY & ABOVE GROUND AREA (y: 0 to 180) */}
                <rect x="0" y="0" width="600" height="180" fill="url(#skyGrad)" />
                
                {/* Subtle Clouds */}
                <path d="M 380 40 Q 395 30 410 40 Q 425 30 440 40 L 450 40 L 450 50 L 370 50 Z" fill="#ffffff" opacity="0.6" />
                <path d="M 230 60 Q 240 52 255 60 Q 270 52 280 60 L 290 60 L 290 68 L 220 68 Z" fill="#ffffff" opacity="0.5" />

                {/* Ground Level Baseline (y = 180, 0m Depth) */}
                <line x1="0" y1="180" x2="600" y2="180" stroke="#0A1C3A" strokeWidth="2.5" />
                <text x="590" y="174" textAnchor="end" fill="#0A1C3A" fontSize="11" fontWeight="bold">
                  0 m (Oberfläche)
                </text>

                {/* GALLILEO SKYSCRAPER (Frankfurt, 136.8 m height) - Left Side */}
                <g id="gallileo-building">
                  {/* Building Base Shadow */}
                  <rect x="65" y="178" width="90" height="4" fill="#0A1C3A" opacity="0.3" />

                  {/* Main Skyscraper Tower (Heights from y=25 to y=180 -> 155px tall) */}
                  <rect x="70" y="30" width="80" height="150" rx="3" fill="url(#glassGrad)" stroke="#0A1C3A" strokeWidth="1.5" />
                  
                  {/* Glass Facet Grid / Windows */}
                  <line x1="110" y1="30" x2="110" y2="180" stroke="#bae6fd" strokeWidth="1" opacity="0.6" />
                  <line x1="90" y1="30" x2="90" y2="180" stroke="#bae6fd" strokeWidth="0.5" opacity="0.4" />
                  <line x1="130" y1="30" x2="130" y2="180" stroke="#bae6fd" strokeWidth="0.5" opacity="0.4" />
                  
                  {/* Horizontal Window Floors */}
                  {[45, 60, 75, 90, 105, 120, 135, 150, 165].map((yVal) => (
                    <line key={yVal} x1="70" y1={yVal} x2="150" y2={yVal} stroke="#e0f2fe" strokeWidth="0.5" opacity="0.4" />
                  ))}

                  {/* Skyscraper Roof Architecture & Spire Antenna */}
                  <path d="M 70 30 L 110 15 L 150 30 Z" fill="#0A1C3A" />
                  <line x1="110" y1="15" x2="110" y2="5" stroke="#0A1C3A" strokeWidth="2" />
                  <circle cx="110" cy="5" r="2" fill="#E5C158" />

                  {/* Building Label Card */}
                  <rect x="25" y="65" width="125" height="34" rx="6" fill="#0A1C3A" opacity="0.9" stroke="#E5C158" strokeWidth="1" />
                  <text x="87" y="79" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">
                    Gallileo Frankfurt
                  </text>
                  <text x="87" y="92" textAnchor="middle" fill="#E5C158" fontSize="10" fontWeight="extrabold">
                    136,8 m Höhe
                  </text>
                </g>

                {/* Right Side Ground Facility / Extraction Pipe Cap */}
                <g id="extraction-cap">
                  {/* Small Well Head Cap */}
                  <rect x="385" y="165" width="30" height="15" rx="3" fill="#0A1C3A" stroke="#38bdf8" strokeWidth="1" />
                  <circle cx="400" cy="165" r="4" fill="#E5C158" />
                  <text x="400" y="156" textAnchor="middle" fill="#0A1C3A" fontSize="10" fontWeight="bold">
                    Böhmental Quellfassung
                  </text>
                </g>

                {/* 2. UNDERGROUND GEOLOGICAL LAYERS (y: 180 to 410) */}
                
                {/* Layer 1: Oberboden / Humus (y: 180 to 230) */}
                <rect x="0" y="180" width="600" height="50" fill="url(#surfaceGrad)" opacity="0.8" />
                <line x1="0" y1="230" x2="600" y2="230" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
                <text x="20" y="210" fill="#ffffff" fontSize="10" fontWeight="bold">
                  Oberflächennahe Schichten (Humus &amp; Sand)
                </text>
                <text x="590" y="210" textAnchor="end" fill="#cbd5e1" fontSize="9">
                  -25 m
                </text>

                {/* Layer 2: Ton- & Lehmschichten (y: 230 to 295) */}
                <rect x="0" y="230" width="600" height="65" fill="url(#clayGrad)" />
                <line x1="0" y1="295" x2="600" y2="295" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
                <text x="20" y="265" fill="#e2e8f0" fontSize="10" fontWeight="bold">
                  Undurchlässige Ton- &amp; Lehmschicht (Natürliche Barriere)
                </text>
                <text x="590" y="265" textAnchor="end" fill="#cbd5e1" fontSize="9">
                  -70 m
                </text>

                {/* Layer 3: Basalt- & Kalkgestein (y: 295 to 365) */}
                <rect x="0" y="295" width="600" height="70" fill="url(#rockGrad)" />
                <line x1="0" y1="365" x2="600" y2="365" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" />
                <text x="20" y="333" fill="#38bdf8" fontSize="10" fontWeight="bold">
                  Mineralstoffreiches Gestein (Natürliche Mineralisation)
                </text>
                <text x="590" y="333" textAnchor="end" fill="#93c5fd" fontSize="9">
                  -115 m
                </text>

                {/* Layer 4: Deep Underground Aquifer (y: 365 to 430) */}
                <rect x="0" y="365" width="600" height="65" fill="url(#aquiferGrad)" />
                
                {/* Water Sparkles & Mineral Icons */}
                <circle cx="150" cy="395" r="3" fill="#bae6fd" opacity="0.8" />
                <circle cx="280" cy="385" r="4" fill="#E5C158" opacity="0.9" />
                <circle cx="480" cy="400" r="3" fill="#bae6fd" opacity="0.8" />
                <circle cx="340" cy="410" r="2.5" fill="#ffffff" opacity="0.7" />

                <text x="20" y="398" fill="#ffffff" fontSize="11" fontWeight="extrabold">
                  Unterirdische Tiefenquelle (Böhmental)
                </text>
                <text x="20" y="415" fill="#E5C158" fontSize="10" fontWeight="bold">
                  Geschütztes Tiefenwasser • Reines Mineralienreservoir
                </text>

                {/* Vertical Extraction Pipe (from x=400, y=165 down to y=395) */}
                <line x1="400" y1="180" x2="400" y2="395" stroke="#38bdf8" strokeWidth="3" strokeDasharray="6 3" />
                <circle cx="400" cy="395" r="6" fill="#E5C158" stroke="#ffffff" strokeWidth="1.5" />

                {/* 136m Depth Target Marker Line */}
                <line x1="380" y1="395" x2="590" y2="395" stroke="#E5C158" strokeWidth="1.5" strokeDasharray="4 2" />
                
                {/* 136m Depth Callout Badge */}
                <g id="depth-badge">
                  <rect x="475" y="378" width="115" height="26" rx="5" fill="#E5C158" stroke="#0A1C3A" strokeWidth="1" />
                  <text x="532" y="395" textAnchor="middle" fill="#0A1C3A" fontSize="11" fontWeight="black">
                    136 m Quelltiefe
                  </text>
                </g>

                {/* Comparison Visual Connector Line (Gallileo Top to 136m Depth) */}
                <path
                  d="M 155 30 C 260 30, 260 395, 375 395"
                  fill="none"
                  stroke="#E5C158"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity="0.85"
                />

                {/* Dimension Comparison Note Overlay */}
                <rect x="185" y="115" width="220" height="26" rx="13" fill="#0A1C3A" stroke="#E5C158" strokeWidth="1.2" opacity="0.95" />
                <text x="295" y="132" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">
                  Tiefe entspricht nahezu der Höhe des Hochhauses
                </text>
              </svg>
            </div>

            {/* Böhmental Description Block */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xl font-black text-[#0A1C3A] tracking-tight flex items-center gap-2">
                <MapPin className="w-5 h-5 text-sky-600 shrink-0" />
                „Von der Quelle bis zur Dose“
              </h3>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
                Die Quelle befindet sich nach vorliegender Standortangabe in Böhmental, Tschechien. Das Wasser stammt aus 136 m Tiefe – nahezu so tief, wie das bekannte Gallileo-Hochhaus in Frankfurt hoch ist. Auf seinem Weg durch das Gestein nimmt das Wasser natürliche Mineralstoffe auf.
              </p>
            </div>

            {/* Three Compact Statistics */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2">
              <div className="bg-sky-50/80 border border-sky-200/80 p-3 rounded-2xl text-center shadow-xs">
                <div className="text-lg sm:text-2xl font-black text-[#0A1C3A] tracking-tight">
                  136 m
                </div>
                <div className="text-[10px] sm:text-xs font-bold text-slate-600 uppercase tracking-wider mt-0.5">
                  Quelltiefe
                </div>
              </div>

              <div className="bg-sky-50/80 border border-sky-200/80 p-3 rounded-2xl text-center shadow-xs">
                <div className="text-lg sm:text-2xl font-black text-[#0A1C3A] tracking-tight">
                  7,3
                </div>
                <div className="text-[10px] sm:text-xs font-bold text-slate-600 uppercase tracking-wider mt-0.5">
                  pH-Messwert*
                </div>
              </div>

              <div className="bg-sky-50/80 border border-sky-200/80 p-3 rounded-2xl text-center shadow-xs">
                <div className="text-lg sm:text-2xl font-black text-[#0A1C3A] tracking-tight">
                  109 <span className="text-xs font-bold">mg/L</span>
                </div>
                <div className="text-[10px] sm:text-xs font-bold text-slate-600 uppercase tracking-wider mt-0.5">
                  Calcium*
                </div>
              </div>
            </div>

            <p className="text-[10px] sm:text-xs text-slate-500 font-medium italic pt-1">
              * Gemäß vorliegender Labor- und Wasseranalyse (Středočeské vodárny, a.s.).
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
                  Mineralstoffprofil &amp; Wasseranalyse
                </h3>
                <p className="text-xs text-slate-300 mt-0.5 font-normal">
                  Chemische Messwerte &amp; Referenzwerte
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[10px] font-extrabold uppercase bg-sky-500/20 text-sky-300 border border-sky-400/30 px-2.5 py-1 rounded-full hidden xs:inline-block">
                  {isTableOpen ? "Einklappen" : "Ausklappen"}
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
                        <th className="py-2.5 px-3.5">Parameter</th>
                        <th className="py-2.5 px-3">Symbol</th>
                        <th className="py-2.5 px-3 text-right sm:text-left">Messwert</th>
                        <th className="py-2.5 px-3 text-right">Referenz</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-800 font-medium">
                      {WATER_ANALYSIS_DATA.map((row) => (
                        <tr key={row.parameter} className="hover:bg-sky-50/50 transition">
                          <td className="py-2.5 px-3.5 font-bold text-[#0A1C3A]">{row.parameter}</td>
                          <td className="py-2.5 px-3 font-mono text-slate-500 text-[11px]">{row.symbol}</td>
                          <td className="py-2.5 px-3 font-extrabold text-[#0A1C3A] text-right sm:text-left">{row.value}</td>
                          <td className="py-2.5 px-3 text-right text-slate-500">{row.reference}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Source Note */}
                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-700">
                    Quelle: H₂ Passport, Středočeské vodárny, a.s.
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Geprüft nach SR/EU-Trinkwasserstandards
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
