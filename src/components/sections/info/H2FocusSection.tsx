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
  const svgWidth = 480;
  const svgHeight = 450;
  const centerX = 240;
  const radius = 46;
  const startY = 35;
  const endY = 415;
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

  // Intermediate base pair rungs between the 11 main node positions for realistic double helix structure
  const intermediateRungs: { y: number; x1: number; x2: number }[] = [];
  for (let i = 0; i < totalNodes - 1; i++) {
    const yA = startY + i * stepY;
    const yB = startY + (i + 1) * stepY;
    [0.33, 0.67].forEach((frac) => {
      const y = yA + frac * (yB - yA);
      const progress = (y - startY) / stepY;
      const angle = progress * Math.PI * 0.45;
      const x1 = centerX - radius * Math.cos(angle);
      const x2 = centerX + radius * Math.cos(angle);
      intermediateRungs.push({ y, x1, x2 });
    });
  }

  // Build SVG path for smooth DNA double helix strands
  const strand1Points: string[] = [];
  const strand2Points: string[] = [];
  const fineStep = 2;
  for (let y = startY - 12; y <= endY + 12; y += fineStep) {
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
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-12">
        {/* SECTION: Molekularer Wasserstoff */}
        <div className="space-y-6 sm:space-y-8">
          {/* Header */}
          <div className="text-center space-y-2.5 max-w-3xl mx-auto">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300 shadow-xs">
              Molekularer Wasserstoff
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C3A] tracking-tight leading-tight">
              Das kleinste Molekül im Fokus der modernen Wissenschaft.
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
              Ein faszinierendes Molekül. Besondere physikalische Eigenschaften. Ein international erforschtes wissenschaftliches Potenzial.
            </p>
          </div>

          {/* Compact Two-Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {/* LEFT SIDE */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-300 shadow-md flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-[#0A1C3A] mb-4">
                  Was ist H₂-Wasser?
                </h3>
                <div className="space-y-4 text-slate-700 text-base leading-relaxed font-medium">
                  <p>
                    Wasserstoff ist das häufigste Element im Universum. In molekularer Form verbinden sich zwei Wasserstoffatome zu H₂. Anders als der chemisch gebundene Wasserstoff in H₂O liegt H₂ in unserem Wasser zusätzlich als gelöstes Gas vor. Das Wasser selbst bleibt H₂O.
                  </p>
                  <p>
                    Die H–H-Bindung hat eine Bindungsenergie von rund 436 kJ/mol. H₂ ist deshalb unter physiologischen Bedingungen vergleichsweise reaktionsträge; seine geringe Größe ermöglicht eine schnelle Diffusion.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="bg-gradient-to-b from-sky-50/70 to-blue-50/40 p-6 sm:p-8 rounded-3xl border border-slate-300 shadow-md flex flex-col items-center justify-between space-y-4 text-center">
              <div className="w-full flex justify-center items-center py-2">
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797414446072-8y42yayf.png"
                  alt="H / H₂ / H₂O Molekülvergleich"
                  className="max-h-44 sm:max-h-52 object-contain w-auto rounded-xl"
                />
              </div>

              <div className="space-y-1.5 w-full bg-white/90 backdrop-blur-xs p-4 rounded-2xl border border-slate-200 shadow-xs">
                <div className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight">
                  0,289 nm
                </div>
                <p className="text-slate-700 text-base font-medium leading-normal max-w-md mx-auto">
                  Kinetischer Durchmesser von H₂ – etwa 240.000 Moleküle nebeneinander entsprechen rechnerisch einer Haarbreite von 70.000 nm.
                </p>
                <p className="text-xs text-slate-500 italic pt-1">
                  Schematische Darstellung, nicht maßstabsgetreu.
                </p>
              </div>
            </div>
          </div>

          {/* 4 Compact Information Cards in a 2x2 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: PHYSIKALISCHE EIGENSCHAFTEN */}
            <div className="bg-white p-6 rounded-3xl border border-slate-300 shadow-md space-y-3 flex flex-col justify-between">
              <div>
                <h4 className="text-base sm:text-lg font-black uppercase text-[#0A1C3A] tracking-wide flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block shrink-0" />
                  PHYSIKALISCHE EIGENSCHAFTEN
                </h4>
                <p className="text-slate-700 text-base leading-relaxed font-medium mt-2">
                  Molekularer Wasserstoff ist ein farbloses, geruchloses und elektrisch neutrales Gas. Mit einer molaren Masse von rund 2,016 g/mol ist H₂ das leichteste Molekül. Seine geringe Wasserlöslichkeit und hohe Beweglichkeit stellen besondere Anforderungen an Anreicherung und Verpackung.
                </p>
              </div>
            </div>

            {/* Card 2: DIFFUSION */}
            <div className="bg-white p-6 rounded-3xl border border-slate-300 shadow-md space-y-3 flex flex-col justify-between">
              <div>
                <h4 className="text-base sm:text-lg font-black uppercase text-[#0A1C3A] tracking-wide flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block shrink-0" />
                  DIFFUSION
                </h4>
                <p className="text-slate-700 text-base leading-relaxed font-medium mt-2">
                  Aufgrund seiner geringen Größe und unpolaren Struktur kann H₂ biologische Membranen durch passive Diffusion passieren. Es benötigt dafür keinen spezifischen Membrantransporter. Die Verteilung erfolgt entlang von Konzentrationsgefällen.
                </p>
              </div>
            </div>

            {/* Card 3: DARMMIKROBIOTA */}
            <div className="bg-white p-6 rounded-3xl border border-slate-300 shadow-md space-y-3 flex flex-col justify-between">
              <div>
                <h4 className="text-base sm:text-lg font-black uppercase text-[#0A1C3A] tracking-wide flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block shrink-0" />
                  DARMMIKROBIOTA
                </h4>
                <p className="text-slate-700 text-base leading-relaxed font-medium mt-2">
                  Molekularer Wasserstoff entsteht auch auf natürliche Weise im menschlichen Darm. Bestimmte Mikroorganismen bilden H₂ bei der Fermentation unverdaulicher Kohlenhydrate. Ein Teil wird von anderen Mikroorganismen verbraucht oder über die Atemluft ausgeschieden.
                </p>
              </div>
            </div>

            {/* Card 4: MODERNE FORSCHUNG */}
            <div className="bg-white p-6 rounded-3xl border border-slate-300 shadow-md space-y-3 flex flex-col justify-between">
              <div>
                <h4 className="text-base sm:text-lg font-black uppercase text-[#0A1C3A] tracking-wide flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block shrink-0" />
                  MODERNE FORSCHUNG
                </h4>
                <p className="text-slate-700 text-base leading-relaxed font-medium mt-2">
                  2007 veröffentlichten Ohsawa und Kollegen in Nature Medicine eine grundlegende Arbeit zu H₂ und oxidativen Schäden. Seither beschäftigt sich die Forschung unter anderem mit Redox-Signalwegen, mitochondrialen Prozessen und der Regulation der Genexpression. Experimentelle Ergebnisse sind von klinisch nachgewiesenen Wirkungen zu unterscheiden.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 mt-2">
                <a
                  href="https://doi.org/10.1038/nm1577"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0A1C3A] hover:text-sky-600 transition group"
                >
                  <span>Publikation ansehen</span>
                  <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                </a>
              </div>
            </div>
          </div>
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

          {/* Desktop 2-Column Grid (48% left | 52% right) / Mobile Stacked */}
          <div className="grid grid-cols-1 md:grid-cols-[48%_52%] gap-6 lg:gap-8 items-center relative z-10">
            {/* Left Column (48%): Interactive 3D SVG DNA Helix with H2 sphere & 11 topic points */}
            <div className="flex flex-col items-center justify-center relative min-h-[400px] sm:min-h-[460px] select-none">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full max-w-[360px] sm:max-w-[440px] h-auto overflow-visible"
              >
                <defs>
                  {/* Golden gradient for DNA double helix strands */}
                  <linearGradient id="dnaGoldStrand" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF4BC" />
                    <stop offset="35%" stopColor="#F5D77F" />
                    <stop offset="70%" stopColor="#E5C158" />
                    <stop offset="100%" stopColor="#9E7618" />
                  </linearGradient>

                  {/* Active glowing base pair gradient */}
                  <linearGradient id="dnaGoldActive" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FFF9E0" />
                    <stop offset="25%" stopColor="#FFF2B2" />
                    <stop offset="50%" stopColor="#FFE875" />
                    <stop offset="75%" stopColor="#F5D77F" />
                    <stop offset="100%" stopColor="#FFF9E0" />
                  </linearGradient>

                  {/* Inactive base pair cyan/blue metallic gradient */}
                  <linearGradient id="basePairInactive" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1B4965" />
                    <stop offset="30%" stopColor="#2C7DA0" />
                    <stop offset="50%" stopColor="#468FA6" />
                    <stop offset="70%" stopColor="#2C7DA0" />
                    <stop offset="100%" stopColor="#1B4965" />
                  </linearGradient>

                  {/* Radial gradient for glowing 3D H2 Orb */}
                  <radialGradient id="h2OrbGlow" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="25%" stopColor="#FFF2B2" />
                    <stop offset="60%" stopColor="#F5D77F" />
                    <stop offset="85%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#7A590A" />
                  </radialGradient>

                  {/* Glow filter */}
                  <filter id="glowEffect" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Intense gold glow filter for active base pair */}
                  <filter id="intenseGoldGlow" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Intermediate Base Pair Rungs across the double helix */}
                {intermediateRungs.map((rung, idx) => (
                  <line
                    key={`inter-rung-${idx}`}
                    x1={rung.x1}
                    y1={rung.y}
                    x2={rung.x2}
                    y2={rung.y}
                    stroke="url(#basePairInactive)"
                    strokeWidth="2.5"
                    strokeOpacity="0.6"
                    strokeLinecap="round"
                  />
                ))}

                {/* 11 Horizontal Base Pair Rungs connecting the strands at each topic position */}
                {nodePositions.map((node) => {
                  const isActive = node.index === activeIndex;
                  return (
                    <g key={`base-pair-group-${node.index}`}>
                      {/* Active Intense Glow background line */}
                      <line
                        x1={node.x1}
                        y1={node.y}
                        x2={node.x2}
                        y2={node.y}
                        stroke="#FFE875"
                        strokeWidth={isActive ? "10" : "0"}
                        strokeOpacity={isActive ? "0.85" : "0"}
                        filter="url(#intenseGoldGlow)"
                        style={{ transition: "all 300ms ease-in-out" }}
                      />
                      {/* Visible Base Pair Line */}
                      <line
                        x1={node.x1}
                        y1={node.y}
                        x2={node.x2}
                        y2={node.y}
                        stroke={isActive ? "url(#dnaGoldActive)" : "url(#basePairInactive)"}
                        strokeWidth={isActive ? "5" : "3.5"}
                        strokeOpacity={isActive ? "1" : "0.85"}
                        strokeLinecap="round"
                        style={{ transition: "all 300ms ease-in-out" }}
                      />
                      {/* Central junction dot */}
                      <circle
                        cx={centerX}
                        cy={node.y}
                        r={isActive ? "4" : "2.5"}
                        fill={isActive ? "#FFFFFF" : "#468FA6"}
                        style={{ transition: "all 300ms ease-in-out" }}
                      />
                    </g>
                  );
                })}

                {/* DNA Double Helix Strands */}
                <path d={dStrand1} fill="none" stroke="url(#dnaGoldStrand)" strokeWidth="5.5" strokeLinecap="round" />
                <path d={dStrand2} fill="none" stroke="url(#dnaGoldStrand)" strokeWidth="5.5" strokeLinecap="round" />

                {/* 11 Clickable Topic Markers + Dotted Connecting Lines + Topic Titles */}
                {nodePositions.map((node) => {
                  const isActive = node.index === activeIndex;
                  const topic = H2_TOPICS[node.index];
                  const minStrandX = Math.min(node.x1, node.x2);
                  const maxStrandX = Math.max(node.x1, node.x2);
                  const lineXStart = node.isLeft ? minStrandX : maxStrandX;
                  const lineXEnd = node.isLeft ? 130 : svgWidth - 130;

                  const textX = node.isLeft ? lineXEnd - 10 : lineXEnd + 10;
                  const textAnchor = node.isLeft ? "end" : "start";
                  const hitX = node.isLeft ? 10 : lineXEnd - 10;

                  return (
                    <g
                      key={`node-group-${node.index}`}
                      onClick={() => handleSelectTopic(node.index)}
                      className="cursor-pointer group"
                    >
                      {/* Transparent Hit Area for easy selection */}
                      <rect
                        x={hitX}
                        y={node.y - 15}
                        width="135"
                        height="30"
                        fill="transparent"
                      />

                      {/* Connection Line */}
                      <line
                        x1={lineXStart}
                        y1={node.y}
                        x2={lineXEnd}
                        y2={node.y}
                        stroke={isActive ? "#FFE875" : "#64748B"}
                        strokeWidth={isActive ? "2" : "1.2"}
                        strokeDasharray={isActive ? "none" : "3 3"}
                        strokeOpacity={isActive ? "1" : "0.7"}
                        style={{ transition: "all 300ms ease-in-out" }}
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

                {/* Glowing H2 Sphere (Moving smoothly on Y position over 300ms) */}
                <g
                  style={{
                    transform: `translate(${centerX}px, ${activeY}px)`,
                    transition: "transform 300ms cubic-bezier(0.25, 1, 0.5, 1)",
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
