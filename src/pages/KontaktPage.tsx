import { useState, useEffect, type FormEvent } from "react";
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
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Check
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "motion/react";

interface DesignExample {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
}

export default function KontaktPage() {
  const { openLegalModal } = useCart();
  const location = useLocation();

  // Tab State: B2C vs B2B
  const [activeTab, setActiveTab] = useState<"b2c" | "b2b">("b2c");

  // Detect URL search query or hash on mount/location change (e.g., /kontakt?tab=b2b or /kontakt#b2b)
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    if (
      searchParams.get("tab") === "b2b" ||
      searchParams.get("type") === "b2b" ||
      location.hash === "#b2b"
    ) {
      setActiveTab("b2b");
    }
  }, [location]);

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

  // Submission Status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // B2C Form Submit Handler
  const handleB2cSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!b2cFormData.vorname.trim()) {
      setErrorMessage("Bitte geben Sie Ihren Vornamen ein.");
      setSubmitStatus("error");
      return;
    }
    if (!b2cFormData.nachname.trim()) {
      setErrorMessage("Bitte geben Sie Ihren Nachnamen ein.");
      setSubmitStatus("error");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!b2cFormData.email.trim() || !emailRegex.test(b2cFormData.email.trim())) {
      setErrorMessage("Bitte geben Sie eine gültige E-Mail-Adresse ein.");
      setSubmitStatus("error");
      return;
    }
    if (!b2cFormData.anfrage.trim()) {
      setErrorMessage("Bitte geben Sie Ihre Anfrage ein.");
      setSubmitStatus("error");
      return;
    }
    if (!b2cFormData.privacyAccepted) {
      setErrorMessage("Bitte stimmen Sie der Datenschutzerklärung zu, um fortzufahren.");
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
        setErrorMessage("Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@fontes-vitae.com.");
        setSubmitStatus("error");
      })
      .finally(() => setIsSubmitting(false));
  };

  // B2B Form Submit Handler
  const handleB2bSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!b2bFormData.company.trim()) {
      setErrorMessage("Bitte geben Sie Ihren Firmennamen ein.");
      setSubmitStatus("error");
      return;
    }
    if (!b2bFormData.contactPerson.trim()) {
      setErrorMessage("Bitte geben Sie den Namen des Ansprechpartners ein.");
      setSubmitStatus("error");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!b2bFormData.email.trim() || !emailRegex.test(b2bFormData.email.trim())) {
      setErrorMessage("Bitte geben Sie eine gültige E-Mail-Adresse ein.");
      setSubmitStatus("error");
      return;
    }
    if (!b2bFormData.phone.trim()) {
      setErrorMessage("Bitte geben Sie Ihre Telefonnummer für Rückfragen ein.");
      setSubmitStatus("error");
      return;
    }
    if (!b2bFormData.privacyAccepted) {
      setErrorMessage("Bitte stimmen Sie der Datenschutzerklärung zu, um fortzufahren.");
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
        setErrorMessage("Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@fontes-vitae.com.");
        setSubmitStatus("error");
      })
      .finally(() => setIsSubmitting(false));
  };

  // B2B Design Examples Slider Data (Flexibly manageable)
  const designExamples: DesignExample[] = [
    {
      id: "silver-h2-classic",
      title: "Clean & Pure H₂ Classic",
      subtitle: "Edles Metallic-Aluminium-Design",
      description: "Puristisches Design in gebürsteter Aluminium-Optik. Perfekt geeignet für Premium-Fitnessstudios, Biohacking-Zentren, Spas und Luxushotels.",
      image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1796158404957-owiwk54k.png",
      tag: "Metallic-Optik",
    },
    {
      id: "full-color-brand-edit",
      title: "360° Full-Color Brand Edition",
      subtitle: "Fotorealistischer Premium-Rundumdruck",
      description: "Vollflächiges Custom-Design mit Ihrem Markenlogo, Slogan und Event-Visuals. Ideal für Firmenfeiern, Messen, Sponsoring und Merchandising.",
      image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1796158404958-3la25is3.png",
      tag: "360° Custom Print",
    },
    {
      id: "black-gold-exclusive",
      title: "Exclusive Hospitality Edition",
      subtitle: "Exklusive Veredelung für Gastronomie & Sport",
      description: "Dunkle Matt-Optik mit feinen Farbakzenten. Verleiht Ihrer Marke einen unverwechselbaren High-End-Auftritt beim Endkunden.",
      image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1796158723387-4w020p97.png",
      tag: "High-End Finish",
    },
  ];

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto slide effect
  useEffect(() => {
    if (activeTab !== "b2b" || isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % designExamples.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeTab, isPaused, designExamples.length]);

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + designExamples.length) % designExamples.length);
  };

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % designExamples.length);
  };

  const handleSelectBrandingInForm = () => {
    setActiveTab("b2b");
    setB2bFormData((prev) => ({ ...prev, customBranding: true }));
    const formElement = document.getElementById("form-card");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-transparent min-h-svh font-sans text-[#0A1C3A] pb-16">
      {/* Hero Header Banner */}
      <HeaderBanner
        title="KONTAKT"
        subtitle="Haben Sie Fragen zu unseren FONTES VITAE H2 Wasserstoff-Wasser Produkten, Ihrer Bestellung oder geschäftlichen Kooperationen? Unser Team ist gerne für Sie da."
        badge="Kundenservice & B2B Anfragen"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 sm:space-y-12">
        {/* Form and Direct Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Direct Info Card */}
          <div className="lg:col-span-5 bg-[#0A1C3A] text-white p-8 sm:p-10 rounded-3xl shadow-xl space-y-8 border border-slate-700">
            <div>
              <span className="text-sky-400 text-xs font-extrabold tracking-widest uppercase block mb-1">
                Direkter Kontakt
              </span>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                FONTES VITAE TEAM
              </h2>
              <p className="text-slate-300 text-xs leading-relaxed mt-2">
                Sie erreichen uns telefonisch oder per E-Mail. Wir freuen uns auf Ihre Anfrage!
              </p>
            </div>

            <div className="space-y-6 text-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-sky-400 flex items-center justify-center shrink-0 border border-white/10">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-slate-400 text-xs font-bold block uppercase tracking-wider">Telefon</span>
                  <a href="tel:017660945171" className="font-extrabold text-white hover:text-sky-300 transition text-base">
                    017660945171
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-sky-400 flex items-center justify-center shrink-0 border border-white/10">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-slate-400 text-xs font-bold block uppercase tracking-wider">E-Mail (Allgemein)</span>
                  <a href="mailto:info@fontes-vitae.com" className="font-extrabold text-white hover:text-sky-300 transition block text-sm sm:text-base">
                    info@fontes-vitae.com
                  </a>
                  <span className="text-slate-400 text-xs font-bold block uppercase tracking-wider mt-2">E-Mail (Bestellungen)</span>
                  <a href="mailto:bestellung@fontes-vitae.com" className="font-extrabold text-white hover:text-sky-300 transition block text-sm">
                    bestellung@fontes-vitae.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-sky-400 flex items-center justify-center shrink-0 border border-white/10">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-slate-400 text-xs font-bold block uppercase tracking-wider">Unternehmenssitz</span>
                  <p className="font-semibold text-slate-200 text-sm leading-snug">
                    FONTES VITAE<br />
                    Industriestr. 23 A<br />
                    61449 Steinbach Ts.<br />
                    Deutschland
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-700/80 text-xs text-slate-300 space-y-1">
              <p className="font-bold text-white">Schnelle Reaktionszeit</p>
              <p>Anfragen werden innerhalb von 24h persönlich beantwortet.</p>
            </div>
          </div>

          {/* Contact Form Card with B2B / B2C Toggle */}
          <div id="form-card" className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-slate-300 shadow-xl space-y-6">
            
            {/* MODERN TAB SWITCHER (B2B vs B2C) */}
            <div className="space-y-4">
              <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 shadow-inner">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("b2c");
                    setSubmitStatus("idle");
                  }}
                  className={`flex-1 py-3 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 ${
                    activeTab === "b2c"
                      ? "bg-[#0A1C3A] text-white shadow-md"
                      : "text-slate-600 hover:text-[#0A1C3A]"
                  }`}
                >
                  <User className="w-4 h-4 text-sky-400" />
                  <span>B2C – Privatkunden</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("b2b");
                    setSubmitStatus("idle");
                  }}
                  className={`flex-1 py-3 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 ${
                    activeTab === "b2b"
                      ? "bg-[#0A1C3A] text-white shadow-md"
                      : "text-slate-600 hover:text-[#0A1C3A]"
                  }`}
                >
                  <Building2 className="w-4 h-4 text-sky-400" />
                  <span>B2B – Gewerbekunden</span>
                </button>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#0A1C3A] tracking-tight">
                  {activeTab === "b2c" ? "Privatkunden Anfrage" : "B2B & Geschäftspartner Anfrage"}
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  {activeTab === "b2c"
                    ? "Fragen zu Wasserstoffwasser, Bestellungen oder Lieferung? Schreiben Sie uns."
                    : "Wiederverkäufer, Großhandel, Fitnessstudios, Hotels oder individuelles Dosenbranding."}
                </p>
              </div>
            </div>

            {/* Success Message */}
            {submitStatus === "success" && (
              <div className="bg-emerald-50 border border-emerald-300 p-5 rounded-2xl flex items-start gap-3.5 text-emerald-900 text-xs leading-relaxed">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm text-emerald-950 mb-1">
                    {activeTab === "b2c" ? "Vielen Dank für Ihre Anfrage!" : "Vielen Dank für Ihre B2B-Anfrage!"}
                  </p>
                  <p>
                    Ihre Nachricht wurde erfolgreich an <strong className="font-bold">info@fontes-vitae.com</strong> gesendet. Unser Vertriebsteam antwortet Ihnen schnellstmöglich.
                  </p>
                </div>
              </div>
            )}

            {/* Error Message */}
            {submitStatus === "error" && errorMessage && (
              <div className="bg-rose-50 border border-rose-300 p-4 rounded-2xl flex items-center gap-3 text-rose-900 text-xs">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <span className="font-semibold">{errorMessage}</span>
              </div>
            )}

            {/* ANIMATED FORM CONTAINER */}
            <AnimatePresence mode="wait">
              {activeTab === "b2c" ? (
                /* B2C FORM */
                <motion.form
                  key="b2c-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleB2cSubmit}
                  className="space-y-4"
                  noValidate
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="vorname" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1">
                        Vorname <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="text"
                        id="vorname"
                        value={b2cFormData.vorname}
                        onChange={(e) => setB2cFormData({ ...b2cFormData, vorname: e.target.value })}
                        placeholder="Max"
                        required
                        className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="nachname" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1">
                        Nachname <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="text"
                        id="nachname"
                        value={b2cFormData.nachname}
                        onChange={(e) => setB2cFormData({ ...b2cFormData, nachname: e.target.value })}
                        placeholder="Mustermann"
                        required
                        className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1">
                        E-Mail-Adresse <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={b2cFormData.email}
                        onChange={(e) => setB2cFormData({ ...b2cFormData, email: e.target.value })}
                        placeholder="max.mustermann@beispiel.de"
                        required
                        className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1">
                        Telefonnummer (optional)
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        value={b2cFormData.phone}
                        onChange={(e) => setB2cFormData({ ...b2cFormData, phone: e.target.value })}
                        placeholder="+49 176 12345678"
                        className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="anfrage" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1">
                      Ihre Nachricht <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="anfrage"
                      rows={4}
                      value={b2cFormData.anfrage}
                      onChange={(e) => setB2cFormData({ ...b2cFormData, anfrage: e.target.value })}
                      placeholder="Wie können wir Ihnen weiterhelfen?"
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
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0A1C3A] focus:ring-[#0A1C3A] cursor-pointer"
                    />
                    <label htmlFor="privacyAcceptedB2c" className="text-xs text-slate-700 leading-snug cursor-pointer">
                      Ich stimme zu, dass meine Angaben zur Kontaktaufnahme gespeichert werden. Mehr unter{" "}
                      <button
                        type="button"
                        onClick={() => openLegalModal("datenschutz")}
                        className="font-bold text-[#0A1C3A] underline"
                      >
                        Datenschutz
                      </button>
                      . <span className="text-rose-600">*</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#0A1C3A] hover:bg-[#12284c] text-white py-4 rounded-xl font-black uppercase text-xs tracking-wider flex items-center justify-center gap-2 shadow-lg transition transform active:scale-98 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>WIRD GESENDET...</span>
                    ) : (
                      <>
                        <span>ANFRAGE SENDEN →</span>
                        <Send className="w-4 h-4 ml-1 text-sky-400" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                /* B2B FORM */
                <motion.form
                  key="b2b-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleB2bSubmit}
                  className="space-y-4"
                  noValidate
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="b2bCompany" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1">
                        Firmenname <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="text"
                        id="b2bCompany"
                        value={b2bFormData.company}
                        onChange={(e) => setB2bFormData({ ...b2bFormData, company: e.target.value })}
                        placeholder="z.B. BioHealth Fitness GmbH"
                        required
                        className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="b2bContact" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1">
                        Ansprechpartner <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="text"
                        id="b2bContact"
                        value={b2bFormData.contactPerson}
                        onChange={(e) => setB2bFormData({ ...b2bFormData, contactPerson: e.target.value })}
                        placeholder="Max Mustermann"
                        required
                        className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="b2bEmail" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1">
                        E-Mail-Adresse <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="email"
                        id="b2bEmail"
                        value={b2bFormData.email}
                        onChange={(e) => setB2bFormData({ ...b2bFormData, email: e.target.value })}
                        placeholder="b2b@firma.de"
                        required
                        className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="b2bPhone" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1">
                        Telefonnummer <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="tel"
                        id="b2bPhone"
                        value={b2bFormData.phone}
                        onChange={(e) => setB2bFormData({ ...b2bFormData, phone: e.target.value })}
                        placeholder="+49 176 60945171"
                        required
                        className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="b2bCategory" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1">
                        Branche / Bereich
                      </label>
                      <select
                        id="b2bCategory"
                        value={b2bFormData.category}
                        onChange={(e) => setB2bFormData({ ...b2bFormData, category: e.target.value })}
                        className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-3 py-3 text-xs text-[#0A1C3A] font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A1C3A]"
                      >
                        <option value="Getränke-Großhandel">Getränke-Großhandel</option>
                        <option value="Fitnessstudio / Biohacking">Fitnessstudio / Biohacking</option>
                        <option value="Sportverein / Athleten">Sportverein / Athleten</option>
                        <option value="Hotel / Spa / Gastronomie">Hotel / Spa / Gastronomie</option>
                        <option value="Einzelhandel / Reformhaus">Einzelhandel / Reformhaus</option>
                        <option value="Sonstiges Unternehmen">Sonstiges Unternehmen</option>
                      </select>
                    </div>
                  </div>

                  {/* CUSTOM CAN BRANDING CHECKBOX (INTEGRIERT) */}
                  <div className="bg-sky-50/80 p-4 rounded-xl border border-sky-300 space-y-1.5 transition">
                    <label htmlFor="customBranding" className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        id="customBranding"
                        name="customBranding"
                        checked={b2bFormData.customBranding}
                        onChange={(e) => setB2bFormData({ ...b2bFormData, customBranding: e.target.checked })}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0A1C3A] focus:ring-[#0A1C3A] cursor-pointer"
                      />
                      <span className="text-xs font-extrabold text-[#0A1C3A] leading-snug">
                        Ich interessiere mich für individuell gestaltete Getränkedosen mit meinem eigenen Markenlogo.
                      </span>
                    </label>
                    <p className="text-[11px] text-slate-600 pl-7">
                      Ein direkter Logo-Upload ist nicht erforderlich. Die individuelle Gestaltung wird anschließend persönlich abgestimmt.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="b2bMessage" className="block text-xs font-bold uppercase tracking-wider text-[#0A1C3A] mb-1">
                      Ihre Nachricht oder Produktanfrage
                    </label>
                    <textarea
                      id="b2bMessage"
                      rows={3}
                      value={b2bFormData.message}
                      onChange={(e) => setB2bFormData({ ...b2bFormData, message: e.target.value })}
                      placeholder="Beschreiben Sie Ihre gewünschten Mengen, Termine oder Fragen..."
                      className="w-full bg-[#f4f6f8] border border-slate-300 rounded-xl px-4 py-3 text-sm text-[#0A1C3A] font-medium focus:outline-none focus:ring-2 focus:ring-[#0A1C3A] resize-y"
                    />
                  </div>

                  <div className="flex items-start gap-3 bg-[#f4f6f8] p-3.5 rounded-xl border border-slate-200">
                    <input
                      type="checkbox"
                      id="privacyAcceptedB2b"
                      checked={b2bFormData.privacyAccepted}
                      onChange={(e) => setB2bFormData({ ...b2bFormData, privacyAccepted: e.target.checked })}
                      required
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0A1C3A] focus:ring-[#0A1C3A] cursor-pointer"
                    />
                    <label htmlFor="privacyAcceptedB2b" className="text-xs text-slate-700 leading-snug cursor-pointer">
                      Ich stimme zu, dass meine Daten zur B2B-Kontaktaufnahme gespeichert werden. Mehr unter{" "}
                      <button
                        type="button"
                        onClick={() => openLegalModal("datenschutz")}
                        className="font-bold text-[#0A1C3A] underline"
                      >
                        Datenschutz
                      </button>
                      . <span className="text-rose-600">*</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#0A1C3A] hover:bg-[#12284c] text-white py-4 rounded-xl font-black uppercase text-xs tracking-wider flex items-center justify-center gap-2 shadow-lg transition transform active:scale-98 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>WIRD GESENDET...</span>
                    ) : (
                      <>
                        <span>B2B-ANFRAGE ABSENDEN →</span>
                        <Send className="w-4 h-4 ml-1 text-sky-400" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* PROMOTION-SLIDER UNTERHALB DES B2B-KONTAKTFORMULARS */}
        {activeTab === "b2b" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-8 pt-8 border-t border-slate-300"
          >
            {/* Slider Section Title & Header */}
            <div className="text-center space-y-3 max-w-3xl mx-auto">
              <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-sky-100 text-sky-900 px-4 py-1.5 rounded-full inline-block border border-sky-300">
                Designbeispiele &amp; Custom Branding
              </span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#0A1C3A]">
                Ihre Marke. Unsere Qualität.
              </h2>
              <p className="text-sm font-bold text-sky-700 uppercase tracking-wide">
                Individuelles Dosenbranding – exklusiv für unsere Geschäftspartner.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Ob für Firmenveranstaltungen, Messen, Sport-Events, Gastronomie oder als exklusives Werbegeschenk – gestalten Sie reinstes H₂-Wasserstoffwasser in Dosen mit Ihrem eigenen Logo und Corporate Design.
              </p>

              <div className="pt-2 flex flex-wrap justify-center gap-3 text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5 bg-white px-3.5 py-1.5 rounded-full border border-slate-300 shadow-sm">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Unverbindliche Anfrage &amp; Erstberatung
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white px-3.5 py-1.5 rounded-full border border-slate-300 shadow-sm">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Kostenlose Vorab-Visualisierung
                </span>
              </div>
            </div>

            {/* Slider Card */}
            <div
              className="bg-white rounded-3xl border border-slate-300 shadow-xl overflow-hidden p-6 sm:p-10 relative"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                {/* Image Container */}
                <div className="md:col-span-5 flex justify-center items-center bg-slate-50 p-6 rounded-2xl border border-slate-200 h-80 sm:h-96 relative">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={designExamples[currentSlideIndex].id}
                      src={designExamples[currentSlideIndex].image}
                      alt={designExamples[currentSlideIndex].title}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="max-h-full max-w-full object-contain drop-shadow-xl"
                    />
                  </AnimatePresence>

                  <span className="absolute top-4 left-4 bg-[#0A1C3A] text-sky-400 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    {designExamples[currentSlideIndex].tag}
                  </span>
                </div>

                {/* Details & Controls */}
                <div className="md:col-span-7 space-y-6 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-sky-600" />
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                        Designbeispiel {currentSlideIndex + 1} von {designExamples.length}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-black text-[#0A1C3A] uppercase tracking-tight">
                      {designExamples[currentSlideIndex].title}
                    </h3>
                    
                    <p className="text-sm font-bold text-sky-700">
                      {designExamples[currentSlideIndex].subtitle}
                    </p>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {designExamples[currentSlideIndex].description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    {/* Navigation Buttons & Dots */}
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        aria-label="Vorheriges Designbeispiel"
                        className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-[#0A1C3A] text-[#0A1C3A] hover:text-white flex items-center justify-center transition border border-slate-300"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      {/* Dots */}
                      <div className="flex items-center gap-1.5 px-2">
                        {designExamples.map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setCurrentSlideIndex(idx)}
                            aria-label={`Gehe zu Beispiel ${idx + 1}`}
                            className={`h-2.5 rounded-full transition-all duration-300 ${
                              idx === currentSlideIndex
                                ? "w-7 bg-[#0A1C3A]"
                                : "w-2.5 bg-slate-300 hover:bg-slate-400"
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={handleNextSlide}
                        aria-label="Nächstes Designbeispiel"
                        className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-[#0A1C3A] text-[#0A1C3A] hover:text-white flex items-center justify-center transition border border-slate-300"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>

                    {/* CTA to activate branding checkbox in form */}
                    <button
                      type="button"
                      onClick={handleSelectBrandingInForm}
                      className="bg-[#0A1C3A] hover:bg-[#12284c] text-white px-5 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider flex items-center gap-2 shadow-md transition transform hover:scale-105 shrink-0"
                    >
                      <ShieldCheck className="w-4 h-4 text-sky-400" />
                      <span>Eigenes Dosenbranding anfragen →</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Responsive Google Maps Section */}
        <div className="space-y-6 pt-6 border-t border-slate-300">
          <div className="text-center space-y-2">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300">
              Standort &amp; Anfahrt
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#0A1C3A]">
              UNSER STANDORT
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
              FONTES VITAE • Industriestr. 23 A, 61449 Steinbach Ts., Deutschland
            </p>
          </div>

          <div className="w-full h-[400px] sm:h-[480px] rounded-3xl overflow-hidden border border-slate-300 shadow-xl relative bg-slate-200">
            <iframe
              title="FONTES VITAE Unternehmensstandort - Industriestr. 23 A, 61449 Steinbach Ts."
              src="https://maps.google.com/maps?q=Industriestr.%2023%20A,%2061449%20Steinbach%20Ts.&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Impressum Button Section (Ganz unten) */}
        <div className="pt-8 border-t border-slate-300 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-200">
          <div>
            <h3 className="text-sm font-black uppercase text-[#0A1C3A] tracking-tight">Rechtliche Angaben &amp; Impressum</h3>
            <p className="text-xs text-slate-600 mt-0.5">Anbieterkennzeichnung &amp; Rechtliches gemäß § 5 DDG für FONTES VITAE.</p>
          </div>
          <button
            type="button"
            onClick={() => openLegalModal("impressum")}
            className="inline-flex items-center gap-2.5 bg-[#0A1C3A] hover:bg-[#12284c] text-white px-7 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-md transition transform active:scale-95 shrink-0"
          >
            <FileText className="w-4 h-4 text-sky-400" />
            <span>Impressum öffnen</span>
          </button>
        </div>

      </div>
    </div>
  );
}
