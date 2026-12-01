import { useLocation } from "react-router-dom";

interface BubbleConfig {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  sway1: number;
  sway2: number;
  opacity: number;
  colorIndex: 0 | 1 | 2;
}

interface BubbleStyle {
  borderClass: string;
  gradient: string;
  boxShadow: string;
}

// Default Site-wide Palette: 0 = Hellgrau (dezent), 1 = Neutralgrau, 2 = Soft Silbergrau (kein Blau)
const WATER_PALETTE: BubbleStyle[] = [
  {
    // Hellgrau (sehr dezent)
    borderClass: "border-slate-300/30",
    gradient:
      "radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.4) 0%, rgba(241, 245, 249, 0.2) 35%, rgba(203, 213, 225, 0.15) 70%, rgba(148, 163, 184, 0.25) 100%)",
    boxShadow:
      "inset -1px -1px 3px rgba(148, 163, 184, 0.15), inset 1px 1px 2px rgba(255, 255, 255, 0.4), 0 2px 6px rgba(148, 163, 184, 0.08)",
  },
  {
    // Neutralgrau
    borderClass: "border-gray-300/35",
    gradient:
      "radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.45) 0%, rgba(229, 231, 235, 0.2) 35%, rgba(156, 163, 175, 0.15) 70%, rgba(107, 114, 128, 0.25) 100%)",
    boxShadow:
      "inset -1px -1px 3px rgba(107, 114, 128, 0.15), inset 1px 1px 2px rgba(255, 255, 255, 0.4), 0 2px 6px rgba(156, 163, 175, 0.08)",
  },
  {
    // Soft Silbergrau
    borderClass: "border-zinc-300/30",
    gradient:
      "radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.4) 0%, rgba(244, 244, 245, 0.2) 35%, rgba(212, 212, 216, 0.15) 70%, rgba(161, 161, 170, 0.2) 100%)",
    boxShadow:
      "inset -1px -1px 3px rgba(161, 161, 170, 0.15), inset 1px 1px 2px rgba(255, 255, 255, 0.4), 0 2px 6px rgba(212, 212, 216, 0.08)",
  },
];

// Subpage "Säfte" Palette: 0 = Goldgelb, 1 = Orange, 2 = Hellrot (ebenfalls mit reduzierter Opazität)
const JUICE_PALETTE: BubbleStyle[] = [
  {
    // Goldgelb
    borderClass: "border-amber-300/40",
    gradient:
      "radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.5) 0%, rgba(254, 240, 138, 0.25) 35%, rgba(245, 158, 11, 0.2) 70%, rgba(180, 83, 9, 0.25) 100%)",
    boxShadow:
      "inset -1px -1px 3px rgba(180, 83, 9, 0.2), inset 1px 1px 2px rgba(255, 255, 255, 0.5), 0 2px 6px rgba(245, 158, 11, 0.1)",
  },
  {
    // Orange
    borderClass: "border-orange-300/40",
    gradient:
      "radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.5) 0%, rgba(253, 186, 116, 0.25) 35%, rgba(249, 115, 22, 0.2) 70%, rgba(194, 65, 12, 0.25) 100%)",
    boxShadow:
      "inset -1px -1px 3px rgba(194, 65, 12, 0.2), inset 1px 1px 2px rgba(255, 255, 255, 0.5), 0 2px 6px rgba(249, 115, 22, 0.1)",
  },
  {
    // Hellrot
    borderClass: "border-red-300/40",
    gradient:
      "radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.5) 0%, rgba(254, 202, 202, 0.25) 35%, rgba(248, 113, 113, 0.2) 70%, rgba(185, 28, 28, 0.25) 100%)",
    boxShadow:
      "inset -1px -1px 3px rgba(185, 28, 28, 0.2), inset 1px 1px 2px rgba(255, 255, 255, 0.5), 0 2px 6px rgba(248, 113, 113, 0.1)",
  },
];

// Dezent versetzte, rein senkrecht aufsteigende Blasen an den seitlichen Rändern (leicht erhöhte Größe)
const BUBBLE_CONFIGS: BubbleConfig[] = [
  // Linker Randbereich - vereinzelt & asynchron versetzt
  { id: 1, left: "2.2%", size: 16, duration: 14.5, delay: -2.4, sway1: 0, sway2: 0, opacity: 0.30, colorIndex: 0 },
  { id: 2, left: "7.8%", size: 22, duration: 18.0, delay: -9.1, sway1: 0, sway2: 0, opacity: 0.25, colorIndex: 1 },
  { id: 3, left: "13.4%", size: 15, duration: 13.0, delay: -5.6, sway1: 0, sway2: 0, opacity: 0.35, colorIndex: 2 },
  { id: 4, left: "4.5%", size: 26, duration: 21.0, delay: -15.2, sway1: 0, sway2: 0, opacity: 0.22, colorIndex: 0 },
  { id: 5, left: "10.2%", size: 18, duration: 16.2, delay: -8.0, sway1: 0, sway2: 0, opacity: 0.28, colorIndex: 1 },
  { id: 6, left: "15.8%", size: 21, duration: 19.5, delay: -12.8, sway1: 0, sway2: 0, opacity: 0.20, colorIndex: 2 },
  { id: 7, left: "1.2%", size: 24, duration: 17.4, delay: -4.1, sway1: 0, sway2: 0, opacity: 0.25, colorIndex: 0 },
  { id: 8, left: "6.0%", size: 16, duration: 15.0, delay: -10.5, sway1: 0, sway2: 0, opacity: 0.30, colorIndex: 1 },

  // Rechter Randbereich - vereinzelt & asynchron versetzt
  { id: 9, left: "84.2%", size: 20, duration: 15.8, delay: -6.3, sway1: 0, sway2: 0, opacity: 0.28, colorIndex: 1 },
  { id: 10, left: "89.6%", size: 15, duration: 12.6, delay: -1.8, sway1: 0, sway2: 0, opacity: 0.35, colorIndex: 2 },
  { id: 11, left: "95.4%", size: 25, duration: 19.0, delay: -14.0, sway1: 0, sway2: 0, opacity: 0.22, colorIndex: 0 },
  { id: 12, left: "86.8%", size: 22, duration: 17.2, delay: -8.9, sway1: 0, sway2: 0, opacity: 0.25, colorIndex: 1 },
  { id: 13, left: "92.1%", size: 16, duration: 14.0, delay: -11.4, sway1: 0, sway2: 0, opacity: 0.30, colorIndex: 2 },
  { id: 14, left: "97.8%", size: 24, duration: 20.5, delay: -16.7, sway1: 0, sway2: 0, opacity: 0.20, colorIndex: 0 },
  { id: 15, left: "88.3%", size: 18, duration: 16.0, delay: -4.7, sway1: 0, sway2: 0, opacity: 0.26, colorIndex: 1 },
  { id: 16, left: "93.9%", size: 27, duration: 22.0, delay: -18.3, sway1: 0, sway2: 0, opacity: 0.24, colorIndex: 2 },
];

export default function WaterDropsBackground() {
  const location = useLocation();
  const isSaeftePage =
    location.pathname === "/saefte" || location.pathname.startsWith("/saefte");

  const palette = isSaeftePage ? JUICE_PALETTE : WATER_PALETTE;

  return (
    <div
      aria-hidden="true"
      className="fixed top-[72px] sm:top-[80px] lg:top-[88px] bottom-0 inset-x-0 pointer-events-none z-0 overflow-hidden"
    >
      {BUBBLE_CONFIGS.map((b) => {
        const styleConfig = palette[b.colorIndex];

        return (
          <div
            key={b.id}
            className={`absolute rounded-full border backdrop-blur-[0.5px] animate-rising-bubble ${styleConfig.borderClass}`}
            style={
              {
                width: `${b.size}px`,
                height: `${b.size}px`,
                left: b.left,
                bottom: "-25px",
                background: styleConfig.gradient,
                boxShadow: styleConfig.boxShadow,
                animationDuration: `${b.duration}s`,
                animationDelay: `${b.delay}s`,
                "--sway-1": `${b.sway1}px`,
                "--sway-2": `${b.sway2}px`,
                "--bubble-max-opacity": b.opacity,
              } as React.CSSProperties
            }
          >
            {/* Primary specular highlight spot (Lichtreflexion oben links - dezent & transparent) */}
            <span
              aria-hidden="true"
              className="absolute top-[12%] left-[16%] w-[32%] h-[32%] bg-white/40 rounded-full blur-[0.2px] pointer-events-none transform -rotate-45"
            />
            {/* Secondary rim highlight spot (Lichtreflexion unten rechts - dezent & transparent) */}
            <span
              aria-hidden="true"
              className="absolute bottom-[14%] right-[16%] w-[20%] h-[20%] bg-white/20 rounded-full blur-[0.2px] pointer-events-none"
            />
          </div>
        );
      })}
    </div>
  );
}
