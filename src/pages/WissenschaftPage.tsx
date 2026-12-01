import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import HeaderBanner from "@/components/sections/hero/HeaderBanner";
import {
  Activity,
  ShieldCheck,
  RefreshCw,
  Play,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  FileText,
  Award,
  ExternalLink,
  Search,
  X,
  Calendar,
  Building,
  FileCheck2,
  Flame
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { STUDY_ARTICLES, STUDY_CATEGORIES, type StudyCategory } from "@/utils/studiesData";

const CERT_WATER_SCAN_URL = "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795130857695-2otnb1rt.webp";
const CERT_H2_SCAN_URL = "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795130857695-m3v1128k.webp";

interface VideoItem {
  id: string;
  title: string;
  youtubeId: string;
  embedUrl: string;
  category: string;
  description: string;
}

const SCIENTIFIC_VIDEOS: VideoItem[] = [
  {
    id: "lebaron",
    title: "Tyler LeBaron: Wasserstoffwasser, Mitochondriengesundheit, selektive Antioxidantien und Langlebigkeit",
    youtubeId: "SDZtVonFPXM",
    embedUrl: "https://www.youtube-nocookie.com/embed/SDZtVonFPXM",
    category: "Wissenschaft & Forschung",
    description: "Vortrag von Molekularbiologe und MHI-Gründer Tyler LeBaron über die molekulare Wirkungsweise von H₂ im menschlichen Organismus."
  },
  {
    id: "japan",
    title: "Erfahrungsbericht zu Demenz und Alzheimer: H₂-Wasserstoff aus Japan",
    youtubeId: "uvZgOupWwzg",
    embedUrl: "https://www.youtube-nocookie.com/embed/uvZgOupWwzg",
    category: "Zellschutz & Medizin",
    description: "Klinische Erkenntnisse und Erfahrungsberichte aus japanischen Forschungszentren zum Einsatz von molekularem Wasserstoff."
  },
  {
    id: "holy-hydrogen",
    title: "Die Wissenschaft + Vorteile von molekularem Wasserstoffwasser (Heiliger Wasserstoff)",
    youtubeId: "-2Go-J4V3o0",
    embedUrl: "https://www.youtube-nocookie.com/embed/-2Go-J4V3o0",
    category: "Zell-Hydration & Vitalität",
    description: "Umfassende wissenschaftliche Zusammenfassung der Vorteile von gelöstem Wasserstoffwasser für Zellgesundheit und Regeneration."
  }
];

export default function WissenschaftPage() {
  const { openVideoModal } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<StudyCategory>("Alle Beiträge");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCertModal, setActiveCertModal] = useState<{ title: string; imageSrc: string } | null>(null);

  // Filter study articles by selected category and search query
  const filteredArticles = useMemo(() => {
    return STUDY_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === "Alle Beiträge" || article.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        article.shortDescription.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.authorOrJournal.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="bg-transparent min-h-screen text-[#0A1C3A] font-sans pb-12">
      {/* Hero Header Banner */}
      <HeaderBanner
        title="WISSENSCHAFT, STUDIEN & ZERTIFIKATE"
        subtitle="Entdecken Sie verständlich aufbereitete Studien, aktuelle Forschungsergebnisse sowie transparente Prüfberichte und Zertifikate rund um molekularen Wasserstoff."
        badge="Wissenschaftliche Evidenz & Zertifikate"
      >
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-sky-300 hover:text-white transition uppercase tracking-wider bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full border border-white/20 backdrop-blur-md"
          >
            <ArrowLeft className="w-4 h-4" /> Zurück zur Startseite
          </Link>
          <a
            href="#zertifikate"
            className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-sky-200 transition uppercase tracking-wider bg-sky-600/40 hover:bg-sky-600/60 px-4 py-2 rounded-full border border-sky-400/40 backdrop-blur-md"
          >
            <ShieldCheck className="w-4 h-4 text-sky-300" /> Zu Zertifikate &amp; Compliance
          </a>
        </div>
      </HeaderBanner>

      {/* Main Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12 sm:space-y-16">
        
        {/* ─── NEWS & STUDIENBIBLIOTHEK SECTION ─── */}
        <div id="news-bibliothek" className="space-y-6 sm:space-y-8">
          {/* Search bar & Category filters */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md space-y-6">
            {/* Search Input */}
            <div className="relative max-w-xl">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Studien, Themen oder Stichworte suchen..."
                className="w-full bg-[#f8fafc] border border-slate-200 focus:border-[#0A1C3A] focus:bg-white pl-12 pr-10 py-3 rounded-2xl text-xs sm:text-sm text-[#0A1C3A] placeholder:text-slate-400 focus:outline-none transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 rounded-full transition"
                  title="Suche zurücksetzen"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">Themenfilter:</span>
              <div className="flex flex-wrap items-center gap-2">
                {STUDY_CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition border ${
                        isActive
                          ? "bg-[#0A1C3A] text-white border-[#0A1C3A] shadow-sm"
                          : "bg-[#f8fafc] text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-[#0A1C3A]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Results counter indicator */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>
                Zeige <strong className="text-[#0A1C3A]">{filteredArticles.length}</strong> {filteredArticles.length === 1 ? "Beitrag" : "Beiträge"}
                {selectedCategory !== "Alle Beiträge" && ` in „${selectedCategory}“`}
              </span>
              {(selectedCategory !== "Alle Beiträge" || searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedCategory("Alle Beiträge");
                    setSearchQuery("");
                  }}
                  className="text-sky-600 hover:underline font-bold text-[11px]"
                >
                  Alle Filter zurücksetzen
                </button>
              )}
            </div>
          </div>

          {/* Article Grid */}
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <div
                  key={article.id}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-lg hover:shadow-xl transition flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    {/* 16:9 Image */}
                    <div className="relative aspect-video overflow-hidden bg-slate-900">
                      <img
                        src={article.imageSrc}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0A1C3A] bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-sm border border-slate-200">
                          {article.category}
                        </span>
                      </div>
                    </div>

                    {/* Article Card Details */}
                    <div className="px-6 space-y-3">
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-sky-600" />
                        <span>{article.publishDate}</span>
                        <span>•</span>
                        <span className="truncate max-w-[150px]">{article.authorOrJournal}</span>
                      </div>

                      <h3 className="text-base font-extrabold text-[#0A1C3A] leading-snug group-hover:text-sky-700 transition line-clamp-2">
                        {article.title}
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {article.shortDescription}
                      </p>
                    </div>
                  </div>

                  {/* Read Article Button */}
                  <div className="p-6 pt-4">
                    <Link
                      to={`/wissenschaft/beitrag/${article.slug}`}
                      className="w-full bg-[#0A1C3A] hover:bg-[#12284c] text-white py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition"
                    >
                      <span>Beitrag lesen</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-md space-y-4">
              <FileText className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-lg font-bold text-[#0A1C3A] uppercase">Keine Beiträge gefunden</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Für Ihre Suchanfrage „{searchQuery}“ wurden in dieser Kategorie keine Treffer gefunden. Versuchen Sie einen anderen Suchbegriff oder wählen Sie einen anderen Themenfilter.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("Alle Beiträge");
                  setSearchQuery("");
                }}
                className="bg-[#0A1C3A] text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                Filter zurücksetzen
              </button>
            </div>
          )}
        </div>

        {/* ─── 3 PILLARS CATEGORY OVERVIEW (KUNDENFREUNDLICH & ERKLÄREND) ─── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
          {/* Category 1: Sport & Performance */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-6 flex flex-col justify-between hover:shadow-xl transition">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#0A1C3A] text-white flex items-center justify-center shadow-md">
                <Activity className="w-7 h-7 text-sky-400" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600">Säule 01</span>
                <h3 className="text-2xl font-black uppercase text-[#0A1C3A]">Sport &amp; Performance</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Molekularer Wasserstoff schützt die Muskeln bei körperlicher Beanspruchung: Er bremst das Verpochen der Muskeln (Laktatbildung), beugt Mikrotraumata vor und hält deine Ausdauer auf hohem Niveau.
              </p>

              <ul className="space-y-2.5 pt-2 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0A1C3A] shrink-0 mt-0.5" />
                  <span>Verringerung von Muskelermüdung &amp; Laktatwerten</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0A1C3A] shrink-0 mt-0.5" />
                  <span>Unterstützung der zellulären Energieproduktion (ATP)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0A1C3A] shrink-0 mt-0.5" />
                  <span>Vorbeugung von Mikroverletzungen in den Muskeln</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Ergebnis: Ausdauer &amp; spürbar schnellere Erholung</span>
            </div>
          </div>

          {/* Category 2: Zellschutz */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-6 flex flex-col justify-between hover:shadow-xl transition">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#0A1C3A] text-white flex items-center justify-center shadow-md">
                <ShieldCheck className="w-7 h-7 text-sky-400" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600">Säule 02</span>
                <h3 className="text-2xl font-black uppercase text-[#0A1C3A]">Selektiver Zellschutz</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Wasserstoff wirkt wie ein intelligenter Schutzschild: Er entlarvt und neutralisiert zellschädigende Hydroxyl-Radikale (•OH), lässt aber nützliche Signalmoleküle im Körper völlig unberührt.
              </p>

              <ul className="space-y-2.5 pt-2 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0A1C3A] shrink-0 mt-0.5" />
                  <span>Gezieltes Abfangen aggressiver freier Radikale</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0A1C3A] shrink-0 mt-0.5" />
                  <span>Schutz biologischer Zellmembranen und der DNA</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0A1C3A] shrink-0 mt-0.5" />
                  <span>Stärkung des körpereigenen Antioxidationssystems</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Ergebnis: Intelligenter Zellschutz &amp; Vitalität</span>
            </div>
          </div>

          {/* Category 3: Regeneration */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-6 flex flex-col justify-between hover:shadow-xl transition">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#0A1C3A] text-white flex items-center justify-center shadow-md">
                <RefreshCw className="w-7 h-7 text-sky-400" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600">Säule 03</span>
                <h3 className="text-2xl font-black uppercase text-[#0A1C3A]">Tiefen-Regeneration</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Weil H₂ das kleinste Molekül des Universums ist, überwindet es spielend Zellmembranen und gelangt direkt in Mitochondrien und Zellkerne für eine spürbare Tiefen-Hydratation.
              </p>

              <ul className="space-y-2.5 pt-2 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0A1C3A] shrink-0 mt-0.5" />
                  <span>Zelluläre Hydratation auf molekularer Ebene</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0A1C3A] shrink-0 mt-0.5" />
                  <span>Beschleunigte Erholungszeiten nach Belastungen</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0A1C3A] shrink-0 mt-0.5" />
                  <span>Unterstützung des natürlichen Zellstoffwechsels</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Ergebnis: Schnelle Erholung im Alltag &amp; Sport</span>
            </div>
          </div>
        </div>

        {/* ─── INTERNATIONALE FORSCHUNG & PUBMED REFERENZEN (TRANSPARENT VERLINKT) ─── */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-8">
          <div className="space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 bg-sky-50 px-3 py-1 rounded-md border border-sky-100 inline-block">
              Wissenschaftliche Basis &amp; Originalquellen
            </span>
            <h2 className="text-3xl font-black uppercase text-[#0A1C3A]">
              Internationale Forschung &amp; Original-Publikationen
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm max-w-3xl leading-relaxed">
              Seit der Pionierstudie in <em>Nature Medicine (2007)</em> von Prof. Shigeo Ohta haben Forscher weltweit in über 1.000 Peer-Reviewed Studien die Wirkungen von molekularem Wasserstoff erforscht. Hier finden Sie direkte Verlinkungen zu den Originalarbeiten auf PubMed:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#f8fafc] p-6 rounded-2xl border border-slate-200 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0A1C3A]">
                  <FileText className="w-4 h-4 text-sky-600" />
                  <span>Nature Medicine (2007) – Ohsawa, Ohta et al.</span>
                </div>
                <h3 className="text-sm font-bold text-[#0A1C3A] leading-snug">
                  „Hydrogen acts as a therapeutic antioxidant by selectively reducing cytotoxic oxygen radicals“
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Der Meilenstein der Wasserstoffforschung: Zeigt anschaulich, wie gelöster molekularer Wasserstoff gezielt die schädlichsten freien Radikale (•OH) neutralisiert und gleichzeitig gesunde Zellfunktionen wahrt.
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-mono">PMID: 17486089</span>
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/17486089/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-700 hover:text-sky-900 hover:underline"
                >
                  <span>Originalstudie auf PubMed</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="bg-[#f8fafc] p-6 rounded-2xl border border-slate-200 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0A1C3A]">
                  <FileText className="w-4 h-4 text-sky-600" />
                  <span>Medical Gas Research (2012) – LeBaron et al.</span>
                </div>
                <h3 className="text-sm font-bold text-[#0A1C3A] leading-snug">
                  „Molecular hydrogen as an emerging therapeutic medical gas for sports medicine“
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Untersuchung im Sportbereich: Nachweis der verringerten Laktatbildung im Blut und der verminderten Muskelermüdung bei Sportlern nach Einnahme von wasserstoffreichem Wasser.
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-mono">PMID: 22817834</span>
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/22817834/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-700 hover:text-sky-900 hover:underline"
                >
                  <span>Originalstudie auf PubMed</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ─── COMPLIANCE & ZERTIFIKATE SECTION (VON ÜBER UNS VERSCHOBEN) ─── */}
        <div id="zertifikate" className="space-y-8 scroll-mt-24">
          <div className="text-center space-y-3">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-sky-100 text-sky-900 px-4 py-1.5 rounded-full inline-block border border-sky-300">
              Akkreditierte Prüfprotokolle &amp; Dokumentation
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#0A1C3A]">
              ZERTIFIKATE &amp; COMPLIANCE
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              Vollständig unabhängig geprüft — Produktsicherheit, Wasserqualität und Wasserstoffkonzentration sind in akkreditierten europäischen Prüflaboren transparent dokumentiert.
            </p>
          </div>

          {/* Compliance Cards Grid */}
          <div className="space-y-6">
            {/* Category 1: Produktzertifizierung & Standards */}
            <div className="bg-white rounded-3xl border border-slate-300 p-6 sm:p-8 shadow-md space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <div className="w-10 h-10 rounded-xl bg-[#0A1C3A] text-sky-400 flex items-center justify-center shadow-xs">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase text-[#0A1C3A]">Produktzertifizierung &amp; Standards</h3>
                  <span className="text-xs text-slate-500 font-bold">4 bestätigte Qualitätsnachweis-Einträge</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#f8fafc] p-4 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-sky-600 font-extrabold text-xs">
                    <ShieldCheck className="w-4 h-4" /> HACCP
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Gefahrenanalyse und kritische Kontrollpunkte — Lebensmittelsicherheits-Managementsystem im Abfüllbetrieb.
                  </p>
                </div>

                <div className="bg-[#f8fafc] p-4 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-sky-600 font-extrabold text-xs">
                    <Building className="w-4 h-4" /> EU Food Legislation
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    EG 178/2002, EG 852/2004, EU 1169/2011 — Lebensmittelsicherheit, Hygiene &amp; Kennzeichnung.
                  </p>
                </div>

                <div className="bg-[#f8fafc] p-4 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-sky-600 font-extrabold text-xs">
                    <FileCheck2 className="w-4 h-4" /> SISPO
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Slowakisches System zur Registrierung der Verpackungs- und Abfallkonformität.
                  </p>
                </div>

                <div className="bg-[#f8fafc] p-4 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-sky-600 font-extrabold text-xs">
                    <FileText className="w-4 h-4" /> Traceability
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Lückenlose Chargendokumentation, Musterarchivierung und wiederkehrende Laboranalysen.
                  </p>
                </div>
              </div>
            </div>

            {/* Category 2: Wasserqualität & Laborprüfung */}
            <div className="bg-white rounded-3xl border border-slate-300 p-6 sm:p-8 shadow-md space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <div className="w-10 h-10 rounded-xl bg-[#0A1C3A] text-sky-400 flex items-center justify-center shadow-xs">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase text-[#0A1C3A]">Wasserqualität &amp; Laborprüfung</h3>
                  <span className="text-xs text-slate-500 font-bold">Akkreditiertes Prüflabor Středočeské vodárny, a.s.</span>
                </div>
              </div>

              <div className="bg-[#f8fafc] p-6 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-[#0A1C3A] text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                      Protokoll Nr. 1406/1/2024
                    </span>
                    <span className="text-xs font-bold text-slate-700">Akkreditiertes Prüflabor (ČIA L1429)</span>
                  </div>
                  <h4 className="text-base font-black text-[#0A1C3A] uppercase">Trinkwasseranalyse — Alle Parameter konform</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Vollständige Prüfung mikrobiologischer und chemischer Parameter (pH 7,3, Calcium 109 mg/L, Natrium 7.5 mg/L, Nitrat 12.7 mg/L, Eisen 0.04 mg/L). Alle Grenzwerte gemäß EU-Richtlinien unterschritten.
                  </p>
                </div>

                <button
                  onClick={() => setActiveCertModal({ title: "Wasserqualitätsprotokoll Nr. 1406/1/2024 (Středočeské vodárny, a.s.)", imageSrc: CERT_WATER_SCAN_URL })}
                  className="bg-[#0A1C3A] hover:bg-[#12284c] text-white text-xs font-extrabold uppercase px-6 py-3 rounded-xl tracking-wider shrink-0 flex items-center gap-2 shadow-md transition transform hover:scale-105"
                >
                  <ExternalLink className="w-4 h-4 text-sky-400" />
                  <span>Prüfprotokoll</span>
                </button>
              </div>
            </div>

            {/* Category 3: Wasserstoffversorgung & H₂-Konzentration */}
            <div className="bg-white rounded-3xl border border-slate-300 p-6 sm:p-8 shadow-md space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <div className="w-10 h-10 rounded-xl bg-[#0A1C3A] text-sky-400 flex items-center justify-center shadow-xs">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase text-[#0A1C3A]">Wasserstoffversorgung &amp; H₂-Konzentration</h3>
                  <span className="text-xs text-slate-500 font-bold">Linde Gas &amp; Technopark Kralupy UCT Prague</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Linde Gas */}
                <div className="bg-[#f8fafc] p-6 rounded-2xl border border-slate-200 space-y-3">
                  <span className="text-xs font-black uppercase text-[#0A1C3A] bg-white px-3 py-1 rounded-full border border-slate-200 inline-block">
                    Linde Gas — Hydrogen 4.0
                  </span>
                  <h4 className="text-base font-extrabold text-[#0A1C3A]">Höchste Gas-Reinheit</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Reinheitszertifizierung ≥ 99,99 % H₂ für die physikalische Anreicherung des Wassers ohne chemische Zusätze.
                  </p>
                </div>

                {/* Technopark Kralupy UCT Prague */}
                <div className="bg-[#f8fafc] p-6 rounded-2xl border border-slate-200 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black uppercase text-[#0A1C3A] bg-white px-3 py-1 rounded-full border border-slate-200 inline-block">
                        University of Chemistry and Technology, Prague
                      </span>
                    </div>
                    <h4 className="text-base font-extrabold text-[#0A1C3A]">Analyse: 2,91 ± 0,10 mg/L H₂ gelöst</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Technopark Kralupy — Protokoll Nr. A1/2026. Bestimmung mittels Silberionen-Reduktion &amp; ICP-OES in versiegelten 250-ml-Aluminiumdosen.
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveCertModal({ title: "Technopark Kralupy UCT Prague — Protokoll Nr. A1/2026", imageSrc: CERT_H2_SCAN_URL })}
                    className="mt-4 bg-[#0A1C3A] hover:bg-[#12284c] text-white text-xs font-extrabold uppercase px-5 py-2.5 rounded-xl tracking-wider flex items-center justify-center gap-2 shadow-sm transition"
                  >
                    <ExternalLink className="w-4 h-4 text-sky-400" />
                    <span>Zertifikat A1/2026 Scan öffnen</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── VIDEO SHOWCASE ─── */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-10">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-[#f4f6f8] px-4 py-1.5 rounded-full inline-block border border-slate-300">
              Experten-Vorträge &amp; Analysen
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0A1C3A] uppercase tracking-tight">
              Wissenschaftliche Videos &amp; Vorträge
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm">
              Erfahren Sie in anschaulichen Vorträgen renommierter Wissenschaftler mehr über die Wirkungsweise von H₂-Wasserstoff.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SCIENTIFIC_VIDEOS.map((video) => (
              <div
                key={video.id}
                className="bg-[#f8fafc] rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition group"
              >
                <div className="space-y-4 p-5">
                  <div
                    onClick={() => openVideoModal(video.embedUrl)}
                    className="relative aspect-video rounded-xl overflow-hidden bg-[#0A1C3A] cursor-pointer group-hover:opacity-95 transition"
                  >
                    <img
                      src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-[#0A1C3A] text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition border border-white/20">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-600 bg-sky-50 px-2.5 py-1 rounded-md inline-block border border-sky-100">
                    {video.category}
                  </span>

                  <h3 className="text-sm font-bold text-[#0A1C3A] leading-snug">
                    {video.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {video.description}
                  </p>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => openVideoModal(video.embedUrl)}
                    className="w-full bg-[#0A1C3A] hover:bg-[#12284c] text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> Video ansehen
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── BUCHEMPFOHLEN / LITERATUR ─── */}
        <div id="weiterfuehrende-literatur" className="bg-[#0A1C3A] text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl space-y-8 relative overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-3 relative z-10 text-center sm:text-left">
            <span className="text-sky-400 text-xs font-extrabold tracking-widest uppercase bg-sky-950/80 px-4 py-1.5 rounded-full border border-sky-800/60 inline-block">
              Buchempfehlung
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
              WEITERFÜHRENDE LITERATUR
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Wissenschaftlich fundierte Lektüre über die Wirkweise und Anwendungsfelder von molekularem Wasserstoff.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-sky-400/30 to-blue-600/30 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition duration-500" />
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795659130409-bbngba3h.avif"
                  alt="Praxisbuch molekularer Wasserstoff - Brigitte Hamann (Kopp Verlag)"
                  className="relative w-48 sm:w-56 h-auto max-h-[360px] object-contain rounded-xl shadow-2xl border border-sky-400/30 group-hover:scale-105 transition duration-500"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-sky-400">
                  <span className="bg-white/10 text-sky-300 px-3 py-1 rounded-full border border-white/10">
                    Autorin: Brigitte Hamann
                  </span>
                  <span className="bg-white/10 text-slate-300 px-3 py-1 rounded-full border border-white/10">
                    Kopp Verlag
                  </span>
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight text-white">
                  Praxisbuch molekularer Wasserstoff
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-sky-300 italic">
                  Die natürliche Medizin der Zukunft
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Für alle, die tiefer in die Welt des molekularen Wasserstoffs eintauchen möchten, empfehlen wir das Praxisbuch molekularer Wasserstoff von <strong>Brigitte Hamann</strong>. Das Werk erläutert verständlich und wissenschaftlich fundiert, wie gelöster molekularer Wasserstoff als Jungbrunnen für die Zellen wirkt, oxidativen Stress abwendet und die Mitochondrienfunktion belebt.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300 pt-1">
                <li className="flex items-center gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Detaillierter Überblick über biochemische Wirkmechanismen</span>
                </li>
                <li className="flex items-center gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Praktische Leitfäden für zelluläre Entgiftung &amp; Vitalität</span>
                </li>
                <li className="flex items-center gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10 sm:col-span-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Fundiertes Wissen für gesundheitsbewusste Menschen &amp; Fachkreise</span>
                </li>
              </ul>

              <div className="space-y-3 pt-3 border-t border-slate-700/80">
                <a
                  href="https://link.amazon/B015fmeph"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-400 text-[#0A1C3A] font-black uppercase text-xs sm:text-sm tracking-wider py-3.5 px-7 rounded-xl shadow-lg transition duration-200"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Jetzt Bestellen</span>
                  <ExternalLink className="w-4 h-4 ml-1" />
                </a>

                <p className="text-[11px] text-slate-400 italic leading-normal">
                  *Hinweis: Als Amazon-Partner verdienen wir an qualifizierten Verkäufen. Beim Klick auf den Button werden Sie zu Amazon weitergeleitet.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Back to Shop CTA */}
        <div className="text-center pt-4">
          <a
            href="https://shop.fontes-vitae.com"
            className="inline-flex items-center gap-2 bg-[#0A1C3A] hover:bg-[#12284c] text-white px-8 py-4 rounded-xl text-xs font-black uppercase tracking-wider shadow-md transition"
          >
            Jetzt FONTES VITAE im Shop bestellen <ArrowLeft className="w-4 h-4 rotate-180" />
          </a>
        </div>
      </section>

      {/* CERTIFICATE SCAN MODAL OVERLAY */}
      {activeCertModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto relative shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="text-lg font-bold text-[#0A1C3A]">{activeCertModal.title}</h3>
              <button
                onClick={() => setActiveCertModal(null)}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-900 rounded-2xl p-2 flex justify-center">
              <img
                src={activeCertModal.imageSrc}
                alt={activeCertModal.title}
                className="max-h-[70vh] w-auto object-contain rounded-lg"
              />
            </div>
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setActiveCertModal(null)}
                className="bg-[#0A1C3A] text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#12284c] transition"
              >
                Schließen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
