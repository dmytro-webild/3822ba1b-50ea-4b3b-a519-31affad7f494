import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  CheckCircle2,
  Leaf,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  ArrowRight,
  Info,
  X,
  Award,
  Layers,
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Target,
  type LucideIcon
} from "lucide-react";
import Media from "@/components/kit/Media";
import { useLanguage } from "@/context/LanguageContext";
import { TeamSpatialCardSlider } from "@/components/showcase/TeamSpatialCardSlider";
import { getStoredBeverages, BEVERAGE_UPDATED_EVENT, type BeverageProduct } from "@/utils/beverageStore";

// ─── DATA DEFINITIONS ────────────────────────────────────────────────────────

// Section 2: Herkunft & Qualitätsversprechen (Compact 3x2 Layout)
interface QualityCardItem {
  id: string;
  heading: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
}

const QUALITY_CARDS_6: QualityCardItem[] = [
  {
    id: "eigene-obstgaerten",
    heading: "Eigene Obstgärten",
    subtitle: "Qualität beginnt beim Anbau.",
    description:
      "Die Äpfel für unsere Apfel-Direktsäfte stammen aus eigenen Obstgärten des Herstellers. Dadurch lassen sich Herkunft, Ernte und Rohstoffauswahl besser nachvollziehen.",
    icon: CheckCircle2,
  },
  {
    id: "rueckverfolgbare-herkunft",
    heading: "Rückverfolgbare Herkunft",
    subtitle: "Wissen, woher die Zutaten stammen.",
    description:
      "Auch bei Zitrusfrüchten und Ingwer spielt die dokumentierte Herkunft eine wichtige Rolle. Die Rückverfolgbarkeit ermöglicht es, Rohstoffe ihren Lieferanten und Lieferchargen zuzuordnen.",
    icon: CheckCircle2,
  },
  {
    id: "schonende-pressung",
    heading: "Schonende Pressung",
    subtitle: "Den natürlichen Fruchtcharakter bewahren.",
    description:
      "Bei der Pressung wird der Saft mechanisch aus den Früchten gewonnen. Eine schonende Verarbeitung ist darauf ausgerichtet, das ursprüngliche Aroma und den charakteristischen Geschmack zu erhalten.",
    icon: CheckCircle2,
  },
  {
    id: "maximal-60-minuten",
    heading: "Maximal 60 Minuten",
    subtitle: "Von der Pressung bis zur Abfüllung.",
    description:
      "Bei Apfel & Ingwer, Apfel & Limette und Himbeere beträgt die Zeit zwischen Pressung und Abfüllung laut Hersteller maximal 60 Minuten. Kurze Verarbeitungszeiten können den Kontakt mit Sauerstoff und unerwünschte Oxidationsprozesse begrenzen.",
    icon: CheckCircle2,
  },
  {
    id: "kaltabfuellung",
    heading: "Kaltabfüllung & Tunnelpasteurisierung",
    subtitle: "Abgestimmte Verarbeitung und Haltbarkeit.",
    description:
      "Bei der Kaltabfüllung wird das Getränk ohne Heißabfüllung in die Dose gefüllt. Anschließend durchlaufen die verschlossenen Dosen bei der Tunnelpasteurisierung kontrollierte Erwärmungs- und Abkühlungszonen. Dadurch wird die Anzahl relevanter Mikroorganismen reduziert.",
    icon: CheckCircle2,
  },
  {
    id: "haccp",
    heading: "HACCP-Qualitätsstandards",
    subtitle: "Systematische Lebensmittelsicherheit.",
    description:
      "HACCP steht für Hazard Analysis and Critical Control Points – Gefahrenanalyse und kritische Kontrollpunkte. Das Konzept dient dazu, biologische, chemische und physikalische Gefahren während der Lebensmittelherstellung zu erkennen, zu bewerten und zu kontrollieren.",
    icon: CheckCircle2,
  },
];

// Premium Editorial Section: 3 Interactive Information Bubbles
interface JuiceBubbleItem {
  id: string;
  title: string;
  subtitle: string;
  popupContent: string;
  icon: LucideIcon;
}

const THREE_PREMIUM_BUBBLES: JuiceBubbleItem[] = [
  {
    id: "natuerlicher-genuss",
    title: "100 % Direktsaft",
    subtitle: "Ausgewählte Früchte",
    popupContent:
      "Unsere Fruchtgetränke werden aus sorgfältig ausgewählten Früchten hergestellt. Je nach Sorte genießen Sie reinen Fruchtsaft oder eine erfrischende Kombination aus Fruchtsaft und natürlichem Quellwasser.",
    icon: Leaf,
  },
  {
    id: "ohne-kuenstliche-suessstoffe",
    title: "Ohne künstliche Süßstoffe",
    subtitle: "Auch ohne Aspartam",
    popupContent:
      "Wir verzichten konsequent auf künstliche Süßstoffe wie Aspartam, Sucralose oder Acesulfam-K. Die angenehme Süße stammt ausschließlich aus den verarbeiteten Früchten.",
    icon: ShieldCheck,
  },
  {
    id: "bpani-beschichtung",
    title: "BPA-NI-Innenbeschichtung",
    subtitle: "Ohne absichtlichen BPA-Zusatz",
    popupContent:
      "Modernste Innenbeschichtung (BPA-NI = BPA Non-Intent) ohne absichtlichen BPA-Zusatz schützt den Inhalt perfekt und garantiert unverfälschten Fruchtgeschmack.",
    icon: Layers,
  },
];

// Section 4: Team FONTES VITAE & Shared Taste Profile Data
interface TeamMember {
  id: string;
  titlePrefix: string;
  name: string;
  role: string; // Fachgebiet
  domain: string;
  mission: string;
  introText: string;
  associatedBeverage: string;
  tasteProfile: {
    sweetness: number; // 0-5
    acidity: number; // 0-5
    bitterness: number; // 0-5
    intensity: number; // 0-5
  };
  cardIndex: number;
  fullBodyImage?: string;
  imageFocus?: string;
  imageScale?: number;
  imageOffsetY?: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "apingerix",
    titlePrefix: "Professor",
    name: "Apingerix",
    role: "Safttechnologie & Genuss",
    domain: "Safttechnologie",
    mission: "Naturgenuss",
    introText:
      "Ich erforsche die ideale Kombination aus kaltgepressten Äpfeln und scharfem Ingwer für unverfälschten Naturgenuss.",
    associatedBeverage: "Apple & Ginger",
    tasteProfile: {
      sweetness: 4,
      acidity: 2,
      bitterness: 3,
      intensity: 4,
    },
    cardIndex: 0,
    fullBodyImage:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797424295080-z8wnhh9j.png",
    imageScale: 1.85,
    imageFocus: "center 8%",
    imageOffsetY: "6%",
  },
  {
    id: "limetix",
    titlePrefix: "Professor",
    name: "Limetix",
    role: "Ernährung & Geschmack",
    domain: "Rezepturen",
    mission: "Genussharmonie",
    introText:
      "Ich entwickle Getränkerezepturen und kombiniere natürliche Zutaten, um Fruchtsüße und Säure harmonisch aufeinander abzustimmen.",
    associatedBeverage: "Apple & Lime",
    tasteProfile: {
      sweetness: 3,
      acidity: 4,
      bitterness: 2,
      intensity: 4,
    },
    cardIndex: 1,
    fullBodyImage:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797424329866-snvhxlze.png",
    imageScale: 1.85,
    imageFocus: "center 8%",
    imageOffsetY: "6%",
  },
  {
    id: "iwonix",
    titlePrefix: "Professorin",
    name: "Iwonix",
    role: "Chemie, Biologie & Qualität",
    domain: "Laboranalysen",
    mission: "Qualitätssicherung",
    introText:
      "Ich überwache alle Laboranalysen und stelle sicher, dass unsere Getränke höchsten Qualitäts- und Sicherheitsstandards entsprechen.",
    associatedBeverage: "Qualitätsforschung",
    tasteProfile: {
      sweetness: 0,
      acidity: 0,
      bitterness: 0,
      intensity: 0,
    },
    cardIndex: 2,
    fullBodyImage:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797454859205-1c05erls.png",
    imageScale: 1.9,
    imageFocus: "center 6%",
    imageOffsetY: "7%",
  },
  {
    id: "ingwerix",
    titlePrefix: "",
    name: "Ingwerix",
    role: "Botanik & Wurzelforschung",
    domain: "Botanicals",
    mission: "Wurzelkraft",
    introText:
      "Ich erforsche Botanik und Wurzelspezialitäten, um das volle Potential von Ingwer und natürlichen Kräutern zu entfalten.",
    associatedBeverage: "Ginger Tonic",
    tasteProfile: {
      sweetness: 2,
      acidity: 3,
      bitterness: 4,
      intensity: 5,
    },
    cardIndex: 3,
    fullBodyImage:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797447611092-qdpt3r9c.png",
    imageScale: 1.85,
    imageFocus: "center 8%",
    imageOffsetY: "6%",
  },
  {
    id: "traubixa",
    titlePrefix: "",
    name: "Traubixa",
    role: "Sensorik & Fruchtreifung",
    domain: "Sensorik",
    mission: "Erntequalität",
    introText:
      "Traubixa begleitet die Fruchtreifung und Ernte. Reife, Aroma und die Qualität der Rohstoffe bilden die Grundlage für den späteren Geschmack.",
    associatedBeverage: "Grape",
    tasteProfile: {
      sweetness: 5,
      acidity: 2,
      bitterness: 1,
      intensity: 4,
    },
    cardIndex: 4,
    fullBodyImage:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797447611090-2yh7137q.png",
    imageScale: 1.85,
    imageFocus: "center 8%",
    imageOffsetY: "6%",
  },
  {
    id: "matchina",
    titlePrefix: "",
    name: "Matchina",
    role: "Teekultur & Pflanzenkunde",
    domain: "Pflanzenkunde",
    mission: "Teekultur",
    introText:
      "Ich verbinde jahrhundertealte Teekultur mit moderner Pflanzenkunde für harmonischen und belebenden Matcha-Genuss.",
    associatedBeverage: "Matcha",
    tasteProfile: {
      sweetness: 2,
      acidity: 1,
      bitterness: 3,
      intensity: 4,
    },
    cardIndex: 5,
    fullBodyImage:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797447611091-t4hlzimp.png",
    imageScale: 1.85,
    imageFocus: "center 8%",
    imageOffsetY: "6%",
  },
  {
    id: "himbella",
    titlePrefix: "",
    name: "Himbella",
    role: "Junge Entdeckerin",
    domain: "Beerenkunde",
    mission: "Entdeckerfreude",
    introText:
      "Ich sammle die sonnengereiftesten Himbeeren und erforsche mit großer Neugier die fruchtigsten Geschmackserlebnisse.",
    associatedBeverage: "Raspberry",
    tasteProfile: {
      sweetness: 3,
      acidity: 4,
      bitterness: 1,
      intensity: 5,
    },
    cardIndex: 6,
    fullBodyImage:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797451014568-3829smb2.png",
    imageScale: 1.85,
    imageFocus: "center 8%",
    imageOffsetY: "6%",
  },
];

// Section 4 Part B: Forschungs- und Produktionszentrum (5 Stations)
interface Station {
  id: number;
  characterName: string;
  name: string;
  role: string;
  description: string;
  leftPercent: string;
  characterIds: string[];
}

interface StationCharacterInfo {
  id: string;
  name: string;
  title: string;
  image: string;
}

const CHARACTER_MAP: Record<string, StationCharacterInfo> = {
  ingwerix: {
    id: "ingwerix",
    name: "Ingwerix",
    title: "Botanik & Wurzelforschung",
    image:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797447611092-qdpt3r9c.png",
  },
  matchina: {
    id: "matchina",
    name: "Matchina",
    title: "Pflanzenkunde & Teekultur",
    image:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797447611091-t4hlzimp.png",
  },
  traubixa: {
    id: "traubixa",
    name: "Traubixa",
    title: "Sensorik & Fruchtreifung",
    image:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797447611090-2yh7137q.png",
  },
  apingerix: {
    id: "apingerix",
    name: "Professor Apingerix",
    title: "Safttechnologie & Verarbeitung",
    image:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797424295080-z8wnhh9j.png",
  },
  iwonix: {
    id: "iwonix",
    name: "Professorin Iwonix",
    title: "Qualitätskontrolle & Labor",
    image:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797454859205-1c05erls.png",
  },
  limetix: {
    id: "limetix",
    name: "Professor Limetix",
    title: "Getränkekompositionen",
    image:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797424329866-snvhxlze.png",
  },
  himbella: {
    id: "himbella",
    name: "Himbella",
    title: "Kreative Rezepturideen",
    image:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797451014568-3829smb2.png",
  },
};

interface StationIllustrationPos {
  stationId: number;
  characterId: string;
  leftPercent: string;
  bottomPercent: string;
}

const STATION_CHARACTER_POSITIONS: StationIllustrationPos[] = [
  // Station 1: Anbau (Ingwerix & Matchina)
  { stationId: 1, characterId: "ingwerix", leftPercent: "10%", bottomPercent: "12%" },
  { stationId: 1, characterId: "matchina", leftPercent: "17%", bottomPercent: "12%" },

  // Station 2: Ernte & Auswahl (Traubixa)
  { stationId: 2, characterId: "traubixa", leftPercent: "27%", bottomPercent: "12%" },

  // Station 3: Verarbeitung (Professor Apingerix)
  { stationId: 3, characterId: "apingerix", leftPercent: "46%", bottomPercent: "12%" },

  // Station 4: Forschung & Entwicklung (Professorin Iwonix, Professor Limetix & Himbella)
  { stationId: 4, characterId: "iwonix", leftPercent: "59%", bottomPercent: "12%" },
  { stationId: 4, characterId: "limetix", leftPercent: "65%", bottomPercent: "12%" },
  { stationId: 4, characterId: "himbella", leftPercent: "71%", bottomPercent: "12%" },

  // Station 5: Abfüllung (Professor Apingerix & Professorin Iwonix)
  { stationId: 5, characterId: "apingerix", leftPercent: "81%", bottomPercent: "12%" },
  { stationId: 5, characterId: "iwonix", leftPercent: "87%", bottomPercent: "12%" },
];

const PRODUCTION_STATIONS: Station[] = [
  {
    id: 1,
    characterName: "Ingwerix & Matchina",
    name: "Anbau",
    role: "Botanik, Pflanzenkunde und natürliche Rohstoffe",
    description:
      "Alles beginnt mit der Auswahl geeigneter Pflanzen und Früchte. Bodenbeschaffenheit, Wasser, Sonnenlicht und klimatische Bedingungen beeinflussen ihre Entwicklung. Ingwerix beschäftigt sich mit Pflanzen und Wurzeln, während Matchina die Eigenschaften von Teepflanzen und natürlichen pflanzlichen Zutaten erklärt.",
    leftPercent: "14%",
    characterIds: ["ingwerix", "matchina"],
  },
  {
    id: 2,
    characterName: "Traubixa",
    name: "Ernte & Auswahl",
    role: "Sensorik und Fruchtreifung",
    description:
      "Der richtige Erntezeitpunkt beeinflusst die natürliche Süße, Säure und das Aroma der Früchte. Bei der Auswahl werden Reifegrad, Aussehen und Qualität berücksichtigt. Traubixa erklärt, wie unterschiedliche Fruchteigenschaften den späteren Geschmack eines Getränks prägen.",
    leftPercent: "27%",
    characterIds: ["traubixa"],
  },
  {
    id: 3,
    characterName: "Professor Apingerix",
    name: "Verarbeitung",
    role: "Safttechnologie und Verarbeitung",
    description:
      "Nach der Auswahl werden die Früchte gereinigt und für die Verarbeitung vorbereitet. Bei der Kaltpressung wird der Saft mechanisch aus den Früchten gewonnen. Je nach Getränkerezeptur werden anschließend verschiedene Säfte und weitere Zutaten miteinander kombiniert.",
    leftPercent: "46%",
    characterIds: ["apingerix"],
  },
  {
    id: 4,
    characterName: "Professorin Iwonix, Professor Limetix & Himbella",
    name: "Forschung & Entwicklung",
    role: "Qualitätskontrolle, Rezepturen und Geschmack",
    description:
      "In der Forschungswelt treffen Lebensmitteltechnologie, Chemie und Sensorik aufeinander. Iwonix erklärt die Bedeutung von Laboranalysen und Qualitätskontrollen. Professor Limetix entwickelt ausgewogene Getränkekompositionen aus Süße, Säure und natürlichen Aromen. Himbella entdeckt neue Geschmackskombinationen und begleitet kreative Rezepturideen.",
    leftPercent: "65%",
    characterIds: ["iwonix", "limetix", "himbella"],
  },
  {
    id: 5,
    characterName: "Professor Apingerix & Professorin Iwonix",
    name: "Abfüllung",
    role: "Verpackung und Qualitätssicherung",
    description:
      "Nach der Verarbeitung werden die Getränke entsprechend ihrer Rezeptur abgefüllt. Geeignete Verfahren zur Haltbarmachung, hygienische Produktionsbedingungen und Verpackungskontrollen sind wichtige Bestandteile der Getränkeherstellung. Abschließend werden die fertigen Dosen für Lagerung und Transport vorbereitet.",
    leftPercent: "84%",
    characterIds: ["apingerix", "iwonix"],
  },
];

const SAFTE_SHOP_URL = "https://shop.fontes-vitae.com/collections/safte";
const TEAM_SPRITE_IMAGE =
  "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797424295080-z8wnhh9j.png";
const LANDSCAPE_BANNER_IMAGE =
  "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797424470626-oboda5ht.png";
const PRODUCTION_CENTER_IMAGE =
  "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797427298774-22q7mcx7.png";

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────

export default function SaeftePage() {
  const { t, language } = useLanguage();
  const num = (value: string) => (language === "en" ? value.replace(/(\d),(\d)/g, "$1.$2") : value);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [rightAccordion, setRightAccordion] = useState<string | null>("herkunft");
  const [openQualityCards, setOpenQualityCards] = useState<Record<string, boolean>>({});
  const [expandedDescriptions, setExpandedDescriptions] = useState<Record<string, boolean>>({});
  const [activeTeamMember, setActiveTeamMember] = useState<TeamMember | null>(null);
  const [activeJuiceBubble, setActiveJuiceBubble] = useState<JuiceBubbleItem | null>(null);
  const [beverageProducts, setBeverageProducts] = useState<BeverageProduct[]>(getStoredBeverages());

  const toggleQualityCard = (id: string) => {
    setOpenQualityCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    setBeverageProducts(getStoredBeverages());
    const handleBevUpdate = () => {
      setBeverageProducts(getStoredBeverages());
    };
    window.addEventListener(BEVERAGE_UPDATED_EVENT, handleBevUpdate);
    return () => window.removeEventListener(BEVERAGE_UPDATED_EVENT, handleBevUpdate);
  }, []);

  // Production center state
  const [activeStationId, setActiveStationId] = useState<number>(2); // Default 2: Ernte & Auswahl (as in ref-5)
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setActiveStationId((prev) => (prev % 5) + 1);
      }, 4000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying]);

  const toggleAccordion = (id: string) => {
    setOpenAccordion((prev) => (prev === id ? null : id));
  };

  const toggleDescription = (id: string) => {
    setExpandedDescriptions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const activeStation =
    PRODUCTION_STATIONS.find((s) => s.id === activeStationId) || PRODUCTION_STATIONS[1];

  return (
    <div className="min-h-screen text-slate-900 font-sans pb-16 relative isolate">
      {/* Background theme texture */}
      <div
        className="fixed inset-0 pointer-events-none -z-10 bg-cover bg-center bg-no-repeat bg-fixed opacity-60"
        style={{
          backgroundImage: `url("https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795661668977-alc320uj.png")`,
        }}
        aria-hidden="true"
      />

      {/* ─── 1. ORIGINALBANNER ───────────────────────────────────────────────── */}
      <section className="relative pt-24 sm:pt-28 pb-4 max-w-7xl mx-auto px-3 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-amber-400/70 shadow-xl bg-white/40 backdrop-blur-md"
        >
          <Media
            src={LANDSCAPE_BANNER_IMAGE}
            alt={t("saefte.banner.alt", "FONTES VITAE® Originalbanner Landscape")}
            className="w-full h-auto object-cover max-h-[480px]"
          />
        </motion.div>
      </section>

      {/* ─── 2. PREMIUM EDITORIAL: HERKUNFT & PREMIUM FRUCHTGENUSS ───────────────────────── */}
      <section className="py-6 sm:py-10 max-w-7xl mx-auto px-3 sm:px-6">
        {/* 1. Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <span className="text-[11px] font-extrabold tracking-widest uppercase text-amber-900 bg-amber-100/90 border border-amber-300 px-3.5 py-1 rounded-full inline-block mb-2.5 shadow-xs">
            PREMIUM JUICE · NATURE PURE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C3A] tracking-tight">
            {t("saefte.hero.heading", "Premium Fruchtgenuss.")}
          </h2>
          <p className="mt-1.5 text-base sm:text-lg text-amber-950 font-semibold italic">
            {t("saefte.hero.quote", "„Von der Natur inspiriert. Mit Leidenschaft verfeinert.“")}
          </p>
        </div>

        {/* 2. Two-Column Editorial Layout (Left 40%, Right 60%) */}
        <div className="max-w-6xl mx-auto bg-white/60 backdrop-blur-md rounded-3xl p-4 sm:p-6 lg:p-8 border border-amber-300/80 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            
            {/* LEFT COLUMN (40% -> lg:col-span-5): Cans + 3 Information Bubbles */}
            <div className="lg:col-span-5 flex flex-col items-center justify-start">
              {/* Can Image (Reduced space around cans) */}
              <div className="relative group flex justify-center py-1 w-full">
                <div className="absolute inset-0 bg-amber-200/40 blur-2xl rounded-full scale-90 pointer-events-none" />
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795134384023-6vwzgda1.png"
                  alt="FONTES VITAE Apple & Ginger Premium Cans"
                  className="h-56 sm:h-64 lg:h-72 w-auto object-contain filter drop-shadow-xl transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* 3 Interactive Information Bubbles (Reduced height & spacing, functionality intact) */}
              <div className="w-full flex flex-col gap-2 mt-3">
                {THREE_PREMIUM_BUBBLES.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveJuiceBubble(card)}
                    className="bg-white/95 backdrop-blur-md rounded-xl p-2.5 border border-amber-300/80 shadow-xs hover:shadow-md hover:border-amber-400 transition-all text-left flex items-center justify-between group cursor-pointer w-full"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 group-hover:bg-[#0A1C3A] group-hover:text-amber-300 flex items-center justify-center shrink-0 transition border border-emerald-300/60">
                        <card.icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-extrabold text-[#0A1C3A] leading-tight truncate">
                          {t(`saefte.bubble.${card.id}.title`, card.title)}
                        </h4>
                        <p className="text-[10px] text-slate-600 font-medium leading-tight mt-0.5 truncate">
                          {t(`saefte.bubble.${card.id}.subtitle`, card.subtitle)}
                        </p>
                      </div>
                    </div>
                    <span className="text-amber-700 group-hover:text-[#0A1C3A] font-bold text-sm px-1 shrink-0">
                      +
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN (60% -> lg:col-span-7): Compact Accordion Dropdowns */}
            <div className="lg:col-span-7 flex flex-col justify-start space-y-3">
              <div>
                <span className="text-[11px] font-extrabold tracking-widest uppercase text-amber-900 bg-amber-100/90 border border-amber-300 px-3.5 py-1 rounded-full inline-block mb-3 shadow-xs">
                  {t("saefte.premium.eyebrow", "Unser Verständnis von Premium")}
                </span>
              </div>

              {/* Accordion 1: Das Besondere beginnt mit der Herkunft. (Open by default) */}
              <div className="border border-amber-300/80 rounded-2xl bg-white/80 overflow-hidden shadow-xs transition-all">
                <button
                  type="button"
                  onClick={() => setRightAccordion(rightAccordion === "herkunft" ? null : "herkunft")}
                  className="w-full flex items-center justify-between p-3.5 sm:p-4 text-left font-extrabold text-[#0A1C3A] hover:bg-amber-50/60 transition cursor-pointer"
                >
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0A1C3A] tracking-tight pr-2">
                    {t("saefte.premium.headline1", "Das Besondere beginnt mit der Herkunft.")}
                  </h3>
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                    {rightAccordion === "herkunft" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {rightAccordion === "herkunft" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-3.5 sm:px-4 pb-3.5 pt-1 text-xs sm:text-sm text-slate-800 leading-relaxed font-medium space-y-2 border-t border-amber-200/60 bg-white/60">
                        <p>
                          {t(
                            "saefte.premium.body1_1",
                            "Ein außergewöhnliches Getränk entsteht nicht erst bei der Abfüllung. Es beginnt mit der Auswahl seiner Rohstoffe, dem richtigen Reifegrad und dem natürlichen Aroma seiner Zutaten."
                          )}
                        </p>
                        <p>
                          {t(
                            "saefte.premium.body1_2",
                            "Die Äpfel aus den eigenen Obstgärten unseres Herstellers bilden die Grundlage unserer Apfel-Direktsäfte. In Verbindung mit ausgewählten Früchten, Wurzeln und pflanzlichen Zutaten entstehen charaktervolle Getränkekompositionen."
                          )}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Accordion 2: Tradition trifft moderne Technologie. (Closed by default) */}
              <div className="border border-amber-300/80 rounded-2xl bg-white/80 overflow-hidden shadow-xs transition-all">
                <button
                  type="button"
                  onClick={() => setRightAccordion(rightAccordion === "technologie" ? null : "technologie")}
                  className="w-full flex items-center justify-between p-3.5 sm:p-4 text-left font-extrabold text-[#0A1C3A] hover:bg-amber-50/60 transition cursor-pointer"
                >
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0A1C3A] tracking-tight pr-2">
                    {t("saefte.premium.headline2", "Tradition trifft moderne Technologie.")}
                  </h3>
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                    {rightAccordion === "technologie" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {rightAccordion === "technologie" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-3.5 sm:px-4 pb-3.5 pt-1 text-xs sm:text-sm text-slate-800 leading-relaxed font-medium space-y-2 border-t border-amber-200/60 bg-white/60">
                        <p>
                          {t(
                            "saefte.premium.body2_1",
                            "Wir verbinden traditionelle Fruchtverarbeitung mit modernen Herstellungsverfahren. Schonende Pressung, kurze Verarbeitungszeiten und kontrollierte Produktionsbedingungen bilden die Grundlage unseres Qualitätsanspruchs."
                          )}
                        </p>
                        <p>
                          {t(
                            "saefte.premium.body2_2",
                            "Dabei geht es nicht um einen einheitlichen Geschmack, sondern um die individuellen Eigenschaften jeder einzelnen Zutat."
                          )}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

          </div>

          {/* 3. Herkunft & Qualitätsversprechen: Compact 3x2 Desktop & 2-Column Mobile Grid with Accordions */}
          <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-amber-300/60">
            <div className="text-center max-w-2xl mx-auto mb-6">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0A1C3A] tracking-tight">
                {t("saefte.origin.title", "Herkunft & Qualitätsversprechen")}
              </h3>
              <p className="text-xs sm:text-sm text-amber-950 font-medium mt-1.5 leading-relaxed">
                {t(
                  "saefte.origin.subtitle",
                  "Premiumqualität ist kein Zufall. Sie beginnt bei der Auswahl unserer Rohstoffe und setzt sich in jedem Verarbeitungsschritt fort."
                )}
              </p>
            </div>

            {/* Compact 3x2 Grid (desktop) / 2-column (mobile) with Expandable Descriptions */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 max-w-5xl mx-auto">
              {QUALITY_CARDS_6.map((card) => {
                const isOpen = !!openQualityCards[card.id];
                return (
                  <div
                    key={card.id}
                    className="bg-white/95 backdrop-blur-md rounded-2xl border border-amber-300/80 shadow-xs hover:border-amber-400 transition overflow-hidden flex flex-col justify-between"
                  >
                    <button
                      type="button"
                      onClick={() => toggleQualityCard(card.id)}
                      className="w-full text-left p-3 sm:p-3.5 flex items-start justify-between gap-2 cursor-pointer group"
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-300/80">
                          <card.icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs sm:text-sm font-extrabold text-[#0A1C3A] leading-snug group-hover:text-amber-800 transition">
                            {t(`saefte.origin.card.${card.id}.heading`, card.heading)}
                          </h4>
                          <p className="text-[10px] sm:text-xs text-amber-950/80 font-semibold leading-tight mt-0.5">
                            {t(`saefte.origin.card.${card.id}.subtitle`, card.subtitle)}
                          </p>
                        </div>
                      </div>
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-amber-100/80 text-amber-900 flex items-center justify-center shrink-0 transition group-hover:bg-amber-200 mt-0.5">
                        {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-3 sm:px-3.5 pb-3 pt-1 text-[11px] sm:text-xs text-slate-700 font-medium leading-relaxed border-t border-amber-200/60 bg-amber-50/40">
                            {t(`saefte.origin.card.${card.id}.desc`, card.description)}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <p className="text-[11px] text-slate-600 font-medium text-center mt-4 italic">
              {t("saefte.origin.note", "Angaben beziehen sich auf die jeweiligen Produkte und die Herstellernachweise.")}
            </p>
          </div>

          {/* 4. Closing Section */}
          <div className="mt-10 sm:mt-12 text-center max-w-2xl mx-auto border-t border-amber-300/60 pt-8">
            <h3 className="text-xl sm:text-2xl font-black text-[#0A1C3A] tracking-tight mb-2">
              {t("saefte.closing.title", "Sechs Getränke. Sechs Charaktere.")}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed mb-6">
              {t(
                "saefte.closing.subtitle",
                "Von fruchtig-süß über erfrischend spritzig bis würzig und feinherb. Unsere Getränkewelt verbindet individuelle Geschmackserlebnisse mit einem gemeinsamen Qualitätsanspruch."
              )}
            </p>
            <button
              type="button"
              onClick={() => scrollToSection("unsere-getraenke")}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#0A1C3A] hover:bg-[#12284c] text-white font-black text-sm uppercase tracking-wider shadow-lg transition transform active:scale-95 cursor-pointer"
            >
              <span>{t("saefte.discover", "Unsere Getränke entdecken")}</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </button>
          </div>

        </div>
      </section>

      {/* ─── 4. DAS TEAM VON FONTES VITAE INKLUSIVE FORSCHUNGS- UND PRODUKTIONSZENTRUM ─── */}
      <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Part A: Team Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="text-3xl sm:text-4xl font-black text-[#0A1C3A] tracking-tight">
            {t("saefte.team.title", "Das Team von FONTES VITAE.")}
          </h2>
          <p className="text-slate-800 font-medium text-xs sm:text-sm mt-2">
            {t("saefte.team.intro", "Lerne unsere Figuren kennen und entdecke ihre Welt der Natur, Wissenschaft und Getränkekultur.")}
          </p>
        </div>

        {/* 7 Closed Character Cards in a 3D Spatial Curved Ring Slider */}
        <TeamSpatialCardSlider
          members={TEAM_MEMBERS}
          onSelectMember={(member) => setActiveTeamMember(member as TeamMember)}
          t={t}
        />

        {/* Part B: Forschungs- und Produktionszentrum (directly below team) */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-amber-300/80 shadow-xl space-y-6">
          <div className="text-center max-w-3xl mx-auto space-y-1">
            <h3 className="text-2xl sm:text-3xl font-black text-[#0A1C3A]">
              {t("saefte.center.title", "Das Forschungs- und Produktionszentrum.")}
            </h3>
            <p className="text-slate-700 font-medium text-xs sm:text-sm">
              {t("saefte.center.intro", "Von der Natur zum fertigen Getränk – entdecke die fünf Stationen mit dem FONTES-VITAE-Team.")}
            </p>
          </div>

          {/* Interactive Graphic Image with Character Integration & Hotspots */}
          <div className="relative rounded-2xl overflow-hidden border border-amber-300/70 shadow-md bg-amber-50/20">
            <img
              src={PRODUCTION_CENTER_IMAGE}
              alt={t("saefte.center.alt", "Das Forschungs- und Produktionszentrum FONTES VITAE")}
              className="w-full h-auto object-cover min-h-[320px] max-h-[540px]"
            />

            {/* Character Figures Placed Directly Inside Illustration at respective stations (Hidden by default, visible only when station is clicked) */}
            {STATION_CHARACTER_POSITIONS.map((pos, idx) => {
              const isActiveStation = pos.stationId === activeStationId;
              const char = CHARACTER_MAP[pos.characterId];
              if (!char) return null;

              return (
                <div
                  key={`${pos.stationId}-${pos.characterId}-${idx}`}
                  style={{ left: pos.leftPercent, bottom: pos.bottomPercent }}
                  onClick={() => {
                    setActiveStationId(pos.stationId);
                    setIsPlaying(false);
                  }}
                  className={`absolute -translate-x-1/2 transition-all duration-500 flex flex-col items-center cursor-pointer group ${
                    isActiveStation
                      ? "scale-110 sm:scale-125 z-30 opacity-100 filter drop-shadow-[0_8px_16px_rgba(245,158,11,0.8)] pointer-events-auto"
                      : "scale-75 z-0 opacity-0 pointer-events-none"
                  }`}
                  title={`${char.name} – Station 0${pos.stationId}`}
                >
                  <img
                    src={char.image}
                    alt={char.name}
                    className="h-20 sm:h-28 md:h-36 lg:h-40 w-auto object-contain transition-all duration-500"
                  />
                </div>
              );
            })}

            {/* Hotspot Numbered Markers (1-5) on Graphic */}
            {PRODUCTION_STATIONS.map((station) => {
              const isActive = station.id === activeStationId;
              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => {
                    setActiveStationId(station.id);
                    setIsPlaying(false);
                  }}
                  style={{ left: station.leftPercent, top: "22%" }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 sm:w-9 sm:h-9 rounded-full border-2 transition-all flex items-center justify-center cursor-pointer ${
                    isActive
                      ? "bg-amber-400 border-white text-[#0A1C3A] scale-125 shadow-lg z-40 ring-4 ring-amber-400/40"
                      : "bg-white/90 border-amber-500 text-slate-800 hover:scale-110 z-20"
                  }`}
                  aria-label={t("saefte.center.stationAria", "Station {n}: {name}", {
                    n: station.id,
                    name: station.name,
                  })}
                >
                  <span className="text-xs sm:text-sm font-black">{station.id}</span>
                </button>
              );
            })}

            {/* Active Station Banner Badge over bottom of image */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
              <span className="px-4 py-1.5 rounded-xl bg-white/95 text-[#0A1C3A] font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg border border-amber-300 backdrop-blur-xs flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Station 0{activeStation.id}: {activeStation.name}
              </span>
            </div>
          </div>

          {/* 5 Station Tab Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {PRODUCTION_STATIONS.map((st) => {
              const isActive = st.id === activeStationId;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setActiveStationId(st.id);
                    setIsPlaying(false);
                  }}
                  className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition text-center cursor-pointer ${
                    isActive
                      ? "bg-emerald-50 text-emerald-950 border-emerald-500 shadow-xs ring-2 ring-emerald-400/40"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <span className="text-amber-600 mr-1">0{st.id}</span>
                  {st.name}
                </button>
              );
            })}
          </div>

          {/* Compact Two-Column Information Panel */}
          <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-emerald-50/90 via-slate-50/95 to-amber-50/90 border-2 border-amber-300/80 shadow-lg relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left Column: Corresponding Character Portraits */}
              <div className="lg:col-span-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-4 rounded-2xl bg-white/95 border border-amber-200/90 shadow-xs min-h-[200px]">
                {activeStation.characterIds.map((charId) => {
                  const char = CHARACTER_MAP[charId];
                  if (!char) return null;
                  return (
                    <motion.div
                      key={charId}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col items-center text-center p-2 group"
                    >
                      <div className="relative">
                        <div className="absolute inset-0 bg-amber-300/30 blur-md rounded-full scale-105 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <img
                          src={char.image}
                          alt={char.name}
                          className="h-32 sm:h-40 md:h-44 w-auto object-contain filter drop-shadow-md transition-transform duration-300 group-hover:scale-105 relative z-10"
                        />
                      </div>
                      <span className="mt-2 text-xs sm:text-sm font-black text-[#0A1C3A] block">
                        {char.name}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-800 block max-w-[130px] leading-tight">
                        {char.title}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Right Column: Detailed German Explanations */}
              <div className="lg:col-span-7 space-y-3 text-left">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-amber-400 text-[#0A1C3A] font-black text-xs uppercase tracking-wider shadow-2xs">
                    0{activeStation.id} – {activeStation.name}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-950 font-extrabold text-xs tracking-wide border border-emerald-300">
                    {activeStation.role}
                  </span>
                </div>

                <h4 className="text-xl sm:text-2xl font-black text-[#0A1C3A] tracking-tight">
                  {activeStation.characterName}
                </h4>

                <div className="p-4 sm:p-5 rounded-2xl bg-white/95 border border-amber-200/90 shadow-2xs space-y-2">
                  <p className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed italic">
                    „{activeStation.description}“
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Player Control Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setActiveStationId((prev) => (prev === 1 ? 5 : prev - 1));
                setIsPlaying(false);
              }}
              className="p-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition shadow-2xs"
              aria-label={t("saefte.center.prev", "Vorherige Station")}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#0A1C3A] text-[#ffffff] font-extrabold text-xs uppercase tracking-wider shadow-md hover:bg-[#12284c] transition"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-amber-300" />
                  <span>{t("saefte.center.pause", "II Pause")}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-amber-300" />
                  <span>{t("saefte.center.play", "Abspielen")}</span>
                </>
              )}
            </button>

            <span className="text-xs font-extrabold text-slate-600 px-2">
              {activeStationId} / 5
            </span>

            <button
              type="button"
              onClick={() => {
                setActiveStationId((prev) => (prev === 5 ? 1 : prev + 1));
                setIsPlaying(false);
              }}
              className="p-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition shadow-2xs"
              aria-label={t("saefte.center.next", "Nächste Station")}
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveStationId(1);
                setIsPlaying(false);
              }}
              className="p-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition shadow-2xs"
              aria-label={t("saefte.center.reset", "Zurücksetzen")}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <p className="text-[11px] text-slate-700 text-center italic font-medium">
            {t("saefte.center.note", "Illustrative Darstellung unserer fiktiven Markenwelt.")}
          </p>

          {/* Bottom Callout Banner */}
          <div className="p-6 rounded-2xl bg-emerald-100/70 border border-emerald-300 text-center space-y-1 mt-4">
            <h4 className="text-base sm:text-lg font-black text-[#0A1C3A]">
              {t("saefte.center.callout", "Die Natur verstehen, ihre Geheimnisse erforschen und aus ihren Schätzen etwas Besonderes erschaffen.")}
            </h4>
            <p className="text-xs text-emerald-900 font-bold">
              {t("saefte.center.tags", "Wissenschaft · Natur · Genuss")}
            </p>
          </div>
        </div>

      </section>

      {/* ─── 5. UNSERE GETRÄNKE IM DETAIL ────────────────────────────────────── */}
      <section id="unsere-getraenke" className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A1C3A] tracking-tight">
            {t("saefte.drinks.title", "Unsere Getränke im Detail")}
          </h2>
          <p className="text-slate-800 text-sm sm:text-base font-medium mt-2">
            {t("saefte.drinks.intro", "Entdecke unsere sechs Premium-Getränke – natürlich, spritzig und voller erstklassigem Geschmack.")}
          </p>
        </div>

        {/* List of 6 Juices */}
        <div className="space-y-8">
          {beverageProducts.map((juice, idx) => {
            const isAccordionOpen = openAccordion === juice.id;
            const isDescExpanded = !!expandedDescriptions[juice.id];

            return (
              <motion.div
                key={juice.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`rounded-3xl border ${juice.colorTheme.border} ${juice.colorTheme.bg} bg-white/80 backdrop-blur-md p-6 sm:p-8 transition-all duration-300 shadow-lg hover:shadow-xl relative overflow-hidden`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Column: Can Image */}
                  <div className="lg:col-span-4 flex flex-col items-center justify-center relative">
                    <div className="relative group">
                      <div className="absolute inset-0 bg-white/70 blur-2xl rounded-full scale-110 pointer-events-none" />
                      <div className="relative flex items-center justify-center py-2">
                        <Media
                          src={juice.image}
                          alt={t("saefte.juiceAlt", "FONTES VITAE {name} {flavor} Dose", { name: juice.name, flavor: juice.flavor })}
                          className="h-64 sm:h-72 w-auto object-contain filter drop-shadow-xl transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Details & Taste Profile */}
                  <div className="lg:col-span-8 flex flex-col justify-between space-y-5">
                    
                    {/* Header info */}
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className={`px-3 py-0.5 rounded-full text-xs font-extrabold border ${juice.colorTheme.badgeBg}`}>
                          {juice.flavor}
                        </span>
                        <span className="text-xs font-extrabold text-[#0A1C3A] bg-amber-100/90 border border-amber-300/80 px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                          {juice.categoryBadge}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight">
                        {juice.name} <span className="font-normal text-slate-700">– {juice.flavor}</span>
                      </h3>
                      <p className={`text-xs sm:text-sm font-bold ${juice.colorTheme.accent} mt-0.5 italic`}>
                        {juice.tagline}
                      </p>
                      
                      {/* Description */}
                      <div className="mt-3">
                        <p className={`text-slate-800 text-xs sm:text-sm font-medium leading-relaxed ${
                          !isDescExpanded ? "line-clamp-3 sm:line-clamp-none" : ""
                        }`}>
                          {juice.description}
                        </p>
                        <button
                          type="button"
                          onClick={() => toggleDescription(juice.id)}
                          className="sm:hidden text-xs font-extrabold text-amber-800 hover:text-amber-950 mt-1 flex items-center gap-1 focus:outline-hidden"
                        >
                          {isDescExpanded ? (
                            <>
                              <span>{t("saefte.showLess", "Weniger anzeigen")}</span>
                              <ChevronUp className="w-3.5 h-3.5" />
                            </>
                          ) : (
                            <>
                              <span>{t("saefte.showMore", "Mehr anzeigen")}</span>
                              <ChevronDown className="w-3.5 h-3.5" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Highlights Grid (3 pills) */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {juice.highlights.map((hl, hIdx) => {
                        const Icon = hIdx === 0 ? Leaf : hIdx === 1 ? Sparkles : CheckCircle2;
                        return (
                          <div
                            key={hIdx}
                            className="bg-white/90 backdrop-blur-sm p-3 rounded-xl border border-slate-200/80 shadow-xs flex items-start gap-2.5"
                          >
                            <div className={`p-1.5 rounded-lg ${juice.colorTheme.badgeBg} shrink-0`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-xs font-extrabold text-[#0A1C3A]">{hl.title}</p>
                              <p className="text-[11px] text-slate-700 leading-tight mt-0.5 font-medium">{hl.desc}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Taste Profile Indicators (Süße, Säure, Herbheit, Intensität) */}
                    <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl border border-slate-200/80 shadow-xs">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0A1C3A] mb-3 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        {t("saefte.taste.title", "Geschmacksprofil")}
                      </h4>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        
                        {/* Süße */}
                        <div>
                          <div className="flex justify-between text-[11px] font-bold text-slate-800 mb-1">
                            <span>{t("saefte.taste.sweetness", "Süße")}</span>
                            <span>{juice.tasteProfile.sweetness}/5</span>
                          </div>
                          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${juice.colorTheme.barColor} transition-all duration-500`}
                              style={{ width: `${(juice.tasteProfile.sweetness / 5) * 100}%` }}
                            />
                          </div>
                        </div>

                        {/* Säure */}
                        <div>
                          <div className="flex justify-between text-[11px] font-bold text-slate-800 mb-1">
                            <span>{t("saefte.taste.acidity", "Säure")}</span>
                            <span>{juice.tasteProfile.acidity}/5</span>
                          </div>
                          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${juice.colorTheme.barColor} transition-all duration-500`}
                              style={{ width: `${(juice.tasteProfile.acidity / 5) * 100}%` }}
                            />
                          </div>
                        </div>

                        {/* Herbheit */}
                        <div>
                          <div className="flex justify-between text-[11px] font-bold text-slate-800 mb-1">
                            <span>{t("saefte.taste.bitterness", "Herbheit")}</span>
                            <span>{juice.tasteProfile.bitterness}/5</span>
                          </div>
                          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${juice.colorTheme.barColor} transition-all duration-500`}
                              style={{ width: `${(juice.tasteProfile.bitterness / 5) * 100}%` }}
                            />
                          </div>
                        </div>

                        {/* Geschmacksintensität */}
                        <div>
                          <div className="flex justify-between text-[11px] font-bold text-slate-800 mb-1">
                            <span>{t("saefte.taste.intensity", "Intensität")}</span>
                            <span>{juice.tasteProfile.intensity}/5</span>
                          </div>
                          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${juice.colorTheme.barColor} transition-all duration-500`}
                              style={{ width: `${(juice.tasteProfile.intensity / 5) * 100}%` }}
                            />
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Action Bar (Show 250 ml ONLY ONCE per card, Zutaten/Nährwerte & Shop CTA) */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-300/60">
                      
                      <div className="flex items-center gap-2 text-xs font-extrabold text-[#0A1C3A] bg-white/80 px-3 py-1.5 rounded-lg border border-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{t("saefte.fillVolume", "Füllmenge:")} {juice.canVolume}</span>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 ml-auto">
                        <button
                          type="button"
                          onClick={() => toggleAccordion(juice.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/90 text-slate-900 text-xs font-bold border border-slate-300 hover:bg-white transition shadow-2xs cursor-pointer"
                        >
                          <Info className="w-3.5 h-3.5 text-slate-600" />
                          <span>{t("saefte.ingredientsToggle", "Zutaten & Nährwerte")}</span>
                          {isAccordionOpen ? (
                            <ChevronUp className="w-3.5 h-3.5 text-slate-600" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-slate-600" />
                          )}
                        </button>

                        <a
                          href={SAFTE_SHOP_URL}
                          className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition transform active:scale-95 shadow-md ${juice.colorTheme.buttonBg}`}
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>{t("saefte.toShop", "Zum Shop")}</span>
                        </a>
                      </div>
                    </div>

                    {/* Accordion Content (Zutaten, Lagerung, Allergene & Nährwerte) */}
                    <AnimatePresence>
                      {isAccordionOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-inner mt-3"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-800">
                            
                            {/* Left Column: Zutaten, Lagerung & Allergene */}
                            <div className="space-y-4">
                              <div>
                                <h5 className="font-extrabold uppercase tracking-wider text-[#0A1C3A] mb-2 flex items-center gap-1.5 text-xs">
                                  <Leaf className="w-4 h-4 text-emerald-600" />
                                  <span>{t("saefte.ingredients", "Zutaten")}</span>
                                </h5>
                                <p className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 leading-relaxed text-slate-700 font-medium">
                                  {juice.ingredients}
                                </p>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                                  <h6 className="font-extrabold uppercase text-[11px] text-[#0A1C3A] mb-1 flex items-center gap-1">
                                    <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                                    <span>Lagerung</span>
                                  </h6>
                                  <p className="text-[11px] text-slate-700 font-medium">{juice.storageInfo}</p>
                                </div>

                                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                                  <h6 className="font-extrabold uppercase text-[11px] text-[#0A1C3A] mb-1 flex items-center gap-1">
                                    <Info className="w-3.5 h-3.5 text-amber-600" />
                                    <span>Hinweis & Allergene</span>
                                  </h6>
                                  <p className="text-[11px] text-slate-700 font-medium">{juice.allergenInfo}</p>
                                </div>
                              </div>

                              {juice.showWithoutSugarBadge && (
                                <p className="text-[11px] text-slate-600 italic font-medium pt-1">
                                  * Ohne Zuckerzusatz. Enthält von Natur aus Zucker.
                                </p>
                              )}
                            </div>

                            {/* Right Column: Nährwertangaben pro 100 ml (Exact 8 items in requested order) */}
                            <div>
                              <h5 className="font-extrabold uppercase tracking-wider text-[#0A1C3A] mb-2 flex items-center gap-1.5 text-xs">
                                <Sparkles className="w-4 h-4 text-amber-500" />
                                <span>{t("saefte.nutrition.title", "Nährwerte pro 100 ml")}</span>
                              </h5>
                              <div className="bg-slate-50 rounded-xl border border-slate-200/80 overflow-hidden divide-y divide-slate-200/60">
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">1. Energie (kJ/kcal):</span>
                                  <span className="font-bold text-slate-900">{num(juice.nutrition.energy)}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">2. Fett:</span>
                                  <span className="font-bold text-slate-900">{num(juice.nutrition.fat)}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5 pl-5 text-[11px]">
                                  <span className="text-slate-500">3. davon gesättigte Fettsäuren:</span>
                                  <span className="font-semibold text-slate-800">{num(juice.nutrition.fatSat)}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">4. Kohlenhydrate:</span>
                                  <span className="font-bold text-slate-900">{num(juice.nutrition.carbs)}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5 pl-5 text-[11px]">
                                  <span className="text-slate-500">5. davon Zucker:</span>
                                  <span className="font-semibold text-slate-800">{num(juice.nutrition.sugar)}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">6. Ballaststoffe:</span>
                                  <span className="font-bold text-slate-900">{num(juice.nutrition.fiber)}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">7. Eiweiß:</span>
                                  <span className="font-bold text-slate-900">{num(juice.nutrition.protein)}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">8. Salz:</span>
                                  <span className="font-bold text-slate-900">{num(juice.nutrition.salt)}</span>
                                </div>
                              </div>
                            </div>

                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </section>

      {/* ─── TEAM MEMBER PROFILE MODAL (Opened profile modal) ────────────────── */}
      <AnimatePresence>
        {activeTeamMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1C3A]/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-3xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-300 text-slate-900 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveTeamMember(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition z-10 cursor-pointer"
                aria-label={t("saefte.close", "Schließen")}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                
                {/* Left Side: Character Image */}
                <div className="md:col-span-5 flex items-center justify-center">
                  <div className="w-full h-64 md:h-80 rounded-2xl bg-amber-50/80 border border-amber-200 p-3 flex items-center justify-center overflow-hidden relative">
                    {activeTeamMember.fullBodyImage ? (
                      <Media
                        src={activeTeamMember.fullBodyImage}
                        alt={t("saefte.member.fullAlt", "{name} Vollfigur", { name: activeTeamMember.name })}
                        className="h-full w-auto max-w-full object-contain filter drop-shadow-xl"
                      />
                    ) : (
                      <div className="w-full h-full overflow-hidden relative rounded-xl">
                        <img
                          src={TEAM_SPRITE_IMAGE}
                          alt={t("saefte.member.nameAlt", "{name} Portrait", { name: activeTeamMember.name })}
                          className="absolute top-0 max-w-none h-full object-cover scale-110"
                          style={{
                            width: "700%",
                            left: `-${activeTeamMember.cardIndex * 100}%`,
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side: Profile Details */}
                <div className="md:col-span-7 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-[#0A1C3A]">
                      {activeTeamMember.titlePrefix ? `${t(`saefte.member.${activeTeamMember.id}.prefix`, activeTeamMember.titlePrefix)} ` : ""}
                      {activeTeamMember.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-extrabold text-emerald-700 mt-0.5">
                      {t(`saefte.member.${activeTeamMember.id}.role`, activeTeamMember.role)}
                    </p>

                    <p className="mt-3 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed italic bg-amber-50/60 p-3 rounded-xl border border-amber-200/60">
                      {t("saefte.quoteOpen", "„")}{t(`saefte.member.${activeTeamMember.id}.intro`, activeTeamMember.introText)}{t("saefte.quoteClose", "“")}
                    </p>
                  </div>

                  {/* Fachgebiet & Mission Boxes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-amber-50/80 p-3 rounded-xl border border-amber-200/80">
                      <span className="text-[11px] font-extrabold text-amber-800 flex items-center gap-1.5 uppercase tracking-wide">
                        <Target className="w-3.5 h-3.5" />
                        {t("saefte.member.domainLabel", "Fachgebiet")}
                      </span>
                      <p className="text-xs font-black text-[#0A1C3A] mt-1">
                        {t(`saefte.member.${activeTeamMember.id}.domain`, activeTeamMember.domain)}
                      </p>
                    </div>

                    <div className="bg-amber-50/80 p-3 rounded-xl border border-amber-200/80">
                      <span className="text-[11px] font-extrabold text-amber-800 flex items-center gap-1.5 uppercase tracking-wide">
                        <Award className="w-3.5 h-3.5" />
                        {t("saefte.member.missionLabel", "Mission")}
                      </span>
                      <p className="text-xs font-black text-[#0A1C3A] mt-1">
                        {t(`saefte.member.${activeTeamMember.id}.mission`, activeTeamMember.mission)}
                      </p>
                    </div>
                  </div>

                  {/* Synchronized Taste Profile (0-5 scale) */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-xs font-black uppercase text-[#0A1C3A] tracking-wider flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        {t("saefte.taste.title", "Geschmacksprofil")}
                      </h4>
                      <span className="text-[11px] font-bold text-slate-500">
                        {t(`saefte.member.${activeTeamMember.id}.beverage`, activeTeamMember.associatedBeverage)}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
                      <div>
                        <div className="flex justify-between font-bold text-slate-700 mb-1">
                          <span>{t("saefte.taste.sweetness", "Süße")}</span>
                          <span>{activeTeamMember.tasteProfile.sweetness}/5</span>
                        </div>
                        <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-amber-500"
                            style={{
                              width: `${(activeTeamMember.tasteProfile.sweetness / 5) * 100}%`,
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between font-bold text-slate-700 mb-1">
                          <span>{t("saefte.taste.acidity", "Säure")}</span>
                          <span>{activeTeamMember.tasteProfile.acidity}/5</span>
                        </div>
                        <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-500"
                            style={{
                              width: `${(activeTeamMember.tasteProfile.acidity / 5) * 100}%`,
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between font-bold text-slate-700 mb-1">
                          <span>{t("saefte.taste.bitterness", "Herbheit")}</span>
                          <span>{activeTeamMember.tasteProfile.bitterness}/5</span>
                        </div>
                        <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-purple-500"
                            style={{
                              width: `${(activeTeamMember.tasteProfile.bitterness / 5) * 100}%`,
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between font-bold text-slate-700 mb-1">
                          <span>{t("saefte.taste.intensity", "Intensität")}</span>
                          <span>{activeTeamMember.tasteProfile.intensity}/5</span>
                        </div>
                        <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-orange-500"
                            style={{
                              width: `${(activeTeamMember.tasteProfile.intensity / 5) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-start">
                    <button
                      type="button"
                      onClick={() => setActiveTeamMember(null)}
                      className="px-6 py-2.5 rounded-xl bg-[#0A1C3A] hover:bg-[#12284c] text-white font-black text-xs uppercase tracking-wider transition cursor-pointer"
                    >
                      {t("saefte.close", "Schließen")}
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─── JUICE INFO POPUP MODAL ────────────────────────────────────────── */}
      <AnimatePresence>
        {activeJuiceBubble && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1C3A]/60 backdrop-blur-md"
            onClick={() => setActiveJuiceBubble(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl border border-amber-300 text-[#0A1C3A]"
            >
              <button
                type="button"
                onClick={() => setActiveJuiceBubble(null)}
                className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-[#0A1C3A] hover:bg-slate-100 transition cursor-pointer"
                aria-label={t("saefte.close", "Schließen")}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-md shrink-0">
                  <activeJuiceBubble.icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-800 block">
                    {t("saefte.bubbleModal.eyebrow", "FONTES VITAE Qualitätsversprechen")}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-[#0A1C3A] uppercase tracking-tight">
                    {t(`saefte.bubble.${activeJuiceBubble.id}.title`, activeJuiceBubble.title)}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-relaxed pt-3 border-t border-slate-200">
                {t(`saefte.bubble.${activeJuiceBubble.id}.popup`, activeJuiceBubble.popupContent)}
              </p>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveJuiceBubble(null)}
                  className="bg-[#0A1C3A] hover:bg-[#12284c] text-amber-300 text-xs font-extrabold uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-md transition cursor-pointer"
                >
                  {t("saefte.close", "Schließen")}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
