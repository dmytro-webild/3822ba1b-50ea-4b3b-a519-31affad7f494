import { Link as RouterLink } from "react-router-dom";
import HeaderBanner from "@/components/sections/hero/HeaderBanner";
import { useCart } from "@/context/CartContext";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Building2,
  Users,
  Building,
  Heart,
  Globe2,
  FileText
} from "lucide-react";

export default function UeberUnsPage() {
  const { openLegalModal } = useCart();

  return (
    <div className="bg-transparent min-h-screen text-[#0A1C3A] font-sans pb-24">
      {/* Hero Header Banner */}
      <HeaderBanner
        title="ÜBER UNS – FONTES VITAE"
        subtitle="Die Quelle des Lebens. Als familiengeführtes Unternehmen und exklusiver Vertriebspartner (Distributor) von WRC SR s.r.o. bringen wir reinstes molekulares H₂-Wasserstoffwasser und Premium-Fruchtsäfte zu unseren Kunden in Deutschland, Österreich und der Schweiz."
        badge="Vertriebspartner DACH & Familienunternehmen"
      >
        <div className="pt-3 flex flex-wrap justify-center gap-3">
          <RouterLink
            to="/kontakt?tab=b2b#form"
            className="inline-flex items-center gap-2 bg-sky-400 hover:bg-sky-300 text-[#0A1C3A] font-black uppercase text-xs tracking-wider px-5 py-3 rounded-xl shadow-lg transition transform hover:scale-105"
          >
            <Users className="w-4 h-4" />
            <span>Geschäftspartner werden</span>
          </RouterLink>
          <RouterLink
            to="/wissenschaft#zertifikate"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold uppercase text-xs tracking-wider px-5 py-3 rounded-xl border border-white/20 backdrop-blur-md transition"
          >
            <ShieldCheck className="w-4 h-4 text-sky-400" />
            <span>Zertifikate &amp; Laboranalysen</span>
          </RouterLink>
        </div>
      </HeaderBanner>

      {/* Main Story & Philosophy */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10 sm:space-y-12">
        {/* Family Business Story Card (Distributor Role) */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-8 relative overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0A1C3A] text-white flex items-center justify-center shadow-md">
              <Heart className="w-5 h-5 text-sky-400" />
            </div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#0A1C3A]">
              Unsere Familiengeschichte &amp; Vertriebsrolle
            </span>
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-black text-[#0A1C3A] uppercase tracking-tight">
              Engagierter Vertriebspartner – Für Deine maximale Lebensqualität
            </h2>
            <p className="text-base sm:text-lg font-medium leading-relaxed text-slate-700">
              FONTES VITAE steht für leidenschaftlichen Vertrieb und höchsten Kundenservice. Als unabhängiger Vertriebspartner konzentrieren wir uns vollkommen darauf, erstklassige H₂-Wasserstoffgetränke und naturbelassene Fruchtsäfte in der gesamten DACH-Region (Deutschland, Österreich und Schweiz) verfügbar zu machen. Die Herstellung erfolgt durch hochspezialisierte, ISO-zertifizierte externe Produktionspartner an der Tiefenquelle.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Wir betreiben keine eigene Wasserquelle oder Abfüllanlage, sondern wählen unsere Produktionspartner nach strengsten internationalen Qualitätskriterien (HACCP, EU-Lebensmittelrecht, ISO 17025 Laboranalysen) aus. So stellen wir sicher, dass jede gelieferte Dose mindestens 2,8 mg/L gelösten Wasserstoff enthält und 100 % BPA-frei ist. Wir stehen mit unserem Familiennamen für kompromisslose Transparenz und verlässliche Logistik.
            </p>
          </div>

          {/* DACH Distribution Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div className="bg-[#f8fafc] p-4 rounded-2xl border border-slate-200 flex items-center gap-3">
              <Globe2 className="w-6 h-6 text-[#0A1C3A] shrink-0" />
              <div>
                <span className="text-xs font-black uppercase text-[#0A1C3A] block">Deutschland 🇩🇪</span>
                <span className="text-[11px] text-slate-500">Zentraler Vertrieb &amp; Service</span>
              </div>
            </div>
            <div className="bg-[#f8fafc] p-4 rounded-2xl border border-slate-200 flex items-center gap-3">
              <Globe2 className="w-6 h-6 text-[#0A1C3A] shrink-0" />
              <div>
                <span className="text-xs font-black uppercase text-[#0A1C3A] block">Österreich 🇦🇹</span>
                <span className="text-[11px] text-slate-500">Direkter Kundenversand</span>
              </div>
            </div>
            <div className="bg-[#f8fafc] p-4 rounded-2xl border border-slate-200 flex items-center gap-3">
              <Globe2 className="w-6 h-6 text-[#0A1C3A] shrink-0" />
              <div>
                <span className="text-xs font-black uppercase text-[#0A1C3A] block">Schweiz 🇨🇭</span>
                <span className="text-[11px] text-slate-500">Express-Belieferung DACH</span>
              </div>
            </div>
          </div>
        </div>

        {/* CERTIFICATES TEASER BANNER (Moved to /wissenschaft#zertifikate) */}
        <div id="zertifikate" className="bg-white rounded-3xl border border-slate-300 p-6 sm:p-8 shadow-md space-y-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl text-center sm:text-left">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-sky-100/80 text-sky-900 px-3.5 py-1 rounded-full inline-block border border-sky-300">
              Unabhängige Prüfprotokolle &amp; Standards
            </span>
            <h3 className="text-2xl font-black uppercase text-[#0A1C3A]">
              ZERTIFIKATE &amp; COMPLIANCE
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Sämtliche Produktzertifizierungen (HACCP, EU Food Legislation, SISPO, Traceability), unabhängige Laboranalysen der Wasserqualität (Prüfprotokoll Nr. 1406/1/2024), Linde Gas 4.0 Reinheitszertifikate sowie die H₂-Konzentrationsmessung der UCT Prague (Protokoll A1/2026) sind vollständig im Bereich <strong>Wissenschaft &amp; Studien</strong> dokumentiert.
            </p>
          </div>

          <RouterLink
            to="/wissenschaft#zertifikate"
            className="bg-[#0A1C3A] hover:bg-[#12284c] text-white text-xs font-extrabold uppercase px-6 py-3.5 rounded-xl tracking-wider shrink-0 flex items-center gap-2 shadow-md transition transform hover:scale-105"
          >
            <ShieldCheck className="w-4 h-4 text-sky-400" />
            <span>Zertifikate auf /wissenschaft ansehen</span>
            <ArrowRight className="w-4 h-4" />
          </RouterLink>
        </div>

        {/* Dedicated Founder & Family Photo Impressions */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-[#e2e8f0] px-4 py-1.5 rounded-full inline-block border border-slate-300">
              Einblick &amp; Werte
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#0A1C3A]">
              Unsere Gründer &amp; Philosophie
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
              Persönlicher Kontakt, ehrlicher Austausch und gelebte Familienwerte stehen bei uns an erster Stelle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="h-52 bg-[#f4f6f8] rounded-2xl border border-slate-300 flex flex-col items-center justify-center text-center p-6 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-[#0A1C3A]/10 text-[#0A1C3A] flex items-center justify-center">
                    <Users className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0A1C3A]">Familienführung &amp; Kundenservice</h3>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      Familie FONTES VITAE – Qualität und Herzlichkeit in zweiter Generation
                    </p>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#0A1C3A]">Persönliche Betreuung in der DACH-Region</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Jede Anfrage und Bestellung wird von unserem eigenen Team bearbeitet. Wir legen größten Wert auf langjährige Kundenbeziehungen und ein vertrauensvolles Miteinander.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-bold">
                <span>📍 Hauptsitz &amp; Kundenservice Deutschland</span>
                <span className="text-sky-600">Familiengeführt</span>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="h-52 bg-[#f4f6f8] rounded-2xl border border-slate-300 flex flex-col items-center justify-center text-center p-6 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-[#0A1C3A]/10 text-[#0A1C3A] flex items-center justify-center">
                    <Building2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0A1C3A]">Sorgfältige Partnerauswahl</h3>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      Zusammenarbeit mit ISO-zertifizierten Abfüllbetrieben
                    </p>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#0A1C3A]">Laborgeprüfte Sicherheit</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Jede Charge wird in unabhängigen europäischen Laboratorien auf Reinheit, H₂-Gaskonzentration und Haltbarkeit geprüft. So gewährleisten wir gleichbleibende Höchstqualität.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-bold">
                <span>🛡️ ISO 17025 Laboranalysen</span>
                <span className="text-sky-600">100% Geprüft</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated B2B Area: PARTNER WERDEN */}
        <div id="b2b" className="bg-[#0A1C3A] text-white rounded-3xl p-8 sm:p-14 space-y-12 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 max-w-5xl">
            <div className="space-y-4 max-w-3xl">
              <span className="text-sky-400 text-xs font-extrabold tracking-widest uppercase bg-sky-950 px-4 py-1.5 rounded-full inline-block border border-sky-800">
                B2B-Distributor &amp; Partnernetzwerk DACH
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
                PARTNER WERDEN (B2B)
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                Werden Sie B2B-Vertriebspartner von FONTES VITAE. Als spezialisierter Distributor (kein Eigenhersteller) beliefern wir Getränkehändler, Fitnessstudios, Biohacking-Zentren, Sportvereine, Premium-Hotels, Wellness-Resorts und den gehobenen Einzelhandel in Deutschland, Österreich und der Schweiz mit höchster Verlässlichkeit und erstklassigem Service.
              </p>
            </div>
            <RouterLink
              to="/kontakt?tab=b2b#form"
              className="shrink-0 bg-sky-400 hover:bg-sky-300 text-[#0A1C3A] font-black uppercase px-6 py-3.5 rounded-xl text-xs tracking-wider flex items-center justify-center gap-2 shadow-lg transition transform hover:scale-105"
            >
              <Users className="w-4 h-4 text-[#0A1C3A]" />
              <span>Jetzt Partner werden</span>
            </RouterLink>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/10 p-6 rounded-2xl border border-white/10 space-y-2">
              <Building className="w-7 h-7 text-sky-400" />
              <h3 className="text-base font-bold text-white uppercase">Attraktive Margen</h3>
              <p className="text-xs text-slate-300">Staffelpreise für Groß- &amp; Einzelhändler mit hoher Rendite.</p>
            </div>

            <div className="bg-white/10 p-6 rounded-2xl border border-white/10 space-y-2">
              <Globe2 className="w-7 h-7 text-sky-400" />
              <h3 className="text-base font-bold text-white uppercase">DACH-Logistik</h3>
              <p className="text-xs text-slate-300">Schnelle Palette- und Kartonlieferungen in DE, AT &amp; CH.</p>
            </div>

            <div className="bg-white/10 p-6 rounded-2xl border border-white/10 space-y-2">
              <Sparkles className="w-7 h-7 text-sky-400" />
              <h3 className="text-base font-bold text-white uppercase">Marketing-Support</h3>
              <p className="text-xs text-slate-300">Werbematerialien, POS-Displays und digitale Assets.</p>
            </div>

            <div className="bg-white/10 p-6 rounded-2xl border border-white/10 space-y-2">
              <ShieldCheck className="w-7 h-7 text-sky-400" />
              <h3 className="text-base font-bold text-white uppercase">Laborzertifiziert</h3>
              <p className="text-xs text-slate-300">100% BPA-frei, laborgeprüft und verlässlich nach ISO-Standard.</p>
            </div>
          </div>

          {/* Partner Logos Row */}
          <div className="space-y-4 pt-4 border-t border-slate-700">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block text-center">
              Partner-Netzwerk in der DACH-Region
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <RouterLink
                to="/kontakt?tab=b2b#form"
                className="bg-white/5 border border-dashed border-sky-400/50 p-6 rounded-2xl text-center space-y-1 hover:bg-white/10 transition block"
              >
                <span className="text-xs font-black text-sky-400 uppercase block">„Ihr Logo könnte als Erstes hier stehen“</span>
                <span className="text-[11px] text-slate-400">Erster Partner in Ihrer Region werden →</span>
              </RouterLink>
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center space-y-1">
                <span className="text-xs font-bold text-slate-300 uppercase block">Fitness &amp; Sport Club Partner</span>
                <span className="text-[11px] text-slate-400">Jetzt anfragen &amp; Exklusivität sichern</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center space-y-1">
                <span className="text-xs font-bold text-slate-300 uppercase block">Hotel &amp; Spa Partner</span>
                <span className="text-[11px] text-slate-400">Premium Hydration für Ihre Gäste</span>
              </div>
            </div>
          </div>

          {/* B2B Contact CTA Box */}
          <div className="bg-white/10 border border-white/20 rounded-2xl p-8 sm:p-10 text-center space-y-4 backdrop-blur-sm">
            <h3 className="text-2xl sm:text-3xl font-black uppercase text-white">
              Geschäftspartner werden
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 max-w-xl mx-auto font-light leading-relaxed">
              Stellen Sie Ihre Anfrage als Gewerbekunde, Großhändler oder für individuelles Dosenbranding direkt über unser B2B-Kontaktformular auf der Kontakt-Seite.
            </p>
            <div className="pt-2">
              <RouterLink
                to="/kontakt?tab=b2b#form"
                className="inline-flex items-center gap-2 bg-sky-400 hover:bg-sky-300 text-[#0A1C3A] font-black uppercase text-xs tracking-widest px-8 py-4 rounded-xl shadow-xl transition transform hover:scale-105"
              >
                <Users className="w-4 h-4" />
                <span>Geschäftspartner werden →</span>
              </RouterLink>
            </div>
          </div>
        </div>

        {/* Navigation CTAs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
          <a
            href="https://shop.fontes-vitae.com"
            className="inline-flex items-center gap-2 bg-[#0A1C3A] hover:bg-[#12284c] text-white px-8 py-4 rounded-xl text-xs font-black uppercase tracking-wider shadow-md transition"
          >
            Jetzt Produkte im Shop bestellen <ArrowRight className="w-4 h-4" />
          </a>
          <RouterLink
            to="/wissenschaft"
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#0A1C3A] border border-slate-300 px-8 py-4 rounded-xl text-xs font-black uppercase tracking-wider shadow-sm transition"
          >
            Wissenschaft &amp; Studien ansehen <ArrowRight className="w-4 h-4" />
          </RouterLink>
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
      </section>
    </div>
  );
}
