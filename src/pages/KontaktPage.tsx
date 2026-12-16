import { useState, useEffect, useRef, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { sendToOwner } from "@/lib/sendToOwner";
import HeaderBanner from "@/components/sections/hero/HeaderBanner";
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Send,
  FileText,
  User,
  Building2,
  Sparkles,
  Check,
  ExternalLink,
  Headphones
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "motion/react";

const ORIGINAL_CAN_IMAGE = "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1796158404957-owiwk54k.png";
const CUSTOM_CAN_IMAGE = "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1796158404958-3la25is3.png";

export default function KontaktPage() {
  const { openLegalModal } = useCart();
  const { t } = useLanguage();
  const location = useLocation();

  // Tab State: B2B default, toggleable to B2C
  const [activeTab, setActiveTab] = useState<"b2b" | "b2c">("b2b");

  // B2C Form state
  const [b2cFormData, setB2cFormData] = useState({
    vorname: "",
    nachname: "",
    email: "",
    phone: "",
    anfrage: "",
    privacyAccepted: false,
  });

  // B2B Form state
  const [b2bFormData, setB2bFormData] = useState({
    company: "",
    contactPerson: "",
    email: "",
    phone: "",
    category: "Getränke-Großhandel",
    customBranding: false,
    message: "",
    privacyAccepted: false,
  });

  // Detect URL search query or hash on mount/location change (e.g., /kontakt?tab=b2c or /kontakt#b2c)
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const tabParam = searchParams.get("tab") || searchParams.get("type");
    if (tabParam === "b2c" || location.hash === "#b2c") {
      setActiveTab("b2c");
    } else if (tabParam === "b2b" || location.hash === "#b2b") {
      setActiveTab("b2b");
    }

    const industryParam = searchParams.get("industry");
    const solutionParam = searchParams.get("solution");
    if (industryParam || solutionParam) {
      setActiveTab("b2b");
      const details: string[] = [];
      if (industryParam) details.push(`Branche: ${industryParam}`);
      if (solutionParam) details.push(`Gewünschte Getränkelösung: ${solutionParam}`);
      
      setB2bFormData((prev) => ({
        ...prev,
        message: prev.message ? prev.message : `Anfrage für ${details.join(" | ")}.`
      }));
    }
  }, [location]);

  // Submission Status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // B2C Form Submit Handler
  const handleB2cSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!b2cFormData.vorname.trim()) {
      setErrorMessage(t("kontakt.error.firstName", "Bitte geben Sie Ihren Vornamen ein."));
      setSubmitStatus("error");
      return;
    }
    if (!b2cFormData.nachname.trim()) {
      setErrorMessage(t("kontakt.error.lastName", "Bitte geben Sie Ihren Nachnamen ein."));
      setSubmitStatus("error");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!b2cFormData.email.trim() || !emailRegex.test(b2cFormData.email.trim())) {
      setErrorMessage(t("kontakt.error.email", "Bitte geben Sie eine gültige E-Mail-Adresse ein."));
      setSubmitStatus("error");
      return;
    }
    if (!b2cFormData.anfrage.trim()) {
      setErrorMessage(t("kontakt.error.message", "Bitte geben Sie Ihre Anfrage ein."));
      setSubmitStatus("error");
      return;
    }
    if (!b2cFormData.privacyAccepted) {
      setErrorMessage(t("kontakt.error.privacy", "Bitte stimmen Sie der Datenschutzerklärung zu, um fortzufahren."));
      setSubmitStatus("error");
      return;
    }

    setIsSubmitting(true);

    sendToOwner(
      {
        name: `${b2cFormData.vorname} ${b2cFormData.nachname}`,
        email: b2cFormData.email,
        telefon: b2cFormData.phone || "Nicht angegeben",
        message: b2cFormData.anfrage,
      },
      "B2C Kontaktanfrage (Privatkunde)",
    )
      .then(() => {
        setSubmitStatus("success");
        setB2cFormData({
          vorname: "",
          nachname: "",
          email: "",
          phone: "",
          anfrage: "",
          privacyAccepted: false,
        });
      })
      .catch(() => {
        setErrorMessage(t("kontakt.error.sendB2c", "Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@fontes-vitae.com."));
        setSubmitStatus("error");
      })
      .finally(() => setIsSubmitting(false));
  };

  // B2B Form Submit Handler
  const handleB2bSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!b2bFormData.company.trim()) {
      setErrorMessage(t("kontakt.error.company", "Bitte geben Sie Ihren Firmennamen ein."));
      setSubmitStatus("error");
      return;
    }
    if (!b2bFormData.contactPerson.trim()) {
      setErrorMessage(t("kontakt.error.contactPerson", "Bitte geben Sie den Namen des Ansprechpartners ein."));
      setSubmitStatus("error");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!b2bFormData.email.trim() || !emailRegex.test(b2bFormData.email.trim())) {
      setErrorMessage(t("kontakt.error.email", "Bitte geben Sie eine gültige E-Mail-Adresse ein."));
      setSubmitStatus("error");
      return;
    }
    if (!b2bFormData.phone.trim()) {
      setErrorMessage(t("kontakt.error.phone", "Bitte geben Sie Ihre Telefonnummer für Rückfragen ein."));
      setSubmitStatus("error");
      return;
    }
    if (!b2bFormData.privacyAccepted) {
      setErrorMessage(t("kontakt.error.privacy", "Bitte stimmen Sie der Datenschutzerklärung zu, um fortzufahren."));
      setSubmitStatus("error");
      return;
    }

    setIsSubmitting(true);

    sendToOwner(
      {
        firma: b2bFormData.company,
        ansprechpartner: b2bFormData.contactPerson,
        email: b2bFormData.email,
        telefon: b2bFormData.phone,
        kategorie: b2bFormData.category,
        individuellesDosenbranding: b2bFormData.customBranding
          ? "Ja – Interesse an eigenem Markenlogo auf Dosen"
          : "Nein – Standardprodukt",
        message: b2bFormData.message || "Keine zusätzliche Nachricht angegeben.",
      },
      "B2B Partnerantrag & Geschäftsanfrage",
    )
      .then(() => {
        setSubmitStatus("success");
        setB2bFormData({
          company: "",
          contactPerson: "",
          email: "",
          phone: "",
          category: "Getränke-Großhandel",
          customBranding: false,
          message: "",
          privacyAccepted: false,
        });
      })
      .catch(() => {
        setErrorMessage(t("kontakt.error.sendB2b", "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@fontes-vitae.com."));
        setSubmitStatus("error");
      })
      .finally(() => setIsSubmitting(false));
  };

  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100 percentage
  const sliderRef = useRef<HTMLDivElement>(null);

  return (
    <div className="bg-transparent min-h-svh font-sans text-[#0A1C3A] pb-16">
      {/* Hero Header Banner */}
      <HeaderBanner
        title={t("kontakt.hero.title", "KONTAKT")}
        subtitle={t("kontakt.hero.subtitle", "Haben Sie Fragen zu unseren FONTES VITAE H2 Wasserstoff-Wasser Produkten, Ihrer Bestellung oder geschäftlichen Kooperationen? Unser Team ist gerne für Sie da.")}
        badge={t("kontakt.hero.badge", "Kundenservice & B2B Anfragen")}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
        
        {/* 1. B2B / B2C KONTAKTFORMULAR (VOLLE INHALTSBREITE) */}
        <div id="form-card" className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl space-y-8">
          
          {/* B2B / B2C UMSCHALTER OVER FULL WIDTH */}
          <div className="space-y-6">
            <div className="flex bg-slate-100 p-1.5 rounded-full border border-slate-200 shadow-inner max-w-2xl mx-auto">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("b2b");
                  setSubmitStatus("idle");
                }}
                className={`flex-1 py-3 px-4 sm:px-6 rounded-full text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2.5 ${
                  activeTab === "b2b"
                    ? "bg-[#0A1C3A] text-white shadow-md"
                    : "text-slate-600 hover:text-[#0A1C3A]"
                }`}
              >
                <Building2 className={`w-4 h-4 ${activeTab === "b2b" ? "text-[#E5B842]" : "text-slate-400"}`} />
                <span>{t("kontakt.tab.b2b", "B2B – Gewerbekunden & Geschäftspartner")}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("b2c");
                  setSubmitStatus("idle");
                }}
                className={`flex-1 py-3 px-4 sm:px-6 rounded-full text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2.5 ${
                  activeTab === "b2c"
                    ? "bg-[#0A1C3A] text-white shadow-md"
                    : "text-slate-600 hover:text-[#0A1C3A]"
                }`}
              >
                <User className={`w-4 h-4 ${activeTab === "b2c" ? "text-sky-400" : "text-slate-400"}`} />
                <span>{t("kontakt.tab.b2c", "B2C – Privatkunden")}</span>
              </button>
            </div>

            {/* Form Title & Subtitle */}
            <div className="text-center space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#0A1C3A] tracking-tight">
                {activeTab === "b2b" ? t("kontakt.form.b2bTitle", "B2B & Geschäftspartner Anfrage") : t("kontakt.form.b2cTitle", "Privatkunden Anfrage")}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
                {activeTab === "b2b"
                  ? t("kontakt.form.b2bSubtitle", "Firmenverpflegung, Großhandel, Fitnessstudios, Hotels oder individuelle Dosenbranding.")
                  : t("kontakt.form.b2cSubtitle", "Fragen zu Wasserstoffwasser, Bestellungen oder Lieferung? Schreiben Sie uns.")}
              </p>
            </div>
          </div>

          {/* Success Message */}
          {submitStatus === "success" && (
            <div className="bg-emerald-50 border border-emerald-300 p-5 rounded-2xl flex items-start gap-3.5 text-emerald-900 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-sm text-emerald-950 mb-1">
                  {activeTab === "b2b" ? t("kontakt.success.b2bTitle", "Vielen Dank für Ihre B2B-Anfrage!") : t("kontakt.success.b2cTitle", "Vielen Dank für Ihre Nachricht!")}
                </p>
                <p>
                  {t("kontakt.success.before", "Ihre Nachricht wurde erfolgreich an ")}<strong className="font-bold">info@fontes-vitae.com</strong>{t("kontakt.success.after", " übermittelt. Unser Team meldet sich umgehend bei Ihnen.")}
                </p>
              </div>
            </div>
          )}

          {/* Error Message */}
          {submitStatus === "error" && errorMessage && (
            <div className="bg-rose-50 border border-rose-300 p-4 rounded-2xl flex items-center gap-3 text-rose-900 text-xs sm:text-sm max-w-2xl mx-auto">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
              <span className="font-semibold">{errorMessage}</span>
            </div>
          )}

          {/* ANIMATED FORM CONTAINER */}
          <AnimatePresence mode="wait">
            {activeTab === "b2b" ? (
              /* B2B FORM */
              <motion.form
                key="b2b-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleB2bSubmit}
                className="space-y-5"
                noValidate
              >
                {/* Row 1: Firmenname | Ansprechpartner */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label htmlFor="b2bCompany" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1.5">
                      {t("kontakt.b2b.company", "Firmenname")} <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="b2bCompany"
                      value={b2bFormData.company}
                      onChange={(e) => setB2bFormData({ ...b2bFormData, company: e.target.value })}
                      placeholder={t("kontakt.b2b.companyPlaceholder", "z. B. BioHealth Fitness GmbH")}
                      required
                      className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A] transition"
                    />
                  </div>
                  <div>
                    <label htmlFor="b2bContact" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1.5">
                      {t("kontakt.b2b.contactPerson", "Ansprechpartner")} <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="b2bContact"
                      value={b2bFormData.contactPerson}
                      onChange={(e) => setB2bFormData({ ...b2bFormData, contactPerson: e.target.value })}
                      placeholder={t("kontakt.b2b.contactPlaceholder", "Max Mustermann")}
                      required
                      className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A] transition"
                    />
                  </div>
                </div>

                {/* Row 2: E-Mail | Telefon | Branche */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                  <div>
                    <label htmlFor="b2bEmail" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1.5">
                      {t("kontakt.field.email", "E-Mail-Adresse")} <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="email"
                      id="b2bEmail"
                      value={b2bFormData.email}
                      onChange={(e) => setB2bFormData({ ...b2bFormData, email: e.target.value })}
                      placeholder={t("kontakt.b2b.emailPlaceholder", "b2b@firma.de")}
                      required
                      className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A] transition"
                    />
                  </div>
                  <div>
                    <label htmlFor="b2bPhone" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1.5">
                      {t("kontakt.b2b.phone", "Telefonnummer")} <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="tel"
                      id="b2bPhone"
                      value={b2bFormData.phone}
                      onChange={(e) => setB2bFormData({ ...b2bFormData, phone: e.target.value })}
                      placeholder="+49 176 60945771"
                      required
                      className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A] transition"
                    />
                  </div>
                  <div>
                    <label htmlFor="b2bCategory" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1.5">
                      {t("kontakt.b2b.category", "Branche / Bereich")} <span className="text-rose-600">*</span>
                    </label>
                    <select
                      id="b2bCategory"
                      value={b2bFormData.category}
                      onChange={(e) => setB2bFormData({ ...b2bFormData, category: e.target.value })}
                      className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-3 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A] transition"
                    >
                      <option value="Getränke-Großhandel">{t("kontakt.category.wholesale", "Getränke-Großhandel")}</option>
                      <option value="Fitnessstudio / Biohacking">{t("kontakt.category.fitness", "Fitnessstudio / Biohacking")}</option>
                      <option value="Sportverein / Athleten">{t("kontakt.category.sports", "Sportverein / Athleten")}</option>
                      <option value="Hotel / Spa / Gastronomie">{t("kontakt.category.hotel", "Hotel / Spa / Gastronomie")}</option>
                      <option value="Einzelhandel / Reformhaus">{t("kontakt.category.retail", "Einzelhandel / Reformhaus")}</option>
                      <option value="Sonstiges Unternehmen">{t("kontakt.category.other", "Sonstiges Unternehmen")}</option>
                    </select>
                  </div>
                </div>

                {/* INDIVIDUELLES DOSENBRANDING CHECKBOX */}
                <div className="bg-amber-50/70 p-4 rounded-xl border border-amber-200 transition">
                  <label htmlFor="customBranding" className="flex items-center gap-3 cursor-pointer">
                    <div className="relative flex items-center">
                      <input
                        type="checkbox"
                        id="customBranding"
                        name="customBranding"
                        checked={b2bFormData.customBranding}
                        onChange={(e) => setB2bFormData({ ...b2bFormData, customBranding: e.target.checked })}
                        className="peer h-5 w-5 rounded border-amber-400 text-[#0A1C3A] focus:ring-[#E5B842] cursor-pointer accent-[#E5B842]"
                      />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#0A1C3A] leading-snug">
                      {t("kontakt.b2b.branding", "Ich interessiere mich für individuell gestaltete Getränkedosen mit meinem eigenen Markenlogo.")}
                    </span>
                  </label>
                </div>

                {/* Textarea: Nachricht */}
                <div>
                  <label htmlFor="b2bMessage" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1.5">
                    {t("kontakt.b2b.message", "Ihre Nachricht oder Produktanfrage")}
                  </label>
                  <textarea
                    id="b2bMessage"
                    rows={4}
                    value={b2bFormData.message}
                    onChange={(e) => setB2bFormData({ ...b2bFormData, message: e.target.value })}
                    placeholder={t("kontakt.b2b.messagePlaceholder", "Beschreiben Sie Ihre gewünschten Mengen, Termine oder Fragen ...")}
                    className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-medium focus:outline-none focus:ring-2 focus:ring-[#0A1C3A] resize-y"
                  />
                </div>

                {/* Privacy checkbox */}
                <div className="flex items-start gap-3 bg-[#f4f6f8] p-3.5 rounded-xl border border-slate-200">
                  <input
                    type="checkbox"
                    id="privacyAcceptedB2b"
                    checked={b2bFormData.privacyAccepted}
                    onChange={(e) => setB2bFormData({ ...b2bFormData, privacyAccepted: e.target.checked })}
                    required
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0A1C3A] focus:ring-[#0A1C3A] cursor-pointer accent-[#0A1C3A]"
                  />
                  <label htmlFor="privacyAcceptedB2b" className="text-xs text-slate-700 leading-snug cursor-pointer">
                    {t("kontakt.b2b.privacy", "Ich stimme zu, dass meine Daten zur B2B-Kontaktaufnahme gespeichert werden. Mehr unter")}{" "}
                    <button
                      type="button"
                      onClick={() => openLegalModal("datenschutz")}
                      className="font-bold text-[#0A1C3A] underline"
                    >
                      {t("kontakt.privacy.link", "Datenschutz")}
                    </button>
                    . <span className="text-rose-600">*</span>
                  </label>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#0A1C3A] hover:bg-[#12284c] text-white py-4 rounded-full font-black uppercase text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2.5 shadow-lg transition transform active:scale-98 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>{t("kontakt.sending", "WIRD GESENDET...")}</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-sky-400" />
                      <span>{t("kontakt.b2b.submit", "B2B-Anfrage absenden")}</span>
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              /* B2C FORM */
              <motion.form
                key="b2c-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleB2cSubmit}
                className="space-y-5"
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label htmlFor="vorname" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1.5">
                      {t("kontakt.b2c.firstName", "Vorname")} <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="vorname"
                      value={b2cFormData.vorname}
                      onChange={(e) => setB2cFormData({ ...b2cFormData, vorname: e.target.value })}
                      placeholder={t("kontakt.b2c.firstNamePlaceholder", "Max")}
                      required
                      className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A] transition"
                    />
                  </div>
                  <div>
                    <label htmlFor="nachname" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1.5">
                      {t("kontakt.b2c.lastName", "Nachname")} <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="nachname"
                      value={b2cFormData.nachname}
                      onChange={(e) => setB2cFormData({ ...b2cFormData, nachname: e.target.value })}
                      placeholder={t("kontakt.b2c.lastNamePlaceholder", "Mustermann")}
                      required
                      className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A] transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1.5">
                      {t("kontakt.field.email", "E-Mail-Adresse")} <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={b2cFormData.email}
                      onChange={(e) => setB2cFormData({ ...b2cFormData, email: e.target.value })}
                      placeholder={t("kontakt.b2c.emailPlaceholder", "max.mustermann@beispiel.de")}
                      required
                      className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A] transition"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1.5">
                      {t("kontakt.b2c.phone", "Telefonnummer (optional)")}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={b2cFormData.phone}
                      onChange={(e) => setB2cFormData({ ...b2cFormData, phone: e.target.value })}
                      placeholder="+49 176 12345678"
                      className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A] transition"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="anfrage" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1.5">
                    {t("kontakt.b2c.message", "Ihre Nachricht")} <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    id="anfrage"
                    rows={4}
                    value={b2cFormData.anfrage}
                    onChange={(e) => setB2cFormData({ ...b2cFormData, anfrage: e.target.value })}
                    placeholder={t("kontakt.b2c.messagePlaceholder", "Wie können wir Ihnen weiterhelfen?")}
                    required
                    className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-medium focus:outline-none focus:ring-2 focus:ring-[#0A1C3A] resize-y"
                  />
                </div>

                <div className="flex items-start gap-3 bg-[#f4f6f8] p-3.5 rounded-xl border border-slate-200">
                  <input
                    type="checkbox"
                    id="privacyAcceptedB2c"
                    checked={b2cFormData.privacyAccepted}
                    onChange={(e) => setB2cFormData({ ...b2cFormData, privacyAccepted: e.target.checked })}
                    required
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0A1C3A] focus:ring-[#0A1C3A] cursor-pointer accent-[#0A1C3A]"
                  />
                  <label htmlFor="privacyAcceptedB2c" className="text-xs text-slate-700 leading-snug cursor-pointer">
                    {t("kontakt.b2c.privacy", "Ich stimme zu, dass meine Angaben zur Kontaktaufnahme gespeichert werden. Mehr unter")}{" "}
                    <button
                      type="button"
                      onClick={() => openLegalModal("datenschutz")}
                      className="font-bold text-[#0A1C3A] underline"
                    >
                      {t("kontakt.privacy.link", "Datenschutz")}
                    </button>
                    . <span className="text-rose-600">*</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#0A1C3A] hover:bg-[#12284c] text-white py-4 rounded-full font-black uppercase text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2.5 shadow-lg transition transform active:scale-98 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>{t("kontakt.sending", "WIRD GESENDET...")}</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-sky-400" />
                      <span>{t("kontakt.b2c.submit", "Anfrage absenden")}</span>
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* 2. BEREICH "IHRE MARKE. UNSERE QUALITÄT." (BEIDE B2B & B2C SICHTBAR) */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-sky-100/80 px-3.5 py-1.5 rounded-full inline-block border border-sky-300/60 mb-3">
                  {t("kontakt.branding.badge", "INDIVIDUELLES DOSENBRANDING")}
                </span>
                <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#0A1C3A]">
                  {t("kontakt.branding.titleA", "Ihre Marke.")} <span className="text-[#E5B842]">{t("kontakt.branding.titleB", "Unsere Qualität.")}</span>
                </h2>
                <p className="text-sm sm:text-base font-bold text-slate-700 mt-2">
                  {t("kontakt.branding.lead", "Individuelles Dosenbranding für unsere Geschäftspartner.")}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                  {t("kontakt.branding.text", "Ob für Firmenveranstaltungen, Messen, Sportevents und exklusive Promotion-Aktionen – verleihen Sie reinstem Wasserstoff-Wasser Ihren eigenen Markenauftritt.")}
                </p>
              </div>

              {/* Vorteils-Punkte */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0A1C3A] block mb-2">
                  {t("kontakt.branding.benefits", "Vorteile auf einen Blick:")}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-bold text-slate-800">
                  <div className="flex items-center gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <Check className="w-4 h-4 text-[#E5B842] shrink-0" />
                    <span>{t("kontakt.branding.benefit1", "Ihr eigenes Markenlogo")}</span>
                  </div>
                  <div className="flex items-center gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <Check className="w-4 h-4 text-[#E5B842] shrink-0" />
                    <span>{t("kontakt.branding.benefit2", "Individuelles Dosendesign")}</span>
                  </div>
                  <div className="flex items-center gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <Check className="w-4 h-4 text-[#E5B842] shrink-0" />
                    <span>{t("kontakt.branding.benefit3", "Gleiche Premium-Qualität")}</span>
                  </div>
                  <div className="flex items-center gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <Check className="w-4 h-4 text-[#E5B842] shrink-0" />
                    <span>{t("kontakt.branding.benefit4", "Ideal für Events & Promotion")}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: INTERAKTIVER VORHER-NACHHER-SLIDER */}
            <div className="lg:col-span-6 space-y-4">
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 shadow-inner flex flex-col items-center justify-center relative">
                
                {/* Header Tag for Can Comparison */}
                <div className="w-full flex items-center justify-between mb-3 px-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0A1C3A] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#E5B842]" />
                    {t("kontakt.slider.label", "Vorher / Nachher Vergleich")}
                  </span>
                  <span className="text-[10px] font-bold text-[#0A1C3A] bg-[#E5B842]/20 border border-[#E5B842]/50 px-2.5 py-0.5 rounded-full">
                    {t("kontakt.slider.example", "Designbeispiel")}
                  </span>
                </div>

                {/* BEFORE-AFTER CAN COMPARE SLIDER CONTAINER */}
                <div
                  ref={sliderRef}
                  className="relative w-full h-72 sm:h-80 rounded-xl overflow-hidden bg-gradient-to-b from-slate-100 to-slate-200 flex items-center justify-center select-none shadow-sm"
                >
                  {/* LAYER 1: BEFORE (Original Fontes Vitae Blue Can) - Right Side */}
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    <img
                      src={ORIGINAL_CAN_IMAGE}
                      alt={t("kontakt.slider.originalAlt", "Original Fontes Vitae Dose")}
                      className="max-h-full max-w-full object-contain drop-shadow-md"
                    />
                    <span className="absolute bottom-3 right-3 bg-[#0A1C3A]/80 text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md backdrop-blur-sm pointer-events-none">
                      {t("kontakt.slider.original", "Original Dose")}
                    </span>
                  </div>

                  {/* LAYER 2: AFTER (Custom Design Can) - Left Side clipped by sliderPosition */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                  >
                    <div className="w-full h-full flex items-center justify-center p-4 bg-gradient-to-b from-slate-100 to-slate-200">
                      <img
                        src={CUSTOM_CAN_IMAGE}
                        alt={t("kontakt.slider.customAlt", "Individualisiertes Designbeispiel")}
                        className="max-h-full max-w-full object-contain drop-shadow-xl"
                      />
                      <span className="absolute bottom-3 left-3 bg-[#E5B842] text-[#0A1C3A] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-md pointer-events-none">
                        {t("kontakt.slider.custom", "Custom Design")}
                      </span>
                    </div>
                  </div>

                  {/* VERTICAL SLIDER DIVIDER LINE */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-[#E5B842] shadow-[0_0_8px_rgba(229,184,66,0.8)] pointer-events-none z-10"
                    style={{ left: `${sliderPosition}%` }}
                  />

                  {/* VERTICAL SLIDER HANDLE / KNOB (< | >) */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#E5B842] text-[#0A1C3A] flex items-center justify-center shadow-lg border-2 border-white z-20 pointer-events-none transition-transform"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="flex items-center text-[10px] font-black">
                      ‹›
                    </div>
                  </div>

                  {/* INVISIBLE RANGE INPUT OVERLAY FOR MOUSE & TOUCH DRAGGING */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderPosition}
                    onChange={(e) => setSliderPosition(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                    aria-label={t("kontakt.slider.aria", "Vorher-Nachher Dosen-Vergleich Regler")}
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 3. KONTAKT-DATEN & GOOGLE MAPS (IM UNTEREN BEREICH) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          
          {/* DIREKTER KONTAKT CARD (LIGHT THEME) */}
          <div className="bg-white text-[#0A1C3A] p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-between border border-slate-200 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-400/40 text-amber-700 flex items-center justify-center shrink-0">
                  <Headphones className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#0A1C3A]">
                  {t("kontakt.direct.title", "Direkter Kontakt")}
                </h3>
              </div>

              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                {t("kontakt.direct.text", `Haben Sie Fragen oder benötigen Sie persönliche Unterstützung? Wir antworten werktags innerhalb von 24 Stunden.

Wir sind erreichbar von Montag bis Freitag:
09:00 bis 12:00 und 13:00 bis 18 Uhr`)}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-200">
              <a
                href="tel:+4917660945771"
                className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition group"
              >
                <div className="w-9 h-9 rounded-xl bg-[#0A1C3A] text-sky-400 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] font-bold uppercase tracking-wider block">{t("kontakt.direct.phone", "Telefon")}</span>
                  <span className="text-sm font-extrabold text-[#0A1C3A] group-hover:text-amber-600 transition">
                    +49 176 60945771
                  </span>
                </div>
              </a>

              <a
                href="mailto:info@fontes-vitae.com"
                className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition group"
              >
                <div className="w-9 h-9 rounded-xl bg-[#0A1C3A] text-sky-400 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] font-bold uppercase tracking-wider block">{t("kontakt.direct.email", "E-Mail")}</span>
                  <span className="text-sm font-extrabold text-[#0A1C3A] group-hover:text-amber-600 transition">
                    info@fontes-vitae.com
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* UNSER STANDORT CARD (WITH INTERACTIVE GOOGLE MAP) */}
          <div className="bg-white text-[#0A1C3A] p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#0A1C3A]/10 border border-[#0A1C3A]/20 text-[#0A1C3A] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-rose-600" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#0A1C3A]">
                  {t("kontakt.location.title", "Unser Standort")}
                </h3>
              </div>

              <div className="text-xs sm:text-sm font-semibold text-slate-700 leading-snug space-y-0.5">
                <p className="font-extrabold text-[#0A1C3A] text-base">FONTES VITAE</p>
                <p>Industriestraße 23 A</p>
                <p>61449 Steinbach (Taunus)</p>
                <p>Deutschland</p>
              </div>
            </div>

            {/* EMBEDDED INTERACTIVE GOOGLE MAP BOX */}
            <div className="w-full h-44 sm:h-48 rounded-2xl overflow-hidden border border-slate-200 relative bg-slate-100 shadow-inner group">
              <iframe
                title={t("kontakt.location.mapTitle", "FONTES VITAE Standort - Industriestr. 25 A, 69469 Weinheim")}
                src="https://maps.google.com/maps?q=Industriestr.%2025%20A,%2069469%20Weinheim&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* OVERLAY BADGE WITH EXTERNAL LINK */}
              <a
                href="https://maps.google.com/?q=Industriestr.+25+A,+69469+Weinheim"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-2.5 right-2.5 bg-[#0A1C3A] text-white text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-md hover:bg-[#12284c] transition"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3 h-3 text-[#E5B842]" />
              </a>
            </div>
          </div>

        </div>

        {/* IMPRESSUM & RECHTLICHES FOOTER BAR */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-md border border-slate-100">
          <div>
            <h3 className="text-sm font-black uppercase text-[#0A1C3A] tracking-tight">{t("kontakt.legal.title", "Rechtliche Angaben & Impressum")}</h3>
            <p className="text-xs text-slate-600 mt-0.5">{t("kontakt.legal.text", "Anbieterkennzeichnung & Rechtliches gemäß § 5 DDG für FONTES VITAE.")}</p>
          </div>
          <button
            type="button"
            onClick={() => openLegalModal("impressum")}
            className="inline-flex items-center gap-2 bg-[#0A1C3A] hover:bg-[#12284c] text-white px-6 py-3 rounded-full text-xs font-black uppercase tracking-wider shadow-md transition transform active:scale-95 shrink-0"
          >
            <FileText className="w-4 h-4 text-sky-400" />
            <span>{t("kontakt.legal.open", "Impressum öffnen")}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
