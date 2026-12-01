import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Sparkles, Layers, Info } from "lucide-react";

type LayerType = "aluminium" | "polymer" | "h2" | null;

interface TechnologyGraphicProps {
  productImageSrc?: string;
}

export default function TechnologyGraphic({
  productImageSrc = "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795132125149-eraq7h8f.png",
}: TechnologyGraphicProps) {
  const [isActive, setIsActive] = useState(false);
  const [activeLayer, setActiveLayer] = useState<LayerType>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Stop animation immediately when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsActive(false);
        setActiveLayer(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, []);

  const handleMouseEnter = () => {
    setIsActive(true);
    if (!activeLayer) setActiveLayer("polymer");
  };

  const handleMouseLeave = () => {
    setIsActive(false);
    setActiveLayer(null);
  };

  const handleToggle = () => {
    setIsActive((prev) => {
      const next = !prev;
      if (next && !activeLayer) setActiveLayer("polymer");
      if (!next) setActiveLayer(null);
      return next;
    });
  };

  const layerExplanations = {
    aluminium: {
      title: "1. Aluminiumlegierung (Außenhülle)",
      tag: "ALUMINIUMSCHICHT",
      desc: "Hochfeste Legierung für Stabilität und 100 % Lichtschutz. Schützt das Getränk vor äußeren Einflüssen.",
      icon: Layers,
      color: "text-slate-200",
    },
    polymer: {
      title: "2. Polymer-Schutzschicht (BPANI-Innenbeschichtung)",
      tag: "SCHUTZBARRIERE",
      desc: "Ultradünne, funktionale Innenbeschichtung ohne BPA. Die Schutzschicht verhindert jeden Metallkontakt – H₂ Wasser und Säfte sind somit sicher vor Migrationsstoffen.",
      icon: Shield,
      color: "text-sky-400",
    },
    h2: {
      title: "3. Molekularer Wasserstoff (H₂-Getränk)",
      tag: "H₂-FLÜSSIGKEIT",
      desc: "2,8 mg/L gelöster molekularer Wasserstoff in reinem Quellwasser. Bleibt durch die Barriere vollständig in der Dosis gelöst.",
      icon: Sparkles,
      color: "text-amber-300",
    },
  };

  const currentExplanation = activeLayer ? layerExplanations[activeLayer] : null;

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleToggle}
      className="relative w-full select-none cursor-pointer group"
      aria-label="Interaktive 3D Schutzbarriere Grafik"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center z-10 relative">
        {/* Left Column: Title & Layer Selector */}
        <div className="lg:col-span-5 space-y-4 text-left">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-[11px] font-extrabold uppercase tracking-widest border border-sky-400/30">
              <Sparkles className="w-3.5 h-3.5" />
              INNOVATIVE SCHUTZBARRIERE
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight text-white leading-tight mt-2">
              Dosen-Querschnitt &amp;
              <br />
              <span className="text-sky-400 underline decoration-sky-400 decoration-4 underline-offset-4">
                H₂-Schutzschicht
              </span>
            </h3>
          </div>

          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Fahren Sie mit der Maus über die Grafik, wie sich die H2 Moleküle innerhalb der Polymer-Schutzschicht bewegen. Jeder Button enthält zusätzliche Informationen über den Aufbau unserer Dose. 
          </p>

          {/* Layer Selection Buttons */}
          <div className="space-y-2 pt-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsActive(true);
                setActiveLayer("aluminium");
              }}
              className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between ${
                activeLayer === "aluminium"
                  ? "bg-slate-700/80 border-slate-300 text-white shadow-lg"
                  : "bg-slate-800/40 border-slate-700/80 text-slate-300 hover:bg-slate-800"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-slate-300 text-slate-900 font-extrabold flex items-center justify-center text-xs">
                  1
                </div>
                <span className="text-xs sm:text-sm font-bold">Aluminiumlegierung</span>
              </div>
              <span className="text-[10px] uppercase tracking-wider text-slate-400">Außenschicht</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsActive(true);
                setActiveLayer("polymer");
              }}
              className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between ${
                activeLayer === "polymer" || (isActive && !activeLayer)
                  ? "bg-sky-950/90 border-sky-400 text-sky-200 shadow-lg shadow-sky-500/20"
                  : "bg-slate-800/40 border-slate-700/80 text-slate-300 hover:bg-slate-800"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-sky-400 text-slate-950 font-extrabold flex items-center justify-center text-xs">
                  2
                </div>
                <span className="text-xs sm:text-sm font-bold">Polymer-Schutzschicht (BPANI)</span>
              </div>
              <span className="text-[10px] uppercase tracking-wider text-sky-400 font-extrabold">DIE INNERE SCHUTZSCHICHT</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsActive(true);
                setActiveLayer("h2");
              }}
              className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between ${
                activeLayer === "h2"
                  ? "bg-amber-950/80 border-amber-400 text-amber-200 shadow-lg"
                  : "bg-slate-800/40 border-slate-700/80 text-slate-300 hover:bg-slate-800"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-amber-400 text-slate-950 font-extrabold flex items-center justify-center text-xs">
                  3
                </div>
                <span className="text-xs sm:text-sm font-bold">Angereicherte Wasserstoff entweicht nicht! </span>
              </div>
              <span className="text-[10px] uppercase tracking-wider text-amber-300 font-bold">Bestens geschützt!</span>
            </button>
          </div>
        </div>

        {/* Center/Right Column: Interactive Graphic */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center relative py-4">
          <div className="relative flex items-center justify-center max-w-[380px] w-full">
            {/* Can Image (Left side) */}
            <div className="relative z-10 w-32 sm:w-40 shrink-0 transform -rotate-3 transition duration-500">
              <img
                src={productImageSrc}
                alt="FONTES VITAE H2 Dose"
                className="w-full h-auto drop-shadow-[0_20px_35px_rgba(0,0,0,0.7)]"
              />
            </div>

            {/* Circular Cross-Section Layer Graphic */}
            <div className="relative z-20 -ml-10 w-52 h-52 sm:w-60 sm:h-60 rounded-full border-4 border-slate-400 shadow-2xl overflow-hidden bg-slate-950 shrink-0 transition-transform duration-300">
              {/* Outer Ring: Aluminium */}
              <div
                className={`absolute inset-0 rounded-full border-[12px] transition-all duration-300 flex items-center justify-center ${
                  isActive && activeLayer === "aluminium"
                    ? "border-slate-100 shadow-[0_0_25px_rgba(255,255,255,0.9)] scale-102"
                    : "border-slate-400/90 shadow-inner"
                }`}
              >
                {/* Middle Ring: Polymer Protective Layer */}
                <div
                  className={`absolute inset-1 rounded-full border-4 transition-all duration-300 flex items-center justify-center ${
                    isActive
                      ? "border-[#00d2ff] shadow-[0_0_25px_rgba(0,210,255,0.9)] bg-sky-500/20"
                      : "border-sky-400/70 shadow-[0_0_10px_rgba(56,189,248,0.4)]"
                  }`}
                >
                  {/* Inner Liquid Center with H2 particles */}
                  <div className="w-full h-full rounded-full bg-gradient-to-tr from-slate-950 via-[#061838] to-slate-900 flex items-center justify-center relative overflow-hidden">
                    {/* Glowing center indicator */}
                    <div
                      className={`absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,210,255,0.35)_0%,transparent_75%)] transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-40"
                      }`}
                    />

                    {/* H2 Particles schematic bounce animation */}
                    {/* Particle 1 */}
                    <motion.div
                      animate={
                        isActive
                          ? {
                              x: [-20, -52, -22, -48, -20],
                              y: [-15, -45, -18, -42, -15],
                              scale: [1, 1.25, 0.9, 1.2, 1],
                            }
                          : { x: 0, y: 0, scale: 1 }
                      }
                      transition={
                        isActive
                          ? { repeat: Infinity, duration: 2.2, ease: "easeInOut" }
                          : { duration: 0.1 }
                      }
                      className="absolute top-1/2 left-1/2 -ml-3 -mt-3 w-6 h-6 rounded-full bg-sky-400 text-[#0A1C3A] font-black text-[9px] flex items-center justify-center shadow-[0_0_12px_#00d2ff] border border-white"
                    >
                      H₂
                    </motion.div>

                    {/* Particle 2 */}
                    <motion.div
                      animate={
                        isActive
                          ? {
                              x: [25, 52, 24, 48, 25],
                              y: [15, 38, 12, 35, 15],
                              scale: [1, 1.3, 0.95, 1.2, 1],
                            }
                          : { x: 0, y: 0, scale: 1 }
                      }
                      transition={
                        isActive
                          ? { repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: 0.3 }
                          : { duration: 0.1 }
                      }
                      className="absolute top-1/2 left-1/2 -ml-3 -mt-3 w-6 h-6 rounded-full bg-sky-300 text-[#0A1C3A] font-black text-[9px] flex items-center justify-center shadow-[0_0_12px_#00d2ff] border border-white"
                    >
                      H₂
                    </motion.div>

                    {/* Particle 3 */}
                    <motion.div
                      animate={
                        isActive
                          ? {
                              x: [-15, -42, -12, -46, -15],
                              y: [20, 48, 16, 44, 20],
                              scale: [1, 1.2, 0.9, 1.15, 1],
                            }
                          : { x: 0, y: 0, scale: 1 }
                      }
                      transition={
                        isActive
                          ? { repeat: Infinity, duration: 2.0, ease: "easeInOut", delay: 0.5 }
                          : { duration: 0.1 }
                      }
                      className="absolute top-1/2 left-1/2 -ml-2.5 -mt-2.5 w-5 h-5 rounded-full bg-white text-[#0A1C3A] font-black text-[8px] flex items-center justify-center shadow-[0_0_10px_#ffffff]"
                    >
                      H₂
                    </motion.div>

                    {/* Particle 4 */}
                    <motion.div
                      animate={
                        isActive
                          ? {
                              x: [18, 45, 14, 42, 18],
                              y: [-25, -50, -20, -45, -25],
                              scale: [1, 1.25, 0.9, 1.2, 1],
                            }
                          : { x: 0, y: 0, scale: 1 }
                      }
                      transition={
                        isActive
                          ? { repeat: Infinity, duration: 2.4, ease: "easeInOut", delay: 0.2 }
                          : { duration: 0.1 }
                      }
                      className="absolute top-1/2 left-1/2 -ml-2.5 -mt-2.5 w-5 h-5 rounded-full bg-sky-400 text-[#0A1C3A] font-black text-[8px] flex items-center justify-center shadow-[0_0_10px_#00d2ff]"
                    >
                      H₂
                    </motion.div>

                    {/* Bounce shockwave rings when particles hit polymer layer */}
                    {isActive && (
                      <motion.div
                        animate={{ scale: [0.8, 1.05, 0.8], opacity: [0.3, 0.8, 0.3] }}
                        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                        className="absolute inset-1 rounded-full border-2 border-[#00d2ff] pointer-events-none"
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Explanation Box under graphic */}
          <div className="w-full mt-4 max-w-md">
            <AnimatePresence mode="wait">
              {currentExplanation ? (
                <motion.div
                  key={activeLayer ?? "active"}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="bg-slate-900/90 border border-sky-400/60 rounded-2xl p-4 shadow-xl text-left backdrop-blur-md"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <currentExplanation.icon className={`w-4 h-4 ${currentExplanation.color}`} />
                    <span className={`text-xs font-black uppercase tracking-wider ${currentExplanation.color}`}>
                      {currentExplanation.tag}
                    </span>
                    <span className="ml-auto text-[10px] text-sky-400 font-extrabold uppercase bg-sky-950 px-2 py-0.5 rounded-md border border-sky-500/30">
                      Aktiv
                    </span>
                  </div>
                  <h4 className="text-sm font-extrabold text-white mb-1">{currentExplanation.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    {currentExplanation.desc}
                  </p>
                </motion.div>
              ) : (
                <div className="bg-slate-900/50 border border-slate-700/60 rounded-2xl p-3.5 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                  <Info className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Drüberfahren oder Antippen, um Schutzschicht &amp; H₂-Abpralleffekt zu aktivieren.</span>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
