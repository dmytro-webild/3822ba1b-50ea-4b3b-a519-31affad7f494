import React, { useState, useRef, useEffect, type MouseEvent, type TouchEvent } from "react";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Trash2,
  Edit2,
  X,
  Check,
  Settings
} from "lucide-react";
import { WORLD_COUNTRIES_PATHS } from "@/utils/worldMapGeoData";

export type PinType = "standort" | "bekanntheit" | "zielmarkt";

export interface WorldPin {
  id: string;
  label: string;
  type: PinType;
  lat: number;
  lng: number;
  description?: string;
}

const DEFAULT_PINS: WorldPin[] = [
  // Standorte (Gold)
  { id: "1", label: "Deutschland (HQ)", type: "standort", lat: 51.1657, lng: 10.4515, description: "Hauptvertrieb & Kundenservice DACH" },
  { id: "2", label: "Österreich", type: "standort", lat: 47.5162, lng: 14.5501, description: "Direktversand & B2B Partner" },
  { id: "3", label: "Schweiz", type: "standort", lat: 46.8182, lng: 8.2275, description: "Express-Belieferung & Premium Vertrieb" },
  { id: "4", label: "Slowakei", type: "standort", lat: 48.669, lng: 19.699, description: "Zertifizierte Tiefenquelle & Abfüllung WRC SR" },

  // Produktbekanntheit (Weiß)
  { id: "5", label: "USA", type: "bekanntheit", lat: 37.0902, lng: -95.7129, description: "Hohes Biohacking-Interesse & Bekanntheit" },
  { id: "6", label: "Großbritannien", type: "bekanntheit", lat: 55.3781, lng: -3.436, description: "Wachsende H2-Wasser Community" },
  { id: "7", label: "Frankreich", type: "bekanntheit", lat: 46.2276, lng: 2.2137, description: "Wellness- & Spa Resonanz" },
  { id: "8", label: "Japan", type: "bekanntheit", lat: 36.2048, lng: 138.2529, description: "Pionierland für Wasserstoff-Wasser" },
  { id: "9", label: "VAE (Dubai)", type: "bekanntheit", lat: 23.4241, lng: 53.8478, description: "Luxury & Fitness Expo Präsenz" },
  { id: "10", label: "Spanien", type: "bekanntheit", lat: 40.4637, lng: -3.7492, description: "Regionale Sport- & Lifestyle-Partner" },

  // Zielmärkte (Hellblau)
  { id: "11", label: "Italien", type: "zielmarkt", lat: 41.8719, lng: 12.5674, description: "Geplante B2B Expansionsphase 2026/2027" },
  { id: "12", label: "Niederlande", type: "zielmarkt", lat: 52.1326, lng: 5.2913, description: "Fokusmarkt Bio-Fachhandel" },
  { id: "13", label: "Kanada", type: "zielmarkt", lat: 56.1304, lng: -106.3468, description: "Nordamerika Expansionsfokus" },
  { id: "14", label: "Polen", type: "zielmarkt", lat: 51.9194, lng: 19.1451, description: "Osteuropäisches Partnernetzwerk" },
  { id: "15", label: "Schweden", type: "zielmarkt", lat: 60.1282, lng: 18.6435, description: "Skandinavischer Hydro-Markt" },
  { id: "16", label: "Australien", type: "zielmarkt", lat: -25.2744, lng: 133.7751, description: "Performance & Endurance Sports" }
];

// 2D Equirectangular projection helper: Lat/Lng to SVG (960 x 500)
function geoToSvg(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng + 180) / 360) * 960;
  const y = ((90 - lat) / 180) * 500;
  return { x, y };
}

function svgToGeo(x: number, y: number): { lat: number; lng: number } {
  const lng = (x / 960) * 360 - 180;
  const lat = 90 - (y / 500) * 180;
  return {
    lat: Math.round(lat * 10000) / 10000,
    lng: Math.round(lng * 10000) / 10000
  };
}

export default function WorldMapSection() {
  const [pins, setPins] = useState<WorldPin[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("fontes_world_pins");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error(e);
        }
      }
    }
    return DEFAULT_PINS;
  });

  const [activePin, setActivePin] = useState<WorldPin | null>(null);
  const [animatingPinId, setAnimatingPinId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isEditor, setIsEditor] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [editingPin, setEditingPin] = useState<WorldPin | null>(null);

  // New Pin form state
  const [formLabel, setFormLabel] = useState("");
  const [formType, setFormType] = useState<PinType>("standort");
  const [formLat, setFormLat] = useState("51.1657");
  const [formLng, setFormLng] = useState("10.4515");
  const [formDesc, setFormDesc] = useState("");

  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Check if running inside editor iframe
      const inEditor =
        window.self !== window.top ||
        Boolean((window as unknown as { __webildEditorInitialized?: boolean }).__webildEditorInitialized) ||
        window.location.search.includes("editor");
      setIsEditor(inEditor);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("fontes_world_pins", JSON.stringify(pins));
    }
  }, [pins]);

  const handleZoomIn = () => setZoom((z) => Math.min(z + 0.3, 3.5));
  const handleZoomOut = () => setZoom((z) => Math.max(z - 0.3, 0.8));
  const handleResetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 0.85;
    setZoom((z) => Math.min(Math.max(z * factor, 0.8), 3.5));
  };

  const handleMouseDown = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest(".pin-element")) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleTouchStart = (e: TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({ x: e.touches[0].clientX - pan.x, y: e.touches[0].clientY - pan.y });
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (isDragging && e.touches.length === 1) {
      setPan({
        x: e.touches[0].clientX - dragStart.x,
        y: e.touches[0].clientY - dragStart.y
      });
    }
  };

  const handleTouchEnd = () => setIsDragging(false);

  const handleSvgClick = (e: MouseEvent<SVGSVGElement>) => {
    if (isDragging) return;
    if (!showEditor) return;
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const normalizedX = (clickX - pan.x) / zoom;
    const normalizedY = (clickY - pan.y) / zoom;

    const coords = svgToGeo(normalizedX, normalizedY);
    setFormLat(coords.lat.toString());
    setFormLng(coords.lng.toString());
  };

  const handlePinClick = (pin: WorldPin) => {
    setActivePin(pin);
    setAnimatingPinId(pin.id);
    setTimeout(() => {
      setAnimatingPinId(null);
    }, 600);
  };

  const handleSavePin = () => {
    if (!formLabel.trim()) return;

    if (editingPin) {
      setPins((prev) =>
        prev.map((p) =>
          p.id === editingPin.id
            ? {
                ...p,
                label: formLabel,
                type: formType,
                lat: parseFloat(formLat) || 0,
                lng: parseFloat(formLng) || 0,
                description: formDesc
              }
            : p
        )
      );
      setEditingPin(null);
    } else {
      const newPin: WorldPin = {
        id: Date.now().toString(),
        label: formLabel,
        type: formType,
        lat: parseFloat(formLat) || 0,
        lng: parseFloat(formLng) || 0,
        description: formDesc
      };
      setPins((prev) => [...prev, newPin]);
    }

    setFormLabel("");
    setFormDesc("");
  };

  const handleStartEdit = (pin: WorldPin) => {
    setEditingPin(pin);
    setFormLabel(pin.label);
    setFormType(pin.type);
    setFormLat(pin.lat.toString());
    setFormLng(pin.lng.toString());
    setFormDesc(pin.description || "");
  };

  const handleDeletePin = (id: string) => {
    setPins((prev) => prev.filter((p) => p.id !== id));
    if (activePin?.id === id) setActivePin(null);
  };

  const handleResetDefaultPins = () => {
    setPins(DEFAULT_PINS);
    if (typeof window !== "undefined") {
      localStorage.removeItem("fontes_world_pins");
    }
  };

  const getPinColor = (type: PinType) => {
    switch (type) {
      case "standort":
        return "#f59e0b"; // Gold
      case "bekanntheit":
        return "#ffffff"; // White
      case "zielmarkt":
        return "#38bdf8"; // Light Blue
    }
  };

  return (
    <section className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-6 relative overflow-hidden">
        
        {/* Header Title (Only "INTERNATIONALE PRÄSENZ") & Top Zoom Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-[#0A1C3A] tracking-tight">
              INTERNATIONALE PRÄSENZ
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Entdecken Sie unsere Standorte, weltweite Markenbekanntheit sowie strategische Zielmärkte auf unserer interaktiven 2D-Weltkarte.
            </p>
          </div>

          {/* Top Controls: Zoom buttons and Editor button (Only visible in editor mode) */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200 shadow-inner">
              <button
                type="button"
                onClick={handleZoomIn}
                title="Vergrößern"
                aria-label="Vergrößern"
                className="p-2 text-[#0A1C3A] hover:bg-white rounded-xl transition cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                title="Verkleinern"
                aria-label="Verkleinern"
                className="p-2 text-[#0A1C3A] hover:bg-white rounded-xl transition cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleResetZoom}
                title="Ansicht zurücksetzen"
                aria-label="Ansicht zurücksetzen"
                className="p-2 text-[#0A1C3A] hover:bg-white rounded-xl transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Editor button: ONLY visible in Editor mode */}
            {isEditor && (
              <button
                type="button"
                onClick={() => setShowEditor(!showEditor)}
                className="inline-flex items-center gap-2 bg-[#0A1C3A] hover:bg-[#12284c] text-white px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider shadow-md transition cursor-pointer shrink-0"
              >
                <Settings className="w-4 h-4 text-amber-400" />
                <span>{showEditor ? "Editor schließen" : "Pins im Editor bearbeiten"}</span>
              </button>
            )}
          </div>
        </div>

        {/* 2D Geographically Correct Interactive Map Container */}
        <div
          className="relative w-full h-[360px] xs:h-[420px] sm:h-[500px] md:h-[560px] bg-[#cbd5e1] rounded-2xl border border-slate-300 overflow-hidden cursor-grab active:cursor-grabbing select-none shadow-inner"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onWheel={handleWheel}
        >
          {/* SVG Vector Map Projection */}
          <svg
            ref={svgRef}
            viewBox="0 0 960 500"
            className="w-full h-full object-cover transition-transform duration-75"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: "center center"
            }}
            onClick={handleSvgClick}
          >
            {/* Water Surface: Light Blue-Gray background */}
            <rect width="960" height="500" fill="#cbd5e1" />

            {/* Real 2D Vector Country Landmasses (Dark Blue-Gray) & Borders (White) */}
            <g fill="#334155" stroke="#ffffff" strokeWidth="0.6" strokeLinejoin="round" strokeLinecap="round">
              {WORLD_COUNTRIES_PATHS.map((country) => (
                <path
                  key={country.id}
                  d={country.d}
                  className="hover:fill-[#1e293b] transition-colors duration-150"
                >
                  <title>{country.name}</title>
                </path>
              ))}
            </g>

            {/* Location Pins Layer (16-20px Small Location Pins) */}
            {pins.map((pin) => {
              const { x, y } = geoToSvg(pin.lat, pin.lng);
              const color = getPinColor(pin.type);
              const isActive = activePin?.id === pin.id;
              const isAnimating = animatingPinId === pin.id;

              return (
                <g
                  key={pin.id}
                  className="pin-element cursor-pointer group"
                  transform={`translate(${x}, ${y})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePinClick(pin);
                  }}
                >
                  {/* Pin Ripple / Click Animation */}
                  {isAnimating && (
                    <circle
                      r="16"
                      fill="none"
                      stroke={color}
                      strokeWidth="2"
                      className="animate-ping opacity-75"
                    />
                  )}

                  {/* Pin Shadow */}
                  <ellipse cx="0" cy="1" rx="4" ry="1.5" fill="rgba(0,0,0,0.35)" />

                  {/* 16-20px Location Pin Icon */}
                  <g
                    transform={`translate(-9, -18) scale(${isActive ? 1.3 : 1})`}
                    className="transition-transform duration-200 group-hover:scale-125"
                  >
                    <path
                      d="M9 0C4.03 0 0 4.03 0 9c0 6.75 9 13.5 9 13.5s9-6.75 9-13.5c0-4.97-4.03-9-9-9z"
                      fill={color}
                      stroke={pin.type === "bekanntheit" ? "#0A1C3A" : "#0f172a"}
                      strokeWidth="1.2"
                    />
                    <circle cx="9" cy="8" r="2.8" fill="#0A1C3A" opacity="0.85" />
                  </g>

                  {/* Pin Tooltip preview on hover */}
                  <text
                    x="0"
                    y="-22"
                    textAnchor="middle"
                    className="text-[9px] font-black uppercase fill-[#0A1C3A] pointer-events-none opacity-0 group-hover:opacity-100 transition duration-150"
                  >
                    {pin.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Clicked Pin Information Bubble Popup Window */}
          {activePin && (
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-white text-[#0A1C3A] p-4.5 rounded-2xl shadow-2xl border border-slate-200 z-30 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-slate-700 shadow-xs"
                    style={{ backgroundColor: getPinColor(activePin.type) }}
                  />
                  <span className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider">
                    {activePin.type === "standort"
                      ? "Standort (HQ & Partner)"
                      : activePin.type === "bekanntheit"
                      ? "Produktbekanntheit"
                      : "Zielmarkt"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePin(null)}
                  className="p-1 hover:bg-slate-100 rounded-full text-slate-500 cursor-pointer"
                  aria-label="Info schliessen"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h4 className="text-base font-black uppercase text-[#0A1C3A] leading-tight">
                {activePin.label}
              </h4>

              {activePin.description && (
                <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">
                  {activePin.description}
                </p>
              )}

              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span>Lat: {activePin.lat}</span>
                <span>Lng: {activePin.lng}</span>
              </div>
            </div>
          )}
        </div>

        {/* Legende: UNDERNEATH the world map */}
        <div className="flex flex-wrap items-center justify-between gap-4 sm:gap-6 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="text-xs font-black uppercase text-[#0A1C3A] tracking-wider">Legende:</span>
            
            {/* Gold Pin */}
            <div className="flex items-center gap-2 text-xs font-bold text-[#0A1C3A]">
              <span className="w-3.5 h-3.5 rounded-full bg-amber-500 border border-amber-700 shadow-xs inline-block" />
              <span>Standorte (Firmensitz &amp; Abfüllung)</span>
            </div>

            {/* White Pin */}
            <div className="flex items-center gap-2 text-xs font-bold text-[#0A1C3A]">
              <span className="w-3.5 h-3.5 rounded-full bg-white border border-slate-400 shadow-xs inline-block" />
              <span>Produktbekanntheit</span>
            </div>

            {/* Light Blue Pin */}
            <div className="flex items-center gap-2 text-xs font-bold text-[#0A1C3A]">
              <span className="w-3.5 h-3.5 rounded-full bg-sky-400 border border-sky-600 shadow-xs inline-block" />
              <span>Zielmärkte</span>
            </div>
          </div>

          <div className="text-[11px] text-slate-500 italic">
            Tipp: Karte mit Maus / Finger verschieben &amp; Pins für Details anklicken
          </div>
        </div>

        {/* Editor Drawer (Only rendered when showEditor is active) */}
        {showEditor && isEditor && (
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-300 space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-black uppercase text-[#0A1C3A] flex items-center gap-2">
                  <Settings className="w-5 h-5 text-amber-500" />
                  <span>Website-Editor: Pins verwalten</span>
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Fügen Sie neue Standorte, Bekanntheitszonen oder Zielmärkte hinzu oder löschen Sie vorhandene Pins.
                </p>
              </div>

              <button
                type="button"
                onClick={handleResetDefaultPins}
                className="text-xs font-bold text-slate-600 hover:text-[#0A1C3A] underline cursor-pointer"
              >
                Pins auf Original-Zustand zurücksetzen
              </button>
            </div>

            {/* Pin Form */}
            <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 space-y-4 shadow-sm">
              <h4 className="text-xs font-black uppercase text-[#0A1C3A] tracking-wider">
                {editingPin ? "Pin bearbeiten" : "Neuen Pin auf der Weltkarte hinzufügen"}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Name / Stadt / Land
                  </label>
                  <input
                    type="text"
                    value={formLabel}
                    onChange={(e) => setFormLabel(e.target.value)}
                    placeholder="z.B. München, Deutschland"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0A1C3A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Kategorie (Farbe)
                  </label>
                  <select
                    value={formType}
                    onChange={(e) => setFormType(e.target.value as PinType)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0A1C3A]"
                  >
                    <option value="standort">Standort (Gold)</option>
                    <option value="bekanntheit">Produktbekanntheit (Weiß)</option>
                    <option value="zielmarkt">Zielmarkt (Hellblau)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Breitengrad (Lat)
                  </label>
                  <input
                    type="number"
                    step="0.0001"
                    value={formLat}
                    onChange={(e) => setFormLat(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0A1C3A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Längengrad (Lng)
                  </label>
                  <input
                    type="number"
                    step="0.0001"
                    value={formLng}
                    onChange={(e) => setFormLng(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0A1C3A]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Beschreibung (optional)
                  </label>
                  <input
                    type="text"
                    value={formDesc}
                    onChange={(e) => setFormDesc(e.target.value)}
                    placeholder="Details oder Partnerrolle"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0A1C3A]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleSavePin}
                  className="inline-flex items-center gap-2 bg-[#0A1C3A] hover:bg-[#12284c] text-white px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider shadow-md transition cursor-pointer"
                >
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>{editingPin ? "Änderungen speichern" : "Pin auf Karte setzen"}</span>
                </button>

                {editingPin && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingPin(null);
                      setFormLabel("");
                      setFormDesc("");
                    }}
                    className="text-xs font-bold text-slate-500 hover:text-slate-800 underline cursor-pointer"
                  >
                    Abbrechen
                  </button>
                )}
              </div>
            </div>

            {/* Pin List Table */}
            <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-[#0A1C3A] uppercase text-[10px] tracking-wider border-b border-slate-200">
                    <th className="p-3 font-extrabold">Name</th>
                    <th className="p-3 font-extrabold">Typ</th>
                    <th className="p-3 font-extrabold">Koordinaten</th>
                    <th className="p-3 font-extrabold">Beschreibung</th>
                    <th className="p-3 font-extrabold text-right">Aktionen</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {pins.map((pin) => (
                    <tr key={pin.id} className="hover:bg-slate-50/80 transition">
                      <td className="p-3 font-bold text-[#0A1C3A]">{pin.label}</td>
                      <td className="p-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${
                            pin.type === "standort"
                              ? "bg-amber-100 text-amber-900 border-amber-300"
                              : pin.type === "bekanntheit"
                              ? "bg-slate-100 text-slate-800 border-slate-300"
                              : "bg-sky-100 text-sky-900 border-sky-300"
                          }`}
                        >
                          <span
                            className="w-2 h-2 rounded-full inline-block"
                            style={{ backgroundColor: getPinColor(pin.type) }}
                          />
                          {pin.type}
                        </span>
                      </td>
                      <td className="p-3 text-slate-500 font-mono text-[11px]">
                        {pin.lat}, {pin.lng}
                      </td>
                      <td className="p-3 text-slate-600">{pin.description || "—"}</td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleStartEdit(pin)}
                            className="p-1.5 text-slate-600 hover:text-[#0A1C3A] hover:bg-slate-100 rounded-lg transition cursor-pointer"
                            title="Bearbeiten"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeletePin(pin.id)}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                            title="Löschen"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
