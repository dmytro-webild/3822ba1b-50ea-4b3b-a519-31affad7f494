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

// Default Site-wide Palette: 0 = Hellgrau (translucent), 1 = Neutralgrau, 2 = Soft Silbergrau (kein Blau)
const WATER_PALETTE: BubbleStyle[] = [
  {
    // Hellgrau (durchscheinend & klar umrandet)
    borderClass: "border-gray-300/60",
    gradient:
      "radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.65) 0%, rgba(243, 244, 246, 0.25) 30%, rgba(209, 213, 219, 0.15) 65%, rgba(156, 163, 175, 0.25) 100%)",
    boxShadow:
      "inset -1px -1px 3px rgba(107, 114, 128, 0.2), inset 1px 1px 2px rgba(255, 255, 255, 0.6), 0 2px 6px rgba(0, 0, 0, 0.05)",
  },
  {
    // Neutralgrau
    borderClass: "border-zinc-300/60",
    gradient:
      "radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.6) 0%, rgba(244, 244, 245, 0.2) 30%, rgba(212, 212, 216, 0.15) 65%, rgba(161, 161, 170, 0.25) 100%)",
    boxShadow:
      "inset -1px -1px 3px rgba(161, 161, 170, 0.2), inset 1px 1px 2px rgba(255, 255, 255, 0.6), 0 2px 6px rgba(0, 0, 0, 0.05)",
  },
  {
    // Soft Silbergrau
    borderClass: "border-neutral-300/60",
    gradient:
      "radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.7) 0%, rgba(250, 250, 250, 0.2) 30%, rgba(212, 212, 212, 0.15) 65%, rgba(115, 115, 115, 0.25) 100%)",
    boxShadow:
      "inset -1px -1px 3px rgba(115, 115, 115, 0.2), inset 1px 1px 2px rgba(255, 255, 255, 0.65), 0 2px 6px rgba(0, 0, 0, 0.05)",
  },
];

// Subpage "Säfte" Palette: 0 = Goldgelb, 1 = Orange, 2 = Hellrot (durchscheinend & transparent)
const JUICE_PALETTE: BubbleStyle[] = [
  {
    // Goldgelb
    borderClass: "border-amber-300/60",
    gradient:
      "radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.65) 0%, rgba(254, 240, 138, 0.3) 30%, rgba(245, 158, 11, 0.15) 65%, rgba(180, 83, 9, 0.25) 100%)",
    boxShadow:
      "inset -1px -1px 3px rgba(180, 83, 9, 0.25), inset 1px 1px 2px rgba(255, 255, 255, 0.6), 0 2px 6px rgba(245, 158, 11, 0.08)",
  },
  {
    // Orange
    borderClass: "border-orange-300/60",
    gradient:
      "radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.65) 0%, rgba(253, 186, 116, 0.3) 30%, rgba(249, 115, 22, 0.15) 65%, rgba(194, 65, 12, 0.25) 100%)",
    boxShadow:
      "inset -1px -1px 3px rgba(194, 65, 12, 0.25), inset 1px 1px 2px rgba(255, 255, 255, 0.6), 0 2px 6px rgba(249, 115, 22, 0.08)",
  },
  {
    // Hellrot
    borderClass: "border-red-300/60",
    gradient:
      "radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.65) 0%, rgba(254, 202, 202, 0.3) 30%, rgba(248, 113, 113, 0.15) 65%, rgba(185, 28, 28, 0.25) 100%)",
    boxShadow:
      "inset -1px -1px 3px rgba(185, 28, 28, 0.25), inset 1px 1px 2px rgba(255, 255, 255, 0.6), 0 2px 6px rgba(248, 113, 113, 0.08)",
  },
];

// Dezent versetzte, rein senkrecht aufsteigende Blasen an den seitlichen Rändern (transparent & erkennbar)
const BUBBLE_CONFIGS: BubbleConfig[] = [
  // Linker Randbereich - vereinzelt & asynchron versetzt
  { id: 1, left: "2.2%", size: 18, duration: 14.5, delay: -2.4, sway1: 0, sway2: 0, opacity: 0.52, colorIndex: 0 },
  { id: 2, left: "7.8%", size: 24, duration: 18.0, delay: -9.1, sway1: 0, sway2: 0, opacity: 0.45, colorIndex: 1 },
  { id: 3, left: "13.4%", size: 16, duration: 13.0, delay: -5.6, sway1: 0, sway2: 0, opacity: 0.55, colorIndex: 2 },
  { id: 4, left: "4.5%", size: 28, duration: 21.0, delay: -15.2, sway1: 0, sway2: 0, opacity: 0.42, colorIndex: 0 },
  { id: 5, left: "10.2%", size: 20, duration: 16.2, delay: -8.0, sway1: 0, sway2: 0, opacity: 0.50, colorIndex: 1 },
  { id: 6, left: "15.8%", size: 22, duration: 19.5, delay: -12.8, sway1: 0, sway2: 0, opacity: 0.44, colorIndex: 2 },
  { id: 7, left: "1.2%", size: 26, duration: 17.4, delay: -4.1, sway1: 0, sway2: 0, opacity: 0.48, colorIndex: 0 },
  { id: 8, left: "6.0%", size: 18, duration: 15.0, delay: -10.5, sway1: 0, sway2: 0, opacity: 0.52, colorIndex: 1 },

  // Rechter Randbereich - vereinzelt & asynchron versetzt
  { id: 9, left: "84.2%", size: 22, duration: 15.8, delay: -6.3, sway1: 0, sway2: 0, opacity: 0.48, colorIndex: 1 },
  { id: 10, left: "89.6%", size: 16, duration: 12.6, delay: -1.8, sway1: 0, sway2: 0, opacity: 0.55, colorIndex: 2 },
  { id: 11, left: "95.4%", size: 26, duration: 19.0, delay: -14.0, sway1: 0, sway2: 0, opacity: 0.42, colorIndex: 0 },
  { id: 12, left: "86.8%", size: 24, duration: 17.2, delay: -8.9, sway1: 0, sway2: 0, opacity: 0.46, colorIndex: 1 },
  { id: 13, left: "92.1%", size: 18, duration: 14.0, delay: -11.4, sway1: 0, sway2: 0, opacity: 0.52, colorIndex: 2 },
  { id: 14, left: "97.8%", size: 26, duration: 20.5, delay: -16.7, sway1: 0, sway2: 0, opacity: 0.40, colorIndex: 0 },
  { id: 15, left: "88.3%", size: 20, duration: 16.0, delay: -4.7, sway1: 0, sway2: 0, opacity: 0.50, colorIndex: 1 },
  { id: 16, left: "93.9%", size: 28, duration: 22.0, delay: -18.3, sway1: 0, sway2: 0, opacity: 0.44, colorIndex: 2 },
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
            {/* Primary specular highlight spot (Lichtreflexion oben links - transparent & klar erkennbar) */}
            <span
              aria-hidden="true"
              className="absolute top-[12%] left-[16%] w-[32%] h-[32%] bg-white/60 rounded-full blur-[0.2px] pointer-events-none transform -rotate-45"
            />
            {/* Secondary rim highlight spot (Lichtreflexion unten rechts - transparent) */}
            <span
              aria-hidden="true"
              className="absolute bottom-[14%] right-[16%] w-[20%] h-[20%] bg-white/30 rounded-full blur-[0.2px] pointer-events-none"
            />
          </div>
        );
      })}
    </div>
  );
}
