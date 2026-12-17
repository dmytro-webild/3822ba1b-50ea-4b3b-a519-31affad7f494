import { Link as RouterLink } from "react-router-dom";
import HeaderBanner from "@/components/sections/hero/HeaderBanner";
import WorldMapSection from "@/components/sections/info/WorldMapSection";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Building2,
  Users,
  Building,
  Heart,
  Globe2,
  FileText,
  Droplets,
  Citrus,
  GlassWater
} from "lucide-react";

export default function UeberUnsPage() {
  const { openLegalModal } = useCart();
  const { t } = useLanguage();

  return (
    <div className="bg-transparent min-h-screen text-[#0A1C3A] font-sans pb-24">
      {/* Hero Header Banner */}
      <HeaderBanner
        title={t("about.hero.title", "ÜBER UNS – FONTES VITAE & PURE NATURE DRINKS")}
        subtitle={t("about.hero.subtitle", "Die Quelle des Lebens. PURE NATURE DRINKS präsentiert sich als übergeordnete Getränkekollektion von FONTES VITAE – bestehend aus molekularem H₂ Performance Water, Premium-Fruchtsäften und natürlichen Erfrischungsgetränken für Kunden in Deutschland, Österreich und der Schweiz.")}
        badge={t("about.hero.badge", "PURE NATURE DRINKS – Übergeordnete Getränkekollektion")}
      >
        <div className="pt-3 flex flex-wrap justify-center gap-3">
          <RouterLink
            to="/kontakt?tab=b2b#form"
            className="inline-flex items-center gap-2 bg-sky-400 hover:bg-sky-300 text-[#0A1C3A] font-black uppercase text-xs tracking-wider px-5 py-3 rounded-xl shadow-lg transition transform hover:scale-105"
          >
            <Users className="w-4 h-4" />
            <span>{t("about.becomePartner", "Geschäftspartner werden")}</span>
          </RouterLink>
          <RouterLink
            to="/wissenschaft#zertifikate"
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#0A1C3A] font-bold uppercase text-xs tracking-wider px-5 py-3 rounded-xl border border-slate-300 shadow-xs transition"
          >
            <ShieldCheck className="w-4 h-4 text-sky-600" />
            <span>{t("about.hero.ctaCerts", "Zertifikate & Laboranalysen")}</span>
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
              {t("about.story.eyebrow", "Unsere Familiengeschichte & Vertriebsrolle")}
            </span>
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-black text-[#0A1C3A] uppercase tracking-tight">
              {t("about.story.title", "Engagierter Vertriebspartner – Für Deine maximale Lebensqualität")}
            </h2>
            <p className="text-base sm:text-lg font-medium leading-relaxed text-[#0A1C3A]">
              {t("about.story.lead", "FONTES VITAE steht für leidenschaftlichen Vertrieb und höchsten Kundenservice. Als unabhängiger Vertriebspartner konzentrieren wir uns vollkommen darauf, erstklassige H₂-Wasserstoffgetränke und naturbelassene Fruchtsäfte in der gesamten DACH-Region (Deutschland, Österreich und Schweiz) verfügbar zu machen. Die Herstellung erfolgt durch hochspezialisierte, ISO-zertifizierte externe Produktionspartner an der Tiefenquelle.")}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#0A1C3A]">
              {t("about.story.body", "Wir betreiben keine eigene Wasserquelle oder Abfüllanlage, sondern wählen unsere Produktionspartner nach strengsten internationalen Qualitätskriterien (HACCP, EU-Lebensmittelrecht, ISO 17025 Laboranalysen) aus. So stellen wir sicher, dass jede gelieferte Dose mindestens 2,8 mg/L gelösten Wasserstoff enthält und 100 % BPA-frei ist. Wir stehen mit unserem Familiennamen für kompromisslose Transparenz und verlässliche Logistik.")}
            </p>
          </div>

          {/* Distribution Badges */}
          <div className="grid grid-cols-1 max-w-md gap-4 pt-4 border-t border-slate-100">
            <div className="bg-[#f8fafc] p-4 rounded-2xl border border-slate-200 flex items-center gap-3">
              <Globe2 className="w-6 h-6 text-[#0A1C3A] shrink-0" />
              <div>
                <span className="text-xs font-black uppercase text-[#0A1C3A] block">{t("about.story.country", "Deutschland 🇩🇪")}</span>
                <span className="text-[11px] text-[#0A1C3A]">{t("about.story.countryNote", "Zentraler Vertrieb & Service")}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ─── PURE NATURE DRINKS – UBERGEORDNETE GETRÄNKEKOLLEKTION ─── */}
        <div id="pure-nature-drinks" className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-8">
          <div className="space-y-3">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-sky-100 px-4 py-1.5 rounded-full inline-block border border-sky-300">
              {t("about.pnd.badge", "Übergeordnete Getränkekollektion")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#0A1C3A]">
              {t("about.pnd.title", "PURE NATURE DRINKS – DIE GETRÄNKEKOLLEKTION VON FONTES VITAE")}
            </h2>
            <p className="text-sm sm:text-base text-[#0A1C3A] font-medium leading-relaxed max-w-3xl">
              <strong>PURE NATURE DRINKS</strong> {t("about.pnd.intro", "ist die übergeordnete Getränkekollektion von FONTES VITAE. Unter diesem Qualitätsversprechen vereinen wir ein vielseitiges Sortiment natürlicher Erfrischungen, das auf drei starken Säulen basiert:")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Pillar 1: H2 Performance Water */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/15 text-sky-700 flex items-center justify-center">
                <Droplets className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black uppercase text-[#0A1C3A]">
                1. H₂ Performance Water
              </h3>
              <p className="text-xs text-[#0A1C3A] leading-relaxed font-normal">
                {t("about.pnd.p1.text", "Molekular angereichertes Wasserstoffwasser aus zertifizierten Tiefenquellen. Mit mindestens 2,8 mg/L gelöstem H₂-Gas für optimale Hydratation, Leistungsfähigkeit und Zellschutz – 100% BPA-frei in der geschützten BPANI-Aluminiumdose.")}
              </p>
            </div>

            {/* Pillar 2: Premium-Fruchtsäfte */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-800 flex items-center justify-center">
                <Citrus className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black uppercase text-[#0A1C3A]">
                {t("about.pnd.p2.title", "2. Premium-Fruchtsäfte")}
              </h3>
              <p className="text-xs text-[#0A1C3A] leading-relaxed font-normal">
                {t("about.pnd.p2.text", "Naturbelassene Direktsäfte aus schonend gepressten Früchten – wie Himbeere, Matcha, Traube, knackiger Apfel, feiner Ingwer und spritzige Limette. Maximal 60 Minuten von der Pressung bis zur Pasteurisierung für vollen Fruchtgeschmack.")}
              </p>
            </div>

            {/* Pillar 3: Natürliche Erfrischungsgetränke */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-800 flex items-center justify-center">
                <GlassWater className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black uppercase text-[#0A1C3A]">
                {t("about.pnd.p3.title", "3. Natürliche Erfrischungsgetränke")}
              </h3>
              <p className="text-xs text-[#0A1C3A] leading-relaxed font-normal">
                {t("about.pnd.p3.text", "Erfrischende Botanical Tonics, natürliche Kräuterblends und spritzige Quellwasser-Kreationen. Vollkommen frei von künstlichen Konservierungsstoffen, ideal für bewusste Genießer und moderne Gastronomie.")}
              </p>
            </div>
          </div>
        </div>

        {/* INTERAKTIVE WELTKARTE – INTERNATIONALE PRÄSENZ */}
        <WorldMapSection />

        {/* CERTIFICATES TEASER BANNER (Moved to /wissenschaft#zertifikate) */}
        <div id="zertifikate" className="bg-white rounded-3xl border border-slate-300 p-6 sm:p-8 shadow-md space-y-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl text-center sm:text-left">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-sky-100/80 text-sky-900 px-3.5 py-1 rounded-full inline-block border border-sky-300">
              {t("about.certs.badge", "Unabhängige Prüfprotokolle & Standards")}
            </span>
            <h3 className="text-2xl font-black uppercase text-[#0A1C3A]">
              {t("about.certs.title", "ZERTIFIKATE & COMPLIANCE")}
            </h3>
            <p className="text-xs sm:text-sm text-[#0A1C3A] leading-relaxed">
              {t("about.certs.textBefore", "Sämtliche Produktzertifizierungen (HACCP, EU Food Legislation, SISPO, Traceability), unabhängige Laboranalysen der Wasserqualität (Prüfprotokoll Nr. 1406/1/2024), Linde Gas 4.0 Reinheitszertifikate sowie die H₂-Konzentrationsmessung der UCT Prague (Protokoll A1/2026) sind vollständig im Bereich")} <strong>{t("about.certs.section", "Wissenschaft & Studien")}</strong>{t("about.certs.textAfter", " dokumentiert.")}
            </p>
          </div>

          <RouterLink
            to="/wissenschaft#zertifikate"
            className="bg-[#0A1C3A] hover:bg-[#12284c] text-white text-xs font-extrabold uppercase px-6 py-3.5 rounded-xl tracking-wider shrink-0 flex items-center gap-2 shadow-md transition transform hover:scale-105"
          >
            <ShieldCheck className="w-4 h-4 text-sky-400" />
            <span>{t("about.certs.cta", "Zertifikate auf /wissenschaft ansehen")}</span>
            <ArrowRight className="w-4 h-4" />
          </RouterLink>
        </div>

        {/* Dedicated Founder & Family Photo Impressions */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-[#e2e8f0] px-4 py-1.5 rounded-full inline-block border border-slate-300">
              {t("about.founders.badge", "Einblick & Werte")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#0A1C3A]">
              {t("about.founders.title", "Unsere Gründer & Philosophie")}
            </h2>
            <p className="text-[#0A1C3A] text-xs sm:text-sm max-w-xl mx-auto">
              {t("about.founders.text", "Persönlicher Kontakt, ehrlicher Austausch und gelebte Familienwerte stehen bei uns an erster Stelle.")}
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
                    <h3 className="text-base font-bold text-[#0A1C3A]">{t("about.family.title", "Persönlicher Kundenservice")}</h3>
                    <p className="text-xs text-[#0A1C3A] max-w-xs mx-auto">
                      {t("about.family.sub", "Direkter Kontakt. Kurze Kommunikationswege.")}
                    </p>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#0A1C3A]">{t("about.family.heading", "Ihr Ansprechpartner in Deutschland")}</h3>
                <p className="text-xs text-[#0A1C3A] leading-relaxed">
                  {t("about.family.text", "Als inhabergeführtes Einzelunternehmen sind wir auf den Vertrieb der FONTES VITAE® Produkte in Deutschland spezialisiert. Wir setzen auf persönliche Beratung, zuverlässige Betreuung und langfristige Geschäftsbeziehungen.")}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-[#0A1C3A] font-bold">
                <span>{t("about.family.footer", "📍 Hauptsitz & Kundenservice Deutschland")}</span>
                <span className="text-sky-600">{t("about.family.tag", "Familiengeführt")}</span>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="h-52 bg-[#f4f6f8] rounded-2xl border border-slate-300 flex flex-col items-center justify-center text-center p-6 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-[#0A1C3A]/10 text-[#0A1C3A] flex items-center justify-center">
                    <Building2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0A1C3A]">{t("about.partners.title", "Sorgfältige Partnerauswahl")}</h3>
                    <p className="text-xs text-[#0A1C3A] max-w-xs mx-auto">
                      {t("about.partners.sub", "Qualität, Herkunft und Transparenz.")}
                    </p>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#0A1C3A]">{t("about.partners.heading", "Dokumentierte Produktqualität")}</h3>
                <p className="text-xs text-[#0A1C3A] leading-relaxed">
                  {t("about.partners.text", "Wir arbeiten mit ausgewählten Herstellern zusammen und legen besonderen Wert auf nachvollziehbare Herkunft, kontrollierte Herstellungsverfahren und dokumentierte Produktqualität. Verfügbare Laboranalysen und Prüfberichte schaffen zusätzliche Transparenz.")}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-[#0A1C3A] font-bold">
                <span>{t("about.partners.footer", "🛡️ ISO 17025 Laboranalysen")}</span>
                <span className="text-sky-600">{t("about.partners.tag", "100% Geprüft")}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated B2B Area: PARTNER WERDEN */}
        <div id="b2b" className="bg-white text-[#0A1C3A] border border-slate-200 rounded-3xl p-8 sm:p-14 space-y-12 shadow-xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 max-w-5xl">
            <div className="space-y-4 max-w-3xl">
              <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-sky-100 px-4 py-1.5 rounded-full inline-block border border-sky-300">
                {t("about.b2b.badge", "B2B-VERTRIEB & PARTNERNETZWERK DEUTSCHLAND")}
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A1C3A]">
                {t("about.b2b.title", "Gemeinsam wachsen. Partner werden.")}
              </h2>
              <p className="text-[#0A1C3A] text-sm sm:text-base leading-relaxed font-normal whitespace-pre-line">
                {t("about.b2b.text", "Werden Sie Geschäftspartner von FONTES VITAE®. Als spezialisierter Distributor mit Sitz in Deutschland konzentrieren wir uns auf den Vertrieb hochwertiger Getränke an Getränkehändler, Fitnessstudios, Biohacking-Zentren, Sportvereine, Premium-Hotels, Wellness-Resorts, Gastronomiebetriebe, Unternehmen und den gehobenen Einzelhandel.Unser Sortiment vereint zwei eigenständige Produktwelten: \n\nH₂ Hydrogen Water – Clean Pure und Premium Juice – Nature Pure. Damit bieten wir individuelle Getränkelösungen für unterschiedliche Branchen und Kundenbedürfnisse.Wir setzen auf persönliche Betreuung, zuverlässige Zusammenarbeit und langfristige Partnerschaften.Unsere ZukunftsvisionUnser aktueller Vertriebsschwerpunkt liegt ausschließlich in Deutschland. Langfristig streben wir die Erschließung weiterer europäischer Märkte an, darunter Finnland, Österreich, die Niederlande und die Schweiz. Unser Ziel ist es, ein nachhaltiges internationales Partner- und Vertriebsnetzwerk aufzubauen.")}
              </p>
            </div>
            <RouterLink
              to="/kontakt?tab=b2b#form"
              className="shrink-0 bg-[#0A1C3A] hover:bg-[#12284c] text-white font-black uppercase px-6 py-3.5 rounded-xl text-xs tracking-wider flex items-center justify-center gap-2 shadow-lg transition transform hover:scale-105"
            >
              <Users className="w-4 h-4 text-sky-400" />
              <span>{t("about.b2b.cta", "Jetzt Partner werden")}</span>
            </RouterLink>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
              <Building className="w-7 h-7 text-[#0A1C3A]" />
              <h3 className="text-base font-bold text-[#0A1C3A] uppercase">{t("about.b2b.margins.title", "Individuelle Konditionen")}</h3>
              <p className="text-xs text-[#0A1C3A]">{t("about.b2b.margins.text", "Bedarfsgerechte Angebote und individuelle Vereinbarungen für unsere Geschäftspartner.")}</p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
              <Globe2 className="w-7 h-7 text-[#0A1C3A]" />
              <h3 className="text-base font-bold text-[#0A1C3A] uppercase">{t("about.b2b.logistics.title", "Deutschlandweiter Vertrieb")}</h3>
              <p className="text-xs text-[#0A1C3A]">{t("about.b2b.logistics.text", "Schnelle Palette- und Kartonlieferungen in DE")}</p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
              <Sparkles className="w-7 h-7 text-[#0A1C3A]" />
              <h3 className="text-base font-bold text-[#0A1C3A] uppercase">{t("about.b2b.marketing.title", "Digitale Produktpräsentation")}</h3>
              <p className="text-xs text-[#0A1C3A]">{t("about.b2b.marketing.text", "Gestalterische Unterstützung bei der Integration unserer Produkte in bestehende Websites und Online-Shops.")}</p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
              <ShieldCheck className="w-7 h-7 text-[#0A1C3A]" />
              <h3 className="text-base font-bold text-[#0A1C3A] uppercase">{t("about.b2b.lab.title", "Transparente Qualität")}</h3>
              <p className="text-xs text-[#0A1C3A]">{t("about.b2b.lab.text", "Zuverlässige Getränkelösungen für Geschäftskunden innerhalb Deutschlands.")}</p>
            </div>
          </div>

          {/* Partner Logos Row */}
          <div className="space-y-4 pt-4 border-t border-slate-700">
            <span className="text-xs font-bold text-[#0A1C3A] uppercase tracking-wider block text-center">
              {t("about.b2b.network", "Partner-Netzwerk in der DACH-Region")}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <RouterLink
                to="/kontakt?tab=b2b#form"
                className="bg-white/5 border border-dashed border-[#0A1C3A]/40 p-6 rounded-2xl text-center space-y-1 hover:bg-slate-100/50 transition block"
              >
                <span className="text-xs font-black text-[#0A1C3A] uppercase block">{t("about.b2b.logo.title", "„Ihr Logo könnte als Erstes hier stehen“")}</span>
                <span className="text-[11px] text-[#0A1C3A]">{t("about.b2b.logo.text", "Erster Partner in Ihrer Region werden →")}</span>
              </RouterLink>
              <div className="bg-white/5 border border-slate-200 p-6 rounded-2xl text-center space-y-1">
                <span className="text-xs font-bold text-[#0A1C3A] uppercase block">{t("about.b2b.fitness.title", "Fitness & Sport Club Partner")}</span>
                <span className="text-[11px] text-[#0A1C3A]">{t("about.b2b.fitness.text", "Jetzt anfragen & Exklusivität sichern")}</span>
              </div>
              <div className="bg-white/5 border border-slate-200 p-6 rounded-2xl text-center space-y-1">
                <span className="text-xs font-bold text-[#0A1C3A] uppercase block">{t("about.b2b.hotel.title", "Hotel & Spa Partner")}</span>
                <span className="text-[11px] text-[#0A1C3A]">{t("about.b2b.hotel.text", "Premium Hydration für Ihre Gäste")}</span>
              </div>
            </div>
          </div>

          {/* B2B Contact CTA Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 sm:p-10 text-center space-y-4">
            <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#0A1C3A]">
              {t("about.becomePartner", "Geschäftspartner werden")}
            </h3>
            <p className="text-xs sm:text-sm text-[#0A1C3A] max-w-xl mx-auto font-normal leading-relaxed">
              {t("about.b2b.contact.text", "Stellen Sie Ihre Anfrage als Gewerbekunde, Großhändler oder für individuelles Dosenbranding direkt über unser B2B-Kontaktformular auf der Kontakt-Seite.")}
            </p>
            <div className="pt-2">
              <RouterLink
                to="/kontakt?tab=b2b#form"
                className="inline-flex items-center gap-2 bg-[#0A1C3A] hover:bg-[#12284c] text-white font-black uppercase text-xs tracking-widest px-8 py-4 rounded-xl shadow-lg transition transform hover:scale-105"
              >
                <Users className="w-4 h-4 text-sky-400" />
                <span>{t("about.b2b.contact.cta", "Geschäftspartner werden →")}</span>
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
            {t("about.cta.shop", "Jetzt Produkte im Shop bestellen")} <ArrowRight className="w-4 h-4" />
          </a>
          <RouterLink
            to="/wissenschaft"
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#0A1C3A] border border-slate-300 px-8 py-4 rounded-xl text-xs font-black uppercase tracking-wider shadow-sm transition"
          >
            {t("about.cta.science", "Wissenschaft & Studien ansehen")} <ArrowRight className="w-4 h-4" />
          </RouterLink>
        </div>

        {/* Impressum Button Section (Ganz unten) */}
        <div className="pt-8 border-t border-slate-300 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-200">
          <div>
            <h3 className="text-sm font-black uppercase text-[#0A1C3A] tracking-tight">{t("about.legal.title", "Rechtliche Angaben & Impressum")}</h3>
            <p className="text-xs text-[#0A1C3A] mt-0.5">{t("about.legal.text", "Anbieterkennzeichnung & Rechtliches gemäß § 5 DDG für FONTES VITAE.")}</p>
          </div>
          <button
            type="button"
            onClick={() => openLegalModal("impressum")}
            className="inline-flex items-center gap-2.5 bg-[#0A1C3A] hover:bg-[#12284c] text-white px-7 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-md transition transform active:scale-95 shrink-0"
          >
            <FileText className="w-4 h-4 text-sky-400" />
            <span>{t("about.legal.button", "Impressum öffnen")}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
