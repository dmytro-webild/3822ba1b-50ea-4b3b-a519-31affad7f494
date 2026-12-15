import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Play, Pause, ChevronDown, Sparkles } from "lucide-react";

interface H2Topic {
  id: string;
  number: string;
  title: string;
  subterm: string;
  description: string;
}

const H2_TOPICS: H2Topic[] = [
  {
    id: "01",
    number: "01",
    title: "Zellschutz",
    subterm: "Nrf2-Aktivierung",
    description:
      "Experimentelle Untersuchungen zeigen Hinweise auf eine Beeinflussung des Nrf2-Signalwegs durch molekularen Wasserstoff. Dieser Signalweg reguliert körpereigene antioxidative Schutzenzyme wie HO-1 und NQO1.",
  },
  {
    id: "02",
    number: "02",
    title: "Entzündungsregulation",
    subterm: "NF-κB-Regulation",
    description:
      "Untersucht wird die Beeinflussung entzündungsbezogener Signalwege und Botenstoffe wie TNF-α und IL-6.",
  },
  {
    id: "03",
    number: "03",
    title: "Zellkommunikation",
    subterm: "Signaltransduktion",
    description:
      "Forschungsarbeiten untersuchen, wie molekularer Wasserstoff zelluläre Signalwege und die Weiterleitung biologischer Informationen beeinflussen könnte.",
  },
  {
    id: "04",
    number: "04",
    title: "Genaktivität",
    subterm: "Genexpression",
    description:
      "Experimentelle Studien beschreiben Veränderungen der Aktivität bestimmter Gene. Dabei wird nicht der genetische Code verändert, sondern die Regulation seiner Nutzung untersucht.",
  },
  {
    id: "05",
    number: "05",
    title: "Zellreinigung",
    subterm: "Autophagie",
    description:
      "Untersucht wird die Regulation zellulärer Abbau- und Recyclingprozesse, durch die beschädigte Zellbestandteile verarbeitet werden.",
  },
  {
    id: "06",
    number: "06",
    title: "Zellenergie",
    subterm: "ATP-Produktion",
    description:
      "Forschungsarbeiten untersuchen mögliche Zusammenhänge zwischen molekularem Wasserstoff, mitochondrialer Funktion und zellulärem Energiestoffwechsel.",
  },
  {
    id: "07",
    number: "07",
    title: "Zellgleichgewicht",
    subterm: "Homöostase",
    description:
      "Untersucht werden Prozesse, die an der Aufrechterhaltung des inneren Gleichgewichts von Zellen beteiligt sind.",
  },
  {
    id: "08",
    number: "08",
    title: "Stressregulation",
    subterm: "Zelluläre Stressantwort",
    description:
      "Experimentelle Untersuchungen befassen sich mit der Regulation zellulärer Anpassungsreaktionen auf unterschiedliche Belastungen.",
  },
  {
    id: "09",
    number: "09",
    title: "Nervenzellschutz",
    subterm: "Neuroprotektion",
    description:
      "In experimentellen Modellen werden mögliche Einflüsse auf Schutzmechanismen von Nervenzellen untersucht.",
  },
  {
    id: "10",
    number: "10",
    title: "Redoxregulation",
    subterm: "Oxidatives Gleichgewicht",
    description:
      "Untersucht wird die Beeinflussung zellulärer Redoxprozesse und ihrer regulatorischen Signalwege.",
  },
  {
    id: "11",
    number: "11",
    title: "Mitochondrien-Recycling",
    subterm: "Mitophagie",
    description:
      "Forschungsarbeiten untersuchen die Regulation von Prozessen, durch die beschädigte Mitochondrien gezielt abgebaut und recycelt werden.",
  },
];

export default function H2FocusSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const playTimerRef = useRef<number | null>(null);

  const activeTopic = H2_TOPICS[activeIndex];

  // Autoplay control
  useEffect(() => {
    if (isPlaying) {
      playTimerRef.current = window.setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % H2_TOPICS.length);
      }, 4000);
    } else if (playTimerRef.current !== null) {
      clearInterval(playTimerRef.current);
      playTimerRef.current = null;
    }
    return () => {
      if (playTimerRef.current !== null) {
        clearInterval(playTimerRef.current);
      }
    };
  }, [isPlaying]);

  const handleSelectTopic = (index: number) => {
    setActiveIndex(index);
    if (isPlaying) {
      setIsPlaying(false);
    }
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + H2_TOPICS.length) % H2_TOPICS.length);
    if (isPlaying) {
      setIsPlaying(false);
    }
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % H2_TOPICS.length);
    if (isPlaying) {
      setIsPlaying(false);
    }
  };

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  // DNA strand points computation for 11 nodes
  const totalNodes = 11;
  const svgWidth = 460;
  const svgHeight = 440;
  const centerX = 230;
  const radius = 42;
  const startY = 32;
  const endY = 408;
  const stepY = (endY - startY) / (totalNodes - 1);

  // Compute 11 node positions
  const nodePositions = Array.from({ length: totalNodes }).map((_, i) => {
    const y = startY + i * stepY;
    const angle = i * Math.PI * 0.45;
    const x1 = centerX - radius * Math.cos(angle);
    const x2 = centerX + radius * Math.cos(angle);
    const isLeft = i % 2 === 0;
    return { index: i, y, x1, x2, isLeft };
  });

  // Build SVG path for smooth DNA double helix strands
  const strand1Points: string[] = [];
  const strand2Points: string[] = [];
  const fineStep = 2;
  for (let y = startY - 10; y <= endY + 10; y += fineStep) {
    const progress = (y - startY) / stepY;
    const angle = progress * Math.PI * 0.45;
    const x1 = centerX - radius * Math.cos(angle);
    const x2 = centerX + radius * Math.cos(angle);
    strand1Points.push(`${x1.toFixed(1)},${y.toFixed(1)}`);
    strand2Points.push(`${x2.toFixed(1)},${y.toFixed(1)}`);
  }
  const dStrand1 = `M ${strand1Points.join(" L ")}`;
  const dStrand2 = `M ${strand2Points.join(" L ")}`;

  // Position of active H2 sphere
  const activeY = startY + activeIndex * stepY;

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 bg-transparent text-[#0A1C3A] font-sans">
      <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
        {/* Intro Headline Block */}
        <div className="text-center space-y-3">
          <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300 shadow-xs">
            KLEIN, ABER ERSTAUNLICH STABIL
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C3A] tracking-tight">
            Klein, aber erstaunlich stabil.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            Wie kann ein Molekül, das chemisch vergleichsweise reaktionsträge ist, dennoch komplexe biologische Prozesse beeinflussen? Genau diese Frage beschäftigt Wissenschaftler weltweit.
          </p>
        </div>

        {/* Main Dark Blue Container Box */}
        <div className="bg-[#0A1C3A] text-white rounded-3xl p-5 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
          {/* Subtle glow backdrop */}
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Box Header */}
          <div className="text-center mb-6 sm:mb-8 space-y-1 relative z-10">
            <h3 className="text-xl sm:text-2xl font-black tracking-wider uppercase text-[#E5C158] flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-[#E5C158] inline-block" />
              H₂ – IM FOKUS DER WISSENSCHAFT
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-medium">
              Biologische Zusammenhänge aus experimentellen H₂-Studien
            </p>
          </div>

          {/* Desktop 2-Column Grid (45% left | 55% right) / Mobile Stacked */}
          <div className="grid grid-cols-1 md:grid-cols-[45%_55%] gap-6 lg:gap-10 items-center relative z-10">
            {/* Left Column (45%): Golden DNA Helix with H2 sphere & 11 topic points */}
            <div className="flex flex-col items-center justify-center relative min-h-[380px] sm:min-h-[440px] select-none">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full max-w-[340px] sm:max-w-[420px] h-auto overflow-visible"
              >
                <defs>
                  {/* Golden gradient for DNA strands */}
                  <linearGradient id="dnaGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F5D77F" />
                    <stop offset="50%" stopColor="#E5C158" />
                    <stop offset="100%" stopColor="#C89B2B" />
                  </linearGradient>

                  {/* Intense glowing gold gradient for active base pair */}
                  <linearGradient id="dnaGoldActive" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FFF2B2" />
                    <stop offset="50%" stopColor="#FFE875" />
                    <stop offset="100%" stopColor="#F5D77F" />
                  </linearGradient>

                  {/* Radial gradient for glowing H2 Orb */}
                  <radialGradient id="h2OrbGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFF2B2" />
                    <stop offset="40%" stopColor="#F5D77F" />
                    <stop offset="80%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#B3891E" />
                  </radialGradient>

                  {/* Filter for outer glow */}
                  <filter id="glowEffect" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Additional dense horizontal base pair rungs across the helix */}
                {Array.from({ length: 36 }).map((_, k) => {
                  const y = startY + (k / 35) * (endY - startY);
                  const progress = (y - startY) / stepY;
                  const angle = progress * Math.PI * 0.45;
                  const x1 = centerX - radius * Math.cos(angle);
                  const x2 = centerX + radius * Math.cos(angle);
                  return (
                    <line
                      key={`bg-rung-${k}`}
                      x1={x1}
                      y1={y}
                      x2={x2}
                      y2={y}
                      stroke="url(#dnaGold)"
                      strokeWidth="1.5"
                      strokeOpacity="0.35"
                    />
                  );
                })}

                {/* Key Base Pair Rungs at 11 Topic Positions */}
                {nodePositions.map((node) => {
                  const isActive = node.index === activeIndex;
                  return (
                    <g key={`rung-group-${node.index}`}>
                      {/* Intense Glow backdrop when active */}
                      {isActive && (
                        <line
                          x1={node.x1}
                          y1={node.y}
                          x2={node.x2}
                          y2={node.y}
                          stroke="#FFF2B2"
                          strokeWidth="7"
                          strokeOpacity="0.8"
                          filter="url(#glowEffect)"
                        />
                      )}
                      {/* Base Pair Line connecting strands */}
                      <line
                        x1={node.x1}
                        y1={node.y}
                        x2={node.x2}
                        y2={node.y}
                        stroke={isActive ? "url(#dnaGoldActive)" : "url(#dnaGold)"}
                        strokeWidth={isActive ? "4.5" : "2"}
                        strokeOpacity={isActive ? "1" : "0.5"}
                        strokeLinecap="round"
                        className="transition-all duration-300"
                      />
                    </g>
                  );
                })}

                {/* DNA Double Helix Strands */}
                <path d={dStrand1} fill="none" stroke="url(#dnaGold)" strokeWidth="4.5" strokeLinecap="round" />
                <path d={dStrand2} fill="none" stroke="url(#dnaGold)" strokeWidth="4.5" strokeLinecap="round" />

                {/* 11 Clickable Topic Markers + Dotted Connecting Lines + Topic Titles (replacing 01-11) */}
                {nodePositions.map((node) => {
                  const isActive = node.index === activeIndex;
                  const topic = H2_TOPICS[node.index];
                  const minStrandX = Math.min(node.x1, node.x2);
                  const maxStrandX = Math.max(node.x1, node.x2);
                  const lineXStart = node.isLeft ? minStrandX : maxStrandX;
                  const lineXEnd = node.isLeft ? 120 : svgWidth - 120;

                  const textX = node.isLeft ? lineXEnd - 8 : lineXEnd + 8;
                  const textAnchor = node.isLeft ? "end" : "start";
                  const hitX = node.isLeft ? lineXEnd - 110 : lineXEnd;

                  return (
                    <g
                      key={`node-group-${node.index}`}
                      onClick={() => handleSelectTopic(node.index)}
                      className="cursor-pointer group"
                    >
                      {/* Transparent Hit Area for easy selection */}
                      <rect
                        x={hitX}
                        y={node.y - 14}
                        width="110"
                        height="28"
                        fill="transparent"
                      />

                      {/* Dotted Connection Line */}
                      <line
                        x1={lineXStart}
                        y1={node.y}
                        x2={lineXEnd}
                        y2={node.y}
                        stroke={isActive ? "#E5C158" : "#64748B"}
                        strokeWidth={isActive ? "2" : "1.2"}
                        strokeDasharray="3 3"
                        strokeOpacity={isActive ? "1" : "0.7"}
                      />

                      {/* Small Dot on Strand */}
                      <circle
                        cx={lineXStart}
                        cy={node.y}
                        r={isActive ? "5" : "3.5"}
                        fill={isActive ? "#E5C158" : "#94A3B8"}
                        stroke={isActive ? "#FFF" : "none"}
                        strokeWidth={isActive ? "1" : "0"}
                      />

                      {/* Scientific Topic Title (Replaces numbers 01-11) */}
                      <text
                        x={textX}
                        y={node.y + 4}
                        textAnchor={textAnchor}
                        fill={isActive ? "#E5C158" : "#94A3B8"}
                        fontSize={isActive ? "12" : "11"}
                        fontWeight={isActive ? "800" : "600"}
                        fontFamily="sans-serif"
                        className="transition-colors duration-200 group-hover:fill-white"
                      >
                        {topic.title}
                      </text>
                    </g>
                  );
                })}

                {/* Glowing H2 Sphere (Moving smoothly on Y position over 350ms) */}
                <g
                  style={{
                    transform: `translate(${centerX}px, ${activeY}px)`,
                    transition: "transform 350ms cubic-bezier(0.25, 1, 0.5, 1)",
                  }}
                  filter="url(#glowEffect)"
                >
                  {/* Outer pulsating aura */}
                  <circle cx="0" cy="0" r="28" fill="#E5C158" fillOpacity="0.22" className="animate-pulse" />
                  <circle cx="0" cy="0" r="22" fill="#E5C158" fillOpacity="0.35" />

                  {/* Solid gradient orb */}
                  <circle cx="0" cy="0" r="17" fill="url(#h2OrbGlow)" stroke="#FFF" strokeWidth="1.5" />

                  {/* H2 Label inside orb */}
                  <text
                    x="0"
                    y="4.5"
                    textAnchor="middle"
                    fill="#0A1C3A"
                    fontSize="13"
                    fontWeight="900"
                    fontFamily="sans-serif"
                  >
                    H₂
                  </text>
                </g>
              </svg>
            </div>

            {/* Right Column (55%): Dropdown selector, Subtitle, Gold Heading, Text, Navigation Controls */}
            <div className="flex flex-col justify-between space-y-5 bg-slate-900/60 p-5 sm:p-7 rounded-2xl border border-slate-800 backdrop-blur-md">
              {/* Dropdown Selector for Mobile / Quick Select */}
              <div className="relative">
                <select
                  value={activeIndex}
                  onChange={(e) => handleSelectTopic(Number(e.target.value))}
                  className="w-full appearance-none bg-[#0A1C3A] text-white text-xs sm:text-sm font-bold py-2.5 px-4 pr-10 rounded-xl border border-slate-700 focus:outline-none focus:border-[#E5C158] cursor-pointer"
                >
                  {H2_TOPICS.map((topic, idx) => (
                    <option key={topic.id} value={idx} className="bg-[#0A1C3A] text-white">
                      {topic.number} {topic.title} – {topic.subterm}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#E5C158] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Topic Detail Content */}
              <div className="space-y-2 min-h-[140px] sm:min-h-[160px] flex flex-col justify-center">
                <span className="text-xs sm:text-sm text-slate-300 font-semibold tracking-wide block">
                  {activeTopic.subterm}
                </span>

                <h4 className="text-2xl sm:text-3xl font-black text-[#E5C158] uppercase tracking-tight">
                  {activeTopic.title}
                </h4>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium pt-1">
                  {activeTopic.description}
                </p>
              </div>

              {/* Navigation Controls: Prev, Play/Pause, Counter 1/11, Next */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <div className="inline-flex items-center gap-2 bg-[#0A1C3A] border border-slate-700 rounded-full px-3 py-1.5 shadow-inner">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Vorheriges Thema"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause" : "Play"}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#E5C158] hover:bg-slate-800 transition cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                  </button>

                  <span className="text-xs font-bold text-slate-200 px-2 tracking-wider">
                    {activeTopic.number} / 11
                  </span>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Nächstes Thema"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <span className="text-[11px] text-slate-400 font-medium hidden xs:inline-block">
                  Thema {activeIndex + 1} von 11
                </span>
              </div>
            </div>
          </div>

          {/* Horizontal Topic Buttons/Pills at Bottom of Box */}
          <div className="mt-8 pt-6 border-t border-slate-800/80">
            <div className="flex flex-wrap items-center justify-center gap-2 max-w-full overflow-x-auto pb-1 scrollbar-none">
              {H2_TOPICS.map((topic, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={`pill-${topic.id}`}
                    type="button"
                    onClick={() => handleSelectTopic(idx)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer shrink-0 ${
                      isActive
                        ? "bg-[#E5C158] text-[#0A1C3A] shadow-md scale-105"
                        : "bg-slate-900/90 text-slate-300 border border-slate-800 hover:border-[#E5C158]/50 hover:text-white"
                    }`}
                  >
                    {topic.title}
                  </button>
                );
              })}
            </div>

            {/* Bottom Disclaimer inside dark blue box */}
            <p className="text-[11px] text-slate-400 text-center font-medium mt-4">
              Diese Animation dient ausschließlich der Veranschaulichung.
            </p>
          </div>
        </div>

        {/* Existing Sources / Discover Science Button below dark blue box */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <p className="text-xs text-slate-500 font-medium text-center sm:text-left">
            Basierend auf peer-reviewten experimentellen Studien zu H₂ in der Zellbiologie.
          </p>
          <Link
            to="/wissenschaft"
            className="inline-flex items-center gap-2 bg-[#0A1C3A] hover:bg-[#12284c] text-[#E5C158] font-bold text-xs sm:text-sm px-6 py-3 rounded-full border border-[#E5C158]/40 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 shrink-0"
          >
            Die Wissenschaft hinter H₂ entdecken →
          </Link>
        </div>
      </div>
    </section>
  );
}
