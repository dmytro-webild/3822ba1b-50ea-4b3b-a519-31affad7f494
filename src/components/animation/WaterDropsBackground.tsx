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

// Rich, varied bubble configurations for fluid ascending movement across screen width
const BUBBLE_CONFIGS: BubbleConfig[] = [
  { id: 1, left: "3%", size: 14, duration: 8.5, delay: -1.2, sway1: 12, sway2: -16, opacity: 0.85, colorIndex: 0 },
  { id: 2, left: "7%", size: 28, duration: 13.0, delay: -5.4, sway1: -18, sway2: 20, opacity: 0.9, colorIndex: 1 },
  { id: 3, left: "11%", size: 42, duration: 17.5, delay: -9.8, sway1: 22, sway2: -15, opacity: 0.8, colorIndex: 2 },
  { id: 4, left: "15%", size: 12, duration: 7.8, delay: -2.6, sway1: -10, sway2: 14, opacity: 0.85, colorIndex: 0 },
  { id: 5, left: "19%", size: 22, duration: 11.2, delay: -7.1, sway1: 16, sway2: -22, opacity: 0.95, colorIndex: 1 },
  { id: 6, left: "23%", size: 34, duration: 15.0, delay: -11.5, sway1: -20, sway2: 18, opacity: 0.85, colorIndex: 2 },
  { id: 7, left: "27%", size: 16, duration: 9.2, delay: -3.8, sway1: 14, sway2: -12, opacity: 0.9, colorIndex: 0 },
  { id: 8, left: "31%", size: 48, duration: 18.2, delay: -13.0, sway1: -24, sway2: 22, opacity: 0.8, colorIndex: 1 },
  { id: 9, left: "35%", size: 10, duration: 7.5, delay: -0.9, sway1: 12, sway2: -14, opacity: 0.85, colorIndex: 2 },
  { id: 10, left: "39%", size: 26, duration: 12.4, delay: -6.3, sway1: -16, sway2: 19, opacity: 0.9, colorIndex: 0 },
  { id: 11, left: "43%", size: 18, duration: 10.0, delay: -4.5, sway1: 18, sway2: -15, opacity: 0.95, colorIndex: 1 },
  { id: 12, left: "47%", size: 38, duration: 16.2, delay: -12.1, sway1: -22, sway2: 24, opacity: 0.85, colorIndex: 2 },
  { id: 13, left: "51%", size: 14, duration: 8.8, delay: -2.1, sway1: 15, sway2: -18, opacity: 0.85, colorIndex: 0 },
  { id: 14, left: "55%", size: 30, duration: 14.0, delay: -8.9, sway1: -19, sway2: 16, opacity: 0.9, colorIndex: 1 },
  { id: 15, left: "59%", size: 20, duration: 10.8, delay: -5.7, sway1: 17, sway2: -20, opacity: 0.85, colorIndex: 2 },
  { id: 16, left: "63%", size: 52, duration: 19.0, delay: -14.4, sway1: -25, sway2: 21, opacity: 0.8, colorIndex: 0 },
  { id: 17, left: "67%", size: 12, duration: 7.6, delay: -1.7, sway1: 11, sway2: -13, opacity: 0.85, colorIndex: 1 },
  { id: 18, left: "71%", size: 24, duration: 12.0, delay: -7.8, sway1: -18, sway2: 17, opacity: 0.95, colorIndex: 2 },
  { id: 19, left: "75%", size: 16, duration: 9.5, delay: -4.2, sway1: 13, sway2: -16, opacity: 0.9, colorIndex: 0 },
  { id: 20, left: "79%", size: 36, duration: 15.8, delay: -10.5, sway1: -21, sway2: 23, opacity: 0.85, colorIndex: 1 },
  { id: 21, left: "83%", size: 10, duration: 7.2, delay: -0.5, sway1: 10, sway2: -12, opacity: 0.85, colorIndex: 2 },
  { id: 22, left: "87%", size: 28, duration: 13.5, delay: -9.1, sway1: -17, sway2: 19, opacity: 0.9, colorIndex: 0 },
  { id: 23, left: "91%", size: 44, duration: 17.8, delay: -13.8, sway1: 23, sway2: -20, opacity: 0.8, colorIndex: 1 },
  { id: 24, left: "95%", size: 18, duration: 10.2, delay: -3.3, sway1: -15, sway2: 14, opacity: 0.85, colorIndex: 2 },
  { id: 25, left: "5%", size: 20, duration: 11.5, delay: -8.2, sway1: 16, sway2: -17, opacity: 0.9, colorIndex: 0 },
  { id: 26, left: "17%", size: 32, duration: 14.5, delay: -10.2, sway1: -21, sway2: 18, opacity: 0.85, colorIndex: 1 },
  { id: 27, left: "29%", size: 14, duration: 8.2, delay: -5.0, sway1: 13, sway2: -15, opacity: 0.85, colorIndex: 2 },
  { id: 28, left: "41%", size: 22, duration: 11.8, delay: -7.5, sway1: -17, sway2: 20, opacity: 0.95, colorIndex: 0 },
  { id: 29, left: "53%", size: 40, duration: 16.8, delay: -12.6, sway1: 22, sway2: -24, opacity: 0.8, colorIndex: 1 },
  { id: 30, left: "65%", size: 16, duration: 9.8, delay: -3.0, sway1: -14, sway2: 15, opacity: 0.9, colorIndex: 2 },
  { id: 31, left: "77%", size: 26, duration: 12.8, delay: -8.7, sway1: 19, sway2: -18, opacity: 0.9, colorIndex: 0 },
  { id: 32, left: "89%", size: 12, duration: 7.9, delay: -2.3, sway1: -12, sway2: 13, opacity: 0.85, colorIndex: 1 },
  { id: 33, left: "13%", size: 24, duration: 12.2, delay: -6.8, sway1: 17, sway2: -19, opacity: 0.95, colorIndex: 2 },
  { id: 34, left: "37%", size: 16, duration: 9.0, delay: -1.5, sway1: -15, sway2: 16, opacity: 0.85, colorIndex: 0 },
  { id: 35, left: "61%", size: 34, duration: 15.2, delay: -11.0, sway1: 20, sway2: -22, opacity: 0.85, colorIndex: 1 },
  { id: 36, left: "85%", size: 20, duration: 10.6, delay: -4.8, sway1: -16, sway2: 17, opacity: 0.9, colorIndex: 2 },
];

export default function WaterDropsBackground() {
  const location = useLocation();
  const isSaeftePage =
    location.pathname === "/saefte" || location.pathname.startsWith("/saefte");

  const palette = isSaeftePage ? JUICE_PALETTE : WATER_PALETTE;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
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
                bottom: "-60px",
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
              className="absolute top-[12%] left-[16%] w-[32%] h-[32%] bg-white/95 rounded-full blur-[0.3px] pointer-events-none transform -rotate-45"
            />
            {/* Secondary rim highlight spot (Lichtreflexion unten rechts) */}
            <span
              aria-hidden="true"
              className="absolute bottom-[14%] right-[16%] w-[20%] h-[20%] bg-white/45 rounded-full blur-[0.3px] pointer-events-none"
            />
          </div>
        );
      })}
    </div>
  );
}
