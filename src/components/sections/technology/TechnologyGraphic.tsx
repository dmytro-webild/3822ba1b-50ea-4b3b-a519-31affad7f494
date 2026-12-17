import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  Play,
  Pause,
  Plus,
  Minus,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { useLanguage, translate, currentLocale } from "@/context/LanguageContext";

// Measurement points according to request
const MEASUREMENT_POINTS = [
  { t: 0, val: 2.8, label: "Beim Öffnen" },
  { t: 1, val: 2.8, label: "1 h" },
  { t: 2, val: 2.8, label: "2 h" },
  { t: 3, val: 2.6, label: "3 h" },
  { t: 4, val: 2.6, label: "4 h" },
  { t: 5, val: 2.4, label: "5 h" },
  { t: 6, val: 2.24, label: "6 h" },
];

// Helper to interpolate concentration at continuous time t (0 to 6 hours)
function getInterpolatedData(t: number) {
  const clampedT = Math.max(0, Math.min(6, t));
  if (clampedT <= 0) return { concentration: 2.8, percentage: 100 };
  if (clampedT >= 6) return { concentration: 2.24, percentage: 80 };

  let p1 = MEASUREMENT_POINTS[0];
  let p2 = MEASUREMENT_POINTS[1];

  for (let i = 0; i < MEASUREMENT_POINTS.length - 1; i++) {
    if (clampedT >= MEASUREMENT_POINTS[i].t && clampedT <= MEASUREMENT_POINTS[i + 1].t) {
      p1 = MEASUREMENT_POINTS[i];
      p2 = MEASUREMENT_POINTS[i + 1];
      break;
    }
  }

  const ratio = (clampedT - p1.t) / (p2.t - p1.t);
  const concentration = p1.val + ratio * (p2.val - p1.val);
  const percentage = (concentration / 2.8) * 100;
  return { concentration, percentage };
}

// Format number in German format (e.g., 2,8 or 2,24 or 80)
function formatGermanNumber(num: number, decimals: number = 2): string {
  return num.toLocaleString(currentLocale(), {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function formatTimeHeading(t: number): string {
  const roundedT = Math.round(t * 100) / 100;
  if (roundedT === 0) return translate("technology.atOpening", "Beim Öffnen");
  if (Math.abs(roundedT - 1) < 0.05) return translate("technology.after1h", "Nach 1 Stunde");
  if (Math.abs(roundedT - 6) < 0.05) return translate("technology.after6h", "Nach 6 Stunden");
  const formattedT = roundedT.toLocaleString(currentLocale(), {
    maximumFractionDigits: 1,
  });
  return translate("technology.afterHours", "Nach {n} Stunden", { n: formattedT });
}

// 20 fixed H2 particle positions inside inner circle (radius 85px)
const H2_PARTICLES = [
  { x: 0, y: -45, offset: 0 },
  { x: -30, y: -30, offset: 0.3 },
  { x: 30, y: -30, offset: 0.6 },
  { x: -50, y: -10, offset: 0.2 },
  { x: 0, y: -15, offset: 0.5 },
  { x: 50, y: -10, offset: 0.8 },
  { x: -25, y: 10, offset: 0.1 },
  { x: 25, y: 10, offset: 0.7 },
  { x: -55, y: 20, offset: 0.4 },
  { x: 55, y: 20, offset: 0.9 },
  { x: 0, y: 35, offset: 0.2 },
  { x: -35, y: 45, offset: 0.6 },
  { x: 35, y: 45, offset: 0.3 },
  { x: 0, y: 60, offset: 0.5 },
  { x: -20, y: -55, offset: 0.7 },
  { x: 20, y: -55, offset: 0.1 },
  { x: -45, y: -40, offset: 0.4 },
  { x: 45, y: -40, offset: 0.2 },
  { x: -10, y: 15, offset: 0.5 },
  { x: 10, y: -35, offset: 0.8 },
];

// Helper to compute individual particle opacity based on concentration percentage
function getParticleOpacity(particleIdx: number, percentage: number): number {
  if (particleIdx < 16) return 1;

  if (particleIdx === 16) {
    if (percentage >= 100) return 1;
    if (percentage <= 96.0) return 0;
    return (percentage - 96.0) / (100.0 - 96.0);
  }

  if (particleIdx === 17) {
    if (percentage >= 96.5) return 1;
    if (percentage <= 92.86) return 0;
    return (percentage - 92.86) / (96.5 - 92.86);
  }

  if (particleIdx === 18) {
    if (percentage >= 92.86) return 1;
    if (percentage <= 86.43) return 0;
    return (percentage - 86.43) / (92.86 - 86.43);
  }

  if (particleIdx === 19) {
    if (percentage >= 86.43) return 1;
    if (percentage <= 80.0) return 0;
    return (percentage - 80.0) / (86.43 - 80.0);
  }

  return 1;
}

export default function TechnologyGraphic() {
  const { t } = useLanguage();
  // Shared time variable (0 to 6 hours)
  const [currentTime, setCurrentTime] = useState(6.0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Active layer selection on right side (1 = Aluminium, 2 = BPANI, 3 = Wasserstoffwasser)
  const [activeLayer, setActiveLayer] = useState<1 | 2 | 3>(3);

  // Accordion state
  const [openBpaniAccordion, setOpenBpaniAccordion] = useState(false);
  const [openBpaAccordion, setOpenBpaAccordion] = useState(false);

  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // requestAnimationFrame loop for continuous smooth playback (~8 seconds for 0 to 6h)
  useEffect(() => {
    if (isPlaying) {
      lastTimeRef.current = performance.now();
      const animate = (now: number) => {
        if (lastTimeRef.current !== null) {
          const deltaSec = (now - lastTimeRef.current) / 1000;
          setCurrentTime((prev) => {
            let next = prev + deltaSec * 0.75;
            if (next >= 6.0) {
              next = 0.0;
            }
            return next;
          });
        }
        lastTimeRef.current = now;
        animFrameRef.current = requestAnimationFrame(animate);
      };
      animFrameRef.current = requestAnimationFrame(animate);
    } else {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      lastTimeRef.current = null;
    }

    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [isPlaying]);

  const { concentration, percentage } = getInterpolatedData(currentTime);

  // Chart interactivity (Mouse + Touch)
  const handleChartPointer = useCallback((e: React.PointerEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const svgX = (x / rect.width) * 450;
    const clampedSvgX = Math.max(45, Math.min(425, svgX));
    const newT = ((clampedSvgX - 45) / 380) * 6;
    setCurrentTime(Math.round(newT * 100) / 100);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.buttons === 1) {
      handleChartPointer(e);
    }
  };

  // Control handlers
  const handleTogglePlay = () => setIsPlaying((prev) => !prev);
  const handleMinus = () => {
    setIsPlaying(false);
    setCurrentTime((prev) => Math.max(0, Math.round((prev - 0.5) * 10) / 10));
  };
  const handlePlus = () => {
    setIsPlaying(false);
    setCurrentTime((prev) => Math.min(6, Math.round((prev + 0.5) * 10) / 10));
  };
  const handleReset = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const getSvgY = (val: number) => 25 + ((3 - val) / 3) * 135;
  const getSvgX = (t: number) => 45 + (t / 6) * 380;

  const pointsSvgStr = MEASUREMENT_POINTS.map(
    (pt) => `${getSvgX(pt.t)},${getSvgY(pt.val)}`
  ).join(" L ");

  const currentSvgX = getSvgX(currentTime);
  const currentSvgY = getSvgY(concentration);

  // Layer explanations
  const layerData = {
    1: {
      number: "01",
      title: t("technology.layer1.title", "A l u m i n i u m l e g i e r u n g"),
      desc: t("technology.layer1.desc", "Hochfeste Legierung für Stabilität und 100 % Lichtschutz. Schützt das Getränk vor äußeren Einflüssen."),
    },
    2: {
      number: "02",
      title: t("technology.layer2.title", "BPANI-Innenbeschichtung"),
      desc: t("technology.layer2.desc", "Ultradünne, funktionale Innenbeschichtung ohne BPA. Die Schutzschicht verhindert jeden Metallkontakt – H₂-Wasser und Säfte sind somit sicher vor Migrationsstoffen."),
    },
    3: {
      number: "03",
      title: t("technology.layer3.title", "Wasserstoffwasser"),
      desc: t("technology.layer3.desc", "Die Darstellung zeigt das Wasser in der Dose. Die Anzahl der H₂-Symbole verändert sich entsprechend der ausgewählten Konzentration."),
    },
  };

  return (
    <div className="w-full space-y-10 select-none font-sans">
      {/* ================= 1. EXACTLY SIX COMPACT STATIC INFO CARDS (3x2 GRID) ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {/* Card 1 */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1 rounded-full inline-block">
              {t("technology.card1.badge", "H₂-Anreicherung")}
            </span>
            <h3 className="text-lg sm:text-xl font-black text-[#0A1C3A]">
              {t("technology.card1.title", "Herstellereigenes Verfahren")}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              {t("technology.card1.text", "Molekularer Wasserstoff wird gezielt im natürlichen Quellwasser gelöst. Die Dose ist direkt trinkfertig.")}
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1 rounded-full inline-block">
              {t("technology.card2.badge", "H₂-Konzentration")}
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight">
              {t("technology.card2.value", "min. 2,8 mg/L*")}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              {t("technology.card2.text", "Die dokumentierte Konzentration beträgt mindestens 2,8 mg/L gelösten molekularen Wasserstoff (H₂).")}
            </p>
          </div>
        </div>

        {/* Card 3: Hochreiner Wasserstoff & Original LINDE Logo */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1 rounded-full inline-block">
                {t("technology.card3.badge", "Hochreiner Wasserstoff")}
              </span>
              {/* LINDE Original Logo Styling */}
              <div className="inline-flex items-center gap-1.5 bg-[#0066B2]/10 border border-[#0066B2]/20 px-2.5 py-1 rounded-md">
                <svg className="h-4 w-auto text-[#0066B2]" viewBox="0 0 100 24" fill="currentColor">
                  <text x="0" y="18" fontFamily="sans-serif" fontSize="20" fontWeight="900" fontStyle="italic" letterSpacing="-0.5">Linde</text>
                </svg>
                <span className="text-[10px] font-extrabold text-[#0066B2] tracking-wider uppercase">Gas 4.0</span>
              </div>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight">
              {t("technology.card3.value", "≥ 99,99 %*")}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              {t("technology.card3.text", "LINDE Hydrogen 4.0: Die Angabe bezeichnet die Reinheit des verwendeten Wasserstoffgases.")}
            </p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1 rounded-full inline-block">
              Liefert energie OHNE ZUCKER
            </span>
            <h3 className="text-lg sm:text-xl font-black text-[#0A1C3A]">
              {t("technology.card4.title", "POWER OHNE ZUCKERZUSATZ!")}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              {t("technology.card4.text", "Dein natürlicher Frischekick mit molekularem Wasserstoff – ganz ohne Zucker, Koffein und künstliche Stimulanzien.")}
            </p>
          </div>
        </div>

        {/* Card 5 */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1 rounded-full inline-block">
              {t("technology.card5.badge", "Langzeitstabilität")}
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight">
              {t("technology.months", "36 Monate*")}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              {t("technology.card5.text", "Der Hersteller dokumentiert einen Messzeitraum von 36 Monaten in geschlossenen Dosen.")}
            </p>
          </div>
        </div>

        {/* Card 6 */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1 rounded-full inline-block">
              {t("technology.card6.badge", "Chargentransparenz")}
            </span>
            <h3 className="text-lg sm:text-xl font-black text-[#0A1C3A]">
              {t("technology.testDocs", "Prüfdokumentation")}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              {t("technology.card6.text", "Veröffentlichte Prüfdokumentation macht die Qualitätskontrolle nachvollziehbar.")}
            </p>
          </div>
        </div>
      </div>

      {/* ================= 2. INTERACTIVE ANIMATIONS (LEFT: WHITE BG STABILITY CHART / RIGHT: LIGHT ICE-BLUE CAN) ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
        {/* LEFT SIDE – STABILITY CHART (WHITE BACKGROUND, DARK NAVY TEXT, GOLD HIGHLIGHTS) */}
        <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-7 shadow-md text-[#0A1C3A] space-y-5 flex flex-col justify-between h-full">
          <div>
            {/* Header */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0A1C3A]">
                {t("technology.qualityTitle", "Qualität, die bleibt.")}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                {t("technology.qualitySubtitle", "H₂-Konzentration nach dem Öffnen – interaktiv entdecken.")}
              </p>
            </div>

            {/* Two compact stat cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 my-5">
              <div className="bg-[#f4f8fc] border border-sky-100 rounded-2xl p-4 text-center">
                <div className="text-xl sm:text-2xl font-black text-[#0A1C3A]">
                  {t("technology.months", "36 Monate*")}
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-1 leading-tight">
                  {t("technology.monthsLabel", "Messzeitraum der geschlossenen Dose")}
                </div>
              </div>

              <div className="bg-[#f4f8fc] border border-sky-100 rounded-2xl p-4 text-center">
                <div className="text-xl sm:text-2xl font-black text-[#D4AF37]">
                  80 %*
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-1 leading-tight">
                  {t("technology.percentLabel", "H₂-Gehalt nach sechs Stunden im Test")}
                </div>
              </div>
            </div>

            {/* Interactive Stability Chart Container */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3">
              <h4 className="text-base sm:text-lg font-black text-[#0A1C3A]">
                {t("technology.chartTitle", "H₂-Konzentration nach dem Öffnen")}
              </h4>

              {/* SVG Stability Chart */}
              <div className="relative w-full overflow-hidden touch-none">
                <svg
                  ref={svgRef}
                  viewBox="0 0 450 200"
                  className="w-full h-auto cursor-pointer select-none"
                  onPointerDown={(e) => {
                    svgRef.current?.setPointerCapture(e.pointerId);
                    handleChartPointer(e);
                  }}
                  onPointerMove={handlePointerMove}
                  onPointerUp={(e) => svgRef.current?.releasePointerCapture(e.pointerId)}
                >
                  {/* Grid Lines */}
                  {[3, 2, 1, 0].map((val) => {
                    const y = getSvgY(val);
                    return (
                      <g key={val}>
                        <line
                          x1="45"
                          y1={y}
                          x2="425"
                          y2={y}
                          stroke="#e2e8f0"
                          strokeDasharray={val === 0 ? "none" : "3 3"}
                          strokeWidth="1"
                        />
                        <text
                          x="32"
                          y={y + 4}
                          className="text-[11px] fill-slate-500 font-semibold text-right"
                          textAnchor="end"
                        >
                          {val}
                        </text>
                      </g>
                    );
                  })}

                  {/* X Axis Labels */}
                  {MEASUREMENT_POINTS.map((pt) => {
                    const x = getSvgX(pt.t);
                    return (
                      <text
                        key={pt.t}
                        x={x}
                        y="185"
                        className="text-[11px] fill-slate-600 font-bold"
                        textAnchor="middle"
                      >
                        {pt.t === 0 ? t("technology.atOpening", "Beim Öffnen") : pt.label}
                      </text>
                    );
                  })}

                  {/* Measurement Curve Line */}
                  <path
                    d={`M ${pointsSvgStr}`}
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Fixed Data Point Dots */}
                  {MEASUREMENT_POINTS.map((pt) => (
                    <circle
                      key={pt.t}
                      cx={getSvgX(pt.t)}
                      cy={getSvgY(pt.val)}
                      r="4.5"
                      fill="#0284c7"
                    />
                  ))}

                  {/* Dynamic Vertical Dashed Line for Selected Time */}
                  <line
                    x1={currentSvgX}
                    y1="25"
                    x2={currentSvgX}
                    y2="160"
                    stroke="#D4AF37"
                    strokeDasharray="4 4"
                    strokeWidth="2.5"
                  />

                  {/* Highlighted Gold Circle Marker on Curve */}
                  <circle
                    cx={currentSvgX}
                    cy={currentSvgY}
                    r="8"
                    fill="#D4AF37"
                    stroke="#ffffff"
                    strokeWidth="3"
                    className="drop-shadow-md"
                  />
                </svg>

                <p className="text-[11px] text-slate-500 text-center mt-1 font-medium">
                  {t("technology.disclaimer", "Diese Animation dient ausschließlich der Veranschaulichung.")}
                </p>
              </div>

              {/* Controls Bar */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                {/* Play/Pause Button */}
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="bg-[#0A1C3A] hover:bg-[#12284c] text-white text-xs font-black px-4 py-2 rounded-full flex items-center gap-1.5 shrink-0 transition shadow-xs cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current" />
                      <span>{t("technology.pause", "Pause")}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{t("technology.play", "Play")}</span>
                    </>
                  )}
                </button>

                {/* Minus Button */}
                <button
                  type="button"
                  onClick={handleMinus}
                  title={t("technology.timeDown", "Zeit verringern")}
                  className="w-8 h-8 rounded-full border border-slate-300 hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 transition cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>

                {/* Slider */}
                <input
                  type="range"
                  min="0"
                  max="6"
                  step="0.01"
                  value={currentTime}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setCurrentTime(parseFloat(e.target.value));
                  }}
                  className="flex-1 min-w-0 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
                />

                {/* Plus Button */}
                <button
                  type="button"
                  onClick={handlePlus}
                  title={t("technology.timeUp", "Zeit erhöhen")}
                  className="w-8 h-8 rounded-full border border-slate-300 hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 transition cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>

                {/* Reset Button */}
                <button
                  type="button"
                  onClick={handleReset}
                  title={t("technology.reset", "Zurücksetzen")}
                  className="w-8 h-8 rounded-full border border-slate-300 hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Display Selected Value Details */}
            <div className="bg-[#f8fafc] border border-slate-200/90 rounded-2xl p-4 sm:p-5 mt-4 space-y-2">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                {t("technology.concentrationLabel", "H₂-KONZENTRATION")}
              </span>
              <h4 className="text-xl sm:text-2xl font-black text-[#0A1C3A]">
                {formatTimeHeading(currentTime)}
              </h4>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-black text-[#0284c7]">
                  {formatGermanNumber(concentration, concentration % 1 === 0 ? 1 : concentration * 10 % 1 === 0 ? 1 : 2)} mg/L
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 font-bold">
                {formatGermanNumber(percentage, percentage % 1 === 0 ? 0 : 1)} {t("technology.ofInitial", "% des Ausgangswerts")}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed font-normal pt-1">
                {t("technology.howTo", "Bewege den Regler oder tippe auf die Messkurve, um zu sehen, wie sich der H₂-Gehalt in der Dose verändert. Nach sechs Stunden wurden noch 2,24 mg/L gemessen. Die Zwischenwerte werden für die Animation berechnet.*")}
              </p>

              <div className="pt-2">
                <Link
                  to="/wissenschaft"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#0A1C3A] font-extrabold text-xs px-4 py-2 rounded-full border border-slate-300 shadow-2xs transition"
                >
                  <span>{t("technology.dataLink", "Messdaten & Nachweise")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 font-medium pt-2">
            {t("technology.footnote", "* Angaben gemäß Hersteller und veröffentlichten Analysen.")}
          </p>
        </div>

        {/* RIGHT SIDE – CAN CROSS-SECTION (LIGHT ICE-BLUE BACKGROUND, DARK NAVY TEXT, GOLD HIGHLIGHTS) */}
        <div className="bg-gradient-to-b from-[#eaf4fb] via-[#e2f0fb] to-[#d8ebfa] border border-sky-200/90 rounded-3xl p-5 sm:p-7 text-[#0A1C3A] shadow-md flex flex-col justify-between h-full relative overflow-hidden">
          <div className="space-y-5">
            {/* Header */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0A1C3A]">
                {t("technology.barrierTitle", "Innovative Schutzbarriere")}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                {t("technology.barrierSubtitle", "Entdecke die drei Schichten unserer Dose.")}
              </p>
            </div>

            {/* Can Animation & Circular Cross-Section */}
            <div className="flex flex-col items-center justify-center py-2 relative">
              <div className="relative flex items-center justify-center max-w-[340px] w-full py-3">

                {/* Circular Layer Graphic & Markers Container */}
                <div className="relative z-20 w-56 h-56 sm:w-64 sm:h-64 shrink-0 flex items-center justify-center">

                  {/* Circular Layer Graphic */}
                  <div className="absolute inset-0 rounded-full border-4 border-slate-300 shadow-xl overflow-hidden bg-slate-900 flex items-center justify-center">
                    {/* Outer Layer 1: Aluminium Ring */}
                    <div
                      className={`absolute inset-0 rounded-full border-[14px] transition-all duration-300 flex items-center justify-center ${
                        activeLayer === 1
                          ? "border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.7)]"
                          : "border-slate-400/90"
                      }`}
                    >
                      {/* Layer 2: BPANI Protective Coating Ring */}
                      <div
                        className={`absolute inset-1 rounded-full border-4 transition-all duration-300 flex items-center justify-center ${
                          activeLayer === 2
                            ? "border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.7)] bg-sky-500/20"
                            : "border-sky-400/70"
                        }`}
                      >
                        {/* Layer 3: Inner Water Container */}
                        <div
                          className={`w-full h-full rounded-full bg-gradient-to-tr from-[#061838] via-[#0b295b] to-[#061838] flex items-center justify-center relative overflow-hidden transition-all duration-300 ${
                            activeLayer === 3 ? "ring-4 ring-[#D4AF37]" : ""
                          }`}
                        >
                          {/* Glow effect */}
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,210,255,0.35)_0%,transparent_75%)]" />

                          {/* Floating H2 Particles */}
                          {H2_PARTICLES.map((particle, idx) => {
                            const opacity = getParticleOpacity(idx, percentage);
                            if (opacity <= 0) return null;

                            return (
                              <motion.div
                                key={idx}
                                style={{ opacity, scale: 0.3 + 0.7 * opacity }}
                                animate={{
                                  x: [particle.x - 3, particle.x + 3, particle.x - 3],
                                  y: [particle.y - 3, particle.y + 3, particle.y - 3],
                                }}
                                transition={{
                                  repeat: Infinity,
                                  duration: 2.2 + (particle.offset || 0),
                                  ease: "easeInOut",
                                }}
                                className="absolute top-1/2 left-1/2 -ml-3 -mt-3 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-sky-400 text-[#0A1C3A] font-black text-[9px] sm:text-[10px] flex items-center justify-center shadow-[0_0_8px_#00d2ff] border border-white/80"
                              >
                                H₂
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Overlay for Markers 1, 2, 3 */}
                  <div className="absolute inset-0 z-30 pointer-events-none">
                    {/* Marker 1 (Aluminium) */}
                    <button
                      type="button"
                      onClick={() => setActiveLayer(1)}
                      title={t("technology.marker1", "Schicht 1: Aluminiumlegierung")}
                      className={`absolute top-2 left-4 sm:top-3 sm:left-5 w-8 h-8 sm:w-9 sm:h-9 rounded-full font-black text-xs sm:text-sm flex items-center justify-center transition cursor-pointer shadow-xl pointer-events-auto ${
                        activeLayer === 1
                          ? "bg-[#D4AF37] text-slate-950 ring-4 ring-[#D4AF37]/50 scale-110"
                          : "bg-white text-[#0A1C3A] border-2 border-[#0A1C3A] hover:bg-sky-100"
                      }`}
                    >
                      1
                    </button>

                    {/* Marker 2 (BPANI) */}
                    <button
                      type="button"
                      onClick={() => setActiveLayer(2)}
                      title={t("technology.marker2", "Schicht 2: BPANI-Innenbeschichtung")}
                      className={`absolute top-2 right-4 sm:top-3 sm:right-5 w-8 h-8 sm:w-9 sm:h-9 rounded-full font-black text-xs sm:text-sm flex items-center justify-center transition cursor-pointer shadow-xl pointer-events-auto ${
                        activeLayer === 2
                          ? "bg-[#D4AF37] text-slate-950 ring-4 ring-[#D4AF37]/50 scale-110"
                          : "bg-white text-[#0A1C3A] border-2 border-[#0A1C3A] hover:bg-sky-100"
                      }`}
                    >
                      2
                    </button>

                    {/* Marker 3 (Wasserstoffwasser) */}
                    <button
                      type="button"
                      onClick={() => setActiveLayer(3)}
                      title={t("technology.marker3", "Schicht 3: Wasserstoffwasser")}
                      className={`absolute bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full font-black text-xs sm:text-sm flex items-center justify-center transition cursor-pointer shadow-xl pointer-events-auto ${
                        activeLayer === 3
                          ? "bg-[#D4AF37] text-slate-950 ring-4 ring-[#D4AF37]/50 scale-110"
                          : "bg-white text-[#0A1C3A] border-2 border-[#0A1C3A] hover:bg-sky-100"
                      }`}
                    >
                      3
                    </button>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-600 font-bold text-center mt-1">
                {t("technology.tapHint", "Tippe auf 1, 2 oder 3, um die Schicht zu entdecken.")}
              </p>
            </div>

            {/* Stat Row beneath can */}
            <div className="bg-white/90 border border-sky-200/90 rounded-2xl p-4 flex items-center justify-between shadow-2xs">
              <div>
                <div className="text-[11px] text-slate-500 font-bold uppercase">
                  {formatTimeHeading(currentTime)}
                </div>
                <div className="text-xl sm:text-2xl font-black text-[#0A1C3A] mt-0.5">
                  {formatGermanNumber(concentration, concentration % 1 === 0 ? 1 : concentration * 10 % 1 === 0 ? 1 : 2)} mg/L
                </div>
              </div>

              <div className="text-right">
                <div className="text-[11px] text-slate-500 font-bold uppercase">
                  {t("technology.content", "H₂-Gehalt")}
                </div>
                <div className="text-xl sm:text-2xl font-black text-[#D4AF37] mt-0.5">
                  {formatGermanNumber(percentage, percentage % 1 === 0 ? 0 : 1)} %
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 text-center font-medium">
              {t("technology.disclaimerSymbols", "Diese Animation dient ausschließlich der Veranschaulichung. Die H₂-Molekülsymbole zeigen den relativen Gehalt.")}
            </p>

            {/* 3 Interactive Layer Tabs */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setActiveLayer(1)}
                className={`py-2 px-2 text-center rounded-xl border text-xs font-bold transition cursor-pointer ${
                  activeLayer === 1
                    ? "bg-white border-[#D4AF37] text-[#0A1C3A] font-extrabold shadow-sm ring-2 ring-[#D4AF37]/30"
                    : "bg-white/70 border-slate-300 text-slate-700 hover:bg-white"
                }`}
              >
                <span className="block text-[10px] text-[#D4AF37] font-black">01</span>
                {t("technology.tab1", "Aluminium")}
              </button>

              <button
                type="button"
                onClick={() => setActiveLayer(2)}
                className={`py-2 px-2 text-center rounded-xl border text-xs font-bold transition cursor-pointer ${
                  activeLayer === 2
                    ? "bg-white border-[#D4AF37] text-[#0A1C3A] font-extrabold shadow-sm ring-2 ring-[#D4AF37]/30"
                    : "bg-white/70 border-slate-300 text-slate-700 hover:bg-white"
                }`}
              >
                <span className="block text-[10px] text-[#D4AF37] font-black">02</span>
                {t("technology.tab2", "BPANI-Beschichtung")}
              </button>

              <button
                type="button"
                onClick={() => setActiveLayer(3)}
                className={`py-2 px-2 text-center rounded-xl border text-xs font-bold transition cursor-pointer ${
                  activeLayer === 3
                    ? "bg-white border-[#D4AF37] text-[#0A1C3A] font-extrabold shadow-sm ring-2 ring-[#D4AF37]/30"
                    : "bg-white/70 border-slate-300 text-slate-700 hover:bg-white"
                }`}
              >
                <span className="block text-[10px] text-[#D4AF37] font-black">03</span>
                {t("technology.tab3", "H₂-Wasser")}
              </button>
            </div>

            {/* Active Layer Description Box */}
            <div className="bg-white border border-sky-200/90 rounded-2xl p-4 space-y-1 shadow-2xs">
              <h4 className="text-sm sm:text-base font-black text-[#D4AF37]">
                {layerData[activeLayer].title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {layerData[activeLayer].desc}
              </p>
            </div>

            {/* 2 Accordion Dropdowns */}
            <div className="space-y-2 pt-1">
              {/* Accordion 1: BPANI-Beschichtung */}
              <div className="border border-sky-200/90 rounded-xl overflow-hidden bg-white shadow-2xs">
                <button
                  type="button"
                  onClick={() => setOpenBpaniAccordion((prev) => !prev)}
                  className="w-full text-left p-3.5 flex items-center justify-between text-xs sm:text-sm font-bold text-[#0A1C3A] hover:bg-sky-50/50 transition cursor-pointer"
                >
                  <span>{t("technology.bpaniQuestion", "BPANI-Beschichtung – was bedeutet das?")}</span>
                  {openBpaniAccordion ? (
                    <ChevronUp className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {openBpaniAccordion && (
                  <div className="p-3.5 pt-0 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-100 font-medium">
                    {t("technology.bpaniAnswer", "Unsere moderne BPANI-Beschichtung ist eine fortschrittliche Polymertechnologie, bei der BPA nicht absichtlich zugesetzt wird (BPANI = BPA Non-Intent). BPANI bedeutet keinen absichtlich zugesetzten BPA-Zusatz, garantiert jedoch keine absolute BPA-Freiheit. Sie bildet eine zuverlässige Schutzbarriere zwischen Getränk und Aluminium und bewahrt die Qualität des Quellwassers.")}
                  </div>
                )}
              </div>

              {/* Accordion 2: BPA */}
              <div className="border border-sky-200/90 rounded-xl overflow-hidden bg-white shadow-2xs">
                <button
                  type="button"
                  onClick={() => setOpenBpaAccordion((prev) => !prev)}
                  className="w-full text-left p-3.5 flex items-center justify-between text-xs sm:text-sm font-bold text-[#0A1C3A] hover:bg-sky-50/50 transition cursor-pointer"
                >
                  <span>{t("technology.bpaQuestion", "BPA – was ist das?")}</span>
                  {openBpaAccordion ? (
                    <ChevronUp className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {openBpaAccordion && (
                  <div className="p-3.5 pt-0 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-100 font-medium">
                    {t("technology.bpaAnswer", "BPA steht für Bisphenol A. Der Stoff wurde unter anderem zur Herstellung bestimmter Doseninnenbeschichtungen verwendet. Rückstände können aus dem Material in Lebensmittel oder Getränke übergehen. Deshalb setzt unsere Beschichtung laut Hersteller auf eine Rezeptur ohne bewusst eingesetztes BPA.")}{" "}
                    <a
                      href="https://www.bfr.bund.de/de/fragen_und_antworten_zu_bisphenol_a_in_papier_und_karton_sowie_in_konservendosen-194098.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-sky-700 hover:text-sky-900 font-bold inline-flex items-center gap-1"
                    >
                      {t("technology.bfrLink", "Mehr über BPA beim BfR")}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION BOTTOM DISCLAIMER */}
      <p className="text-center text-xs text-slate-500 font-medium pt-2">
        {t("technology.disclaimer", "Diese Animation dient ausschließlich der Veranschaulichung.")}
      </p>

      {/* ================= 3. TRANSPARENZ SECTION IMMEDIATELY BELOW BOTH ANIMATIONS ================= */}
      <div className="space-y-6 sm:space-y-8 pt-6 border-t border-slate-200">
        {/* Transparenz Header */}
        <div className="text-center space-y-2.5 max-w-2xl mx-auto">
          <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300 shadow-2xs">
            {t("technology.transparency.badge", "Transparenz")}
          </span>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0A1C3A] tracking-tight">
            {t("technology.transparency.title", "Qualität, die sich nachvollziehen lässt.")}
          </h3>
          <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            {t("technology.transparency.intro", "Wer unser Wasser trinkt, soll wissen, woher es stammt, wie es geprüft wurde und welche Messwerte dokumentiert sind.")}
          </p>
        </div>

        {/* Three Static Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Static Card 1: Wasseranalyse */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1 rounded-full inline-block">
                {t("technology.transparency.waterBadge", "Wasseranalyse")}
              </span>
              <h4 className="text-lg font-black text-[#0A1C3A]">
                Středočeské vodárny, a.s.
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                {t("technology.transparency.waterText", "Analyse der Wasserzusammensetzung und Mineralstoffwerte.")}
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100">
              <a
                href="#quelle"
                className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0A1C3A] hover:text-sky-600 transition group"
              >
                <span>{t("technology.transparency.waterLink", "Mineralstoffprofil ansehen")}</span>
                <span className="group-hover:translate-x-0.5 transition-transform">→</span>
              </a>
            </div>
          </div>

          {/* Static Card 2: H₂-Konzentration & Stabilität */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1 rounded-full inline-block">
                {t("technology.transparency.h2Badge", "H₂-Konzentration & Stabilität")}
              </span>
              <h4 className="text-lg font-black text-[#0A1C3A]">
                {t("technology.transparency.h2Title", "Dokumentierte Messreihe")}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                {t("technology.transparency.h2Text", "Messung des gelösten Wasserstoffs sowie seines Verlaufs nach dem Öffnen und während der Lagerung.")}
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100">
              <a
                href="#technologie"
                className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0A1C3A] hover:text-sky-600 transition group"
              >
                <span>{t("technology.transparency.h2Link", "Stabilitätskurve ansehen")}</span>
                <span className="group-hover:translate-x-0.5 transition-transform">→</span>
              </a>
            </div>
          </div>

          {/* Static Card 3: Gasreinheit */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1 rounded-full inline-block">
                {t("technology.transparency.gasBadge", "Gasreinheit")}
              </span>
              <h4 className="text-lg font-black text-[#0A1C3A]">
                LINDE Hydrogen 4.0
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                {t("technology.transparency.gasText", "Dokumentation der Reinheit des verwendeten H₂-Gases (≥ 99,99 %).")}
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100">
              <a
                href="https://h2passport.com/de/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0A1C3A] hover:text-sky-600 transition group"
              >
                <span>{t("technology.testDocs", "Prüfdokumentation")}</span>
                <span className="group-hover:translate-x-0.5 transition-transform">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* ================= 4. THIN PURCHASE BANNER BELOW TRANSPARENZ CARDS ================= */}
        <div className="bg-gradient-to-r from-sky-50 via-white to-blue-50 border border-sky-200/90 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-xl sm:text-2xl font-black text-[#0A1C3A] tracking-tight">
              {t("technology.banner.title", "Qualität kennenlernen.")}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              {t("technology.banner.text", "Wähle dein passendes H₂-Wasser-Paket.")}
            </p>
          </div>
          <a
            href="#dein-tag-dein-wasser"
            className="inline-flex items-center gap-2 bg-[#0A1C3A] hover:bg-[#12284c] text-white font-black text-xs sm:text-sm px-6 py-3 rounded-full border border-slate-300 shadow-md transition shrink-0"
          >
            <span>{t("technology.banner.button", "Zu den Paketen")}</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
