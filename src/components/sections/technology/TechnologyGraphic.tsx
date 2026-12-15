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
  return num.toLocaleString("de-DE", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function formatTimeHeading(t: number): string {
  const roundedT = Math.round(t * 100) / 100;
  if (roundedT === 0) return "Beim Öffnen";
  if (Math.abs(roundedT - 1) < 0.05) return "Nach 1 Stunde";
  if (Math.abs(roundedT - 6) < 0.05) return "Nach 6 Stunden";
  const formattedT = roundedT.toLocaleString("de-DE", {
    maximumFractionDigits: 1,
  });
  return `Nach ${formattedT} Stunden`;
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
  // 16 particles (indices 0..15) remain fully visible throughout (16 of 20 = 80%)
  if (particleIdx < 16) return 1;

  // 4 particles (indices 16..19) fade out progressively synchronized with concentration
  // Particle 16: fades immediately as concentration drops after 2h (from 100% down to 96.0%, t = 2.0h to ~2.55h)
  // At t = 2.5h (percentage = 96.43%), opacity is ~0.11, making disappearance clearly visible by 2.5h
  if (particleIdx === 16) {
    if (percentage >= 100) return 1;
    if (percentage <= 96.0) return 0;
    return (percentage - 96.0) / (100.0 - 96.0);
  }

  // Particle 17: fades from percentage = 96.5% down to 92.86% (t = ~2.5h to 3.0h)
  if (particleIdx === 17) {
    if (percentage >= 96.5) return 1;
    if (percentage <= 92.86) return 0;
    return (percentage - 92.86) / (96.5 - 92.86);
  }

  // Particle 18: fades from percentage = 92.86% down to 86.43% (t = 4.0h to ~4.9h)
  // Between t = 3.0h and 4.0h, concentration is constant at 92.86%, so particle 18 remains at opacity 1.0 (molecule count stable).
  if (particleIdx === 18) {
    if (percentage >= 92.86) return 1;
    if (percentage <= 86.43) return 0;
    return (percentage - 86.43) / (92.86 - 86.43);
  }

  // Particle 19: fades from percentage = 86.43% down to 80.0% (t = ~4.9h to 6.0h)
  // At t = 6.0h (percentage = 80.0%), opacity is 0. Exactly 16 of 20 molecules (80%) remain!
  if (particleIdx === 19) {
    if (percentage >= 86.43) return 1;
    if (percentage <= 80.0) return 0;
    return (percentage - 80.0) / (86.43 - 80.0);
  }

  return 1;
}

export default function TechnologyGraphic() {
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
          // 6 hours over 8 seconds = 0.75 hours/sec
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
    // Padding left = 45, chart width = 380 in SVG viewBox 0 0 450 200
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

  // Calculate SVG curve path & data points
  // viewBox: 0 0 450 200
  // Left: 45, Right: 425 (Width: 380)
  // Top: 25 (val=3), Bottom: 160 (val=0) (Height: 135)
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
      title: "Aluminiumlegierung",
      desc: "Hochfeste Legierung für Stabilität und 100 % Lichtschutz. Schützt das Getränk vor äußeren Einflüssen.",
    },
    2: {
      number: "02",
      title: "BPANI-Innenbeschichtung",
      desc: "Ultradünne, funktionale Innenbeschichtung ohne BPA. Die Schutzschicht verhindert jeden Metallkontakt – H₂-Wasser und Säfte sind somit sicher vor Migrationsstoffen.",
    },
    3: {
      number: "03",
      title: "Wasserstoffwasser",
      desc: "Im Inneren befindet sich unser Quellwasser mit gelöstem H₂. Die sichtbaren Moleküle verändern sich mit der ausgewählten Konzentration.",
    },
  };

  return (
    <div className="w-full space-y-6 select-none font-sans">
      {/* 2-COLUMN MAIN RESPONSIVE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
        {/* ================= LEFT SIDE – Qualität, die bleibt ================= */}
        <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-7 shadow-sm text-[#0A1C3A] space-y-5 flex flex-col justify-between h-full">
          <div>
            {/* Header */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0A1C3A]">
                Qualität, die bleibt.
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                H₂-Konzentration nach dem Öffnen – interaktiv entdecken.
              </p>
            </div>

            {/* Two compact stat cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 my-5">
              <div className="bg-[#f4f8fc] border border-slate-200/80 rounded-2xl p-3.5 text-center">
                <div className="text-lg sm:text-xl font-black text-[#0A1C3A]">
                  36 Monate*
                </div>
                <div className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5 leading-tight">
                  Messzeitraum der geschlossenen Dose
                </div>
              </div>

              <div className="bg-[#f4f8fc] border border-slate-200/80 rounded-2xl p-3.5 text-center">
                <div className="text-lg sm:text-xl font-black text-[#0A1C3A]">
                  80 %*
                </div>
                <div className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5 leading-tight">
                  H₂-Gehalt nach sechs Stunden im Test
                </div>
              </div>
            </div>

            {/* Interactive Stability Chart Container */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3">
              <h4 className="text-sm sm:text-base font-black text-[#0A1C3A]">
                H₂-Konzentration nach dem Öffnen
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
                          className="text-[11px] fill-slate-400 font-semibold text-right"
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
                        className="text-[11px] fill-slate-500 font-medium"
                        textAnchor="middle"
                      >
                        {pt.label}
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
                      r="4"
                      fill="#0284c7"
                    />
                  ))}

                  {/* Dynamic Vertical Dashed Line for Selected Time */}
                  <line
                    x1={currentSvgX}
                    y1="25"
                    x2={currentSvgX}
                    y2="160"
                    stroke="#eab308"
                    strokeDasharray="4 4"
                    strokeWidth="2"
                  />

                  {/* Highlighted Gold Circle Marker on Curve */}
                  <circle
                    cx={currentSvgX}
                    cy={currentSvgY}
                    r="7.5"
                    fill="#eab308"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    className="drop-shadow-md"
                  />
                </svg>

                <p className="text-[10px] sm:text-[11px] text-slate-400 text-center mt-1 font-medium">
                  Diese Animation dient ausschließlich der Veranschaulichung.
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
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                {/* Minus Button */}
                <button
                  type="button"
                  onClick={handleMinus}
                  title="Zeit verringern"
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
                  className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0284c7]"
                />

                {/* Plus Button */}
                <button
                  type="button"
                  onClick={handlePlus}
                  title="Zeit erhöhen"
                  className="w-8 h-8 rounded-full border border-slate-300 hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 transition cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>

                {/* Reset Button */}
                <button
                  type="button"
                  onClick={handleReset}
                  title="Zurücksetzen"
                  className="w-8 h-8 rounded-full border border-slate-300 hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Display Selected Value Details */}
            <div className="bg-[#f8fafc] border border-slate-200/90 rounded-2xl p-4 sm:p-5 mt-4 space-y-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                H₂-KONZENTRATION
              </span>
              <h4 className="text-xl sm:text-2xl font-black text-[#0A1C3A]">
                {formatTimeHeading(currentTime)}
              </h4>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-black text-[#0284c7]">
                  {formatGermanNumber(concentration, concentration % 1 === 0 ? 1 : concentration * 10 % 1 === 0 ? 1 : 2)} mg/L
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 font-semibold">
                {formatGermanNumber(percentage, percentage % 1 === 0 ? 0 : 1)} % des Ausgangswerts
              </p>
              <p className="text-xs text-slate-500 leading-relaxed font-normal pt-1">
                Bewege den Regler oder tippe auf die Messkurve. Die Anzahl der H₂-Symbole in der Dose verändert sich mit dem Messwert. Nach sechs Stunden wurden 2,24 mg/L angegeben. Messpunkte unter Testbedingungen; dazwischen werden die Werte für die Animation rechnerisch interpoliert.\*
              </p>

              <div className="pt-2">
                <Link
                  to="/wissenschaft"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#0A1C3A] font-extrabold text-xs px-4 py-2 rounded-full border border-slate-300 shadow-2xs transition"
                >
                  <span>Messdaten &amp; Nachweise</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 font-normal pt-2">
            \* Angaben gemäß Hersteller und veröffentlichten Analysen.
          </p>
        </div>

        {/* ================= RIGHT SIDE – Innovative Schutzbarriere ================= */}
        <div className="bg-[#0A1C3A] border border-slate-800 rounded-3xl p-5 sm:p-7 text-white shadow-xl flex flex-col justify-between h-full relative overflow-hidden">
          <div className="space-y-5">
            {/* Header */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Innovative Schutzbarriere
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
                Entdecke die drei Schichten unserer Dose.
              </p>
            </div>

            {/* Can Animation & Circular Cross-Section */}
            <div className="flex flex-col items-center justify-center py-2 relative">
              <div className="relative flex items-center justify-center max-w-[340px] w-full py-3">

                {/* Circular Layer Graphic & Markers Container */}
                <div className="relative z-20 w-56 h-56 sm:w-64 sm:h-64 shrink-0 flex items-center justify-center">

                  {/* Circular Layer Graphic (overflow-hidden for internal rings and water) */}
                  <div className="absolute inset-0 rounded-full border-4 border-slate-400 shadow-2xl overflow-hidden bg-slate-950 flex items-center justify-center">
                    {/* Outer Layer 1: Aluminium Ring */}
                    <div
                      className={`absolute inset-0 rounded-full border-[14px] transition-all duration-300 flex items-center justify-center ${
                        activeLayer === 1
                          ? "border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.6)]"
                          : "border-slate-400/90"
                      }`}
                    >
                      {/* Layer 2: BPANI Protective Coating Ring */}
                      <div
                        className={`absolute inset-1 rounded-full border-4 transition-all duration-300 flex items-center justify-center ${
                          activeLayer === 2
                            ? "border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.6)] bg-sky-500/20"
                            : "border-sky-400/70"
                        }`}
                      >
                        {/* Layer 3: Inner Water Container */}
                        <div
                          className={`w-full h-full rounded-full bg-gradient-to-tr from-slate-950 via-[#061838] to-slate-900 flex items-center justify-center relative overflow-hidden transition-all duration-300 ${
                            activeLayer === 3 ? "ring-2 ring-amber-400/80" : ""
                          }`}
                        >
                          {/* Glow effect */}
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,210,255,0.3)_0%,transparent_75%)]" />

                          {/* Floating H2 Particles (Synchronized with currentTime / concentration) */}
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

                  {/* Overlay for Markers 1, 2, 3: Permanently visible and clickable */}
                  <div className="absolute inset-0 z-30 pointer-events-none">
                    {/* Marker 1 (Aluminium - Top Left) */}
                    <button
                      type="button"
                      onClick={() => setActiveLayer(1)}
                      title="Schicht 1: Aluminiumlegierung"
                      className={`absolute top-2 left-4 sm:top-3 sm:left-5 w-8 h-8 sm:w-9 sm:h-9 rounded-full font-black text-xs sm:text-sm flex items-center justify-center transition cursor-pointer shadow-xl pointer-events-auto ${
                        activeLayer === 1
                          ? "bg-amber-400 text-slate-950 ring-4 ring-amber-400/50 scale-110"
                          : "bg-slate-800 text-slate-100 border-2 border-slate-400 hover:bg-slate-700 hover:border-amber-400"
                      }`}
                    >
                      1
                    </button>

                    {/* Marker 2 (BPANI - Top Right) */}
                    <button
                      type="button"
                      onClick={() => setActiveLayer(2)}
                      title="Schicht 2: BPANI-Innenbeschichtung"
                      className={`absolute top-2 right-4 sm:top-3 sm:right-5 w-8 h-8 sm:w-9 sm:h-9 rounded-full font-black text-xs sm:text-sm flex items-center justify-center transition cursor-pointer shadow-xl pointer-events-auto ${
                        activeLayer === 2
                          ? "bg-amber-400 text-slate-950 ring-4 ring-amber-400/50 scale-110"
                          : "bg-slate-800 text-slate-100 border-2 border-slate-400 hover:bg-slate-700 hover:border-amber-400"
                      }`}
                    >
                      2
                    </button>

                    {/* Marker 3 (Wasserstoffwasser - Bottom Center) */}
                    <button
                      type="button"
                      onClick={() => setActiveLayer(3)}
                      title="Schicht 3: Wasserstoffwasser"
                      className={`absolute bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full font-black text-xs sm:text-sm flex items-center justify-center transition cursor-pointer shadow-xl pointer-events-auto ${
                        activeLayer === 3
                          ? "bg-amber-400 text-slate-950 ring-4 ring-amber-400/50 scale-110"
                          : "bg-slate-800 text-slate-100 border-2 border-slate-400 hover:bg-slate-700 hover:border-amber-400"
                      }`}
                    >
                      3
                    </button>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-300 text-center mt-1">
                Tippe auf 1, 2 oder 3, um die Schicht zu entdecken.
              </p>
            </div>

            {/* Stat Row beneath can */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-slate-400 font-medium">
                  {formatTimeHeading(currentTime)}
                </div>
                <div className="text-xl sm:text-2xl font-black text-white mt-0.5">
                  {formatGermanNumber(concentration, concentration % 1 === 0 ? 1 : concentration * 10 % 1 === 0 ? 1 : 2)} mg/L
                </div>
              </div>

              <div className="text-right">
                <div className="text-[11px] text-slate-400 font-medium">
                  H₂-Gehalt
                </div>
                <div className="text-xl sm:text-2xl font-black text-amber-300 mt-0.5">
                  {formatGermanNumber(percentage, percentage % 1 === 0 ? 0 : 1)} %
                </div>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 text-center font-normal">
              Diese Animation dient ausschließlich der Veranschaulichung. Die H₂-Molekülsymbole zeigen den relativen Gehalt.
            </p>

            {/* 3 Interactive Layer Tabs */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setActiveLayer(1)}
                className={`py-2 px-2 text-center rounded-xl border text-xs font-bold transition cursor-pointer ${
                  activeLayer === 1
                    ? "bg-amber-400/20 border-amber-400 text-amber-300 shadow-md"
                    : "bg-slate-900/60 border-slate-700/80 text-slate-300 hover:bg-slate-800"
                }`}
              >
                <span className="block text-[10px] text-amber-400 font-black">01</span>
                Aluminium
              </button>

              <button
                type="button"
                onClick={() => setActiveLayer(2)}
                className={`py-2 px-2 text-center rounded-xl border text-xs font-bold transition cursor-pointer ${
                  activeLayer === 2
                    ? "bg-amber-400/20 border-amber-400 text-amber-300 shadow-md"
                    : "bg-slate-900/60 border-slate-700/80 text-slate-300 hover:bg-slate-800"
                }`}
              >
                <span className="block text-[10px] text-amber-400 font-black">02</span>
                BPANI-Beschichtung
              </button>

              <button
                type="button"
                onClick={() => setActiveLayer(3)}
                className={`py-2 px-2 text-center rounded-xl border text-xs font-bold transition cursor-pointer ${
                  activeLayer === 3
                    ? "bg-amber-400/20 border-amber-400 text-amber-300 shadow-md"
                    : "bg-slate-900/60 border-slate-700/80 text-slate-300 hover:bg-slate-800"
                }`}
              >
                <span className="block text-[10px] text-amber-400 font-black">03</span>
                H₂-Wasser
              </button>
            </div>

            {/* Active Layer Description Box */}
            <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-4 space-y-1">
              <h4 className="text-sm font-black text-amber-300">
                {layerData[activeLayer].title}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                {layerData[activeLayer].desc}
              </p>
            </div>

            {/* 2 Accordion Dropdowns */}
            <div className="space-y-2 pt-1">
              {/* Accordion 1: BPANI-Beschichtung */}
              <div className="border border-slate-700/80 rounded-xl overflow-hidden bg-slate-900/40">
                <button
                  type="button"
                  onClick={() => setOpenBpaniAccordion((prev) => !prev)}
                  className="w-full text-left p-3.5 flex items-center justify-between text-xs sm:text-sm font-bold text-white hover:bg-slate-800/50 transition cursor-pointer"
                >
                  <span>BPANI-Beschichtung – was bedeutet das?</span>
                  {openBpaniAccordion ? (
                    <ChevronUp className="w-4 h-4 text-amber-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {openBpaniAccordion && (
                  <div className="p-3.5 pt-0 text-xs text-slate-300 leading-relaxed border-t border-slate-800 font-normal">
                    Unsere moderne BPANI-Beschichtung ist eine fortschrittliche Polymertechnologie, bei der BPA nicht absichtlich zugesetzt wird (BPANI = BPA Non-Intent). BPANI bedeutet keinen absichtlich zugesetzten BPA-Zusatz, garantiert jedoch keine absolute BPA-Freiheit. Sie bildet eine zuverlässige Schutzbarriere zwischen Getränk und Aluminium und bewahrt die Qualität des Quellwassers.
                  </div>
                )}
              </div>

              {/* Accordion 2: BPA */}
              <div className="border border-slate-700/80 rounded-xl overflow-hidden bg-slate-900/40">
                <button
                  type="button"
                  onClick={() => setOpenBpaAccordion((prev) => !prev)}
                  className="w-full text-left p-3.5 flex items-center justify-between text-xs sm:text-sm font-bold text-white hover:bg-slate-800/50 transition cursor-pointer"
                >
                  <span>BPA – was ist das?</span>
                  {openBpaAccordion ? (
                    <ChevronUp className="w-4 h-4 text-amber-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {openBpaAccordion && (
                  <div className="p-3.5 pt-0 text-xs text-slate-300 leading-relaxed border-t border-slate-800 font-normal">
                    BPA steht für Bisphenol A. Der Stoff wurde unter anderem zur Herstellung bestimmter Doseninnenbeschichtungen verwendet. Rückstände können aus dem Material in Lebensmittel oder Getränke übergehen. Deshalb setzt unsere Beschichtung laut Hersteller auf eine Rezeptur ohne bewusst eingesetztes BPA.{" "}
                    <a
                      href="https://www.bfr.bund.de/de/fragen_und_antworten_zu_bisphenol_a_in_papier_und_karton_sowie_in_konservendosen-194098.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-amber-300 hover:text-amber-200 font-semibold inline-flex items-center gap-1"
                    >
                      Mehr über BPA beim BfR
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
      <p className="text-center text-xs text-slate-400 font-normal pt-2">
        Diese Animation dient ausschließlich der Veranschaulichung.
      </p>
    </div>
  );
}
