import { useState, useEffect } from "react";
import { X, Settings, MapPin, Globe, Edit2, Trash2 } from "lucide-react";

export type PinCategory = "standort" | "bekanntheit" | "zielmarkt";

export interface EuropePin {
  id: string;
  label: string;
  countryCode?: string;
  category: PinCategory;
  top: number; // Percentage position (y)
  left: number; // Percentage position (x)
  locationName: string;
  details: string;
}

const MAP_IMAGE_URL =
  "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1796168555895-hjjmynz6.png";

const DEFAULT_EUROPE_PINS: EuropePin[] = [
  // Gold Pins: Unternehmens- und Produktionsstandorte
  {
    id: "de-hq",
    label: "Deutschland (Steinbach im Taunus)",
    countryCode: "DE",
    category: "standort",
    top: 52.8,
    left: 43.5,
    locationName: "Steinbach im Taunus, Deutschland",
    details: "FONTES VITAE Hauptsitz, Unternehmensführung & Kundenservice DACH"
  },
  {
    id: "sk-prod",
    label: "Slowakei (Produktion)",
    countryCode: "SK",
    category: "standort",
    top: 62.5,
    left: 55.0,
    locationName: "Slowakei",
    details: "Produktionsstandort des Herstellers & zertifizierte Tiefenquelle"
  },

  // Weiße Pins: Produktbekanntheit laut Hersteller
  {
    id: "cz-bekannt",
    label: "Tschechien (CZ)",
    countryCode: "CZ",
    category: "bekanntheit",
    top: 59.5,
    left: 51.0,
    locationName: "Tschechien",
    details: "Produktbekanntheit laut Hersteller"
  },
  {
    id: "pl-bekannt",
    label: "Polen (PL)",
    countryCode: "PL",
    category: "bekanntheit",
    top: 48.5,
    left: 49.5,
    locationName: "Polen",
    details: "Produktbekanntheit laut Hersteller"
  },
  {
    id: "sk-bekannt",
    label: "Slowakei (SK)",
    countryCode: "SK",
    category: "bekanntheit",
    top: 64.8,
    left: 53.0,
    locationName: "Slowakei",
    details: "Produktbekanntheit laut Hersteller"
  },

  // Türkise Pins: Zielmärkte von FONTES VITAE
  {
    id: "de-target",
    label: "Deutschland (DE)",
    countryCode: "DE",
    category: "zielmarkt",
    top: 50.2,
    left: 46.2,
    locationName: "Deutschland",
    details: "Fokus-Zielmarkt von FONTES VITAE"
  },
  {
    id: "nl-target",
    label: "Niederlande (NL)",
    countryCode: "NL",
    category: "zielmarkt",
    top: 49.5,
    left: 37.8,
    locationName: "Niederlande",
    details: "Zielmarkt von FONTES VITAE"
  },
  {
    id: "at-target",
    label: "Österreich (AT)",
    countryCode: "AT",
    category: "zielmarkt",
    top: 66.0,
    left: 48.2,
    locationName: "Österreich",
    details: "Zielmarkt von FONTES VITAE"
  },
  {
    id: "ch-target",
    label: "Schweiz (CH)",
    countryCode: "CH",
    category: "zielmarkt",
    top: 67.5,
    left: 38.2,
    locationName: "Schweiz",
    details: "Zielmarkt von FONTES VITAE"
  },
  {
    id: "fi-target",
    label: "Finnland (FI)",
    countryCode: "FI",
    category: "zielmarkt",
    top: 24.0,
    left: 55.8,
    locationName: "Finnland",
    details: "Zielmarkt von FONTES VITAE"
  },
  {
    id: "pl-target",
    label: "Polen (PL)",
    countryCode: "PL",
    category: "zielmarkt",
    top: 52.0,
    left: 52.0,
    locationName: "Polen",
    details: "Zielmarkt von FONTES VITAE"
  }
];

export default function WorldMapSection() {
  const [pins, setPins] = useState<EuropePin[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("fontes_europe_pins");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error(e);
        }
      }
    }
    return DEFAULT_EUROPE_PINS;
  });

  const [activePin, setActivePin] = useState<EuropePin | null>(null);
  const [animatingPinId, setAnimatingPinId] = useState<string | null>(null);
  const [isEditor, setIsEditor] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [editingPin, setEditingPin] = useState<EuropePin | null>(null);

  // Form states for Editor mode
  const [formLabel, setFormLabel] = useState("");
  const [formCategory, setFormCategory] = useState<PinCategory>("standort");
  const [formTop, setFormTop] = useState("50");
  const [formLeft, setFormLeft] = useState("50");
  const [formLocation, setFormLocation] = useState("");
  const [formDetails, setFormDetails] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const inEditor =
        window.self !== window.top ||
        Boolean((window as unknown as { __webildEditorInitialized?: boolean }).__webildEditorInitialized) ||
        window.location.search.includes("editor");
      setIsEditor(inEditor);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("fontes_europe_pins", JSON.stringify(pins));
    }
  }, [pins]);

  const handlePinClick = (pin: EuropePin) => {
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
                category: formCategory,
                top: parseFloat(formTop) || 50,
                left: parseFloat(formLeft) || 50,
                locationName: formLocation || formLabel,
                details: formDetails
              }
            : p
        )
      );
      setEditingPin(null);
    } else {
      const newPin: EuropePin = {
        id: Date.now().toString(),
        label: formLabel,
        category: formCategory,
        top: parseFloat(formTop) || 50,
        left: parseFloat(formLeft) || 50,
        locationName: formLocation || formLabel,
        details: formDetails
      };
      setPins((prev) => [...prev, newPin]);
    }

    setFormLabel("");
    setFormLocation("");
    setFormDetails("");
  };

  const handleStartEdit = (pin: EuropePin) => {
    setEditingPin(pin);
    setFormLabel(pin.label);
    setFormCategory(pin.category);
    setFormTop(pin.top.toString());
    setFormLeft(pin.left.toString());
    setFormLocation(pin.locationName);
    setFormDetails(pin.details);
  };

  const handleDeletePin = (id: string) => {
    setPins((prev) => prev.filter((p) => p.id !== id));
    if (activePin?.id === id) setActivePin(null);
  };

  const handleResetDefaultPins = () => {
    setPins(DEFAULT_EUROPE_PINS);
    if (typeof window !== "undefined") {
      localStorage.removeItem("fontes_europe_pins");
    }
  };

  const getCategoryStyles = (category: PinCategory) => {
    switch (category) {
      case "standort":
        return {
          pinBg: "bg-amber-400",
          border: "border-amber-600",
          ring: "ring-amber-300",
          badgeBg: "bg-amber-100 text-amber-900 border-amber-300",
          badgeText: "Unternehmens- & Produktionsstandorte",
          iconColor: "text-amber-950",
          dotColor: "#f59e0b"
        };
      case "bekanntheit":
        return {
          pinBg: "bg-white",
          border: "border-slate-300",
          ring: "ring-slate-200",
          badgeBg: "bg-slate-100 text-slate-800 border-slate-300",
          badgeText: "Produktbekanntheit laut Hersteller",
          iconColor: "text-slate-900",
          dotColor: "#ffffff"
        };
      case "zielmarkt":
        return {
          pinBg: "bg-cyan-400",
          border: "border-cyan-600",
          ring: "ring-cyan-300",
          badgeBg: "bg-cyan-100 text-cyan-900 border-cyan-300",
          badgeText: "Zielmärkte von FONTES VITAE",
          iconColor: "text-cyan-950",
          dotColor: "#06b6d4"
        };
    }
  };

  return (
    <section className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-6 relative overflow-hidden">
        
        {/* Header Title (Only "INTERNATIONALE PRÄSENZ") */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-[#0A1C3A] tracking-tight">
              INTERNATIONALE PRÄSENZ
            </h2>
            <p className="text-xs sm:text-sm text-[#0A1C3A] leading-relaxed font-medium">
              Unsere Standorte, Produktionsstätten, Bekanntheitsregionen und primären Zielmärkte in Europa.
            </p>
          </div>

          {/* Editor button: ONLY visible when inside Editor mode */}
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

        {/* Static Europe Map Container */}
        <div className="relative w-full rounded-2xl border border-slate-200 overflow-hidden bg-[#b9dcff] shadow-inner select-none">
          {/* Static Map Graphic */}
          <img
            src={MAP_IMAGE_URL}
            alt="Europakarte – FONTES VITAE Internationale Präsenz"
            className="w-full h-auto object-contain block"
          />

          {/* Location Pins Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            {pins.map((pin) => {
              const styles = getCategoryStyles(pin.category);
              const isActive = activePin?.id === pin.id;
              const isAnimating = animatingPinId === pin.id;

              return (
                <div
                  key={pin.id}
                  style={{ top: `${pin.top}%`, left: `${pin.left}%` }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto z-20"
                >
                  <button
                    type="button"
                    onClick={() => handlePinClick(pin)}
                    aria-label={`Pin: ${pin.label}`}
                    className={`relative group flex items-center justify-center p-1.5 rounded-full transition-all duration-200 cursor-pointer shadow-md focus:outline-none ${
                      styles.pinBg
                    } ${styles.border} border-2 ${
                      isActive ? "scale-125 ring-4 " + styles.ring : "hover:scale-110"
                    } ${isAnimating ? "animate-bounce" : ""}`}
                  >
                    {/* Inner Pin Icon */}
                    <MapPin className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${styles.iconColor} fill-current`} />

                    {/* Subtle Pulse Animation when selected or clicked */}
                    {isAnimating && (
                      <span className="absolute -inset-1.5 rounded-full bg-amber-400/50 animate-ping pointer-events-none" />
                    )}

                    {/* Tooltip on hover (Desktop) */}
                    <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#0A1C3A] text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none">
                      {pin.label}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Compact Info Bubble Window when Pin is Clicked */}
          {activePin && (
            <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-xs bg-white text-[#0A1C3A] p-4 sm:p-5 rounded-2xl shadow-2xl border border-slate-200 z-40 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-start justify-between gap-2 mb-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${
                    getCategoryStyles(activePin.category).badgeBg
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full inline-block"
                    style={{ backgroundColor: getCategoryStyles(activePin.category).dotColor }}
                  />
                  {getCategoryStyles(activePin.category).badgeText}
                </span>

                <button
                  type="button"
                  onClick={() => setActivePin(null)}
                  className="p-1 hover:bg-slate-100 rounded-full text-slate-500 transition cursor-pointer"
                  aria-label="Info schließen"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h4 className="text-sm sm:text-base font-black uppercase text-[#0A1C3A] leading-tight">
                {activePin.locationName || activePin.label}
              </h4>

              {activePin.details && (
                <p className="text-xs text-[#0A1C3A] mt-1 font-medium leading-relaxed">
                  {activePin.details}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Legende: Directly below the map */}
        <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
          <span className="text-xs font-black uppercase text-[#0A1C3A] tracking-wider block">
            Legende:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Gold Pin */}
            <div className="flex items-start gap-2.5 text-xs text-[#0A1C3A]">
              <span className="w-4 h-4 rounded-full bg-amber-400 border-2 border-amber-600 shrink-0 mt-0.5 shadow-xs" />
              <div>
                <span className="font-extrabold block">Unternehmens- &amp; Produktionsstandorte</span>
                <span className="text-[11px] text-[#0A1C3A] font-medium">Deutschland (Steinbach im Taunus), Slowakei</span>
              </div>
            </div>

            {/* White Pin */}
            <div className="flex items-start gap-2.5 text-xs text-[#0A1C3A]">
              <span className="w-4 h-4 rounded-full bg-white border-2 border-slate-300 shrink-0 mt-0.5 shadow-xs" />
              <div>
                <span className="font-extrabold block">Produktbekanntheit laut Hersteller</span>
                <span className="text-[11px] text-[#0A1C3A] font-medium">Tschechien (CZ), Polen (PL), Slowakei (SK)</span>
              </div>
            </div>

            {/* Turquoise Pin */}
            <div className="flex items-start gap-2.5 text-xs text-[#0A1C3A]">
              <span className="w-4 h-4 rounded-full bg-cyan-400 border-2 border-cyan-600 shrink-0 mt-0.5 shadow-xs" />
              <div>
                <span className="font-extrabold block">Zielmärkte von FONTES VITAE</span>
                <span className="text-[11px] text-[#0A1C3A] font-medium">
                  Deutschland, Niederlande, Österreich, Schweiz, Finnland, Polen
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Über Europa hinaus */}
        <div className="bg-[#0A1C3A] text-white p-6 sm:p-8 rounded-2xl shadow-lg space-y-3 relative overflow-hidden">
          <div className="flex items-center gap-2 text-sky-400">
            <Globe className="w-5 h-5 shrink-0" />
            <span className="text-xs font-extrabold uppercase tracking-widest text-sky-400">
              Internationale Reichweite
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-tight">
            Über Europa hinaus
          </h3>

          <div className="space-y-2 max-w-3xl">
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
              Unsere Produkte sind laut Hersteller auch in den USA, Japan und weiteren Ländern bekannt.
            </p>
            <p className="text-xs sm:text-sm text-sky-200 leading-relaxed font-semibold">
              Lieferungen in weitere Länder sind auf individuelle Anfrage möglich.
            </p>
          </div>
        </div>

        {/* Editor Drawer (Only rendered when showEditor is active inside Editor mode) */}
        {showEditor && isEditor && (
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-300 space-y-6 animate-in fade-in duration-200 mt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-black uppercase text-[#0A1C3A] flex items-center gap-2">
                  <Settings className="w-5 h-5 text-amber-500" />
                  <span>Website-Editor: Europakarte Pins verwalten</span>
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Bearbeiten Sie Positionen (Prozent von Oben % und Links %) der Pins auf der Europakarte.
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
                {editingPin ? "Pin bearbeiten" : "Neuen Pin auf der Karte hinzufügen"}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Name / Beschriftung
                  </label>
                  <input
                    type="text"
                    value={formLabel}
                    onChange={(e) => setFormLabel(e.target.value)}
                    placeholder="z.B. Deutschland (DE)"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0A1C3A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Kategorie (Farbe)
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as PinCategory)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0A1C3A]"
                  >
                    <option value="standort">Standort (Gold)</option>
                    <option value="bekanntheit">Produktbekanntheit (Weiß)</option>
                    <option value="zielmarkt">Zielmarkt (Türkis)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Position Oben (Top %)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={formTop}
                    onChange={(e) => setFormTop(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0A1C3A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Position Links (Left %)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={formLeft}
                    onChange={(e) => setFormLeft(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0A1C3A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Ortsname (für Info-Bubble)
                  </label>
                  <input
                    type="text"
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    placeholder="z.B. Steinbach im Taunus"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0A1C3A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Details / Beschreibung
                  </label>
                  <input
                    type="text"
                    value={formDetails}
                    onChange={(e) => setFormDetails(e.target.value)}
                    placeholder="Beschreibungstext"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#0A1C3A]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleSavePin}
                  className="bg-[#0A1C3A] hover:bg-[#12284c] text-white px-5 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider shadow-md transition cursor-pointer"
                >
                  {editingPin ? "Änderungen speichern" : "Pin hinzufügen"}
                </button>

                {editingPin && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingPin(null);
                      setFormLabel("");
                      setFormDetails("");
                    }}
                    className="text-xs font-bold text-slate-500 hover:text-slate-800 underline cursor-pointer"
                  >
                    Abbrechen
                  </button>
                )}
              </div>
            </div>

            {/* Pins Table */}
            <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-[#0A1C3A] uppercase text-[10px] tracking-wider border-b border-slate-200">
                    <th className="p-3 font-extrabold">Name</th>
                    <th className="p-3 font-extrabold">Kategorie</th>
                    <th className="p-3 font-extrabold">Position (Top / Left %)</th>
                    <th className="p-3 font-extrabold">Details</th>
                    <th className="p-3 font-extrabold text-right">Aktionen</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {pins.map((pin) => (
                    <tr key={pin.id} className="hover:bg-slate-50 transition">
                      <td className="p-3 font-bold text-[#0A1C3A]">{pin.label}</td>
                      <td className="p-3">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${
                            getCategoryStyles(pin.category).badgeBg
                          }`}
                        >
                          {pin.category}
                        </span>
                      </td>
                      <td className="p-3 text-slate-500 font-mono text-[11px]">
                        Top: {pin.top}%, Left: {pin.left}%
                      </td>
                      <td className="p-3 text-slate-600">{pin.details}</td>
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
