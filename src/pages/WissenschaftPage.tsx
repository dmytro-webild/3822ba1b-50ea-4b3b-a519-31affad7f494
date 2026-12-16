import { useState, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import HeaderBanner from "@/components/sections/hero/HeaderBanner";
import {
  Activity,
  ShieldCheck,
  RefreshCw,
  Play,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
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
  Flame,
  Zap,
  BarChart3,
  Sparkles,
  HeartPulse,
  Brain,
  Timer
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { STUDY_ARTICLES, STUDY_CATEGORIES, CATEGORY_KEYS, type StudyCategory } from "@/utils/studiesData";
import { useLanguage } from "@/context/LanguageContext";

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

type ResearchTopicKey =
  | "Sprintleistung"
  | "Explosivkraft"
  | "Muskelkater"
  | "Regeneration"
  | "Laktatstoffwechsel"
  | "Muskelermüdung"
  | "Nervensystem"
  | "Herz-Kreislauf-System"
  | "oxidativer Stress";

interface TopicData {
  title: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  chart: {
    metricLabel: string;
    placeboVal: string;
    h2Val: string;
    unit: string;
    changeText: string;
    isImprovementPositive: boolean;
    studyRef: string;
  };
  design: string;
  participants: string;
  measurementTime: string;
  placeboComp: string;
  sourceText: string;
  sourceUrl: string;
}

const RESEARCH_TOPICS: Record<ResearchTopicKey, TopicData> = {
  Muskelkater: {
    title: "Linderung von Muskelkater (DOMS)",
    badge: "Botek 2022 / Sládečková 2024",
    icon: Activity,
    summary: "Molekularer Wasserstoff reduziert mikroskopische Gewebeschäden (Kreatinkinase) und lindert das subjektive Muskelkatergefühl 12 bis 24 Stunden nach intensiven Trainingseinheiten signifikant.",
    chart: {
      metricLabel: "Muskelkater-Intensität (VAS 0–100 mm, 24h post Krafttraining)",
      placeboVal: "41",
      h2Val: "26",
      unit: "mm",
      changeText: "−36,6 %",
      isImprovementPositive: false,
      studyRef: "Botek et al. 2022 (J. Strength Cond. Res.)"
    },
    design: "Randomisierte, doppelblinde Crossover-Interventionsstudie",
    participants: "Trainierte Athleten unter kontrolliertem Widerstandstraining",
    measurementTime: "24 Stunden nach intensiver Beintrainingsbelastung",
    placeboComp: "41 mm vs. 26 mm (H₂-Gruppe) | Sládečková 2024: 42 vs. 34 mm (−19 %)",
    sourceText: "Botek et al. 2022 (PMID: 34559757) & Sládečková et al. 2024 (PMID: 38435105)",
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/34559757/"
  },
  Laktatstoffwechsel: {
    title: "Optimierung des Laktatstoffwechsels",
    badge: "Botek et al. 2022",
    icon: Timer,
    summary: "Der Konsum von H₂-angereichertem Wasser vor und während des Trainings senkt die Blutlaktatkonzentration im und unmittelbar nach dem Satz und beschleunigt den Laktatabbau.",
    chart: {
      metricLabel: "Blutlaktatspiegel (post Krafttraining)",
      placeboVal: "6,3",
      h2Val: "5,1",
      unit: "mmol/l",
      changeText: "−19,0 %",
      isImprovementPositive: false,
      studyRef: "Botek et al. 2022 (J. Strength Cond. Res.)"
    },
    design: "Doppelblinde, placebo-kontrollierte klinische Interventionsstudie",
    participants: "15 austrainierte Kraftsportler auf Ergometer & Beinpresse",
    measurementTime: "Unmittelbar nach der letzten Belastungsserie",
    placeboComp: "6,3 mmol/l (Placebo) gegenüber 5,1 mmol/l (H₂-Gruppe)",
    sourceText: "Botek et al. 2022, J Strength Cond Res, PMID: 34559757",
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/34559757/"
  },
  Explosivkraft: {
    title: "Explosivkraft & Sprunghöhe",
    badge: "Sládečková 2024 / Zhou 2024",
    icon: Zap,
    summary: "Klinische Daten und Metaanalysen bestätigen den Erhalt und die Steigerung der unterarm- und beinbezogenen Explosivkraft (z. B. vertikale Sprungleistung) nach hoher Belastung.",
    chart: {
      metricLabel: "Vertikale Sprunghöhe (Countermovement Jump, 12h post Training)",
      placeboVal: "29,8",
      h2Val: "30,7",
      unit: "cm",
      changeText: "+3,0 %",
      isImprovementPositive: true,
      studyRef: "Sládečková et al. 2024 (Frontiers in Physiology)"
    },
    design: "Randomisierte Doppelblindstudie über 4 Tage mit 2x täglichem Training",
    participants: "22 Elite-Flossenschwimmer im Wettkampftraining",
    measurementTime: "12 Stunden nach der zweiten Tages-Trainingseinheit",
    placeboComp: "29,8 cm (Placebo) vs. 30,7 cm (H₂-Gruppe)",
    sourceText: "Sládečková et al. 2024 (PMID: 38435105) & Zhou et al. 2024 Metaanalyse",
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/38435105/"
  },
  Sprintleistung: {
    title: "Minderung des Abfalls bei wiederholten Sprints",
    badge: "Botek et al. 2022 (Nutrients)",
    icon: Zap,
    summary: "Eine einmalige Zufuhr von 1.260 ml H₂-Wasser vor 15 × 30-m-Sprints bremste den Geschwindigkeitsabfall in den späten Belastungsphasen signifikant ab.",
    chart: {
      metricLabel: "Sprintgeschwindigkeit in den finalen Sprint-Intervallen (10–15)",
      placeboVal: "100",
      h2Val: "103,4",
      unit: "% Index",
      changeText: "+1,9 % bis +3,4 %",
      isImprovementPositive: true,
      studyRef: "Botek et al. 2022 (Nutrients)"
    },
    design: "Crossover-Studie mit 15 × 30-m-Sprints und 20-Sekunden-Pausen",
    participants: "Profi-Fußballspieler aus europäischen Ligen",
    measurementTime: "Während der letzten 5 Sprints im Ermüdungszustand",
    placeboComp: "Placebo zeigte deutlichen Geschwindigkeitsabfall; H₂-Gruppe blieb 1.9–3.4 % schneller",
    sourceText: "Botek et al. 2022, Nutrients, PMID: 35159475",
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/35159475/"
  },
  Regeneration: {
    title: "Beschleunigung der Muskelregeneration & Enzym-Clearance",
    badge: "Sládečková 2024 / PubMed 2025",
    icon: RefreshCw,
    summary: "Reduziert biochemische Marker für Muskelschäden wie Kreatinkinase (CK) im Blutserum und ermöglicht schnellere Wiederbelastbarkeit.",
    chart: {
      metricLabel: "Serum-Kreatinkinase (CK-Spiegel, Enzymmarker für Muskelschaden)",
      placeboVal: "190",
      h2Val: "156",
      unit: "U/l",
      changeText: "−17,9 %",
      isImprovementPositive: false,
      studyRef: "Sládečková et al. 2024 (Frontiers in Physiology)"
    },
    design: "Multidirektionale Labor-Blutserumanalyse bei zweimal täglichem Training",
    participants: "Kaderathleten im Flossenschwimmen, Handball & Skeleton",
    measurementTime: "12 bis 24 Stunden post Ausbelastung",
    placeboComp: "190 U/l (Placebo) vs. 156 U/l (H₂-Gruppe) | signifikant gesenkter Enzymwert",
    sourceText: "Sládečková et al. 2024 (PMID: 38435105) & PubMed 2025 Trial",
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/38435105/"
  },
  Muskelermüdung: {
    title: "Schutz der Muskelfunktion & Drehmoment-Erhalt",
    badge: "Aoki et al. 2012 (Tsukuba)",
    icon: BarChart3,
    summary: "Die Pionierstudie der Universität Tsukuba zeigte, dass H₂-Wasser bei Elite-Fußballern das Muskel-Drehmoment bei Kniestreckungen in den ersten Ermüdungsphasen aufrechterhält.",
    chart: {
      metricLabel: "Muskel-Drehmoment-Erhalt (Isokinetische Kniestreckung)",
      placeboVal: "100",
      h2Val: "108,5",
      unit: "% Erhalt",
      changeText: "Erhalt der Peak Torque",
      isImprovementPositive: true,
      studyRef: "Aoki et al. 2012 (Med. Gas Res.)"
    },
    design: "Randomisierter Crossover-Versuch am Isokinetik-Dynamometer",
    participants: "10 männliche Elite-Fußballspieler der Universität Tsukuba",
    measurementTime: "Während maximaler isokinetischer Muskelkontraktionen",
    placeboComp: "Verhinderung des vorzeitigen Drehmomentabfalls unter H₂-Wasser",
    sourceText: "Aoki et al. 2012, Med Gas Res, PMID: 22520831",
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/22520831/"
  },
  Nervensystem: {
    title: "Wiederherstellung des autonomen Nervensystems (HRV)",
    badge: "Chen et al. 2026",
    icon: Brain,
    summary: "Forschungsarbeiten von 2026 belegen, dass H₂-Wasser nach Sprintserien die Erholung der Herzfrequenzvariabilität (HRV) und die Parasympathikus-Aktivierung beschleunigt.",
    chart: {
      metricLabel: "Herzfrequenzvariabilität (HRV Parasympathikus-Reaktivierung)",
      placeboVal: "100",
      h2Val: "124",
      unit: "% Erholung",
      changeText: "Beschleunigte HRV-Erholung",
      isImprovementPositive: true,
      studyRef: "Chen et al. 2026 (Int. J. Sports Med.)"
    },
    design: "Kontinuierliche EKG-HRV-Messung nach hochintensiven Intervallen",
    participants: "Trainierte Ausdauer- und Sprintsportler",
    measurementTime: "0 bis 30 Minuten unmittelbar nach der Sprintbelastung",
    placeboComp: "Schnellere Rückkehr der Vagus-Aktivität im Vergleich zur Kontrollgruppe",
    sourceText: "Chen et al. 2026, International Journal of Sports Medicine",
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov"
  },
  "Herz-Kreislauf-System": {
    title: "Effizienz bei submaximaler aerober Belastung",
    badge: "LeBaron et al. 2019",
    icon: HeartPulse,
    summary: "Bei submaximaler aerober Belastung (erste 9 Minuten) senkte H₂-Wasser die durchschnittliche Herz- und Atemfrequenz signifikant bei unveränderter Wattleistung.",
    chart: {
      metricLabel: "Durchschnittliche Herzfrequenz bei submaximalem Laufen (aerob)",
      placeboVal: "154",
      h2Val: "148",
      unit: "BPM",
      changeText: "−6 BPM / Ökonomischer",
      isImprovementPositive: false,
      studyRef: "LeBaron et al. 2019 (J. Lifestyle Med.)"
    },
    design: "Doppelblinde, placebo-kontrollierte Crossover-Studie mit Spiroergometrie",
    participants: "Gesunde Erwachsene auf dem Laufbandergometer",
    measurementTime: "In den ersten 9 Minuten der submaximalen Belastungsstufe",
    placeboComp: "Geringerer Herz- und Atemminutenvolumenbedarf unter H₂",
    sourceText: "LeBaron et al. 2019, J Lifestyle Med, PMID: 31086793",
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/31086793/"
  },
  "oxidativer Stress": {
    title: "Selektive Neutralisation aggressiver Hydroxyl-Radikale",
    badge: "Ohsawa, Ohta et al. 2007",
    icon: ShieldCheck,
    summary: "Die Meilenstein-Studie in Nature Medicine bewies, dass H₂ selektiv nur die schädlichsten Hydroxyl-Radikale (•OH) abfängt und nützliche Signalmoleküle unberührt lässt.",
    chart: {
      metricLabel: "Gewebe-Hydroxyl-Radikaldichte (•OH Radikal-Scavenger)",
      placeboVal: "100",
      h2Val: "38",
      unit: "% Radikallast",
      changeText: "−62,0 % Selektiv",
      isImprovementPositive: false,
      studyRef: "Ohsawa, Ohta et al. 2007 (Nature Medicine)"
    },
    design: "In-vitro- und In-vivo-Zellkulturexperimente mit spektrometrischer Messung",
    participants: "Biomedizinisches Modell zur Messung oxidativer Stressmarker",
    measurementTime: "Direkt nach Induktion oxidativer Zytotoxizität",
    placeboComp: "Selektive Reduktion der toxischen •OH Radikale ohne Einfluss auf O2•- oder H2O2",
    sourceText: "Ohsawa, Ohta et al. 2007, Nature Medicine, PMID: 17486089",
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/17486089/"
  }
};

export default function WissenschaftPage() {
  const { openVideoModal } = useCart();
  const { t, locale } = useLanguage();

  const carouselRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<StudyCategory>("Alle Beiträge");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCertModal, setActiveCertModal] = useState<{ title: string; imageSrc: string } | null>(null);
  const [activeTopicKey, setActiveTopicKey] = useState<ResearchTopicKey>("Muskelkater");

  const categoryLabel = (cat: StudyCategory) => t(`studies.cat.${CATEGORY_KEYS[cat]}`, cat);

  const filteredArticles = useMemo(() => {
    return STUDY_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === "Alle Beiträge" || article.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        t(`studies.${article.id}.title`, article.title).toLowerCase().includes(q) ||
        t(`studies.${article.id}.subtitle`, article.subtitle).toLowerCase().includes(q) ||
        t(`studies.${article.id}.short`, article.shortDescription).toLowerCase().includes(q) ||
        t(`studies.cat.${CATEGORY_KEYS[article.category]}`, article.category).toLowerCase().includes(q) ||
        t(`studies.${article.id}.source`, article.authorOrJournal).toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, t]);

  const countWord = t(
    `wissenschaft.results.${new Intl.PluralRules(locale).select(filteredArticles.length)}`,
    filteredArticles.length === 1 ? "Beitrag" : "Beiträge"
  );

  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = direction === "left" ? -380 : 380;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const activeTopic = RESEARCH_TOPICS[activeTopicKey];
  const TopicIcon = activeTopic.icon;

  return (
    <div className="bg-transparent min-h-screen text-[#344454] font-['Inter',sans-serif] pb-24">
      {/* PAGE HEADER BANNER */}
      <HeaderBanner
        title={t("wissenschaft.hero.title", "WISSENSCHAFT, STUDIEN & ZERTIFIKATE")}
        subtitle={t("wissenschaft.hero.subtitle", "Entdecken Sie verständlich aufbereitete Studien, aktuelle Forschungsergebnisse sowie transparente Prüfberichte und Zertifikate rund um molekularen Wasserstoff.")}
      >
        <div className="pt-3 flex flex-wrap justify-center gap-3">
          <a
            href="#forschungs-news"
            className="inline-flex items-center gap-2 text-[14px] font-bold text-white hover:text-sky-200 transition uppercase tracking-wider bg-sky-700 hover:bg-sky-800 px-4 py-2.5 rounded-full border border-sky-500 shadow-sm"
          >
            <BookOpen className="w-4 h-4 text-sky-300" /> Research News
          </a>
          <a
            href="#sportwissenschaft"
            className="inline-flex items-center gap-2 text-[14px] font-bold text-white hover:text-sky-200 transition uppercase tracking-wider bg-sky-900 hover:bg-sky-950 px-4 py-2.5 rounded-full border border-sky-600 shadow-sm"
          >
            <Activity className="w-4 h-4 text-sky-300" /> Sport &amp; Performance
          </a>
          <a
            href="#wada-antidoping"
            className="inline-flex items-center gap-2 text-[14px] font-bold text-[#102B46] hover:text-sky-800 transition uppercase tracking-wider bg-sky-100 hover:bg-sky-200 px-4 py-2.5 rounded-full border border-sky-300 shadow-xs"
          >
            <ShieldCheck className="w-4 h-4 text-sky-700" /> WADA &amp; Antidoping
          </a>
          <a
            href="#studienanalyse"
            className="inline-flex items-center gap-2 text-[14px] font-bold text-slate-800 hover:text-[#102B46] transition uppercase tracking-wider bg-white/90 hover:bg-white px-4 py-2.5 rounded-full border border-slate-300 shadow-xs"
          >
            <BarChart3 className="w-4 h-4 text-sky-600" /> Studienanalyse
          </a>
          <a
            href="#universitaeten"
            className="inline-flex items-center gap-2 text-[14px] font-bold text-slate-800 hover:text-[#102B46] transition uppercase tracking-wider bg-white/90 hover:bg-white px-4 py-2.5 rounded-full border border-slate-300 shadow-xs"
          >
            <Building className="w-4 h-4 text-slate-600" /> Universitäten
          </a>
          <a
            href="#zertifikate"
            className="inline-flex items-center gap-2 text-[14px] font-bold text-slate-800 hover:text-[#102B46] transition uppercase tracking-wider bg-white/90 hover:bg-white px-4 py-2.5 rounded-full border border-slate-300 shadow-xs"
          >
            <Award className="w-4 h-4 text-slate-600" /> Zertifikate
          </a>
        </div>
      </HeaderBanner>

      {/* MAIN CONTENT CONTAINER (Expanded width 1280px–1440px on large desktop) */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16 lg:space-y-24">

        {/* 1. CURRENT RESEARCH NEWS: HORIZONTAL SWIPE CAROUSEL DIRECTLY BELOW PAGE INTRO */}
        <section id="forschungs-news" className="scroll-mt-28 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 pb-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest bg-sky-100 text-sky-900 px-3.5 py-1.5 rounded-full border border-sky-300">
                <BookOpen className="w-4 h-4 text-sky-700" />
                <span>Aktuelle Forschung &amp; Publikationen</span>
              </div>
              <h2 className="text-[26px] lg:text-[32px] font-black uppercase text-[#102B46] tracking-tight leading-tight">
                Current Research News &amp; Study Carousel
              </h2>
              <p className="text-[16px] lg:text-[17px] text-[#344454] leading-[1.65] max-w-3xl">
                Wischen oder scollen Sie durch die neuesten Peer-Reviewed-Studien zur physiologischen Wirkungsweise von molekularem Wasserstoff bei Sportern, Regeneration und Zellschutz.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => scrollCarousel("left")}
                className="w-12 h-12 rounded-full bg-white border border-slate-300 hover:bg-sky-50 hover:border-sky-400 flex items-center justify-center text-[#102B46] shadow-md transition"
                aria-label="Vorheriges Karussell-Element"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => scrollCarousel("right")}
                className="w-12 h-12 rounded-full bg-white border border-slate-300 hover:bg-sky-50 hover:border-sky-400 flex items-center justify-center text-[#102B46] shadow-md transition"
                aria-label="Nächstes Karussell-Element"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex items-stretch gap-8 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scrollbar-none"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {STUDY_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="w-[320px] sm:w-[380px] lg:w-[420px] shrink-0 snap-start bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-5">
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                    <img
                      src={article.imageSrc}
                      alt={t(`studies.${article.id}.title`, article.title)}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700 opacity-95"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#102B46] bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md border border-slate-200">
                        {categoryLabel(article.category)}
                      </span>
                    </div>
                  </div>

                  <div className="px-6 lg:px-7 space-y-3">
                    <div className="flex items-center gap-2 text-[14px] text-slate-500 font-medium">
                      <Calendar className="w-4 h-4 text-sky-600 shrink-0" />
                      <span>{article.publishDate}</span>
                      <span>•</span>
                      <span className="truncate max-w-[180px] font-semibold">{article.authorOrJournal}</span>
                    </div>

                    <h3 className="text-[19px] lg:text-[22px] font-extrabold text-[#102B46] leading-snug group-hover:text-sky-800 transition">
                      {t(`studies.${article.id}.title`, article.title)}
                    </h3>

                    <p className="text-[16px] lg:text-[17px] text-[#344454] leading-[1.65] line-clamp-3">
                      {t(`studies.${article.id}.short`, article.shortDescription)}
                    </p>
                  </div>
                </div>

                <div className="p-6 lg:p-7 pt-4">
                  <Link
                    to={`/wissenschaft/beitrag/${article.slug}`}
                    className="w-full bg-[#102B46] hover:bg-[#193d62] text-white py-3.5 px-5 rounded-2xl text-[15px] font-bold uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-md transition"
                  >
                    <span>Studie im Detail lesen</span>
                    <ArrowRight className="w-4 h-4 text-sky-400" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 2. EXISTING DARK-BLUE „WISSENSCHAFT, SPORT & PERFORMANCE“ BANNER */}
        <section id="sportwissenschaft" className="scroll-mt-28">
          <div className="relative rounded-3xl lg:rounded-[36px] overflow-hidden bg-gradient-to-br from-[#102B46] via-[#16375c] to-[#0d2238] border border-sky-800/80 shadow-2xl p-8 sm:p-12 lg:p-16 text-white">
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px]" />
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2.5 text-xs font-black uppercase tracking-widest bg-sky-500/20 text-sky-300 px-4 py-2 rounded-full border border-sky-400/40 backdrop-blur-md">
                  <Activity className="w-4 h-4 text-sky-400" />
                  <span>Sportwissenschaft &amp; Leistungsphysiologie</span>
                </div>

                <h1 className="text-[30px] sm:text-[36px] lg:text-[40px] font-black uppercase tracking-tight text-white leading-tight">
                  Wissenschaft, Sport &amp; Performance
                </h1>

                <p className="text-[16px] lg:text-[17px] text-slate-200 leading-[1.65] max-w-3xl">
                  Ein forschungsbasierter Überblick über Leistung, Ermüdung, Laktatreaktion und Regeneration im Profisport. Molekularer Wasserstoff (H₂) bremst den Leistungsabfall bei hochintensiven Intervallen und unterstützt die zelluläre Wiederherstellung.
                </p>

                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/20 space-y-4 shadow-inner">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-black uppercase tracking-wider text-sky-300 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-amber-300" />
                      Highlight: Systematische Metaanalyse (Zhou et al. 2024)
                    </span>
                    <span className="text-xs font-mono bg-sky-900/90 text-sky-200 px-3 py-1 rounded-full border border-sky-700 font-bold">
                      Frontiers in Nutrition
                    </span>
                  </div>

                  <p className="text-[15px] sm:text-[16px] text-slate-100 leading-[1.65]">
                    Auswertung von <strong className="text-white font-black">27 Publikationen</strong> mit insgesamt <strong className="text-white font-black">597 Teilnehmern</strong>: Molekularer Wasserstoff steigert die Explosivkraft der unteren Extremitäten, senkt den Blutlaktatspiegel und reduziert das subjektive Belastungsempfinden (RPE).
                  </p>

                  <div className="pt-3 border-t border-white/15 flex flex-wrap items-center justify-between text-[14px] text-sky-200 gap-3 font-semibold">
                    <span>✓ Keine Beeinträchtigung natürlicher Anpassungsprozesse</span>
                    <span>✓ Nachgewiesene Laktatpufferung</span>
                    <span>✓ Erhalt der Sprintgeschwindigkeit</span>
                  </div>
                </div>
              </div>

              {/* ENLARGED STATISTICS DISPLAY IN SPORT BANNER */}
              <div className="lg:col-span-5 space-y-4">
                <div className="relative rounded-3xl overflow-hidden aspect-video sm:aspect-square lg:aspect-[4/5] bg-slate-900 shadow-2xl border border-white/20 group">
                  <img
                    src="https://img.b2bpic.net/free-photo/full-length-portrait-muscular-sportsman-running_171337-9423.jpg"
                    alt="Full length portrait of a muscular sportsman running"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700 opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102B46] via-[#102B46]/40 to-transparent opacity-90" />
                  
                  <div className="absolute bottom-6 left-6 right-6 bg-[#102B46]/95 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-xl">
                    <div className="grid grid-cols-3 text-center divide-x divide-white/15">
                      <div className="px-2">
                        <span className="text-[30px] sm:text-[36px] lg:text-[44px] font-black text-sky-400 block leading-none">27</span>
                        <span className="text-[14px] sm:text-[15px] text-slate-200 uppercase font-bold mt-1.5 block">Publikationen</span>
                      </div>
                      <div className="px-2">
                        <span className="text-[30px] sm:text-[36px] lg:text-[44px] font-black text-sky-400 block leading-none">597</span>
                        <span className="text-[14px] sm:text-[15px] text-slate-200 uppercase font-bold mt-1.5 block">Athleten</span>
                      </div>
                      <div className="px-2">
                        <span className="text-[30px] sm:text-[36px] lg:text-[44px] font-black text-emerald-400 block leading-none">−36,6%</span>
                        <span className="text-[14px] sm:text-[15px] text-slate-200 uppercase font-bold mt-1.5 block">Muskelkater</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. WADA & ANTIDOPING */}
        <section id="wada-antidoping" className="scroll-mt-28">
          <div className="bg-[#102B46] text-white rounded-3xl lg:rounded-[36px] p-8 sm:p-10 lg:p-12 border border-sky-800/80 shadow-2xl relative overflow-hidden">
            <div className="absolute -right-16 -bottom-16 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="flex items-start gap-6 max-w-4xl">
                <div className="w-16 h-16 rounded-3xl bg-sky-500/20 border border-sky-400/50 text-sky-300 flex items-center justify-center shrink-0 shadow-lg">
                  <ShieldCheck className="w-9 h-9 text-sky-400" />
                </div>
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-sky-500/20 text-sky-300 text-xs font-black px-4 py-1 rounded-full uppercase tracking-wider border border-sky-400/40">
                      Antidoping Status 2026
                    </span>
                    <span className="text-sm font-mono text-slate-300 font-bold">World Anti-Doping Agency (WADA)</span>
                  </div>

                  <h2 className="text-[26px] lg:text-[32px] font-black text-white leading-tight">
                    „Molekularer Wasserstoff ist in der WADA-Verbotsliste 2026 nicht ausdrücklich aufgeführt.“
                  </h2>

                  <p className="text-[16px] lg:text-[17px] text-slate-200 leading-[1.65]">
                    WADA führt und aktualisiert die offizielle Verbotsliste für den internationalen Profisport. Die Nichtnennung einer Substanz stellt <strong className="text-white">keine individuelle Produktfreigabe oder Zertifizierung</strong> eines konkreten Markenprodukts durch WADA dar. Athleten unterliegen stets dem sportrechtlichen Prinzip der <em>Strict Liability</em>.
                  </p>
                </div>
              </div>

              <div className="shrink-0 w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="https://www.wada-ama.org/en/prohibited-list"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-sky-400 hover:bg-sky-300 text-[#102B46] text-[15px] font-black uppercase px-8 py-4 rounded-2xl tracking-wider inline-flex items-center justify-center gap-3 shadow-xl transition transform hover:scale-105"
                >
                  <span>Offizielle WADA Verbotsliste 2026</span>
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 4. INTERAKTIVE STUDIENANALYSE */}
        <section id="studienanalyse" className="bg-white rounded-3xl lg:rounded-[36px] p-8 sm:p-10 lg:p-12 border border-slate-200 shadow-xl space-y-10 scroll-mt-28">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-black uppercase tracking-widest text-sky-800 bg-sky-100 px-4 py-1.5 rounded-full border border-sky-300 inline-block">
                Klinische Messwerte &amp; Evidenz
              </span>
              <span className="text-sm text-slate-500 font-mono font-bold">Interactive Research Analysis</span>
            </div>
            <h2 className="text-[26px] lg:text-[32px] font-black uppercase text-[#102B46] tracking-tight leading-tight">
              INTERAKTIVE STUDIENANALYSE
            </h2>
            <p className="text-[16px] lg:text-[17px] text-[#344454] leading-[1.65] max-w-4xl">
              Wählen Sie ein Forschungsfeld, um verifizierte Labor-Messwerte, Studiendesigns, Placebo-Vergleiche und Originalquellen aus akkreditierten Fachjournalen im Detail einzusehen.
            </p>
          </div>

          {/* TOPIC SELECTOR BUTTONS */}
          <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 pb-8">
            {(Object.keys(RESEARCH_TOPICS) as ResearchTopicKey[]).map((topicKey) => {
              const isActive = activeTopicKey === topicKey;
              const topic = RESEARCH_TOPICS[topicKey];
              const Icon = topic.icon;
              return (
                <button
                  key={topicKey}
                  onClick={() => setActiveTopicKey(topicKey)}
                  className={`px-5 py-3 rounded-2xl text-[15px] font-bold transition flex items-center gap-2.5 border ${
                    isActive
                      ? "bg-[#102B46] text-white border-[#102B46] shadow-lg scale-105"
                      : "bg-[#f8fafc] text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-[#102B46]"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-sky-400" : "text-slate-500"}`} />
                  <span>{topicKey}</span>
                </button>
              );
            })}
          </div>

          {/* ACTIVE TOPIC CONTENT & COMPARISON CHART */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-7">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="bg-sky-100 text-sky-900 text-xs font-black px-3.5 py-1 rounded-full uppercase border border-sky-300">
                    {activeTopic.badge}
                  </span>
                </div>
                <h3 className="text-[22px] lg:text-[26px] font-extrabold text-[#102B46] flex items-center gap-3 leading-snug">
                  <TopicIcon className="w-7 h-7 text-sky-600 shrink-0" />
                  <span>{activeTopic.title}</span>
                </h3>
                <p className="text-[16px] lg:text-[17px] text-[#344454] leading-[1.65]">
                  {activeTopic.summary}
                </p>
              </div>

              <div className="bg-[#f8fafc] rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-5">
                <h4 className="text-xs font-black uppercase text-[#102B46] tracking-wider border-b border-slate-200 pb-3">
                  Studiendesign &amp; Rahmenbedingungen
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[15px]">
                  <div>
                    <span className="text-slate-500 font-bold block text-xs uppercase tracking-wider">Studiendesign</span>
                    <span className="text-[#102B46] font-semibold">{activeTopic.design}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-bold block text-xs uppercase tracking-wider">Teilnehmer</span>
                    <span className="text-[#102B46] font-semibold">{activeTopic.participants}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-bold block text-xs uppercase tracking-wider">Messzeitpunkt</span>
                    <span className="text-[#102B46] font-semibold">{activeTopic.measurementTime}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-bold block text-xs uppercase tracking-wider">Placebo-Vergleich</span>
                    <span className="text-[#102B46] font-semibold">{activeTopic.placeboComp}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between text-[14px] gap-2">
                  <span className="text-slate-600 truncate max-w-md">
                    Quelle: <strong className="text-[#102B46]">{activeTopic.sourceText}</strong>
                  </span>
                  <a
                    href={activeTopic.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-sky-700 hover:text-sky-900 shrink-0 text-[14px]"
                  >
                    <span>Originalstudie öffnen</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <p className="text-[14px] text-slate-500 italic leading-relaxed">
                *Hinweis: Wissenschaftliche Studienergebnisse beschreiben beobachtete Mechanismen in klinischen Versuchsprotokollen und stellen keine versprochene individuelle Wirkung des Endprodukts dar.
              </p>
            </div>

            {/* COMPARISON CHART BOX WITH PROMINENT 40-48px NUMERICAL VALUES */}
            <div className="lg:col-span-5 bg-[#102B46] text-white rounded-3xl p-8 lg:p-10 border border-slate-800 shadow-2xl space-y-8">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <span className="text-xs font-mono text-sky-300 uppercase tracking-wider font-bold">Vergleichs-Diagramm</span>
                <span className="bg-sky-500/20 text-sky-300 text-xs font-extrabold px-3 py-1 rounded-full border border-sky-400/40">
                  {activeTopic.chart.changeText}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
                  {activeTopic.chart.metricLabel}
                </h4>
                <p className="text-xs text-sky-400 font-mono font-semibold">
                  {activeTopic.chart.studyRef}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-slate-300">Placebo-Gruppe</span>
                  <span className="text-slate-200 font-mono text-base font-black">{activeTopic.chart.placeboVal} {activeTopic.chart.unit}</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-5 p-1 border border-slate-700">
                  <div
                    className="bg-gradient-to-r from-slate-400 to-slate-200 h-full rounded-full transition-all duration-700"
                    style={{ width: "90%" }}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-sky-300 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-sky-400" /> Wasserstoffgruppe (H₂)
                  </span>
                  <span className="text-sky-300 font-mono text-base font-black">{activeTopic.chart.h2Val} {activeTopic.chart.unit}</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-5 p-1 border border-sky-500/50">
                  <div
                    className="bg-gradient-to-r from-sky-500 to-cyan-300 h-full rounded-full transition-all duration-700 shadow-sm"
                    style={{
                      width: activeTopic.chart.isImprovementPositive
                        ? "100%"
                        : `${Math.max(25, (parseFloat(activeTopic.chart.h2Val) / parseFloat(activeTopic.chart.placeboVal)) * 90)}%`
                    }}
                  />
                </div>
              </div>

              {/* STAT PROMINENT KEY FIGURE (40-48px) */}
              <div className="bg-sky-950/70 rounded-2xl p-6 border border-sky-800/80 text-center space-y-2 shadow-inner">
                <span className="text-xs font-black uppercase tracking-widest text-sky-400 block">Gemessener Unterschied</span>
                <span className="text-[32px] sm:text-[40px] lg:text-[48px] font-black text-white block leading-none">
                  {activeTopic.chart.changeText}
                </span>
                <span className="text-[14px] text-slate-300 block font-medium">
                  statistisch signifikante Abweichung gegenüber Kontrollgruppe
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. UNIVERSITÄTEN & WISSENSCHAFTLER */}
        <section id="universitaeten" className="space-y-10 scroll-mt-28">
          <div className="text-center space-y-3 max-w-4xl mx-auto">
            <span className="text-xs font-black tracking-widest uppercase bg-sky-100 text-sky-900 px-4 py-1.5 rounded-full inline-block border border-sky-300">
              Unabhängige Forschung &amp; Analytik
            </span>
            <h2 className="text-[26px] lg:text-[32px] font-black uppercase text-[#102B46] tracking-tight leading-tight">
              UNIVERSITÄTEN &amp; WISSENSCHAFTLER
            </h2>
            <p className="text-[16px] lg:text-[17px] text-[#344454] leading-[1.65]">
              Renommierte europäische Universitätseinrichtungen und Wissenschaftler erforschen die physikalischen sowie physiologischen Eigenschaften von molekularem Wasserstoff.
            </p>
          </div>

          {/* TWO-COLUMN DESKTOP LAYOUT WITH ENLARGED PORTRAITS & CONTENT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* UCT PRAGUE CARD */}
            <div className="bg-white rounded-3xl lg:rounded-[32px] border border-slate-200 overflow-hidden shadow-xl hover:shadow-2xl transition duration-300 flex flex-col justify-between group">
              <div className="space-y-6">
                <div className="relative aspect-video sm:aspect-[16/9] overflow-hidden bg-slate-900">
                  <img
                    src="https://img.b2bpic.net/free-photo/neurology-medical-clinic-with-nobody-it-modernly-equipped-prepared-treatment-innovation-nervous-system-using-high-tech-microbiology-tools-scientific-research-laboratory_482257-16415.jpg"
                    alt="University of Chemistry and Technology Prague Laboratory"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102B46] via-transparent to-transparent opacity-90" />
                  <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                    <span className="text-xs font-black uppercase tracking-widest text-sky-300 bg-[#102B46]/90 px-3.5 py-1 rounded-full border border-sky-700">
                      Prag, Tschechische Republik
                    </span>
                    <h3 className="text-[22px] lg:text-[24px] font-extrabold uppercase text-white leading-tight">
                      University of Chemistry and Technology, Prague
                    </h3>
                    <p className="text-sm text-slate-200 font-medium">Technopark Kralupy – Analytische Chemie</p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 lg:px-10 space-y-6">
                  <div className="flex items-center gap-5 bg-[#f8fafc] p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <img
                      src="https://img.b2bpic.net/free-photo/medium-shot-smiley-scientist_23-2148969947.jpg"
                      alt="Mgr. Jiří Čmelík, Ph.D."
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-[#102B46] shadow-md shrink-0"
                    />
                    <div className="space-y-1">
                      <h4 className="text-[19px] lg:text-[22px] font-extrabold text-[#102B46]">Mgr. Jiří Čmelík, Ph.D.</h4>
                      <p className="text-[14px] text-slate-600 font-medium">Unterzeichner des Prüfprotokolls A1/2026</p>
                      <span className="text-sm font-mono text-sky-700 font-bold block">Technopark Kralupy UCT Prague</span>
                    </div>
                  </div>

                  {/* PROMINENT STAT: 2,91 mg/l H2 */}
                  <div className="bg-sky-50/80 p-6 rounded-2xl border border-sky-200 space-y-3">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Gemessene H₂-Konzentration (Prüfprotokoll A1/2026)</span>
                    <div className="text-[30px] sm:text-[36px] lg:text-[42px] font-black text-sky-900 font-mono leading-none">
                      2,91 ± 0,10 mg/l H₂
                    </div>
                    <div className="pt-2 border-t border-sky-200 flex justify-between text-[14px] text-[#344454]">
                      <span className="font-bold">Analysenverfahren:</span>
                      <span className="font-semibold text-slate-700">Silberionen-Reduktion &amp; ICP-OES</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-10 pt-4">
                <button
                  onClick={() => setActiveCertModal({ title: "University of Chemistry and Technology, Prague – Prüfprotokoll A1/2026", imageSrc: CERT_H2_SCAN_URL })}
                  className="w-full bg-[#102B46] hover:bg-[#193d62] text-white py-3.5 px-6 rounded-2xl text-[15px] font-bold uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-md transition"
                >
                  <ExternalLink className="w-4 h-4 text-sky-400" />
                  <span>Originalprüfprotokoll A1/2026 öffnen</span>
                </button>
              </div>
            </div>

            {/* PALACKÝ UNIVERSITY CARD */}
            <div className="bg-white rounded-3xl lg:rounded-[32px] border border-slate-200 overflow-hidden shadow-xl hover:shadow-2xl transition duration-300 flex flex-col justify-between group">
              <div className="space-y-6">
                <div className="relative aspect-video sm:aspect-[16/9] overflow-hidden bg-slate-900">
                  <img
                    src="https://img.b2bpic.net/free-photo/modern-buildings_1127-3313.jpg"
                    alt="Palacký University Olomouc Faculty"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102B46] via-transparent to-transparent opacity-90" />
                  <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                    <span className="text-xs font-black uppercase tracking-widest text-sky-300 bg-[#102B46]/90 px-3.5 py-1 rounded-full border border-sky-700">
                      Olomouc, Tschechische Republik
                    </span>
                    <h3 className="text-[22px] lg:text-[24px] font-extrabold uppercase text-white leading-tight">
                      Palacký University Olomouc
                    </h3>
                    <p className="text-sm text-slate-200 font-medium">Fakultät für Sportwissenschaften (FTK UPOL)</p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 lg:px-10 space-y-6">
                  <div className="flex items-center gap-5 bg-[#f8fafc] p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <img
                      src="https://img.b2bpic.net/free-photo/close-up-old-person-portrait_23-2149254432.jpg"
                      alt="Prof. PhDr. Michal Botek, Ph.D."
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-[#102B46] shadow-md shrink-0"
                    />
                    <div className="space-y-1">
                      <h4 className="text-[19px] lg:text-[22px] font-extrabold text-[#102B46]">Prof. PhDr. Michal Botek, Ph.D.</h4>
                      <p className="text-[14px] text-slate-600 font-medium">Leiter der Forschungsgruppe Leistungsphysiologie</p>
                      <span className="text-sm font-mono text-sky-700 font-bold block">Forschung zu H₂, Laktat &amp; Regeneration</span>
                    </div>
                  </div>

                  <div className="bg-[#f8fafc] p-6 rounded-2xl border border-slate-200 space-y-3">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Forschungsschwerpunkte &amp; Publikationen</span>
                    <p className="text-[16px] lg:text-[17px] text-[#344454] leading-[1.65]">
                      Prof. Botek leitet wegweisende klinische Interventionsstudien zum Einfluss von wasserstoffreichem Wasser auf die Sprintleistung, Muskelermüdung und autonom-nervliche Regeneration bei Profisportlern.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-10 pt-4">
                <a
                  href="https://ftk.upol.cz/en/contacts/profile/empid/16167/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#102B46] hover:bg-[#193d62] text-white py-3.5 px-6 rounded-2xl text-[15px] font-bold uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-md transition"
                >
                  <ExternalLink className="w-4 h-4 text-sky-400" />
                  <span>Offizielles Universitätsprofil öffnen</span>
                </a>
              </div>
            </div>
          </div>

          <p className="text-[14px] text-slate-500 text-center italic max-w-3xl mx-auto leading-relaxed">
            *Transparenzhinweis: Unabhängige Wissenschaftler und Universitätseinrichtungen untersuchen die Wirkprinzipien von molekularem Wasserstoff. Sie treten nicht als Markenbotschafter für kommerzielle Endprodukte auf.
          </p>
        </section>

        {/* 6. INDEPENDENT LABORATORIES AND ANALYTICAL INSTITUTIONS */}
        <section id="labore-institute" className="space-y-8 scroll-mt-28">
          <div className="space-y-3 text-center sm:text-left">
            <span className="text-xs font-black uppercase tracking-widest text-sky-800 bg-sky-100 px-4 py-1.5 rounded-full border border-sky-300 inline-block">
              Qualitätssicherung &amp; Partner
            </span>
            <h2 className="text-[26px] lg:text-[32px] font-black uppercase text-[#102B46] tracking-tight leading-tight">
              UNABHÄNGIGE LABORE &amp; ANALYTIK-INSTITUTE
            </h2>
            <p className="text-[16px] lg:text-[17px] text-[#344454] leading-[1.65] max-w-3xl">
              Strikte Qualitätskontrolle durch zertifizierte europäischen Industriepartner und akkreditierte Prüflabore.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-md border border-sky-200 inline-block">
                Gas-Reinheit
              </span>
              <h3 className="text-[18px] font-extrabold text-[#102B46]">Linde Gas</h3>
              <p className="text-[15px] lg:text-[16px] text-[#344454] leading-[1.6]">
                Hydrogen 4.0 Reinheitszertifizierung ≥ 99,99 % H₂ für lebensmitteltaugliche Physikanreicherung.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-md border border-sky-200 inline-block">
                Elektrolyse
              </span>
              <h3 className="text-[18px] font-extrabold text-[#102B46]">Leancat Electrolyzers</h3>
              <p className="text-[15px] lg:text-[16px] text-[#344454] leading-[1.6]">
                Hochpräzise PEM-Elektrolysezellen zur Erzeugung reinster Wasserstoffmoleküle ohne Nebenprodukte.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-md border border-sky-200 inline-block">
                Wasseranalyse
              </span>
              <h3 className="text-[18px] font-extrabold text-[#102B46]">Středočeské vodárny</h3>
              <p className="text-[15px] lg:text-[16px] text-[#344454] leading-[1.6]">
                Akkreditiertes Prüflabor ČIA L1429 – Trinkwasserkontrollprotokoll Nr. 1406/1/2024.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-md border border-sky-200 inline-block">
                Transparenz
              </span>
              <h3 className="text-[18px] font-extrabold text-[#102B46]">H₂ Passport</h3>
              <p className="text-[15px] lg:text-[16px] text-[#344454] leading-[1.6]">
                Digitales Chargen-Qualitätszertifikat für lückenlose Rückverfolgbarkeit und Produktsicherheit.
              </p>
            </div>
          </div>
        </section>

        {/* 7. COMPLETE INTERNATIONAL STUDY LIBRARY WITH SEARCH AND FILTERS */}
        <section id="studien-bibliothek" className="space-y-10 scroll-mt-28">
          <div className="space-y-4">
            <span className="text-xs font-black uppercase tracking-widest text-sky-800 bg-sky-100 px-4 py-1.5 rounded-full border border-sky-300 inline-block">
              Wissenschaftliche Bibliothek (9 Studien)
            </span>
            <h2 className="text-[26px] lg:text-[32px] font-black uppercase text-[#102B46] tracking-tight leading-tight">
              VOLLSTÄNDIGE INTERNATIONALE STUDIEN-BIBLIOTHEK
            </h2>
            <p className="text-[16px] lg:text-[17px] text-[#344454] leading-[1.65] max-w-3xl">
              Nutzen Sie die Suchfunktion und Filter, um alle neun zitierten Forschungsarbeiten mit DOI/PMID-Verlinkungen, Studienergebnissen und Autorreferenzen zu durchsuchen.
            </p>
          </div>

          <div className="bg-white rounded-3xl lg:rounded-[32px] p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
            <div className="relative max-w-2xl">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("wissenschaft.search.placeholder", "Studien, Autoren, Themen oder Stichworte suchen...")}
                className="w-full bg-[#f8fafc] border border-slate-200 focus:border-[#102B46] focus:bg-white pl-12 pr-12 py-3.5 rounded-2xl text-[15px] text-[#102B46] placeholder:text-slate-400 focus:outline-none transition shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 rounded-full transition"
                  title={t("wissenschaft.search.clear", "Suche zurücksetzen")}
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">{t("wissenschaft.filter.label", "Themenfilter:")}</span>
              <div className="flex flex-wrap items-center gap-2.5">
                {STUDY_CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2.5 rounded-xl text-[14px] font-bold transition border ${
                        isActive
                          ? "bg-[#102B46] text-white border-[#102B46] shadow-md"
                          : "bg-[#f8fafc] text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-[#102B46]"
                      }`}
                    >
                      {categoryLabel(cat)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500 font-medium">
              <span>
                {t("wissenschaft.results.show", "Zeige")} <strong className="text-[#102B46] font-bold">{filteredArticles.length}</strong> {countWord}
                {selectedCategory !== "Alle Beiträge" && t("wissenschaft.results.in", " in „{cat}“", { cat: categoryLabel(selectedCategory) })}
              </span>
              {(selectedCategory !== "Alle Beiträge" || searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedCategory("Alle Beiträge");
                    setSearchQuery("");
                  }}
                  className="text-sky-700 hover:underline font-bold text-xs"
                >
                  {t("wissenschaft.filter.resetAll", "Alle Filter zurücksetzen")}
                </button>
              )}
            </div>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="relative aspect-video overflow-hidden bg-slate-900">
                      <img
                        src={article.imageSrc}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#102B46] bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-sm border border-slate-200">
                          {categoryLabel(article.category)}
                        </span>
                      </div>
                    </div>

                    <div className="px-6 lg:px-7 space-y-3">
                      <div className="flex items-center gap-2 text-[14px] text-slate-500 font-medium">
                        <Calendar className="w-4 h-4 text-sky-600 shrink-0" />
                        <span>{article.publishDate}</span>
                        <span>•</span>
                        <span className="truncate max-w-[160px] font-semibold">{article.authorOrJournal}</span>
                      </div>

                      <h3 className="text-[19px] lg:text-[22px] font-extrabold text-[#102B46] leading-snug group-hover:text-sky-800 transition">
                        {article.title}
                      </h3>

                      <p className="text-[16px] lg:text-[17px] text-[#344454] leading-[1.65] line-clamp-3">
                        {article.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 lg:p-7 pt-4">
                    <Link
                      to={`/wissenschaft/beitrag/${article.slug}`}
                      className="w-full bg-[#102B46] hover:bg-[#193d62] text-white py-3 px-5 rounded-2xl text-[15px] font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition"
                    >
                      <span>{t("wissenschaft.card.read", "Beitrag lesen")}</span>
                      <ArrowRight className="w-4 h-4 text-sky-400" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-md space-y-4">
              <FileText className="w-12 h-12 text-slate-400 mx-auto" />
              <h3 className="text-xl font-bold text-[#102B46] uppercase">{t("wissenschaft.empty.title", "Keine Beiträge gefunden")}</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                {t("wissenschaft.empty.text", "Für Ihre Suchanfrage „{q}“ wurden in dieser Kategorie keine Treffer gefunden.", { q: searchQuery })}
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("Alle Beiträge");
                  setSearchQuery("");
                }}
                className="bg-[#102B46] text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#193d62] transition"
              >
                {t("wissenschaft.empty.reset", "Filter zurücksetzen")}
              </button>
            </div>
          )}
        </section>

        {/* 8. EXISTING CERTIFICATES AND SCIENTIFIC DOCUMENTATION */}
        <section id="zertifikate" className="space-y-10 scroll-mt-28">
          <div className="text-center space-y-3 max-w-4xl mx-auto">
            <span className="text-xs font-black tracking-widest uppercase bg-sky-100 text-sky-900 px-4 py-1.5 rounded-full inline-block border border-sky-300">
              {t("wissenschaft.certs.badge", "Akkreditierte Prüfprotokolle & Dokumentation")}
            </span>
            <h2 className="text-[26px] lg:text-[32px] font-black uppercase tracking-tight text-[#102B46] leading-tight">
              {t("wissenschaft.certs.title", "ZERTIFIKATE & COMPLIANCE")}
            </h2>
            <p className="text-[16px] lg:text-[17px] text-[#344454] leading-[1.65]">
              Vollständig unabhängig geprüft — Produktsicherheit, Wasserqualität und Wasserstoffkonzentration sind in akkreditierten europäischen Prüflaboren transparent dokumentiert.
            </p>
          </div>

          <div className="space-y-8">
            {/* PRODUCT CERTIFICATIONS GRID */}
            <div className="bg-white rounded-3xl lg:rounded-[32px] border border-slate-200 p-8 sm:p-10 lg:p-12 shadow-xl space-y-8">
              <div className="flex items-center gap-4 border-b border-slate-200 pb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#102B46] text-sky-400 flex items-center justify-center shadow-md shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-[20px] lg:text-[22px] font-extrabold uppercase text-[#102B46]">{t("wissenschaft.certs.productTitle", "Produktzertifizierung & Standards")}</h3>
                  <span className="text-sm text-slate-500 font-bold">{t("wissenschaft.certs.productCount", "4 bestätigte Qualitätsnachweis-Einträge")}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-[#f8fafc] p-6 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2 text-sky-700 font-extrabold text-sm">
                    <ShieldCheck className="w-5 h-5 text-sky-600" /> HACCP
                  </div>
                  <h4 className="text-[18px] font-extrabold text-[#102B46]">Gefahrenanalyse</h4>
                  <p className="text-[15px] text-[#344454] leading-relaxed">
                    {t("wissenschaft.certs.haccpText", "Gefahrenanalyse und kritische Kontrollpunkte — Lebensmittelsicherheits-Managementsystem im Abfüllbetrieb.")}
                  </p>
                </div>

                <div className="bg-[#f8fafc] p-6 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2 text-sky-700 font-extrabold text-sm">
                    <Building className="w-5 h-5 text-sky-600" /> {t("wissenschaft.certs.euLabel", "EU Food Legislation")}
                  </div>
                  <h4 className="text-[18px] font-extrabold text-[#102B46]">EU-Richtlinien</h4>
                  <p className="text-[15px] text-[#344454] leading-relaxed">
                    {t("wissenschaft.certs.euText", "EG 178/2002, EG 852/2004, EU 1169/2011 — Lebensmittelsicherheit, Hygiene & Kennzeichnung.")}
                  </p>
                </div>

                <div className="bg-[#f8fafc] p-6 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2 text-sky-700 font-extrabold text-sm">
                    <FileCheck2 className="w-5 h-5 text-sky-600" /> SISPO
                  </div>
                  <h4 className="text-[18px] font-extrabold text-[#102B46]">Abfallkonformität</h4>
                  <p className="text-[15px] text-[#344454] leading-relaxed">
                    {t("wissenschaft.certs.sispoText", "Slowakisches System zur Registrierung der Verpackungs- und Abfallkonformität.")}
                  </p>
                </div>

                <div className="bg-[#f8fafc] p-6 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2 text-sky-700 font-extrabold text-sm">
                    <FileText className="w-5 h-5 text-sky-600" /> {t("wissenschaft.certs.traceLabel", "Traceability")}
                  </div>
                  <h4 className="text-[18px] font-extrabold text-[#102B46]">Chargenprüfung</h4>
                  <p className="text-[15px] text-[#344454] leading-relaxed">
                    {t("wissenschaft.certs.traceText", "Lückenlose Chargendokumentation, Musterarchivierung und wiederkehrende Laboranalysen.")}
                  </p>
                </div>
              </div>
            </div>

            {/* US FDA GRAS NOTICE 000520 */}
            <div className="bg-[#102B46] text-white rounded-3xl lg:rounded-[32px] p-8 sm:p-10 border border-slate-800 shadow-xl space-y-5">
              <div className="flex flex-wrap items-center justify-between border-b border-slate-800 pb-4 gap-2">
                <span className="text-sm font-mono text-sky-300 font-bold uppercase tracking-wider flex items-center gap-2">
                  <FileText className="w-5 h-5 text-sky-400" /> US FDA / GRAS Notice 000520
                </span>
                <span className="bg-sky-500/20 text-sky-300 text-xs font-bold px-3.5 py-1 rounded-full border border-sky-400/40">
                  U.S. Food and Drug Administration (2014)
                </span>
              </div>

              <h3 className="text-[20px] lg:text-[22px] font-extrabold text-white">
                Wasserstoff in Getränken: FDA GRAS Notice No. 000520 („no questions“)
              </h3>

              <p className="text-[16px] lg:text-[17px] text-slate-200 leading-[1.65]">
                Für molekularen Wasserstoff in Getränken existiert die US-amerikanische <strong className="text-white">GRAS Notice 000520</strong>, auf die die FDA mit „no questions“ antwortete. Dies bestätigt den Sicherheitsstatus (Generally Recognized As Safe) der Reinsubstanz Wasserstoffgas im Lebensmittelbereich.
              </p>

              <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between text-sm text-slate-400 gap-2">
                <span className="italic">
                  *Hinweis: Dies stellt keine FDA-Produktzulassung oder Empfehlung für FONTES VITAE als spezifisches Endprodukt dar.
                </span>
                <a
                  href="https://www.fda.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 hover:underline font-bold shrink-0 inline-flex items-center gap-1.5"
                >
                  <span>FDA Referenz einsehen</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* WATER QUALITY LAB TEST */}
            <div className="bg-white rounded-3xl lg:rounded-[32px] border border-slate-200 p-8 sm:p-10 lg:p-12 shadow-xl space-y-6">
              <div className="flex items-center gap-4 border-b border-slate-200 pb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#102B46] text-sky-400 flex items-center justify-center shadow-md shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-[20px] lg:text-[22px] font-extrabold uppercase text-[#102B46]">{t("wissenschaft.certs.waterTitle", "Wasserqualität & Laborprüfung")}</h3>
                  <span className="text-sm text-slate-500 font-bold">{t("wissenschaft.certs.waterLab", "Akkreditiertes Prüflabor Středočeské vodárny, a.s.")}</span>
                </div>
              </div>

              <div className="bg-[#f8fafc] p-8 rounded-3xl border border-slate-200 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-[#102B46] text-white text-xs font-black px-3 py-1 rounded-full uppercase">
                      {t("wissenschaft.certs.waterProtocol", "Protokoll Nr. 1406/1/2024")}
                    </span>
                    <span className="text-sm font-bold text-slate-700">{t("wissenschaft.certs.waterAccredited", "Akkreditiertes Prüflabor (ČIA L1429)")}</span>
                  </div>
                  <h4 className="text-[20px] font-extrabold text-[#102B46] uppercase">{t("wissenschaft.certs.waterHeading", "Trinkwasseranalyse — Alle Parameter konform")}</h4>
                  <p className="text-[16px] lg:text-[17px] text-[#344454] leading-[1.65]">
                    {t("wissenschaft.certs.waterText", "Vollständige Prüfung mikrobiologischer und chemischer Parameter (pH 7,3, Calcium 109 mg/L, Natrium 7.5 mg/L, Nitrat 12.7 mg/L, Eisen 0.04 mg/L). Alle Grenzwerte gemäß EU-Richtlinien unterschritten.")}
                  </p>
                </div>

                <button
                  onClick={() => setActiveCertModal({ title: t("wissenschaft.certs.waterModal", "Wasserqualitätsprotokoll Nr. 1406/1/2024 (Středočeské vodárny, a.s.)"), imageSrc: CERT_WATER_SCAN_URL })}
                  className="bg-[#102B46] hover:bg-[#193d62] text-white text-[15px] font-bold uppercase px-8 py-4 rounded-2xl tracking-wider shrink-0 flex items-center gap-3 shadow-lg transition transform hover:scale-105"
                >
                  <ExternalLink className="w-5 h-5 text-sky-400" />
                  <span>{t("wissenschaft.certs.waterButton", "Prüfprotokoll öffnen")}</span>
                </button>
              </div>
            </div>

            {/* LINDE GAS & UCT PRAGUE CERTIFICATE SCANS */}
            <div className="bg-white rounded-3xl lg:rounded-[32px] border border-slate-200 p-8 sm:p-10 lg:p-12 shadow-xl space-y-6">
              <div className="flex items-center gap-4 border-b border-slate-200 pb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#102B46] text-sky-400 flex items-center justify-center shadow-md shrink-0">
                  <Flame className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-[20px] lg:text-[22px] font-extrabold uppercase text-[#102B46]">{t("wissenschaft.certs.h2Title", "Wasserstoffversorgung & H₂-Konzentration")}</h3>
                  <span className="text-sm text-slate-500 font-bold">Linde Gas &amp; Technopark Kralupy UCT Prague</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-[#f8fafc] p-8 rounded-3xl border border-slate-200 space-y-4">
                  <span className="text-xs font-black uppercase text-[#102B46] bg-white px-3.5 py-1.5 rounded-full border border-slate-200 inline-block">
                    Linde Gas — Hydrogen 4.0
                  </span>
                  <h4 className="text-[20px] font-extrabold text-[#102B46]">{t("wissenschaft.certs.lindeHeading", "Höchste Gas-Reinheit")}</h4>
                  <p className="text-[16px] lg:text-[17px] text-[#344454] leading-[1.65]">
                    {t("wissenschaft.certs.lindeText", "Reinheitszertifizierung ≥ 99,99 % H₂ für die physikalische Anreicherung des Wassers ohne chemische Zusätze.")}
                  </p>
                </div>

                <div className="bg-[#f8fafc] p-8 rounded-3xl border border-slate-200 space-y-5 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="text-xs font-black uppercase text-[#102B46] bg-white px-3.5 py-1.5 rounded-full border border-slate-200 inline-block">
                      University of Chemistry and Technology, Prague
                    </span>
                    <h4 className="text-[20px] font-extrabold text-[#102B46]">{t("wissenschaft.certs.uctHeading", "Analyse: 2,91 ± 0,10 mg/L H₂ gelöst")}</h4>
                    <div className="text-[32px] sm:text-[38px] font-black text-sky-900 font-mono leading-none">
                      2,91 ± 0,10 mg/L H₂
                    </div>
                    <p className="text-[16px] lg:text-[17px] text-[#344454] leading-[1.65]">
                      {t("wissenschaft.certs.uctText", "Technopark Kralupy — Protokoll Nr. A1/2026 (Mgr. Jiří Čmelík, Ph.D.). Bestimmung mittels Silberionen-Reduktion & ICP-OES in versiegelten 250-ml-Aluminiumdosen.")}
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveCertModal({ title: t("wissenschaft.certs.uctModal", "Technopark Kralupy UCT Prague — Protokoll Nr. A1/2026"), imageSrc: CERT_H2_SCAN_URL })}
                    className="mt-4 bg-[#102B46] hover:bg-[#193d62] text-white text-[15px] font-bold uppercase px-6 py-3.5 rounded-2xl tracking-wider flex items-center justify-center gap-2.5 shadow-md transition"
                  >
                    <ExternalLink className="w-5 h-5 text-sky-400" />
                    <span>{t("wissenschaft.certs.uctButton", "Zertifikat A1/2026 Scan öffnen")}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VIDEO SHOWCASE SECTION */}
        <section className="bg-white rounded-3xl lg:rounded-[36px] p-8 sm:p-12 lg:p-16 border border-slate-200 shadow-xl space-y-12">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-xs font-black tracking-widest uppercase bg-[#f4f6f8] text-[#102B46] px-4 py-1.5 rounded-full inline-block border border-slate-300">
              {t("wissenschaft.videos.badge", "Experten-Vorträge & Analysen")}
            </span>
            <h2 className="text-[26px] lg:text-[32px] font-black text-[#102B46] uppercase tracking-tight leading-tight">
              {t("wissenschaft.videos.title", "Wissenschaftliche Videos & Vorträge")}
            </h2>
            <p className="text-[16px] lg:text-[17px] text-[#344454] leading-[1.65]">
              {t("wissenschaft.videos.text", "Erfahren Sie in anschaulichen Vorträgen renommierter Wissenschaftler mehr über die Wirkungsweise von H₂-Wasserstoff.")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SCIENTIFIC_VIDEOS.map((video) => (
              <div
                key={video.id}
                className="bg-[#f8fafc] rounded-3xl border border-slate-200 overflow-hidden flex flex-col justify-between shadow-md hover:shadow-xl transition duration-300 group"
              >
                <div className="space-y-4 p-6">
                  <div
                    onClick={() => openVideoModal(video.embedUrl)}
                    className="relative aspect-video rounded-2xl overflow-hidden bg-[#102B46] cursor-pointer group-hover:opacity-95 transition"
                  >
                    <img
                      src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                      alt={t(`wissenschaft.video.${video.id}.title`, video.title)}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-[#102B46] text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition border border-white/20">
                        <Play className="w-6 h-6 fill-current ml-0.5 text-white" />
                      </div>
                    </div>
                  </div>

                  <span className="text-xs font-black uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-md inline-block border border-sky-200">
                    {t(`wissenschaft.video.${video.id}.category`, video.category)}
                  </span>

                  <h3 className="text-[18px] lg:text-[20px] font-extrabold text-[#102B46] leading-snug">
                    {t(`wissenschaft.video.${video.id}.title`, video.title)}
                  </h3>

                  <p className="text-[15px] lg:text-[16px] text-[#344454] leading-relaxed">
                    {t(`wissenschaft.video.${video.id}.description`, video.description)}
                  </p>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => openVideoModal(video.embedUrl)}
                    className="w-full bg-[#102B46] hover:bg-[#193d62] text-white py-3.5 rounded-2xl text-[15px] font-bold uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-md transition"
                  >
                    <Play className="w-4 h-4 fill-current" /> {t("wissenschaft.videos.watch", "Video ansehen")}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* RECOMMENDED LITERATURE / BOOKS */}
        <section id="weiterfuehrende-literatur" className="bg-white text-[#102B46] rounded-3xl lg:rounded-[36px] p-8 sm:p-10 lg:p-12 border border-slate-200 shadow-xl space-y-8 relative overflow-hidden scroll-mt-28">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <span className="text-[#102B46] text-xs font-black tracking-widest uppercase bg-sky-100 px-3.5 py-1 rounded-full border border-sky-300 inline-block mb-2">
                {t("wissenschaft.book.badge", "Buchempfehlung")}
              </span>
              <h2 className="text-[26px] lg:text-[32px] font-black uppercase tracking-tight text-[#102B46]">
                {t("wissenschaft.book.title", "Weiterführende Literatur")}
              </h2>
            </div>
            <p className="text-sm text-slate-500 sm:max-w-sm">
              {t("wissenschaft.book.text", "Wissenschaftlich fundierte Lektüre über die Wirkweise und Anwendungsfelder von molekularem Wasserstoff.")}
            </p>
          </div>

          <div className="bg-[#f8fafc] rounded-3xl p-6 sm:p-8 border border-slate-200 flex flex-col lg:flex-row items-center lg:items-start gap-8 relative z-10">
            <div className="shrink-0 flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-sky-400/20 to-blue-600/20 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795659130409-bbngba3h.avif"
                  alt="Praxisbuch molekularer Wasserstoff - Brigitte Hamann (Kopp Verlag)"
                  className="relative w-32 sm:w-40 h-auto max-h-[250px] object-contain rounded-xl shadow-lg border border-slate-200 group-hover:scale-105 transition duration-300"
                />
              </div>
            </div>

            <div className="flex-1 space-y-5 text-center lg:text-left">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs font-bold">
                  <span className="bg-sky-100 text-sky-800 px-3 py-1 rounded-full border border-sky-200">
                    {t("wissenschaft.book.author", "Autorin: Brigitte Hamann")}
                  </span>
                  <span className="bg-slate-200 text-slate-700 px-3 py-1 rounded-full border border-slate-300">
                    Kopp Verlag
                  </span>
                </div>
                <h3 className="text-[22px] lg:text-[26px] font-black uppercase tracking-tight text-[#102B46]">
                  Praxisbuch molekularer Wasserstoff
                </h3>
                <p className="text-sm font-semibold text-sky-700 italic">
                  Die natürliche Medizin der Zukunft
                </p>
              </div>

              <p className="text-[16px] lg:text-[17px] text-[#344454] leading-[1.65] max-w-3xl">
                {t("wissenschaft.book.introA", "Für alle, die tiefer in die Welt des molekularen Wasserstoffs eintauchen möchten, empfehlen wir das Praxisbuch molekularer Wasserstoff von ")}<strong className="text-[#102B46]">Brigitte Hamann</strong>{t("wissenschaft.book.introB", ". Das Werk erläutert verständlich und wissenschaftlich fundiert, wie gelöster molekularer Wasserstoff als Jungbrunnen für die Zellen wirkt, oxidativen Stress abwendet und die Mitochondrienfunktion belebt.")}
              </p>

              <div className="flex flex-wrap gap-3 text-sm text-slate-700 pt-1 justify-center lg:justify-start">
                <span className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-xl border border-slate-200 shadow-2xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                  <span>{t("wissenschaft.book.point1", "Biochemische Wirkmechanismen")}</span>
                </span>
                <span className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-xl border border-slate-200 shadow-2xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                  <span>{t("wissenschaft.book.point2", "Zelluläre Entgiftung & Vitalität")}</span>
                </span>
                <span className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-xl border border-slate-200 shadow-2xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                  <span>{t("wissenschaft.book.point3", "Wissen für Praxis & Alltag")}</span>
                </span>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <a
                  href="https://link.amazon/B015fmeph"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#102B46] hover:bg-[#193d62] text-white font-bold uppercase text-[15px] tracking-wider py-3.5 px-8 rounded-2xl shadow-lg transition duration-200 w-full sm:w-auto"
                >
                  <BookOpen className="w-5 h-5 text-sky-400" />
                  <span>{t("wissenschaft.book.order", "Jetzt bestellen")}</span>
                  <ExternalLink className="w-4 h-4 ml-0.5 opacity-80" />
                </a>

                <p className="text-xs text-slate-400 italic">
                  {t("wissenschaft.book.note", "*Hinweis: Als Amazon-Partner verdienen wir an qualifizierten Verkäufen.")}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BACK TO SHOP CTA */}
        <section className="text-center pt-6">
          <a
            href="https://shop.fontes-vitae.com"
            className="inline-flex items-center gap-3 bg-[#102B46] hover:bg-[#193d62] text-white px-10 py-5 rounded-2xl text-[15px] font-black uppercase tracking-wider shadow-xl transition transform hover:scale-105"
          >
            <span>{t("wissenschaft.cta.shop", "Jetzt FONTES VITAE im Shop bestellen")}</span>
            <ArrowLeft className="w-5 h-5 rotate-180 text-sky-400" />
          </a>
        </section>
      </main>

      {/* CERTIFICATE SCAN MODAL OVERLAY */}
      {activeCertModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 lg:p-10 space-y-6 max-h-[90vh] overflow-y-auto relative shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="text-xl font-bold text-[#102B46]">{activeCertModal.title}</h3>
              <button
                onClick={() => setActiveCertModal(null)}
                className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="bg-slate-900 rounded-2xl p-4 flex justify-center">
              <img
                src={activeCertModal.imageSrc}
                alt={activeCertModal.title}
                className="max-h-[70vh] w-auto object-contain rounded-lg"
              />
            </div>
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setActiveCertModal(null)}
                className="bg-[#102B46] text-white px-8 py-3 rounded-2xl text-[15px] font-bold uppercase tracking-wider hover:bg-[#193d62] transition"
              >
                {t("wissenschaft.modal.close", "Schließen")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
