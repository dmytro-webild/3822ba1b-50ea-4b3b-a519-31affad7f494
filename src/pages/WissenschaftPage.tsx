import { useState, useMemo, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import HeaderBanner from "@/components/sections/hero/HeaderBanner";
import H2FocusSection from "@/components/sections/info/H2FocusSection";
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

  useEffect(() => {
    const handleHashScroll = () => {
      if (window.location.hash === "#ueber-h2") {
        setTimeout(() => {
          const elem = document.getElementById("ueber-h2");
          if (elem) elem.scrollIntoView({ behavior: "smooth" });
        }, 150);
      }
    };
    handleHashScroll();
    window.addEventListener("hashchange", handleHashScroll);
    return () => window.removeEventListener("hashchange", handleHashScroll);
  }, []);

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
      const scrollAmount = direction === "left" ? -340 : 340;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const activeTopic = RESEARCH_TOPICS[activeTopicKey];
  const TopicIcon = activeTopic.icon;

  return (
    <div className="bg-transparent min-h-screen text-[#0A1C3A] font-sans pb-16">
      <HeaderBanner
        title={t("wissenschaft.hero.title", "WISSENSCHAFT, STUDIEN & ZERTIFIKATE")}
        subtitle={t("wissenschaft.hero.subtitle", "Entdecken Sie verständlich aufbereitete Studien, aktuelle Forschungsergebnisse sowie transparente Prüfberichte und Zertifikate rund um molekularen Wasserstoff.")}
      >
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <a
            href="#sportwissenschaft"
            className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-sky-200 transition uppercase tracking-wider bg-sky-700 hover:bg-sky-800 px-4 py-2 rounded-full border border-sky-500 shadow-sm"
          >
            <Activity className="w-4 h-4 text-sky-300" /> Sport &amp; Performance
          </a>
          <a
            href="#wada-antidoping"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#0A1C3A] hover:text-sky-700 transition uppercase tracking-wider bg-sky-100 hover:bg-sky-200 px-4 py-2 rounded-full border border-sky-300 shadow-xs"
          >
            <ShieldCheck className="w-4 h-4 text-sky-600" /> WADA &amp; Antidoping
          </a>
          <a
            href="#zertifikate"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-[#0A1C3A] transition uppercase tracking-wider bg-white/90 hover:bg-white px-4 py-2 rounded-full border border-slate-300 shadow-xs"
          >
            <Award className="w-4 h-4 text-slate-600" /> Zertifikate
          </a>
        </div>
      </HeaderBanner>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12 sm:space-y-16">

        {/* 1. SPORTWISSENSCHAFT & PERFORMANCE */}
        <div id="sportwissenschaft" className="scroll-mt-24 space-y-8">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#0A1C3A] via-[#102a56] to-[#0A1C3A] border border-sky-900/60 shadow-2xl p-8 sm:p-12 text-white">
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest bg-sky-500/20 text-sky-300 px-3.5 py-1.5 rounded-full border border-sky-400/30 backdrop-blur-md">
                  <Activity className="w-4 h-4 text-sky-400" />
                  <span>Sportwissenschaft &amp; Leistungsphysiologie</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
                  Wissenschaft, Sport &amp; Performance
                </h1>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                  Ein forschungsbasierter Überblick über Leistung, Ermüdung, Laktatreaktion und Regeneration im Profisport. Molekularer Wasserstoff (H₂) bremst den Leistungsabfall bei hochintensiven Intervallen und unterstützt die zelluläre Wiederherstellung.
                </p>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      Highlight: Systematische Metaanalyse (Zhou et al. 2024)
                    </span>
                    <span className="text-[10px] font-mono bg-sky-900/80 text-sky-200 px-2.5 py-0.5 rounded-full border border-sky-700">
                      Frontiers in Nutrition
                    </span>
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed">
                    Auswertung von <strong className="text-white font-bold">27 Publikationen</strong> mit insgesamt <strong className="text-white font-bold">597 Teilnehmern</strong>: Molekularer Wasserstoff steigert die Explosivkraft der unteren Extremitäten, senkt den Blutlaktatspiegel und reduziert das subjektive Belastungsempfinden (RPE).
                  </p>

                  <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between text-[11px] text-sky-200 gap-2 font-medium">
                    <span>✓ Keine Beeinträchtigung natürlicher Anpassungsprozesse</span>
                    <span>✓ Nachgewiesene Laktatpufferung</span>
                    <span>✓ Erhalt der Sprintgeschwindigkeit</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="relative rounded-2xl overflow-hidden aspect-video sm:aspect-square bg-slate-900 shadow-xl border border-white/20 group">
                  <img
                    src="https://img.b2bpic.net/free-photo/full-length-portrait-muscular-sportsman-running_171337-9423.jpg"
                    alt="Full length portrait of a muscular sportsman running"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700 opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1C3A] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4 bg-[#0A1C3A]/90 backdrop-blur-md p-3.5 sm:p-4 rounded-xl border border-white/15">
                    <div className="grid grid-cols-3 text-center divide-x divide-white/15">
                      <div className="px-2">
                        <span className="text-base sm:text-lg lg:text-xl font-black text-sky-400 block leading-tight">27</span>
                        <span className="text-[11px] sm:text-[12px] text-slate-200 uppercase font-bold mt-0.5 block">Publikationen</span>
                      </div>
                      <div className="px-2">
                        <span className="text-base sm:text-lg lg:text-xl font-black text-sky-400 block leading-tight">597</span>
                        <span className="text-[11px] sm:text-[12px] text-slate-200 uppercase font-bold mt-0.5 block">Athleten</span>
                      </div>
                      <div className="px-2">
                        <span className="text-base sm:text-lg lg:text-xl font-black text-emerald-400 block leading-tight">−36,6%</span>
                        <span className="text-[11px] sm:text-[12px] text-slate-200 uppercase font-bold mt-0.5 block">Muskelkater</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. H₂ & ANTIDOPING */}
        <div id="wada-antidoping" className="scroll-mt-24">
          <div className="bg-[#0A1C3A] text-white rounded-3xl p-6 sm:p-8 border border-sky-900/60 shadow-xl relative overflow-hidden">
            <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4 max-w-4xl">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/20 border border-sky-400/40 text-sky-300 flex items-center justify-center shrink-0 shadow-inner">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-sky-500/20 text-sky-300 text-[10px] font-extrabold px-3 py-0.5 rounded-full uppercase tracking-wider border border-sky-400/30">
                      Antidoping Status 2026
                    </span>
                    <span className="text-xs font-mono text-slate-300">World Anti-Doping Agency (WADA)</span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-black text-white leading-snug">
                    „Molekularer Wasserstoff ist in der WADA-Verbotsliste 2026 nicht ausdrücklich aufgeführt.“
                  </h2>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    WADA führt und aktualisiert die offizielle Verbotsliste. Die Nichtnennung einer Substanz ist <strong className="text-white">keine individuelle Produktfreigabe oder Zertifizierung</strong> eines konkreten Endprodukts durch WADA. Athleten unterliegen stets dem Prinzip der <em>Strict Liability</em>.
                  </p>
                </div>
              </div>

              <div className="shrink-0 w-full md:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="https://www.wada-ama.org/en/prohibited-list"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-sky-500 hover:bg-sky-400 text-[#0A1C3A] text-xs font-extrabold uppercase px-6 py-3 rounded-xl tracking-wider inline-flex items-center justify-center gap-2 shadow-lg transition"
                >
                  <span>WADA Verbotsliste 2026</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3. INTERAKTIVE STUDIENANALYSE */}
        <div id="studienanalyse" className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-8 scroll-mt-24">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-sky-700 bg-sky-50 px-3 py-1 rounded-md border border-sky-200 inline-block">
                Klinische Messwerte &amp; Evidenz
              </span>
              <span className="text-xs text-slate-400 font-mono">Interactive Research Analysis</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#0A1C3A] tracking-tight">
              INTERAKTIVE STUDIENANALYSE
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
              Wählen Sie ein Forschungsfeld, um veröffentlichte Messwerte, Studiendesigns, Placebo-Vergleiche und Originalquellen aus akkreditierten Fachjournalen einzusehen.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-6">
            {(Object.keys(RESEARCH_TOPICS) as ResearchTopicKey[]).map((topicKey) => {
              const isActive = activeTopicKey === topicKey;
              const topic = RESEARCH_TOPICS[topicKey];
              const Icon = topic.icon;
              return (
                <button
                  key={topicKey}
                  onClick={() => setActiveTopicKey(topicKey)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 border ${
                    isActive
                      ? "bg-[#0A1C3A] text-white border-[#0A1C3A] shadow-md scale-105"
                      : "bg-[#f8fafc] text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-[#0A1C3A]"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-sky-400" : "text-slate-500"}`} />
                  <span>{topicKey}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="bg-sky-100 text-sky-800 text-[10px] font-extrabold px-3 py-0.5 rounded-full uppercase border border-sky-300">
                    {activeTopic.badge}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0A1C3A] flex items-center gap-2">
                  <TopicIcon className="w-6 h-6 text-sky-600 shrink-0" />
                  <span>{activeTopic.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeTopic.summary}
                </p>
              </div>

              <div className="bg-[#f8fafc] rounded-2xl p-5 border border-slate-200 space-y-3">
                <h4 className="text-xs font-extrabold uppercase text-[#0A1C3A] tracking-wider border-b border-slate-200 pb-2">
                  Studiendesign &amp; Rahmenbedingungen
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400 font-bold block text-[10px] uppercase">Studiendesign</span>
                    <span className="text-[#0A1C3A] font-semibold">{activeTopic.design}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block text-[10px] uppercase">Teilnehmer</span>
                    <span className="text-[#0A1C3A] font-semibold">{activeTopic.participants}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block text-[10px] uppercase">Messzeitpunkt</span>
                    <span className="text-[#0A1C3A] font-semibold">{activeTopic.measurementTime}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block text-[10px] uppercase">Placebo-Vergleich</span>
                    <span className="text-[#0A1C3A] font-semibold">{activeTopic.placeboComp}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-500 truncate max-w-[280px] sm:max-w-md">
                    Quelle: {activeTopic.sourceText}
                  </span>
                  <a
                    href={activeTopic.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-sky-700 hover:text-sky-900 shrink-0 text-xs"
                  >
                    <span>Originalstudie</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <p className="text-[10px] text-slate-400 italic">
                *Hinweis: Wissenschaftliche Studienergebnisse beschreiben beobachtete Mechanismen in klinischen Versuchsprotokollen und stellen keine versprochene individuelle Wirkung des Endprodukts dar.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#0A1C3A] text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-mono text-sky-300 uppercase tracking-wider font-bold">Vergleichs-Diagramm</span>
                <span className="bg-sky-500/20 text-sky-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-sky-400/30">
                  {activeTopic.chart.changeText}
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  {activeTopic.chart.metricLabel}
                </h4>
                <p className="text-[11px] text-sky-400 font-mono">
                  {activeTopic.chart.studyRef}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-300">Placebo-Gruppe</span>
                  <span className="text-slate-300 font-mono">{activeTopic.chart.placeboVal} {activeTopic.chart.unit}</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-4 p-0.5 border border-slate-700">
                  <div
                    className="bg-gradient-to-r from-slate-400 to-slate-200 h-full rounded-full transition-all duration-700"
                    style={{ width: "90%" }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-sky-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-sky-400" /> Wasserstoffgruppe (H₂)
                  </span>
                  <span className="text-sky-300 font-mono font-extrabold">{activeTopic.chart.h2Val} {activeTopic.chart.unit}</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-4 p-0.5 border border-sky-500/40">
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

              <div className="bg-sky-950/60 rounded-2xl p-4 border border-sky-800/60 text-center space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-sky-400 block">Gemessener Unterschied</span>
                <span className="text-2xl font-black text-white block">
                  {activeTopic.chart.changeText}
                </span>
                <span className="text-[11px] text-slate-300 block">
                  statistisch signifikante Abweichung gegenüber Kontrollgruppe
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. UNIVERSITÄTEN & WISSENSCHAFTLER */}
        <div id="universitaeten" className="space-y-8 scroll-mt-24">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-sky-100 text-sky-900 px-4 py-1.5 rounded-full inline-block border border-sky-300">
              Unabhängige Forschung &amp; Analytik
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#0A1C3A] tracking-tight">
              UNIVERSITÄTEN &amp; WISSENSCHAFTLER
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Renommierte europäische Universitätseinrichtungen und Wissenschaftler erforschen die physikalischen sowie physiologischen Eigenschaften von molekularem Wasserstoff.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xl hover:shadow-2xl transition flex flex-col justify-between group">
              <div className="space-y-6">
                <div className="relative aspect-video overflow-hidden bg-slate-900">
                  <img
                    src="https://img.b2bpic.net/free-photo/neurology-medical-clinic-with-nobody-it-modernly-equipped-prepared-treatment-innovation-nervous-system-using-high-tech-microbiology-tools-scientific-research-laboratory_482257-16415.jpg"
                    alt="Neurology medical clinic with nobody in it modernly equipped prepared for treatment innovation of nervous. System using "
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1C3A] via-transparent to-transparent opacity-90" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-sky-400 bg-[#0A1C3A]/90 px-3 py-1 rounded-full border border-sky-800">
                      Prag, Tschechische Republik
                    </span>
                    <h3 className="text-lg font-black uppercase text-white mt-1 leading-tight">
                      University of Chemistry and Technology, Prague
                    </h3>
                    <p className="text-xs text-slate-300">Technopark Kralupy – Analytische Chemie</p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 space-y-4">
                  <div className="flex items-center gap-4 bg-[#f8fafc] p-4 rounded-2xl border border-slate-200">
                    <img
                      src="https://img.b2bpic.net/free-photo/medium-shot-smiley-scientist_23-2148969947.jpg"
                      alt="Medium shot smiley scientist"
                      className="w-16 h-16 rounded-xl object-cover border-2 border-[#0A1C3A] shadow-md shrink-0"
                    />
                    <div>
                      <h4 className="text-sm sm:text-base font-extrabold text-[#0A1C3A]">Mgr. Jiří Čmelík, Ph.D.</h4>
                      <p className="text-xs text-slate-600 font-medium">Unterzeichner des Prüfprotokolls A1/2026</p>
                      <span className="text-[11px] font-mono text-sky-700 font-bold block mt-0.5">Technopark Kralupy UCT Prague</span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-slate-600">
                    <div className="flex items-center justify-between bg-sky-50/70 p-3 rounded-xl border border-sky-100">
                      <span className="font-bold text-[#0A1C3A]">Gemessene H₂-Konzentration:</span>
                      <strong className="text-sky-900 font-mono font-extrabold text-sm">2,91 ± 0,10 mg/l H₂</strong>
                    </div>
                    <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <span className="font-bold text-[#0A1C3A]">Analysenverfahren:</span>
                      <span className="text-slate-700 font-medium">Silberionen-Reduktion &amp; ICP-OES</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-4">
                <button
                  onClick={() => setActiveCertModal({ title: "University of Chemistry and Technology, Prague – Prüfprotokoll A1/2026", imageSrc: CERT_H2_SCAN_URL })}
                  className="w-full bg-[#0A1C3A] hover:bg-[#12284c] text-white py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition"
                >
                  <ExternalLink className="w-4 h-4 text-sky-400" />
                  <span>Originalprüfprotokoll A1/2026 öffnen</span>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xl hover:shadow-2xl transition flex flex-col justify-between group">
              <div className="space-y-6">
                <div className="relative aspect-video overflow-hidden bg-slate-900">
                  <img
                    src="https://img.b2bpic.net/free-photo/modern-buildings_1127-3313.jpg"
                    alt="modern buildings"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1C3A] via-transparent to-transparent opacity-90" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-sky-400 bg-[#0A1C3A]/90 px-3 py-1 rounded-full border border-sky-800">
                      Olomouc, Tschechische Republik
                    </span>
                    <h3 className="text-lg font-black uppercase text-white mt-1 leading-tight">
                      Palacký University Olomouc
                    </h3>
                    <p className="text-xs text-slate-300">Fakultät für Sportwissenschaften (FTK UPOL)</p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 space-y-4">
                  <div className="flex items-center gap-4 bg-[#f8fafc] p-4 rounded-2xl border border-slate-200">
                    <img
                      src="https://img.b2bpic.net/free-photo/close-up-old-person-portrait_23-2149254432.jpg"
                      alt="Close up on old person portrait"
                      className="w-16 h-16 rounded-xl object-cover border-2 border-[#0A1C3A] shadow-md shrink-0"
                    />
                    <div>
                      <h4 className="text-sm sm:text-base font-extrabold text-[#0A1C3A]">Prof. PhDr. Michal Botek, Ph.D.</h4>
                      <p className="text-xs text-slate-600 font-medium">Leiter der Forschungsgruppe Leistungsphysiologie</p>
                      <span className="text-[11px] font-mono text-sky-700 font-bold block mt-0.5">Forschung zu H₂, Laktat &amp; Regeneration</span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-slate-600">
                    <p className="leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
                      Prof. Botek leitet wegweisende klinische Interventionsstudien zum Einfluss von wasserstoffreichem Wasser auf die Sprintleistung, Muskelermüdung und autonom-nervliche Regeneration bei Profisportlern.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-4">
                <a
                  href="https://ftk.upol.cz/en/contacts/profile/empid/16167/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#0A1C3A] hover:bg-[#12284c] text-white py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition"
                >
                  <ExternalLink className="w-4 h-4 text-sky-400" />
                  <span>Offizielles Universitätsprofil öffnen</span>
                </a>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 text-center italic max-w-2xl mx-auto">
            *Transparenzhinweis: Unabhängige Wissenschaftler und Universitätseinrichtungen untersuchen die Wirkprinzipien von molekularem Wasserstoff. Sie treten nicht als Markenbotschafter für kommerzielle Endprodukte auf.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-600 bg-sky-50 px-2.5 py-0.5 rounded border border-sky-100">
                Gas-Reinheit
              </span>
              <h4 className="text-sm font-black text-[#0A1C3A]">Linde Gas</h4>
              <p className="text-[11px] text-slate-600">
                Hydrogen 4.0 Reinheitszertifizierung ≥ 99,99 % H₂ für lebensmitteltaugliche Physikanreicherung.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-600 bg-sky-50 px-2.5 py-0.5 rounded border border-sky-100">
                Elektrolyse
              </span>
              <h4 className="text-sm font-black text-[#0A1C3A]">Leancat Electrolyzers</h4>
              <p className="text-[11px] text-slate-600">
                Hochpräzise PEM-Elektrolysezellen zur Erzeugung reinster Wasserstoffmoleküle ohne Nebenprodukte.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-600 bg-sky-50 px-2.5 py-0.5 rounded border border-sky-100">
                Wasseranalyse
              </span>
              <h4 className="text-sm font-black text-[#0A1C3A]">Středočeské vodárny</h4>
              <p className="text-[11px] text-slate-600">
                Akkreditiertes Prüflabor ČIA L1429 – Trinkwasserkontrollprotokoll Nr. 1406/1/2024.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-600 bg-sky-50 px-2.5 py-0.5 rounded border border-sky-100">
                Transparenz
              </span>
              <h4 className="text-sm font-black text-[#0A1C3A]">H₂ Passport</h4>
              <p className="text-[11px] text-slate-600">
                Digitales Chargen-Qualitätszertifikat für lückenlose Rückverfolgbarkeit und Produktsicherheit.
              </p>
            </div>
          </div>
        </div>

        {/* ÜBER H₂ SECTION */}
        <div id="ueber-h2" className="scroll-mt-24 space-y-6 pt-6 border-t border-slate-200" data-webild-section="H2FocusSection" data-section="ueber-h2">
          <div className="text-center space-y-2 max-w-3xl mx-auto pt-2">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300 shadow-xs">
              {t("wissenschaft.ueberH2Badge", "Forschung & Wirkungsweise")}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-[#0A1C3A] tracking-tight">
              Über H₂
            </h2>
          </div>
          <H2FocusSection />
        </div>

        {/* 5. & 6. INTERNATIONALE STUDIEN & FORSCHUNGSNEWS */}
        <div id="news-bibliothek" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-sky-700 bg-sky-50 px-3 py-1 rounded-md border border-sky-200 inline-block">
                Wissenschaftliche Bibliothek (9 Studien)
              </span>
              <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#0A1C3A] tracking-tight">
                INTERNATIONALE STUDIEN &amp; FORSCHUNGSNEWS
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
                Erkunden Sie alle neun zitierten Forschungsarbeiten mit DOI/PMID-Verlinkungen, Studienergebnissen und Limitationen im Karussell oder in der Such-Bibliothek.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => scrollCarousel("left")}
                className="w-10 h-10 rounded-full bg-white border border-slate-300 hover:bg-slate-100 flex items-center justify-center text-[#0A1C3A] shadow-sm transition"
                aria-label="Vorheriges Karussell-Element"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollCarousel("right")}
                className="w-10 h-10 rounded-full bg-white border border-slate-300 hover:bg-slate-100 flex items-center justify-center text-[#0A1C3A] shadow-sm transition"
                aria-label="Nächstes Karussell-Element"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex items-stretch gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {STUDY_ARTICLES.map((article) => (
              <div
                key={article.id}
                className="w-[300px] sm:w-[340px] shrink-0 snap-start bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-lg hover:shadow-xl transition flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="relative aspect-video overflow-hidden bg-slate-900">
                    <img
                      src={article.imageSrc}
                      alt={t(`studies.${article.id}.title`, article.title)}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0A1C3A] bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-sm border border-slate-200">
                        {categoryLabel(article.category)}
                      </span>
                    </div>
                  </div>

                  <div className="px-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-sky-600" />
                      <span>{article.publishDate}</span>
                    </div>

                    <h3 className="text-sm font-extrabold text-[#0A1C3A] leading-snug group-hover:text-sky-700 transition line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {article.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-3">
                  <Link
                    to={`/wissenschaft/beitrag/${article.slug}`}
                    className="w-full bg-[#0A1C3A] hover:bg-[#12284c] text-white py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition"
                  >
                    <span>Studie lesen</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md space-y-6">
            <h3 className="text-lg font-black uppercase text-[#0A1C3A] border-b border-slate-100 pb-3">
              Vollständige Studien-Bibliothek durchsuchen
            </h3>

            <div className="relative max-w-xl">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("wissenschaft.search.placeholder", "Studien, Themen oder Stichworte suchen...")}
                className="w-full bg-[#f8fafc] border border-slate-200 focus:border-[#0A1C3A] focus:bg-white pl-12 pr-10 py-3 rounded-2xl text-xs sm:text-sm text-[#0A1C3A] placeholder:text-slate-400 focus:outline-none transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 rounded-full transition"
                  title={t("wissenschaft.search.clear", "Suche zurücksetzen")}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">{t("wissenschaft.filter.label", "Themenfilter:")}</span>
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
                      {categoryLabel(cat)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>
                {t("wissenschaft.results.show", "Zeige")} <strong className="text-[#0A1C3A]">{filteredArticles.length}</strong> {countWord}
                {selectedCategory !== "Alle Beiträge" && t("wissenschaft.results.in", " in „{cat}“", { cat: categoryLabel(selectedCategory) })}
              </span>
              {(selectedCategory !== "Alle Beiträge" || searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedCategory("Alle Beiträge");
                    setSearchQuery("");
                  }}
                  className="text-sky-600 hover:underline font-bold text-[11px]"
                >
                  {t("wissenschaft.filter.resetAll", "Alle Filter zurücksetzen")}
                </button>
              )}
            </div>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <div
                  key={article.id}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-lg hover:shadow-xl transition flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="relative aspect-video overflow-hidden bg-slate-900">
                      <img
                        src={article.imageSrc}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0A1C3A] bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-sm border border-slate-200">
                          {categoryLabel(article.category)}
                        </span>
                      </div>
                    </div>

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

                  <div className="p-6 pt-4">
                    <Link
                      to={`/wissenschaft/beitrag/${article.slug}`}
                      className="w-full bg-[#0A1C3A] hover:bg-[#12284c] text-white py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition"
                    >
                      <span>{t("wissenschaft.card.read", "Beitrag lesen")}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-md space-y-4">
              <FileText className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-lg font-bold text-[#0A1C3A] uppercase">{t("wissenschaft.empty.title", "Keine Beiträge gefunden")}</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {t("wissenschaft.empty.text", "Für Ihre Suchanfrage „{q}“ wurden in dieser Kategorie keine Treffer gefunden.", { q: searchQuery })}
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("Alle Beiträge");
                  setSearchQuery("");
                }}
                className="bg-[#0A1C3A] text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                {t("wissenschaft.empty.reset", "Filter zurücksetzen")}
              </button>
            </div>
          )}
        </div>

        {/* 7. BESTEHENDE INHALTE: CERTIFICATES & FDA/GRAS NOTICE */}
        <div id="zertifikate" className="space-y-8 scroll-mt-24">
          <div className="text-center space-y-3">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-sky-100 text-sky-900 px-4 py-1.5 rounded-full inline-block border border-sky-300">
              {t("wissenschaft.certs.badge", "Akkreditierte Prüfprotokolle & Dokumentation")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#0A1C3A]">
              {t("wissenschaft.certs.title", "ZERTIFIKATE & COMPLIANCE")}
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              Vollständig unabhängig geprüft — Produktsicherheit, Wasserqualität und Wasserstoffkonzentration sind in akkreditierten europäischen Prüflaboren transparent dokumentiert.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-300 p-6 sm:p-8 shadow-md space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <div className="w-10 h-10 rounded-xl bg-[#0A1C3A] text-sky-400 flex items-center justify-center shadow-xs">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase text-[#0A1C3A]">{t("wissenschaft.certs.productTitle", "Produktzertifizierung & Standards")}</h3>
                  <span className="text-xs text-slate-500 font-bold">{t("wissenschaft.certs.productCount", "4 bestätigte Qualitätsnachweis-Einträge")}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#f8fafc] p-4 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-sky-600 font-extrabold text-xs">
                    <ShieldCheck className="w-4 h-4" /> HACCP
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {t("wissenschaft.certs.haccpText", "Gefahrenanalyse und kritische Kontrollpunkte — Lebensmittelsicherheits-Managementsystem im Abfüllbetrieb.")}
                  </p>
                </div>

                <div className="bg-[#f8fafc] p-4 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-sky-600 font-extrabold text-xs">
                    <Building className="w-4 h-4" /> {t("wissenschaft.certs.euLabel", "EU Food Legislation")}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {t("wissenschaft.certs.euText", "EG 178/2002, EG 852/2004, EU 1169/2011 — Lebensmittelsicherheit, Hygiene & Kennzeichnung.")}
                  </p>
                </div>

                <div className="bg-[#f8fafc] p-4 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-sky-600 font-extrabold text-xs">
                    <FileCheck2 className="w-4 h-4" /> SISPO
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {t("wissenschaft.certs.sispoText", "Slowakisches System zur Registrierung der Verpackungs- und Abfallkonformität.")}
                  </p>
                </div>

                <div className="bg-[#f8fafc] p-4 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-sky-600 font-extrabold text-xs">
                    <FileText className="w-4 h-4" /> {t("wissenschaft.certs.traceLabel", "Traceability")}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {t("wissenschaft.certs.traceText", "Lückenlose Chargendokumentation, Musterarchivierung und wiederkehrende Laboranalysen.")}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-mono text-sky-400 font-bold uppercase tracking-wider flex items-center gap-2">
                  <FileText className="w-4 h-4 text-sky-400" /> US FDA / GRAS Notice 000520
                </span>
                <span className="bg-sky-500/20 text-sky-300 text-[10px] font-bold px-3 py-0.5 rounded-full border border-sky-400/30">
                  U.S. Food and Drug Administration (2014)
                </span>
              </div>

              <h4 className="text-base sm:text-lg font-black text-white">
                Wasserstoff in Getränken: FDA GRAS Notice No. 000520 („no questions“)
              </h4>

              <p className="text-xs text-slate-300 leading-relaxed">
                Für molekularen Wasserstoff in Getränken existiert die US-amerikanische <strong className="text-white">GRAS Notice )</strong>, auf die die FDA mit „no questions“ antwortete. Dies bestätigt den Sicherheitsstatus (Generally Recognized As Safe) der Reinsubstanz Wasserstoffgas im Lebensmittelbereich.
              </p>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span className="italic">
                  *Hinweis: Dies stellt keine FDA-Produktzulassung oder Empfehlung für FONTES VITAE als spezifisches Endprodukt dar.
                </span>
                <a
                  href="https://www.fda.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 hover:underline font-bold shrink-0 inline-flex items-center gap-1"
                >
                  <span>FDA Referenz</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-300 p-6 sm:p-8 shadow-md space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <div className="w-10 h-10 rounded-xl bg-[#0A1C3A] text-sky-400 flex items-center justify-center shadow-xs">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase text-[#0A1C3A]">{t("wissenschaft.certs.waterTitle", "Wasserqualität & Laborprüfung")}</h3>
                  <span className="text-xs text-slate-500 font-bold">{t("wissenschaft.certs.waterLab", "Akkreditiertes Prüflabor Středočeské vodárny, a.s.")}</span>
                </div>
              </div>

              <div className="bg-[#f8fafc] p-6 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-[#0A1C3A] text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                      {t("wissenschaft.certs.waterProtocol", "Protokoll Nr. 1406/1/2024")}
                    </span>
                    <span className="text-xs font-bold text-slate-700">{t("wissenschaft.certs.waterAccredited", "Akkreditiertes Prüflabor (ČIA L1429)")}</span>
                  </div>
                  <h4 className="text-base font-black text-[#0A1C3A] uppercase">{t("wissenschaft.certs.waterHeading", "Trinkwasseranalyse — Alle Parameter konform")}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t("wissenschaft.certs.waterText", "Vollständige Prüfung mikrobiologischer und chemischer Parameter (pH 7,3, Calcium 109 mg/L, Natrium 7.5 mg/L, Nitrat 12.7 mg/L, Eisen 0.04 mg/L). Alle Grenzwerte gemäß EU-Richtlinien unterschritten.")}
                  </p>
                </div>

                <button
                  onClick={() => setActiveCertModal({ title: t("wissenschaft.certs.waterModal", "Wasserqualitätsprotokoll Nr. 1406/1/2024 (Středočeské vodárny, a.s.)"), imageSrc: CERT_WATER_SCAN_URL })}
                  className="bg-[#0A1C3A] hover:bg-[#12284c] text-white text-xs font-extrabold uppercase px-6 py-3 rounded-xl tracking-wider shrink-0 flex items-center gap-2 shadow-md transition transform hover:scale-105"
                >
                  <ExternalLink className="w-4 h-4 text-sky-400" />
                  <span>{t("wissenschaft.certs.waterButton", "Prüfprotokoll")}</span>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-300 p-6 sm:p-8 shadow-md space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <div className="w-10 h-10 rounded-xl bg-[#0A1C3A] text-sky-400 flex items-center justify-center shadow-xs">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase text-[#0A1C3A]">{t("wissenschaft.certs.h2Title", "Wasserstoffversorgung & H₂-Konzentration")}</h3>
                  <span className="text-xs text-slate-500 font-bold">Linde Gas &amp; Technopark Kralupy UCT Prague</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#f8fafc] p-6 rounded-2xl border border-slate-200 space-y-3">
                  <span className="text-xs font-black uppercase text-[#0A1C3A] bg-white px-3 py-1 rounded-full border border-slate-200 inline-block">
                    Linde Gas — Hydrogen 4.0
                  </span>
                  <h4 className="text-base font-extrabold text-[#0A1C3A]">{t("wissenschaft.certs.lindeHeading", "Höchste Gas-Reinheit")}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t("wissenschaft.certs.lindeText", "Reinheitszertifizierung ≥ 99,99 % H₂ für die physikalische Anreicherung des Wassers ohne chemische Zusätze.")}
                  </p>
                </div>

                <div className="bg-[#f8fafc] p-6 rounded-2xl border border-slate-200 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-xs font-black uppercase text-[#0A1C3A] bg-white px-3 py-1 rounded-full border border-slate-200 inline-block">
                      University of Chemistry and Technology, Prague
                    </span>
                    <h4 className="text-base font-extrabold text-[#0A1C3A]">{t("wissenschaft.certs.uctHeading", "Analyse: 2,91 ± 0,10 mg/L H₂ gelöst")}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {t("wissenschaft.certs.uctText", "Technopark Kralupy — Protokoll Nr. A1/2026 (Mgr. Jiří Čmelík, Ph.D.). Bestimmung mittels Silberionen-Reduktion & ICP-OES in versiegelten 250-ml-Aluminiumdosen.")}
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveCertModal({ title: t("wissenschaft.certs.uctModal", "Technopark Kralupy UCT Prague — Protokoll Nr. A1/2026"), imageSrc: CERT_H2_SCAN_URL })}
                    className="mt-4 bg-[#0A1C3A] hover:bg-[#12284c] text-white text-xs font-extrabold uppercase px-5 py-2.5 rounded-xl tracking-wider flex items-center justify-center gap-2 shadow-sm transition"
                  >
                    <ExternalLink className="w-4 h-4 text-sky-400" />
                    <span>{t("wissenschaft.certs.uctButton", "Zertifikat A1/2026 Scan öffnen")}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* VIDEO SHOWCASE */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-10">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-[#f4f6f8] px-4 py-1.5 rounded-full inline-block border border-slate-300">
              {t("wissenschaft.videos.badge", "Experten-Vorträge & Analysen")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0A1C3A] uppercase tracking-tight">
              {t("wissenschaft.videos.title", "Wissenschaftliche Videos & Vorträge")}
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm">
              {t("wissenschaft.videos.text", "Erfahren Sie in anschaulichen Vorträgen renommierter Wissenschaftler mehr über die Wirkungsweise von H₂-Wasserstoff.")}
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
                      alt={t(`wissenschaft.video.${video.id}.title`, video.title)}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-[#0A1C3A] text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition border border-white/20">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-600 bg-sky-50 px-2.5 py-1 rounded-md inline-block border border-sky-100">
                    {t(`wissenschaft.video.${video.id}.category`, video.category)}
                  </span>

                  <h3 className="text-sm font-bold text-[#0A1C3A] leading-snug">
                    {t(`wissenschaft.video.${video.id}.title`, video.title)}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t(`wissenschaft.video.${video.id}.description`, video.description)}
                  </p>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => openVideoModal(video.embedUrl)}
                    className="w-full bg-[#0A1C3A] hover:bg-[#12284c] text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> {t("wissenschaft.videos.watch", "Video ansehen")}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BUCHEMPFOHLEN / LITERATUR */}
        <div id="weiterfuehrende-literatur" className="bg-white text-[#0A1C3A] rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <span className="text-[#0A1C3A] text-[11px] font-extrabold tracking-widest uppercase bg-sky-100 px-3 py-1 rounded-full border border-sky-300 inline-block mb-1.5">
                {t("wissenschaft.book.badge", "Buchempfehlung")}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0A1C3A]">
                {t("wissenschaft.book.title", "Weiterführende Literatur")}
              </h2>
            </div>
            <p className="text-xs text-slate-500 sm:max-w-xs">
              {t("wissenschaft.book.text", "Wissenschaftlich fundierte Lektüre über die Wirkweise und Anwendungsfelder von molekularem Wasserstoff.")}
            </p>
          </div>

          <div className="bg-[#f8fafc] rounded-2xl p-5 border border-slate-200 flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10">
            <div className="shrink-0 flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-sky-400/20 to-blue-600/20 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795659130409-bbngba3h.avif"
                  alt="Praxisbuch molekularer Wasserstoff - Brigitte Hamann (Kopp Verlag)"
                  className="relative w-28 sm:w-36 h-auto max-h-[220px] object-contain rounded-lg shadow-md border border-slate-200 group-hover:scale-105 transition duration-300"
                />
              </div>
            </div>

            <div className="flex-1 space-y-4 text-center md:text-left">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-[11px] font-bold">
                  <span className="bg-sky-50 text-sky-700 px-2.5 py-0.5 rounded-full border border-sky-200">
                    {t("wissenschaft.book.author", "Autorin: Brigitte Hamann")}
                  </span>
                  <span className="bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full border border-slate-200">
                    Kopp Verlag
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#0A1C3A]">
                  Praxisbuch molekularer Wasserstoff
                </h3>
                <p className="text-xs font-semibold text-sky-600 italic">
                  Die natürliche Medizin der Zukunft
                </p>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                {t("wissenschaft.book.introA", "Für alle, die tiefer in die Welt des molekularen Wasserstoffs eintauchen möchten, empfehlen wir das Praxisbuch molekularer Wasserstoff von ")}<strong>Brigitte Hamann</strong>{t("wissenschaft.book.introB", ". Das Werk erläutert verständlich und wissenschaftlich fundiert, wie gelöster molekularer Wasserstoff als Jungbrunnen für die Zellen wirkt, oxidativen Stress abwendet und die Mitochondrienfunktion belebt.")}
              </p>

              <div className="flex flex-wrap gap-2 text-[11px] text-slate-700 pt-1 justify-center md:justify-start">
                <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-lg border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>{t("wissenschaft.book.point1", "Biochemische Wirkmechanismen")}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-lg border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>{t("wissenschaft.book.point2", "Zelluläre Entgiftung & Vitalität")}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-lg border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>{t("wissenschaft.book.point3", "Wissen für Praxis & Alltag")}</span>
                </span>
              </div>

              <div className="pt-3 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
                <a
                  href="https://link.amazon/B015fmeph"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#0A1C3A] hover:bg-[#12284c] text-white font-bold uppercase text-xs tracking-wider py-2.5 px-6 rounded-xl shadow-md transition duration-200 w-full sm:w-auto"
                >
                  <BookOpen className="w-4 h-4 text-sky-400" />
                  <span>{t("wissenschaft.book.order", "Jetzt bestellen")}</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-0.5 opacity-80" />
                </a>

                <p className="text-[10px] text-slate-400 italic">
                  {t("wissenschaft.book.note", "*Hinweis: Als Amazon-Partner verdienen wir an qualifizierten Verkäufen.")}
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
            {t("wissenschaft.cta.shop", "Jetzt FONTES VITAE im Shop bestellen")} <ArrowLeft className="w-4 h-4 rotate-180" />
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
                {t("wissenschaft.modal.close", "Schließen")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
