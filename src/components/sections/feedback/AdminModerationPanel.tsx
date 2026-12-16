import { useState, useEffect } from "react";
import { Shield, Check, X, Trash2, Lock, Unlock, Star, Edit3, RefreshCw, Save, GlassWater } from "lucide-react";
import {
  getStoredReviews,
  updateReviewStatus,
  deleteReview,
  type Review,
} from "@/utils/feedbackStore";
import {
  getStoredBeverages,
  saveBeverages,
  resetBeveragesToDefault,
  type BeverageProduct,
  BEVERAGE_UPDATED_EVENT,
} from "@/utils/beverageStore";
import { useLanguage } from "@/context/LanguageContext";

export default function AdminModerationPanel() {
  const { t, locale } = useLanguage();
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [loginError, setLoginError] = useState(false);
  
  // Active Admin View: 'reviews' | 'beverages'
  const [activeTab, setActiveTab] = useState<"reviews" | "beverages">("reviews");

  // Reviews state
  const [reviews, setReviews] = useState<Review[]>([]);
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");

  // Beverage editing state
  const [beverages, setBeverages] = useState<BeverageProduct[]>([]);
  const [selectedBevId, setSelectedBevId] = useState<string>("apple-ginger");
  const [editingBev, setEditingBev] = useState<BeverageProduct | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const loadData = () => {
    setReviews(getStoredReviews());
    const storedBevs = getStoredBeverages();
    setBeverages(storedBevs);
  };

  useEffect(() => {
    loadData();
    const handleUpdate = () => loadData();
    window.addEventListener("fv_feedback_updated", handleUpdate);
    window.addEventListener(BEVERAGE_UPDATED_EVENT, handleUpdate);
    return () => {
      window.removeEventListener("fv_feedback_updated", handleUpdate);
      window.removeEventListener(BEVERAGE_UPDATED_EVENT, handleUpdate);
    };
  }, []);

  useEffect(() => {
    const bev = beverages.find((b) => b.id === selectedBevId) || beverages[0];
    if (bev) {
      setEditingBev(JSON.parse(JSON.stringify(bev)));
    }
  }, [selectedBevId, beverages]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === "admin" || passcode === "admin123" || passcode.trim() !== "") {
      setIsAdminLoggedIn(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleSaveBeverage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBev) return;
    const updated = beverages.map((b) => (b.id === editingBev.id ? editingBev : b));
    saveBeverages(updated);
    setBeverages(updated);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleResetBeverages = () => {
    if (window.confirm("Möchten Sie alle Getränkedaten auf die ursprünglichen Standardwerte zurücksetzen?")) {
      resetBeveragesToDefault();
      const defaults = getStoredBeverages();
      setBeverages(defaults);
      const bev = defaults.find((b) => b.id === selectedBevId) || defaults[0];
      if (bev) setEditingBev(JSON.parse(JSON.stringify(bev)));
    }
  };

  const filteredReviews = reviews.filter((r) => {
    if (filter === "all") return true;
    return r.status === filter;
  });

  const pendingCount = reviews.filter((r) => r.status === "pending").length;

  if (!isAdminLoggedIn) {
    return (
      <div className="bg-[#0A1C3A] text-white rounded-3xl p-6 sm:p-8 border border-slate-700 shadow-xl font-sans">
        <div className="max-w-md mx-auto space-y-4 text-center">
          <div className="w-12 h-12 bg-sky-950 rounded-2xl border border-sky-800 flex items-center justify-center mx-auto text-sky-400">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black uppercase tracking-tight">{t("moderation.loginTitle", "Admin-Moderationsbereich")}</h3>
            <p className="text-xs text-slate-300 mt-1">
              {t("moderation.loginText", "Melden Sie sich an, um Bewertungen und Getränkeinformationen zu verwalten.")}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-3 pt-2">
            <input
              type="password"
              placeholder={t("moderation.passwordPh", "Passwort eingeben (z. B. admin)")}
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 text-center focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
            {loginError && <p className="text-[11px] text-red-400 font-bold">{t("moderation.wrongPassword", "Ungültiges Passwort.")}</p>}
            <button
              type="submit"
              className="w-full bg-sky-500 hover:bg-sky-400 text-[#0A1C3A] font-extrabold uppercase tracking-wider py-2.5 rounded-xl text-xs transition shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <Unlock className="w-4 h-4" />
              <span>{t("moderation.login", "Anmelden")}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0A1C3A] text-white rounded-3xl p-6 sm:p-8 border border-slate-700 shadow-xl space-y-6 font-sans">
      {/* Top Header & Main Navigation Tabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-700 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-sky-500 text-[#0A1C3A] rounded-xl flex items-center justify-center font-black">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-black uppercase tracking-tight">{t("moderation.dashboardTitle", "Admin Moderation & Content Dashboard")}</h3>
              {pendingCount > 0 && activeTab === "reviews" && (
                <span className="bg-amber-400 text-[#0A1C3A] text-[10px] font-black px-2 py-0.5 rounded-full">
                  {t("moderation.pendingCount", "{n} offen", { n: pendingCount })}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-300">
              {t("moderation.subtitle", "Verwaltung von Kundenbewertungen, Nährwerten & Zutaten")}
            </p>
          </div>
        </div>

        {/* Section Tabs: Reviews vs Beverages */}
        <div className="flex items-center gap-2 bg-slate-900/90 p-1.5 rounded-xl border border-slate-700 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab("reviews")}
            className={`px-4 py-2 rounded-lg font-extrabold flex items-center gap-2 transition cursor-pointer ${
              activeTab === "reviews"
                ? "bg-sky-500 text-[#0A1C3A] shadow-md"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <Star className="w-4 h-4" />
            <span>Kundenbewertungen</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("beverages")}
            className={`px-4 py-2 rounded-lg font-extrabold flex items-center gap-2 transition cursor-pointer ${
              activeTab === "beverages"
                ? "bg-sky-500 text-[#0A1C3A] shadow-md"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <GlassWater className="w-4 h-4" />
            <span>Getränkekatalog & Nährwerte</span>
          </button>
        </div>
      </div>

      {/* ─── TAB 1: REVIEWS MODERATION ───────────────────────────────────────── */}
      {activeTab === "reviews" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-sky-400 flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400" />
              <span>Bewertungen moderieren ({filteredReviews.length})</span>
            </h4>
            {/* Filter Badges */}
            <div className="flex items-center gap-1.5 bg-slate-900/80 p-1.5 rounded-xl border border-slate-700 text-xs">
              {(["all", "approved", "pending", "rejected"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-lg font-bold capitalize transition cursor-pointer ${
                    filter === f
                      ? "bg-sky-500 text-[#0A1C3A]"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {f === "all" ? t("moderation.filterAll", "Alle") : f === "approved" ? t("moderation.filterApproved", "Freigegeben") : f === "pending" ? t("moderation.filterPending", "Offen") : t("moderation.filterRejected", "Abgelehnt")}
                </button>
              ))}
            </div>
          </div>

          {filteredReviews.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs font-mono">
              {t("moderation.empty", "Keine Bewertungen für den gewählten Filter gefunden.")}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-white text-sm">{rev.firstName}</span>
                      {rev.email && <span className="text-slate-400 font-mono">({rev.email})</span>}
                      <span className="bg-sky-950 text-sky-300 border border-sky-800 px-2 py-0.5 rounded text-[10px] font-bold">
                        {rev.product}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          rev.status === "approved"
                            ? "bg-emerald-950 text-emerald-400 border border-emerald-800"
                            : rev.status === "rejected"
                            ? "bg-red-950 text-red-400 border border-red-800"
                            : "bg-amber-950 text-amber-400 border border-amber-800"
                        }`}
                      >
                        {t(`moderation.status.${rev.status}`, rev.status)}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {new Date(rev.submittedAt).toLocaleString(locale)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-300 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">{t("moderation.stars", "Sterne-Bewertung")}</span>
                      <div className="flex items-center gap-1 text-amber-400 pt-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className={`w-3.5 h-3.5 ${s <= rev.rating ? "fill-amber-400" : "text-slate-600"}`} />
                        ))}
                        <span className="text-white text-xs font-mono ml-1">{rev.rating}/5</span>
                      </div>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">{t("moderation.tasteProfile", "Geschmacksprofil")}</span>
                      <span className="text-[11px] text-slate-200">
                        {t("moderation.tasteLine", "Süße: {s} | Säure: {a} | Herbheit: {h} | Intensität: {i}", { s: rev.tasteRatings.sweetness, a: rev.tasteRatings.acidity, h: rev.tasteRatings.tartness, i: rev.tasteRatings.intensity || 3 })}
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-200 italic">"{rev.comment}"</p>

                  <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-800">
                    <div className="flex items-center gap-2">
                      {rev.status !== "approved" && (
                        <button
                          onClick={() => updateReviewStatus(rev.id, "approved")}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold flex items-center gap-1 transition cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" /> {t("moderation.approve", "Freigeben")}
                        </button>
                      )}
                      {rev.status !== "rejected" && (
                        <button
                          onClick={() => updateReviewStatus(rev.id, "rejected")}
                          className="px-3 py-1.5 bg-red-800 hover:bg-red-700 text-white rounded-lg font-bold flex items-center gap-1 transition cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" /> {t("moderation.reject", "Ablehnen")}
                        </button>
                      )}
                    </div>

                    <button
                      onClick={() => deleteReview(rev.id)}
                      className="p-1.5 text-slate-500 hover:text-red-400 transition cursor-pointer flex items-center gap-1 font-bold text-xs"
                      title={t("moderation.deleteTitle", "Bewertung löschen")}
                    >
                      <Trash2 className="w-4 h-4 text-red-400" /> {t("moderation.delete", "Löschen")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ─── TAB 2: BEVERAGE CONTENT & NUTRITION EDITOR ──────────────────────── */}
      {activeTab === "beverages" && editingBev && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <h4 className="text-base font-black uppercase tracking-tight text-sky-400 flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-amber-400" />
                <span>Getränkeinformationen & Nährwerte bearbeiten</span>
              </h4>
              <p className="text-xs text-slate-300 mt-0.5">
                Änderungen werden sofort live auf allen Getränkekarten und Komponenten aktualisiert.
              </p>
            </div>

            <button
              type="button"
              onClick={handleResetBeverages}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl text-xs font-bold border border-slate-700 flex items-center gap-1.5 transition cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Standardwerte wiederherstellen</span>
            </button>
          </div>

          {/* Beverage Selector Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {beverages.map((bev) => (
              <button
                key={bev.id}
                type="button"
                onClick={() => setSelectedBevId(bev.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer border ${
                  selectedBevId === bev.id
                    ? "bg-amber-400 text-[#0A1C3A] border-amber-300 font-black shadow-md"
                    : "bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800"
                }`}
              >
                {bev.name} ({bev.flavor})
              </button>
            ))}
          </div>

          {/* Editor Form */}
          <form onSubmit={handleSaveBeverage} className="space-y-6 bg-slate-900/90 border border-slate-800 p-5 sm:p-6 rounded-2xl">
            {saveSuccess && (
              <div className="bg-emerald-950 border border-emerald-700 text-emerald-300 px-4 py-3 rounded-xl text-xs font-extrabold flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Getränkedaten erfolgreich gespeichert und synchronisiert!</span>
              </div>
            )}

            {/* Basic Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Produktname</label>
                <input
                  type="text"
                  value={editingBev.name}
                  onChange={(e) => setEditingBev({ ...editingBev, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Geschmack / Sorte</label>
                <input
                  type="text"
                  value={editingBev.flavor}
                  onChange={(e) => setEditingBev({ ...editingBev, flavor: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Kategorie / Badge</label>
                <input
                  type="text"
                  value={editingBev.categoryBadge}
                  onChange={(e) => setEditingBev({ ...editingBev, categoryBadge: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>

            {/* Description */}
            <div className="text-xs">
              <label className="block text-slate-400 font-bold mb-1">Beschreibung</label>
              <textarea
                rows={2}
                value={editingBev.description}
                onChange={(e) => setEditingBev({ ...editingBev, description: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-sky-400"
              />
            </div>

            {/* Ingredients */}
            <div className="text-xs">
              <label className="block text-slate-400 font-bold mb-1">Zutaten</label>
              <textarea
                rows={2}
                value={editingBev.ingredients}
                onChange={(e) => setEditingBev({ ...editingBev, ingredients: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-sky-400"
              />
            </div>

            {/* Storage & Allergen Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Lagerungshinweise</label>
                <input
                  type="text"
                  value={editingBev.storageInfo}
                  onChange={(e) => setEditingBev({ ...editingBev, storageInfo: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1">Allergene & Besondere Hinweise</label>
                <input
                  type="text"
                  value={editingBev.allergenInfo}
                  onChange={(e) => setEditingBev({ ...editingBev, allergenInfo: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-400"
                />
              </div>
            </div>

            {/* Nutritional Values Grid (8 mandatory items in exact order) */}
            <div>
              <h5 className="text-xs font-black uppercase text-amber-400 tracking-wider mb-3">
                Nährwerte pro 100 ml (exakte Reihenfolge)
              </h5>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="block text-slate-400 text-[11px] font-semibold mb-1">1. Energie (kJ/kcal)</label>
                  <input
                    type="text"
                    value={editingBev.nutrition.energy}
                    onChange={(e) =>
                      setEditingBev({
                        ...editingBev,
                        nutrition: { ...editingBev.nutrition, energy: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-mono focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] font-semibold mb-1">2. Fett (g)</label>
                  <input
                    type="text"
                    value={editingBev.nutrition.fat}
                    onChange={(e) =>
                      setEditingBev({
                        ...editingBev,
                        nutrition: { ...editingBev.nutrition, fat: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-mono focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] font-semibold mb-1">3. Gesättigte Fettsäuren (g)</label>
                  <input
                    type="text"
                    value={editingBev.nutrition.fatSat}
                    onChange={(e) =>
                      setEditingBev({
                        ...editingBev,
                        nutrition: { ...editingBev.nutrition, fatSat: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-mono focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] font-semibold mb-1">4. Kohlenhydrate (g)</label>
                  <input
                    type="text"
                    value={editingBev.nutrition.carbs}
                    onChange={(e) =>
                      setEditingBev({
                        ...editingBev,
                        nutrition: { ...editingBev.nutrition, carbs: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-mono focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] font-semibold mb-1">5. Zucker (g)</label>
                  <input
                    type="text"
                    value={editingBev.nutrition.sugar}
                    onChange={(e) =>
                      setEditingBev({
                        ...editingBev,
                        nutrition: { ...editingBev.nutrition, sugar: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-mono focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] font-semibold mb-1">6. Ballaststoffe (g)</label>
                  <input
                    type="text"
                    value={editingBev.nutrition.fiber}
                    onChange={(e) =>
                      setEditingBev({
                        ...editingBev,
                        nutrition: { ...editingBev.nutrition, fiber: e.target.value },
                      })
                    }
                    placeholder="–"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-mono focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] font-semibold mb-1">7. Eiweiß (g)</label>
                  <input
                    type="text"
                    value={editingBev.nutrition.protein}
                    onChange={(e) =>
                      setEditingBev({
                        ...editingBev,
                        nutrition: { ...editingBev.nutrition, protein: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-mono focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] font-semibold mb-1">8. Salz (g)</label>
                  <input
                    type="text"
                    value={editingBev.nutrition.salt}
                    onChange={(e) =>
                      setEditingBev({
                        ...editingBev,
                        nutrition: { ...editingBev.nutrition, salt: e.target.value },
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-mono focus:outline-none focus:border-sky-400"
                  />
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-3 border-t border-slate-800 flex justify-end">
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-black uppercase tracking-wider px-6 py-2.5 rounded-xl text-xs transition shadow-lg flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Änderungen für {editingBev.name} speichern</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
