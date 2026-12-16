import { useEffect, useRef, useState, useId } from "react";
import { Link } from "react-router-dom";
import { Globe2, MapPin, ArrowRight, Compass } from "lucide-react";
import * as THREE from "three";
import { mountShaderStage } from "@/components/kit/shaderStage";
import { resolveColor } from "@/components/ui/resolveColor";
import { useLanguage } from "@/context/LanguageContext";
import landMask from "./geo/landMask.json";

export type PinCategory = "standort" | "bekanntheit" | "zielmarkt";

export interface EuropePin {
  id: string;
  label: string;
  countryCode?: string;
  category: PinCategory;
  top: number;
  left: number;
  locationName: string;
  details: string;
}

export type GlobeLocationRow = { label: string; value: string };

export type GlobeLocationItem = {
  id: string;
  lat: number;
  lng: number;
  label: string;
  title: string;
  countryCode: string;
  flag: string;
  category: PinCategory;
  badge: string;
  lines: string[];
  rows: GlobeLocationRow[];
  href: string;
};

const LOCATIONS: GlobeLocationItem[] = [
  {
    id: "de-hq",
    lat: 50.1683,
    lng: 8.5721,
    countryCode: "DE",
    flag: "🇩🇪",
    category: "standort",
    badge: "Unternehmens- & Hauptsitz",
    label: "Deutschland (Hauptsitz)",
    title: "Deutschland (Steinbach im Taunus)",
    lines: [
      "FONTES VITAE Hauptsitz, Unternehmensführung & Kundenservice Deutschland.",
      "Zentraler Ansprechpartner für Kunden, B2B-Vertriebspartner & den gehobenen Fachhandel."
    ],
    rows: [
      { label: "Standort", value: "Steinbach im Taunus / Weinheim, Deutschland" },
      { label: "Funktion", value: "Hauptsitz, Unternehmensleitung & Kundenservice" },
      { label: "Märkte", value: "Deutschland aktuell - in Zukunft mehr" }
    ],
    href: "/kontakt?tab=b2b#form"
  },
  {
    id: "sk-prod",
    lat: 48.669,
    lng: 19.699,
    countryCode: "SK",
    flag: "🇸🇰",
    category: "standort",
    badge: "Produktionsstandort & Quelle",
    label: "Slowakei (Produktion)",
    title: "Slowakei (Produktion & Tiefenquelle)",
    lines: [
      "Produktionsstandort des Herstellers & zertifizierte Tiefenquelle.",
      "ISO 17025 & HACCP-zertifizierte Abfüllung mit garantiert 100% BPA-freier Schutzschicht."
    ],
    rows: [
      { label: "Standort", value: "Slowakei (Hersteller & Tiefenquelle)" },
      { label: "Qualität", value: "ISO 17025 Laboranalysen & HACCP Standard" },
      { label: "H₂-Gehalt", value: "Mindestens 2,8 mg/L gelöster Wasserstoff" }
    ],
    href: "/kontakt?tab=b2b#form"
  },
  {
    id: "at-target",
    lat: 47.5162,
    lng: 14.5501,
    countryCode: "AT",
    flag: "🇦🇹",
    category: "zielmarkt",
    badge: "Fokus-Zielmarkt DACH",
    label: "Österreich",
    title: "Österreich (Vertriebsnetz)",
    lines: [
      "Fokus-Zielmarkt von FONTES VITAE für molekulares H₂ Performance Water & Premium-Fruchtsäfte.",
      "Belieferung von Biohacking-Zentren, Fitnessstudios, Hotels und Fachhandel."
    ],
    rows: [
      { label: "Region", value: "Österreich (AT)" },
      { label: "Netzwerk", value: "Gastronomie, Hotellerie & B2B-Partner" }
    ],
    href: "/kontakt?tab=b2b#form"
  },
  {
    id: "ch-target",
    lat: 46.8182,
    lng: 8.2275,
    countryCode: "CH",
    flag: "🇨🇭",
    category: "zielmarkt",
    badge: "Fokus-Zielmarkt DACH",
    label: "Schweiz",
    title: "Schweiz (Vertriebsnetz)",
    lines: [
      "Fokus-Zielmarkt von FONTES VITAE mit direkter Logistik und persönlichem Ansprechpartner.",
      "Premium-Erfrischungsgetränke und H₂-Wasser für anspruchsvolle Genießer."
    ],
    rows: [
      { label: "Region", value: "Schweiz (CH)" },
      { label: "Netzwerk", value: "Wellness-Resorts, Sportvereine & Partner" }
    ],
    href: "/kontakt?tab=b2b#form"
  },
  {
    id: "nl-target",
    lat: 52.1326,
    lng: 5.2913,
    countryCode: "NL",
    flag: "🇳🇱",
    category: "zielmarkt",
    badge: "Zielmarkt Europa",
    label: "Niederlande",
    title: "Niederlande (Vertriebsnetz)",
    lines: [
      "Europäischer Zielmarkt für FONTES VITAE Getränkekollektionen.",
      "Erweiterung des Vertriebsnetzes in Benelux."
    ],
    rows: [
      { label: "Region", value: "Niederlande (NL)" },
      { label: "Netzwerk", value: "Internationaler Groß- und Einzelhandel" }
    ],
    href: "/kontakt?tab=b2b#form"
  },
  {
    id: "pl-target",
    lat: 51.9194,
    lng: 19.1451,
    countryCode: "PL",
    flag: "🇵🇱",
    category: "zielmarkt",
    badge: "Zielmarkt Europa",
    label: "Polen",
    title: "Polen (Vertriebsnetz)",
    lines: [
      "Wichtige Bekanntheitsregion laut Hersteller und Zielmarkt für FONTES VITAE."
    ],
    rows: [
      { label: "Region", value: "Polen (PL)" },
      { label: "Netzwerk", value: "B2B Vertriebspartner & Logistik" }
    ],
    href: "/kontakt?tab=b2b#form"
  },
  {
    id: "fi-target",
    lat: 61.9241,
    lng: 25.7482,
    countryCode: "FI",
    flag: "🇫🇮",
    category: "zielmarkt",
    badge: "Zielmarkt Skandinavien",
    label: "Finnland",
    title: "Finnland (Vertriebsnetz)",
    lines: [
      "Skandinavischer Zielmarkt für FONTES VITAE Produkte."
    ],
    rows: [
      { label: "Region", value: "Finnland (FI)" },
      { label: "Netzwerk", value: "Fachhandel & B2B Partner" }
    ],
    href: "/kontakt?tab=b2b#form"
  }
];

const GLOBE = 0.84;
const RAD = Math.PI / 180;
const CELL = 180 / landMask.length;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

const BALL_VERTEX = `
varying vec2 vAt;
void main() {
  vAt = position.xy / ${GLOBE.toFixed(3)};
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const BALL_FRAGMENT = `
uniform vec3 uSurface, uShade;
uniform float uRadius;
varying vec2 vAt;
void main() {
  float r = length(vAt);
  vec2 light = normalize(vec2(-0.45, 0.8));
  float side = dot(vAt / max(r, 0.001), light) * 0.5 + 0.5;
  float ball = clamp((1.0 - r) * uRadius + 0.5, 0.0, 1.0);
  float z = sqrt(max(0.0, 1.0 - r * r));
  float lit = dot(vec3(vAt, z), normalize(vec3(light * 0.75, 0.8)));
  vec3 color = mix(uShade, uSurface, smoothstep(-0.35, 0.75, lit));
  color = mix(color, vec3(1.0), pow(1.0 - z, 3.0) * (0.25 + 0.65 * side));
  float air = 1.0 - smoothstep(1.0, ${(1 / GLOBE).toFixed(3)}, r);
  float halo = air * air * air * (0.12 + 0.4 * side);
  float grain = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 160.0;
  float alpha = mix(halo, 1.0, ball);
  color = mix(mix(uSurface, vec3(0.04, 0.11, 0.23), 0.3), color, ball) + grain;
  gl_FragColor = vec4(color * alpha, alpha);
}`;

const DOT_VERTEX = `
attribute vec3 aMark; // x: size, y: phase, z: activeFlag (1.0 if active)
uniform mat3 uTurn;
uniform float uRadius, uDot;
varying vec3 vNormal;
varying vec3 vMark;
varying float vDot, vSize;
void main() {
  vNormal = uTurn * position;
  vMark = aMark;
  float isActive = aMark.z;
  vDot = aMark.x > 0.0 ? (isActive > 0.5 ? uRadius * 0.026 : uRadius * 0.016) * aMark.x : uDot;
  vSize = 2.0 * (vDot * (aMark.x > 0.0 ? (isActive > 0.5 ? 4.5 : 3.2) : 1.0) + 1.0);
  gl_PointSize = vSize;
  gl_Position = vNormal.z > 0.0 ? vec4(vNormal.xy * ${GLOBE.toFixed(3)}, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`;

const DOT_FRAGMENT = `
uniform vec3 uInk, uMarker, uActiveMarker;
uniform float uTime;
varying vec3 vNormal;
varying vec3 vMark;
varying float vDot, vSize;
float disc(vec2 at, float size) {
  float wide = max(size, 0.6);
  float thin = max(size * vNormal.z, 0.6);
  float f = length(at / vec2(thin, wide));
  float slope = max(length(at / vec2(thin * thin, wide * wide)) / max(f, 0.001), 1.0 / wide);
  return clamp(0.5 - (f - 1.0) / slope, 0.0, 1.0) * (size * size * vNormal.z) / (wide * thin);
}
void main() {
  vec2 p = (gl_PointCoord - 0.5) * vec2(vSize, -vSize);
  vec2 dir = normalize(vNormal.xy + vec2(0.00001, 0.0));
  vec2 at = vec2(dot(p, dir), dot(p, vec2(-dir.y, dir.x)));
  float edge = smoothstep(0.0, 0.22, vNormal.z);
  float alpha;
  vec3 color;
  if (vMark.x > 0.0) {
    float isActive = vMark.z;
    float wave = fract(uTime * (isActive > 0.5 ? 0.6 : 0.32) + vMark.y);
    float pulseMult = isActive > 0.5 ? 4.5 : 3.2;
    float ring = disc(at, vDot * mix(1.0, pulseMult, 1.0 - (1.0 - wave) * (1.0 - wave))) * (1.0 - wave) * (isActive > 0.5 ? 0.75 : 0.42);
    color = isActive > 0.5 ? uActiveMarker : uMarker;
    alpha = max(disc(at, vDot), ring) * edge;
  } else {
    float lit = dot(vNormal, normalize(vec3(-0.34, 0.6, 0.8)));
    color = uInk;
    alpha = disc(at, vDot) * mix(0.5, 0.95, smoothstep(-0.2, 0.8, lit)) * edge;
  }
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(color * alpha, alpha);
}`;

const isLand = (lat: number, lng: number) => {
  const row = Math.min(landMask.length - 1, Math.floor((90 - lat) / CELL));
  const column = Math.floor((((lng + 180) % 360) + 360) % 360 / CELL);
  return (parseInt(landMask[row][column >> 2], 16) & (8 >> (column & 3))) > 0;
};

const toPoint = (lat: number, lng: number) => [
  Math.cos(lat) * Math.sin(lng),
  Math.sin(lat),
  Math.cos(lat) * Math.cos(lng)
];

const buildDots = (total: number, locations: GlobeLocationItem[], activeIndex: number) => {
  const position: number[] = [];
  const mark: number[] = [];
  const spots = locations.map((loc) => ({
    at: toPoint(loc.lat * RAD, loc.lng * RAD),
    reach: Math.cos(0.035)
  }));

  const add = (lat: number, lng: number, size: number, phase: number, activeFlag: number) => {
    const at = toPoint(lat, lng);
    if (!size && spots.some((spot) => spot.at[0] * at[0] + spot.at[1] * at[1] + spot.at[2] * at[2] > spot.reach)) return;
    position.push(...at);
    mark.push(size, phase, activeFlag);
  };

  for (let i = 0; i < total; i++) {
    const lat = Math.asin(1 - (2 * (i + 0.5)) / total);
    const lng = (i * GOLDEN) % (Math.PI * 2);
    if (isLand(lat / RAD, lng / RAD)) add(lat, lng, 0, 0, 0);
  }

  locations.forEach((loc, i) => {
    add(loc.lat * RAD, loc.lng * RAD, 1.2, (i * 0.618) % 1, i === activeIndex ? 1 : 0);
  });

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute("aMark", new THREE.Float32BufferAttribute(mark, 3));
  return geometry;
};

interface GlobeCanvasProps {
  locations: GlobeLocationItem[];
  activeIndex: number;
}

function GlobeCanvas({ locations, activeIndex }: GlobeCanvasProps) {
  const { t } = useLanguage();
  const hostRef = useRef<HTMLDivElement>(null);
  const initialLng = locations[activeIndex]?.lng ?? 0;
  const initialLat = locations[activeIndex]?.lat ?? 0;
  const initialSpin = -initialLng * RAD;
  const initialTilt = initialLat * RAD * 0.4;

  const targetSpinRef = useRef<number>(initialSpin);
  const targetTiltRef = useRef<number>(initialTilt);
  const currentSpinRef = useRef<number>(initialSpin);
  const currentTiltRef = useRef<number>(initialTilt);
  const dotGeometryRef = useRef<THREE.BufferGeometry | null>(null);

  useEffect(() => {
    const loc = locations[activeIndex];
    if (loc) {
      targetSpinRef.current = -loc.lng * RAD;
      targetTiltRef.current = THREE.MathUtils.clamp(loc.lat * RAD * 0.45, -0.7, 0.7);
    }
    const geom = dotGeometryRef.current;
    if (geom) {
      const attr = geom.getAttribute("aMark") as THREE.BufferAttribute | undefined;
      if (attr) {
        const totalVerts = attr.count;
        const locCount = locations.length;
        const startIdx = totalVerts - locCount;
        for (let i = 0; i < locCount; i++) {
          attr.setZ(startIdx + i, i === activeIndex ? 1.0 : 0.0);
        }
        attr.needsUpdate = true;
      }
    }
  }, [activeIndex, locations]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const read = (value: string) => {
      const [r, g, b] = resolveColor(host, value);
      return new THREE.Color(r, g, b);
    };

    const surface = read("#0284c7");
    const shade = read("#072346");
    const ink = read("#0A1C3A");
    const markerCol = read("#38bdf8");
    const activeMarkerCol = read("#f59e0b");

    const radius = { value: 1 };
    const turn = new THREE.Matrix3();
    const ballUniforms = {
      uRadius: radius,
      uSurface: { value: surface },
      uShade: { value: shade }
    };
    const dotUniforms = {
      uRadius: radius,
      uTurn: { value: turn },
      uDot: { value: 1 },
      uTime: { value: 0.6 },
      uInk: { value: ink },
      uMarker: { value: markerCol },
      uActiveMarker: { value: activeMarkerCol }
    };

    const total = Math.round(THREE.MathUtils.clamp((4 * Math.PI * ((host.clientWidth / 2) * GLOBE) ** 2) / 36, 18000, 42000));
    const ballGeometry = new THREE.PlaneGeometry(2, 2);
    const ballMaterial = new THREE.ShaderMaterial({
      vertexShader: BALL_VERTEX,
      fragmentShader: BALL_FRAGMENT,
      uniforms: ballUniforms,
      blending: THREE.NoBlending,
      depthTest: false,
      depthWrite: false
    });

    const dotGeometry = buildDots(total, locations, 0);
    dotGeometryRef.current = dotGeometry;
    const dotMaterial = new THREE.ShaderMaterial({
      vertexShader: DOT_VERTEX,
      fragmentShader: DOT_FRAGMENT,
      uniforms: dotUniforms,
      transparent: true,
      premultipliedAlpha: true,
      depthTest: false,
      depthWrite: false
    });

    const ball = new THREE.Mesh(ballGeometry, ballMaterial);
    const dots = new THREE.Points(dotGeometry, dotMaterial);
    ball.frustumCulled = false;
    dots.frustumCulled = false;
    dots.renderOrder = 1;
    const globe = new THREE.Group();
    globe.add(ball, dots);

    const drag = { id: -1, x: 0, y: 0, at: 0, userDragged: false };
    const tiltTurn = new THREE.Matrix4();
    const spinTurn = new THREE.Matrix4();

    const down = (event: PointerEvent) => {
      if (drag.id >= 0 || (event.pointerType === "mouse" && event.button !== 0)) return;
      Object.assign(drag, { id: event.pointerId, x: event.clientX, y: event.clientY, at: event.timeStamp, userDragged: false });
      host.setPointerCapture(event.pointerId);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerId !== drag.id) return;
      const reach = (host.clientWidth / 2) * GLOBE;
      const x = (event.clientX - drag.x) / reach;
      const y = (event.clientY - drag.y) / reach;
      if (Math.abs(x) > 0.005 || Math.abs(y) > 0.005) drag.userDragged = true;

      currentSpinRef.current += x;
      currentTiltRef.current = THREE.MathUtils.clamp(currentTiltRef.current + y, -1.0, 1.0);
      targetSpinRef.current = currentSpinRef.current;
      targetTiltRef.current = currentTiltRef.current;
      Object.assign(drag, { x: event.clientX, y: event.clientY, at: event.timeStamp });
    };

    const up = (event: PointerEvent) => {
      if (event.pointerId !== drag.id) return;
      drag.id = -1;
    };

    host.addEventListener("pointerdown", down);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerup", up);
    host.addEventListener("pointercancel", up);

    const maxRatio = Math.min(2, Math.max(1, 2400 / Math.max(1, host.clientWidth)));
    const stop = mountShaderStage(host, globe, maxRatio, ({ delta, width, ratio }) => {
      if (drag.id < 0) {
        currentSpinRef.current += (targetSpinRef.current - currentSpinRef.current) * (1 - Math.exp(-delta * 4.5));
        currentTiltRef.current += (targetTiltRef.current - currentTiltRef.current) * (1 - Math.exp(-delta * 4.5));
      }
      if (!calm) dotUniforms.uTime.value += delta;
      radius.value = (width / 2) * GLOBE * ratio;
      dotUniforms.uDot.value = radius.value * Math.sqrt((4 * Math.PI) / total) * 0.24;
      turn.setFromMatrix4(tiltTurn.makeRotationX(currentTiltRef.current).multiply(spinTurn.makeRotationY(currentSpinRef.current)));
    });

    return () => {
      stop?.();
      host.removeEventListener("pointerdown", down);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerup", up);
      host.removeEventListener("pointercancel", up);
      ballGeometry.dispose();
      ballMaterial.dispose();
      dotGeometry.dispose();
      dotMaterial.dispose();
    };
  }, [locations]);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label={t("worldmap.globeLabel", "Interaktive 3D Erdkugel mit FONTES VITAE Standorten")}
      className="relative aspect-square w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
    />
  );
}

export default function WorldMapSection() {
  const { t } = useLanguage();
  const uid = useId();
  const tabsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);

  const count = LOCATIONS.length;
  const current = LOCATIONS[shown] ?? LOCATIONS[0];

  useEffect(() => {
    if (active === shown) return;
    const t = window.setTimeout(() => setShown(active), 150);
    return () => window.clearTimeout(t);
  }, [active, shown]);

  const onTabKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + count) % count;
    setActive(next);
    (tabsRef.current?.children[next] as HTMLElement | undefined)?.focus();
  };

  return (
    <section aria-label={t("worldmap.sectionLabel", "Internationale Präsenz und Standorte")} className="w-full bg-slate-50/70 py-12 sm:py-16 text-[#0A1C3A]">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300 bg-sky-100/90 px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-sky-900 shadow-xs">
            <Globe2 className="w-3.5 h-3.5 text-sky-700" />
            <span>{t("worldmap.eyebrow", "Globale Vertriebsnetze & Standorte")}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#0A1C3A]">
            {t("worldmap.title", "INTERNATIONALE PRÄSENZ")}
          </h2>
          <p className="text-xs sm:text-sm text-[#0A1C3A] leading-relaxed font-medium">
            {t("worldmap.intro", "Unsere Standorte, Produktionsstätten, Bekanntheitsregionen und unsere zukünftige Zielmärkte in Europa. Wählen Sie einen Standort aus, um Details zu erfahren.")}
          </p>
        </div>

        {/* Main Split Container matching Globe Location Library Specification */}
        <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl min-[992px]:grid min-[992px]:min-h-[38rem] min-[992px]:grid-cols-[5fr_7fr]">
          
          {/* Left Panel: Location Details & Selector Tabs */}
          <div className="flex flex-col items-start p-6 sm:p-8 min-[992px]:p-10 bg-white">
            
            {/* Location Selector Tabs */}
            <div
              ref={tabsRef}
              role="tablist"
              aria-label={t("worldmap.tablist", "Standorte")}
              onKeyDown={onTabKey}
              className="mb-6 flex w-full flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-slate-100/80 p-1.5 min-[992px]:mb-auto"
            >
              {LOCATIONS.map((loc, i) => (
                <button
                  key={loc.id}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls={`${uid}-panel`}
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-bold transition-all duration-200 cursor-pointer ${
                    i === active
                      ? "bg-[#0A1C3A] text-white shadow-sm"
                      : "text-slate-700 hover:bg-slate-200/80 hover:text-[#0A1C3A]"
                  }`}
                >
                  <span className="text-sm">{loc.flag}</span>
                  <span>{t(`worldmap.${loc.id}.label`, loc.label)}</span>
                </button>
              ))}
            </div>

            {/* Selected Location Info Card */}
            <div
              id={`${uid}-panel`}
              role="tabpanel"
              aria-labelledby={`${uid}-tab-${active}`}
              aria-live="polite"
              className={`flex w-full flex-col items-start transition-opacity duration-200 ${
                active === shown ? "opacity-100" : "opacity-0"
              }`}
            >
              {/* Category Badge */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-300 bg-sky-50 px-3.5 py-1 text-xs font-extrabold text-[#0A1C3A]">
                <MapPin className="w-3.5 h-3.5 text-sky-600" />
                <span>{t(`worldmap.${current.id}.badge`, current.badge)}</span>
              </div>

              {/* Title */}
              <h3 className="mt-3 text-2xl sm:text-3xl font-black uppercase text-[#0A1C3A] leading-snug tracking-tight">
                {t(`worldmap.${current.id}.title`, current.title)}
              </h3>

              {/* Description Lines */}
              {!!current.lines?.length && (
                <div className="mt-4 flex flex-col space-y-2">
                  {current.lines.map((line, i) => (
                    <p key={line} className="text-xs sm:text-sm leading-relaxed text-[#0A1C3A]/90 font-medium">
                      {t(`worldmap.${current.id}.lines.${i}`, line)}
                    </p>
                  ))}
                </div>
              )}

              {/* Key Specs Grid */}
              {!!current.rows?.length && (
                <dl className="mt-6 grid w-full grid-cols-[7rem_1fr] gap-x-4 gap-y-2.5 border-t border-slate-200 pt-6 text-xs sm:text-sm">
                  {current.rows.map((r, i) => (
                    <div key={r.label} className="contents">
                      <dt className="font-extrabold uppercase text-slate-500">{t(`worldmap.${current.id}.rows.${i}.label`, r.label)}</dt>
                      <dd className="min-w-0 break-words font-semibold text-[#0A1C3A]">{t(`worldmap.${current.id}.rows.${i}.value`, r.value)}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            {/* Action Button */}
            <Link
              to={current.href}
              className="mt-8 inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#0A1C3A] hover:bg-[#12284c] px-6 text-xs font-extrabold uppercase tracking-wider text-white shadow-md transition transform hover:scale-[1.02] cursor-pointer min-[992px]:mt-auto"
            >
              <span>{t("worldmap.cta", "B2B-Anfrage stellen")}</span>
              <ArrowRight className="w-4 h-4 text-sky-400" />
            </Link>
          </div>

          {/* Right Panel: Interactive 3D Canvas Globe */}
          <div className="relative min-h-[360px] sm:min-h-[420px] w-full overflow-hidden border-t border-slate-200 bg-[#030814] min-[992px]:aspect-auto min-[992px]:h-full min-[992px]:border-l min-[992px]:border-t-0 flex flex-col items-center justify-center">
            
            {/* Background Radial Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.15)_0%,transparent_70%)] pointer-events-none" />
            
            {/* Interactive Three.js 3D Globe */}
            <GlobeCanvas locations={LOCATIONS} activeIndex={active} />

            {/* Touch / Drag Guidance Indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none z-10 flex items-center gap-2 rounded-full border border-sky-400/30 bg-[#0A1C3A]/80 px-4 py-1.5 text-[11px] font-bold text-sky-200 backdrop-blur-md shadow-md">
              <Compass className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '10s' }} />
              <span>{t("worldmap.dragHint", "Mit Maus oder Touch frei drehbar")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
