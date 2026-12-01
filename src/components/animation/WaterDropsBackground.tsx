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

// Default Site-wide Palette: 0 = Hellblau, 1 = Blaugrau, 2 = Hellgrau
const WATER_PALETTE: BubbleStyle[] = [
  {
    // Hellblau
    borderClass: "border-sky-400/80",
    gradient:
      "radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.96) 0%, rgba(186, 230, 253, 0.45) 30%, rgba(56, 189, 248, 0.6) 70%, rgba(2, 132, 199, 0.85) 100%)",
    boxShadow:
      "inset -2px -2px 6px rgba(2, 132, 199, 0.45), inset 2px 2px 4px rgba(255, 255, 255, 0.96), 0 4px 12px rgba(56, 189, 248, 0.25)",
  },
  {
    // Blaugrau
    borderClass: "border-slate-400/80",
    gradient:
      "radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.95) 0%, rgba(203, 213, 225, 0.45) 30%, rgba(100, 116, 139, 0.6) 70%, rgba(51, 65, 85, 0.8) 100%)",
    boxShadow:
      "inset -2px -2px 6px rgba(51, 65, 85, 0.45), inset 2px 2px 4px rgba(255, 255, 255, 0.95), 0 4px 12px rgba(100, 116, 139, 0.22)",
  },
  {
    // Hellgrau
    borderClass: "border-slate-300/90",
    gradient:
      "radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.98) 0%, rgba(241, 245, 249, 0.5) 30%, rgba(148, 163, 184, 0.55) 70%, rgba(71, 85, 105, 0.75) 100%)",
    boxShadow:
      "inset -2px -2px 6px rgba(71, 85, 105, 0.4), inset 2px 2px 4px rgba(255, 255, 255, 0.98), 0 4px 10px rgba(148, 163, 184, 0.2)",
  },
];

// Subpage "Säfte" Palette: 0 = Goldgelb, 1 = Orange, 2 = Hellrot
const JUICE_PALETTE: BubbleStyle[] = [
  {
    // Goldgelb
    borderClass: "border-amber-400/90",
    gradient:
      "radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.98) 0%, rgba(254, 240, 138, 0.5) 30%, rgba(245, 158, 11, 0.65) 70%, rgba(180, 83, 9, 0.85) 100%)",
    boxShadow:
      "inset -2px -2px 6px rgba(180, 83, 9, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.98), 0 4px 12px rgba(245, 158, 11, 0.3)",
  },
  {
    // Orange
    borderClass: "border-orange-400/90",
    gradient:
      "radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.95) 0%, rgba(253, 186, 116, 0.5) 30%, rgba(249, 115, 22, 0.65) 70%, rgba(194, 65, 12, 0.85) 100%)",
    boxShadow:
      "inset -2px -2px 6px rgba(194, 65, 12, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.95), 0 4px 12px rgba(249, 115, 22, 0.3)",
  },
  {
    // Hellrot
    borderClass: "border-red-400/90",
    gradient:
      "radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.95) 0%, rgba(254, 202, 202, 0.5) 30%, rgba(248, 113, 113, 0.65) 70%, rgba(185, 28, 28, 0.85) 100%)",
    boxShadow:
      "inset -2px -2px 6px rgba(185, 28, 28, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.95), 0 4px 12px rgba(248, 113, 113, 0.3)",
  },
];

// Rich, subtle bubble configurations positioned exclusively in the left and right side margins
const BUBBLE_CONFIGS: BubbleConfig[] = [
  // Left Side Margin Bubbles (1.5% - 16.0%)
  { id: 1, left: "1.5%", size: 8, duration: 11.5, delay: -1.2, sway1: 6, sway2: -8, opacity: 0.75, colorIndex: 0 },
  { id: 2, left: "3.5%", size: 14, duration: 15.0, delay: -6.4, sway1: -8, sway2: 10, opacity: 0.80, colorIndex: 1 },
  { id: 3, left: "5.5%", size: 10, duration: 13.2, delay: -3.8, sway1: 7, sway2: -6, opacity: 0.70, colorIndex: 2 },
  { id: 4, left: "7.5%", size: 18, duration: 18.5, delay: -11.0, sway1: -10, sway2: 8, opacity: 0.75, colorIndex: 0 },
  { id: 5, left: "9.5%", size: 12, duration: 14.0, delay: -7.5, sway1: 8, sway2: -10, opacity: 0.85, colorIndex: 1 },
  { id: 6, left: "11.5%", size: 7, duration: 10.5, delay: -2.1, sway1: -6, sway2: 7, opacity: 0.70, colorIndex: 2 },
  { id: 7, left: "13.5%", size: 16, duration: 17.0, delay: -9.6, sway1: 9, sway2: -9, opacity: 0.80, colorIndex: 0 },
  { id: 8, left: "15.0%", size: 9, duration: 12.0, delay: -4.5, sway1: -7, sway2: 8, opacity: 0.75, colorIndex: 1 },
  { id: 9, left: "2.0%", size: 13, duration: 14.5, delay: -8.2, sway1: 8, sway2: -7, opacity: 0.80, colorIndex: 2 },
  { id: 10, left: "4.5%", size: 9, duration: 11.0, delay: -3.0, sway1: -6, sway2: 9, opacity: 0.70, colorIndex: 0 },
  { id: 11, left: "6.5%", size: 15, duration: 16.5, delay: -12.4, sway1: 9, sway2: -8, opacity: 0.85, colorIndex: 1 },
  { id: 12, left: "8.5%", size: 11, duration: 13.8, delay: -5.9, sway1: -8, sway2: 6, opacity: 0.75, colorIndex: 2 },
  { id: 13, left: "10.5%", size: 20, duration: 20.0, delay: -15.1, sway1: 10, sway2: -10, opacity: 0.75, colorIndex: 0 },
  { id: 14, left: "12.5%", size: 8, duration: 11.2, delay: -1.8, sway1: -5, sway2: 7, opacity: 0.70, colorIndex: 1 },
  { id: 15, left: "14.5%", size: 14, duration: 15.8, delay: -10.3, sway1: 7, sway2: -9, opacity: 0.80, colorIndex: 2 },
  { id: 16, left: "16.0%", size: 10, duration: 12.5, delay: -6.0, sway1: -6, sway2: 8, opacity: 0.75, colorIndex: 0 },

  // Right Side Margin Bubbles (84.0% - 98.5%)
  { id: 17, left: "84.0%", size: 10, duration: 12.8, delay: -4.2, sway1: 6, sway2: -7, opacity: 0.75, colorIndex: 1 },
  { id: 18, left: "85.5%", size: 16, duration: 17.2, delay: -11.4, sway1: -9, sway2: 8, opacity: 0.80, colorIndex: 2 },
  { id: 19, left: "87.0%", size: 8, duration: 11.0, delay: -2.8, sway1: 5, sway2: -6, opacity: 0.70, colorIndex: 0 },
  { id: 20, left: "88.5%", size: 14, duration: 15.2, delay: -8.7, sway1: -8, sway2: 10, opacity: 0.85, colorIndex: 1 },
  { id: 21, left: "90.0%", size: 12, duration: 13.5, delay: -5.1, sway1: 7, sway2: -8, opacity: 0.75, colorIndex: 2 },
  { id: 22, left: "91.5%", size: 18, duration: 19.0, delay: -14.0, sway1: -10, sway2: 9, opacity: 0.80, colorIndex: 0 },
  { id: 23, left: "93.0%", size: 7, duration: 10.2, delay: -1.5, sway1: 6, sway2: -5, opacity: 0.70, colorIndex: 1 },
  { id: 24, left: "94.5%", size: 15, duration: 16.0, delay: -9.9, sway1: -8, sway2: 8, opacity: 0.85, colorIndex: 2 },
  { id: 25, left: "96.0%", size: 9, duration: 12.2, delay: -3.5, sway1: 7, sway2: -7, opacity: 0.75, colorIndex: 0 },
  { id: 26, left: "97.5%", size: 13, duration: 14.8, delay: -7.8, sway1: -7, sway2: 9, opacity: 0.80, colorIndex: 1 },
  { id: 27, left: "86.5%", size: 11, duration: 13.0, delay: -6.2, sway1: 8, sway2: -8, opacity: 0.75, colorIndex: 2 },
  { id: 28, left: "89.5%", size: 19, duration: 19.5, delay: -13.6, sway1: -10, sway2: 10, opacity: 0.80, colorIndex: 0 },
  { id: 29, left: "92.5%", size: 8, duration: 11.8, delay: -4.0, sway1: 6, sway2: -6, opacity: 0.70, colorIndex: 1 },
  { id: 30, left: "95.0%", size: 14, duration: 15.5, delay: -10.8, sway1: -8, sway2: 8, opacity: 0.85, colorIndex: 2 },
  { id: 31, left: "97.0%", size: 10, duration: 12.4, delay: -2.5, sway1: 5, sway2: -7, opacity: 0.75, colorIndex: 0 },
  { id: 32, left: "98.5%", size: 16, duration: 17.8, delay: -12.1, sway1: -9, sway2: 9, opacity: 0.80, colorIndex: 1 },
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
            {/* Primary specular highlight spot (Lichtreflexion oben links) */}
            <span
              aria-hidden="true"
              className="absolute top-[12%] left-[16%] w-[32%] h-[32%] bg-white/95 rounded-full blur-[0.2px] pointer-events-none transform -rotate-45"
            />
            {/* Secondary rim highlight spot (Lichtreflexion unten rechts) */}
            <span
              aria-hidden="true"
              className="absolute bottom-[14%] right-[16%] w-[20%] h-[20%] bg-white/45 rounded-full blur-[0.2px] pointer-events-none"
            />
          </div>
        );
      })}
    </div>
  );
}
