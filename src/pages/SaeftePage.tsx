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
  Zap,
  Heart,
  Trees,
  Citrus,
  Timer,
  Sprout,
  Layers,
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Target,
  Droplets,
  Mountain,
  type LucideIcon
} from "lucide-react";
import Media from "@/components/kit/Media";
import { useLanguage } from "@/context/LanguageContext";

// ─── DATA DEFINITIONS ────────────────────────────────────────────────────────

// Section 2: Herkunft & Qualitätsversprechen (Compact 3x2 Layout)
interface QualityCardItem {
  title: string;
  icon: LucideIcon;
}

const QUALITY_CARDS_6: QualityCardItem[] = [
  {
    title: "Ausgewählte Äpfel aus eigenen Obstgärten des Herstellers",
    icon: CheckCircle2,
  },
  {
    title: "Rückverfolgbare Herkunft der Zitrusfrüchte und des Ingwers",
    icon: CheckCircle2,
  },
  {
    title: "Schonende Pressung der verwendeten Fruchtbestandteile",
    icon: CheckCircle2,
  },
  {
    title: "Maximal 60 Minuten zwischen Pressung und Abfüllung bei Apfel & Ingwer, Apfel & Limette und Himbeere",
    icon: CheckCircle2,
  },
  {
    title: "Kaltabfüllung und schonende Tunnelpasteurisierung",
    icon: CheckCircle2,
  },
  {
    title: "Zertifizierte HACCP-Qualitätsstandards",
    icon: CheckCircle2,
  },
];

// Section 3: Premium Fruchtgenuss Info Cards & Pop-ups (8 compact cards)
interface JuiceBubbleItem {
  id: string;
  title: string;
  subtitle: string;
  popupContent: string;
  icon: LucideIcon;
}

const LEFT_INFO_CARDS: JuiceBubbleItem[] = [
  {
    id: "natuerlicher-genuss",
    title: "Natürlicher Fruchtgenuss",
    subtitle: "Ausgewählte Früchte",
    popupContent:
      "Unsere Fruchtgetränke werden aus sorgfältig ausgewählten Früchten hergestellt. Je nach Sorte genießen Sie reinen Fruchtsaft oder eine erfrischende Kombination aus Fruchtsaft und natürlichem Quellwasser.",
    icon: Leaf,
  },
  {
    id: "schonende-pressung",
    title: "Schonende Pressung",
    subtitle: "Direkt aus der Frucht",
    popupContent:
      "Durch schonende Kaltpressung wird der Saft direkt aus den Früchten gewonnen. Dabei steht der natürliche, unverfälschte Fruchtgeschmack und der Erhalt wertvoller Inhaltsstoffe im Mittelpunkt.",
    icon: Citrus,
  },
  {
    id: "max-60-minuten",
    title: "Maximal 60 Minuten",
    subtitle: "Bei ausgewählten Getränken",
    popupContent:
      "Zwischen der Pressung und der Abfüllung liegen laut Herstellernachweis maximal 60 Minuten. Gilt speziell für die Sorten Apfel & Ingwer, Apfel & Limette sowie Himbeere.",
    icon: Timer,
  },
];

const RIGHT_INFO_CARDS: JuiceBubbleItem[] = [
  {
    id: "vegan",
    title: "Vegan",
    subtitle: "Bei ausgewählten Getränken",
    popupContent:
      "Unsere Fruchtgetränke Apfel & Ingwer, Apfel & Limette, Himbeere sowie Traube sind rein pflanzlich und für Veganer geeignet. Matcha und Ingwer Tonic sind von der Vegan-Auszeichnung ausgeschlossen.",
    icon: Sprout,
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

const BOTTOM_INFO_CARDS: JuiceBubbleItem[] = [
  {
    id: "ohne-zuckersirupe",
    title: "Ohne Zuckersirupe",
    subtitle: "Ohne Invert- und Glukosesirup",
    popupContent:
      "Kein Invertzuckersirup, Glukosesirup oder zugesetzter Industriezucker (ausgenommen das traditionelle Botanical Tonic). Reine Fruchtsüße für natürlichen Genuss.",
    icon: ShieldCheck,
  },
  {
    id: "ohne-stabilisatoren",
    title: "Ohne Stabilisatoren",
    subtitle: "Für alle sechs Getränke",
    popupContent:
      "Alle sechs Getränke unseres Sortiments kommen komplett ohne künstliche Stabilisatoren, Emulgatoren, Farbstoffe oder chemische Dickungsmittel aus.",
    icon: Leaf,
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
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797424321013-ng4pazjg.png",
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
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797424312685-emejux1v.png",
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
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797424185957-wht6qcfk.png",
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
}

const PRODUCTION_STATIONS: Station[] = [
  {
    id: 1,
    characterName: "Professor Apingerix",
    name: "Anbau",
    role: "Safttechnologie & Genuss",
    description:
      "Im eigenen Obstgarten und kontrollierten Partnerbetrieben wachsen Äpfel, Früchte und Rohstoffe unter optimalen Naturbedingungen heran.",
    leftPercent: "14%",
  },
  {
    id: 2,
    characterName: "Traubixa",
    name: "Ernte & Auswahl",
    role: "Sensorik & Fruchtreifung",
    description:
      "Traubixa begleitet die Fruchtreifung und Ernte. Reife, Aroma und die Qualität der Rohstoffe bilden die Grundlage für den späteren Geschmack.",
    leftPercent: "27%",
  },
  {
    id: 3,
    characterName: "Professor Limetix",
    name: "Verarbeitung",
    role: "Ernährung & Geschmack",
    description:
      "Schonende Kaltpressung direkt nach der Ernte bewahrt wertvolle Vitamine und das unverfälschte Fruchtaroma.",
    leftPercent: "46%",
  },
  {
    id: 4,
    characterName: "Professorin Iwonix",
    name: "Forschung & Entwicklung",
    role: "Chemie, Biologie & Qualität",
    description:
      "Professorin Iwonix analysiert im Labor kontinuierlich Inhaltsstoffe, Reinheit und Qualitätsstandards für maximale Produktsicherheit.",
    leftPercent: "65%",
  },
  {
    id: 5,
    characterName: "Himbella & Team",
    name: "Abfüllung",
    role: "Abfüllung & Frische",
    description:
      "Kaltabfüllung in BPA-NI-Dosen und schonende Tunnelpasteurisierung garantieren Frische und lange Haltbarkeit ohne künstliche Zusätze.",
    leftPercent: "84%",
  },
];

// Section 5: Unsere Getränke im Detail (6 final products: Apple & Ginger, Apple & Lime, Raspberry, Grape, Ginger Tonic, Matcha)
interface JuiceProduct {
  id: string;
  name: string;
  flavor: string;
  tagline: string;
  categoryBadge: string;
  description: string;
  colorTheme: {
    bg: string;
    border: string;
    text: string;
    accent: string;
    buttonBg: string;
    badgeBg: string;
    barColor: string;
  };
  image: string;
  canVolume: string; // 250 ml (shown ONLY ONCE per card)
  tasteProfile: {
    sweetness: number;
    acidity: number;
    bitterness: number;
    intensity: number;
  };
  highlights: { title: string; desc: string; icon: LucideIcon }[];
  ingredients: string;
  nutrition: {
    energy: string;
    fat: string;
    fatSat: string;
    carbs: string;
    sugar: string;
    protein: string;
    salt: string;
    vitaminC?: string;
  };
}

const PREMIUM_JUICES: JuiceProduct[] = [
  {
    id: "apple-ginger",
    name: "Apple & Ginger",
    flavor: "Apfel & Ingwer",
    tagline: "Fruchtig-Würziger Charakter",
    categoryBadge: "96 % Apfel & 4 % Ingwer",
    description:
      "96 % kaltgepresster Apfelsaft aus den eigenen Obstgärten des Herstellers vereinen sich mit 4 % natürlichem, kaltgepresstem Ingwersaft. Die angenehme Apfelsüße wird durch die charakteristische Schärfe des Ingwers ergänzt. Ohne Wasserzusatz, zugesetzten Zucker, künstliche Aromen oder Konservierungsstoffe.",
    colorTheme: {
      bg: "bg-amber-900/10 hover:bg-amber-900/15",
      border: "border-amber-300/50",
      text: "text-amber-950",
      accent: "text-amber-700",
      buttonBg: "bg-[#EA580C] hover:bg-[#C2410C] text-white shadow-amber-900/20",
      badgeBg: "bg-amber-100 text-amber-900 border-amber-300",
      barColor: "bg-[#EA580C]",
    },
    image:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795134384023-6vwzgda1.png",
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 4,
      acidity: 2,
      bitterness: 3,
      intensity: 4,
    },
    highlights: [
      { title: "Eigene Obstgärten", desc: "Äpfel aus eigenem Anbau des Herstellers", icon: Trees },
      { title: "4 % Ingwersaft", desc: "Kaltgepresste, feurige Schärfe", icon: Leaf },
      { title: "Fruchtig-Würzig", desc: "Belebender Naturgenuss", icon: Heart },
    ],
    ingredients: "96 % kaltgepresster Apfelsaft, 4 % kaltgepresster Ingwersaft. Ohne Zuckerzusatz, ohne künstliche Süßstoffe.",
    nutrition: {
      energy: "195 kJ / 46 kcal",
      fat: "< 0,5 g",
      fatSat: "< 0,1 g",
      carbs: "10,8 g",
      sugar: "9,9 g",
      protein: "0,2 g",
      salt: "< 0,01 g",
    },
  },
  {
    id: "apple-lime",
    name: "Apple & Lime",
    flavor: "Apfel & Limette",
    tagline: "Frisch & Spritzig",
    categoryBadge: "100 % Fruchtsaft (Kaltgepresst)",
    description:
      "Ausgewählte Äpfel aus den eigenen Obstgärten des Herstellers treffen auf natürlichen Limettensaft. Durch schonende Kaltpressung entsteht eine harmonische Verbindung aus fruchtiger Apfelsüße und erfrischender Zitrussäure. 100 % Fruchtsaft ohne Wasserzusatz, Farbstoffe oder Konservierungsstoffe.",
    colorTheme: {
      bg: "bg-lime-900/10 hover:bg-lime-900/15",
      border: "border-lime-300/50",
      text: "text-lime-950",
      accent: "text-lime-700",
      buttonBg: "bg-[#15803D] hover:bg-[#166534] text-white shadow-lime-900/20",
      badgeBg: "bg-lime-100 text-lime-900 border-lime-300",
      barColor: "bg-[#15803D]",
    },
    image:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795134219308-nr3iwk4m.png",
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 3,
      acidity: 4,
      bitterness: 2,
      intensity: 4,
    },
    highlights: [
      { title: "100 % Fruchtsaft", desc: "Schonend kaltgepresster Genuss", icon: Zap },
      { title: "Eigene Obstgärten", desc: "Äpfel aus eigenem Anbau des Herstellers", icon: Trees },
      { title: "Natürliche Limette", desc: "Spritzige Frische im Abgang", icon: Sparkles },
    ],
    ingredients: "100 % Fruchtsaft (kaltgepresster Apfelsaft aus eigenen Obstgärten des Herstellers, Limettensaft).",
    nutrition: {
      energy: "188 kJ / 45 kcal",
      fat: "< 0,5 g",
      fatSat: "< 0,1 g",
      carbs: "10,2 g",
      sugar: "9,4 g",
      protein: "0,2 g",
      salt: "< 0,01 g",
    },
  },
  {
    id: "raspberry",
    name: "Raspberry",
    flavor: "Himbeere",
    tagline: "Intensiv & Belebend",
    categoryBadge: "30 % Himbeersaft & 70 % Quellwasser",
    description:
      "Eine erfrischende Kombination aus 30 % natürlichem Himbeersaft und 70 % Quellwasser. Die feinperlige Kohlensäure unterstreicht das intensive Himbeeraroma und sorgt für einen angenehm spritzigen Genuss. Ohne Zuckerzusatz, künstliche Aromen, Farbstoffe oder Konservierungsstoffe.",
    colorTheme: {
      bg: "bg-rose-900/10 hover:bg-rose-900/15",
      border: "border-rose-300/50",
      text: "text-rose-950",
      accent: "text-rose-700",
      buttonBg: "bg-[#D81B60] hover:bg-[#C2185B] text-white shadow-rose-900/20",
      badgeBg: "bg-rose-100 text-rose-900 border-rose-300",
      barColor: "bg-[#D81B60]",
    },
    image:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795134073186-opauqy4r.png",
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 3,
      acidity: 4,
      bitterness: 1,
      intensity: 5,
    },
    highlights: [
      { title: "30 % Natürlicher Himbeersaft", desc: "Aromatischer Fruchtgenuss", icon: Zap },
      { title: "70 % Natürliches Quellwasser", desc: "Reines Quellwasser für leichte Frische", icon: Droplets },
      { title: "Leicht Kohlensäurehaltig", desc: "Spritzig & erfrischend lecker", icon: Sparkles },
    ],
    ingredients: "70 % Quellwasser, 30 % natürlicher Himbeersaft, Kohlensäure. Ohne Zuckerzusatz.",
    nutrition: {
      energy: "185 kJ / 44 kcal",
      fat: "< 0,5 g",
      fatSat: "< 0,1 g",
      carbs: "9,5 g",
      sugar: "8,2 g",
      protein: "0,6 g",
      salt: "< 0,01 g",
      vitaminC: "25 mg (31% NRV)",
    },
  },
  {
    id: "grape",
    name: "Grape",
    flavor: "Traube",
    tagline: "Der Klassiker",
    categoryBadge: "100 % Natürlicher Traubensaft",
    description:
      "Hergestellt aus 100 % natürlichem Traubensaft ausgewählter Trauben. Die dezente Kohlensäure verleiht dem Getränk einen lebendigen und erfrischenden Charakter. Die natürliche Süße stammt ausschließlich aus den Trauben. Ohne Wasserzusatz, zugesetzten Zucker, Aromen oder Konservierungsstoffe.",
    colorTheme: {
      bg: "bg-emerald-900/10 hover:bg-emerald-900/15",
      border: "border-emerald-300/50",
      text: "text-emerald-950",
      accent: "text-emerald-700",
      buttonBg: "bg-emerald-700 hover:bg-emerald-800 text-white shadow-emerald-900/20",
      badgeBg: "bg-emerald-100 text-emerald-900 border-emerald-300",
      barColor: "bg-emerald-600",
    },
    image:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1794874862677-cd34mdsd.png",
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 5,
      acidity: 2,
      bitterness: 1,
      intensity: 4,
    },
    highlights: [
      { title: "100 % Traubensaft", desc: "Aus besten Weintrauben", icon: Leaf },
      { title: "Ohne Wasserzusatz", desc: "Purer Fruchtgeschmack", icon: Heart },
      { title: "Feinperlige Kohlensäure", desc: "Prickelnde Erfrischung", icon: Award },
    ],
    ingredients: "100 % natürlicher Traubensaft, Kohlensäure. Ohne Wasserzusatz.",
    nutrition: {
      energy: "280 kJ / 66 kcal",
      fat: "< 0,5 g",
      fatSat: "< 0,1 g",
      carbs: "16,0 g",
      sugar: "15,5 g",
      protein: "0,3 g",
      salt: "< 0,01 g",
    },
  },
  {
    id: "tonic-ginger",
    name: "Ginger Tonic",
    flavor: "Botanical Tonic",
    tagline: "Exklusive Kräuterrezeptur",
    categoryBadge: "Kräuter- & Ingwerspezialität",
    description:
      "Ein außergewöhnliches alkoholfreies Tonic nach einer individuellen Rezeptur aus natürlichen Zutaten, Ingwer und Kräutern. Mazeriert in isländischem Gletscherwasser zur vollen Aromafreisetzung. Abgerundet mit 4 % Apfelsaft und 4 % Limettensaft.",
    colorTheme: {
      bg: "bg-amber-900/10 hover:bg-amber-900/15",
      border: "border-amber-300/50",
      text: "text-amber-950",
      accent: "text-amber-700",
      buttonBg: "bg-[#D97706] hover:bg-[#B45309] text-white shadow-amber-900/20",
      badgeBg: "bg-amber-100 text-amber-900 border-amber-300",
      barColor: "bg-[#D97706]",
    },
    image:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795133989332-pq9c0ikc.png",
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 2,
      acidity: 3,
      bitterness: 4,
      intensity: 5,
    },
    highlights: [
      { title: "Isländisches Gletscherwasser", desc: "Kräutermazeration in Gletscherwasser", icon: Mountain },
      { title: "Je 4 % Apfel & Limette", desc: "Fruchtig balanciertes Aroma", icon: Sparkles },
      { title: "Pur oder als Mixer", desc: "Mit Chinin & Invertzuckersirup", icon: CheckCircle2 },
    ],
    ingredients: "Isländisches Gletscherwasser, Ingwer- & Kräutermazerat, 4 % Apfelsaft, 4 % Limettensaft, Invertzuckersirup, Kohlensäure, Chinin.",
    nutrition: {
      energy: "160 kJ / 38 kcal",
      fat: "< 0,5 g",
      fatSat: "< 0,1 g",
      carbs: "8,8 g",
      sugar: "7,5 g",
      protein: "0,4 g",
      salt: "< 0,01 g",
    },
  },
  {
    id: "matcha",
    name: "Matcha",
    flavor: "Matcha Tee & Zitrone",
    tagline: "Belebend & Harmonisch",
    categoryBadge: "Bio Matcha Infusion",
    description:
      "Feinster zeremonieller Matcha-Grüntee sanft aufgebrüht und mit einem Hauch natürlicher Zitrone verfeinert. Bietet sanfte Energie und ein unverwechselbar feinherbes Aroma ohne künstliche Zusätze. Perfekt für fokusreiche Genussmomente.",
    colorTheme: {
      bg: "bg-teal-900/10 hover:bg-teal-900/15",
      border: "border-teal-300/50",
      text: "text-teal-950",
      accent: "text-teal-700",
      buttonBg: "bg-teal-700 hover:bg-teal-800 text-white shadow-teal-900/20",
      badgeBg: "bg-teal-100 text-teal-900 border-teal-300",
      barColor: "bg-teal-600",
    },
    image:
      "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797435247023-b987f705.png",
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 2,
      acidity: 1,
      bitterness: 3,
      intensity: 4,
    },
    highlights: [
      { title: "Zeremonieller Matcha", desc: "Hochwertiger Matcha Grüntee", icon: Leaf },
      { title: "Sanfte Energie", desc: "Natürlich belebend & fokussiert", icon: Zap },
      { title: "Spritzer Zitrone", desc: "Abgerundet mit frischer Zitrone", icon: Sparkles },
    ],
    ingredients: "Aufgebrühter Grüntee (Wasser, Bio-Matcha-Pulver), Zitronensaft, Kohlensäure. Ohne Zuckerzusatz.",
    nutrition: {
      energy: "75 kJ / 18 kcal",
      fat: "< 0,1 g",
      fatSat: "< 0,1 g",
      carbs: "4,2 g",
      sugar: "3,8 g",
      protein: "0,2 g",
      salt: "< 0,01 g",
    },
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
  const [expandedDescriptions, setExpandedDescriptions] = useState<Record<string, boolean>>({});
  const [activeTeamMember, setActiveTeamMember] = useState<TeamMember | null>(null);
  const [activeJuiceBubble, setActiveJuiceBubble] = useState<JuiceBubbleItem | null>(null);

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

      {/* ─── 2. HERKUNFT & QUALITÄTSVERSPRECHEN ─────────────────────────────── */}
      <section className="py-6 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A1C3A] tracking-tight">
            {t("saefte.origin.title", "Herkunft & Qualitätsversprechen")}
          </h2>
        </div>

        {/* Compact 3x2 Grid Directly Below Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-w-6xl mx-auto">
          {QUALITY_CARDS_6.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="bg-white/90 backdrop-blur-md rounded-2xl p-4 border border-amber-200/90 shadow-sm hover:shadow-md transition flex items-start gap-3.5"
            >
              <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-300/80">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#0A1C3A] leading-snug">
                {t(`saefte.origin.p${idx + 1}`, card.title)}
              </p>
            </motion.div>
          ))}
        </div>
        <p className="text-[11px] text-slate-600 font-medium text-center mt-3 italic">
          {t("saefte.origin.note", "Angaben beziehen sich auf die jeweiligen Produkte und die Herstellernachweise.")}
        </p>
      </section>

      {/* ─── 3. PREMIUM FRUCHTGENUSS ─────────────────────────────────────────── */}
      <section className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-6">
          <span className="text-[11px] font-extrabold tracking-widest uppercase text-amber-800 bg-amber-100/90 border border-amber-300 px-3.5 py-1 rounded-full inline-block mb-2">
            PREMIUM JUICE · NATURE PURE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C3A] tracking-tight">
            {t("saefte.hero.heading", "Premium Fruchtgenuss.")}
          </h2>
          <p className="mt-2 text-base sm:text-lg text-amber-950 font-semibold italic">
            {t("saefte.hero.quote", "„Von der Natur inspiriert. Mit Leidenschaft verfeinert.“")}
          </p>
        </div>

        {/* Central Can Presentation & 8 Compact Cards */}
        <div className="max-w-6xl mx-auto mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left Column Cards (3 cards) */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              {LEFT_INFO_CARDS.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveJuiceBubble(card)}
                  className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-amber-300/80 shadow-md hover:shadow-lg hover:border-amber-500 transition-all text-left flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-500/15 text-amber-800 group-hover:bg-[#0A1C3A] group-hover:text-amber-300 flex items-center justify-center shrink-0 transition">
                      <card.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-[#0A1C3A]">
                        {t(`saefte.bubble.${card.id}.title`, card.title)}
                      </h4>
                      <p className="text-[11px] text-slate-600 font-medium mt-0.5">
                        {t(`saefte.bubble.${card.id}.subtitle`, card.subtitle)}
                      </p>
                    </div>
                  </div>
                  <span className="text-amber-700 group-hover:text-[#0A1C3A] font-bold text-base px-2">
                    +
                  </span>
                </button>
              ))}
            </div>

            {/* Central Can Presentation (Apple & Ginger Front & Side Cans) */}
            <div className="lg:col-span-4 flex justify-center py-2 relative group">
              <div className="absolute inset-0 bg-amber-200/40 blur-3xl rounded-full scale-90 pointer-events-none" />
              <img
                src="https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1796139880310-b9wf8z2x.png"
                alt="FONTES VITAE Apple & Ginger Premium Cans"
                className="h-64 sm:h-80 lg:h-96 w-auto object-contain filter drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Right Column Cards (3 cards) */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              {RIGHT_INFO_CARDS.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveJuiceBubble(card)}
                  className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-amber-300/80 shadow-md hover:shadow-lg hover:border-amber-500 transition-all text-left flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-500/15 text-amber-800 group-hover:bg-[#0A1C3A] group-hover:text-amber-300 flex items-center justify-center shrink-0 transition">
                      <card.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-[#0A1C3A]">
                        {t(`saefte.bubble.${card.id}.title`, card.title)}
                      </h4>
                      <p className="text-[11px] text-slate-600 font-medium mt-0.5">
                        {t(`saefte.bubble.${card.id}.subtitle`, card.subtitle)}
                      </p>
                    </div>
                  </div>
                  <span className="text-amber-700 group-hover:text-[#0A1C3A] font-bold text-base px-2">
                    +
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Below Cans Cards (2 cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-2xl mx-auto mt-4">
            {BOTTOM_INFO_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveJuiceBubble(card)}
                className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-amber-300/80 shadow-md hover:shadow-lg hover:border-amber-500 transition-all text-left flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500/15 text-amber-800 group-hover:bg-[#0A1C3A] group-hover:text-amber-300 flex items-center justify-center shrink-0 transition">
                    <card.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-extrabold text-[#0A1C3A]">
                      {t(`saefte.bubble.${card.id}.title`, card.title)}
                    </h4>
                    <p className="text-[11px] text-slate-600 font-medium mt-0.5">
                      {t(`saefte.bubble.${card.id}.subtitle`, card.subtitle)}
                    </p>
                  </div>
                </div>
                <span className="text-amber-700 group-hover:text-[#0A1C3A] font-bold text-base px-2">
                  +
                </span>
              </button>
            ))}
          </div>

          {/* Button: Unsere Getränke entdecken → */}
          <div className="mt-8 text-center">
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

        {/* 7 Closed Character Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3.5 sm:gap-4 mb-12">
          {TEAM_MEMBERS.map((member) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: member.cardIndex * 0.05 }}
              className="bg-amber-50/80 hover:bg-white backdrop-blur-md rounded-2xl border border-amber-300/80 shadow-md hover:shadow-lg transition flex flex-col justify-between overflow-hidden group"
            >
              <div>
                {/* Upper Body Character Portrait Sprite from ref-2 */}
                <div className="w-full h-40 sm:h-44 overflow-hidden relative rounded-t-xl bg-amber-100/50">
                  <img
                    src={TEAM_SPRITE_IMAGE}
                    alt={t("saefte.member.portraitAlt", "{prefix} {name} Portrait", { prefix: member.titlePrefix && t(`saefte.member.${member.id}.prefix`, member.titlePrefix), name: member.name })}
                    className="absolute top-0 max-w-none h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    style={{
                      width: "700%",
                      left: `-${member.cardIndex * 100}%`,
                    }}
                  />
                </div>

                <div className="p-3 text-center">
                  <p className="text-[11px] font-bold text-slate-700 leading-none">
                    {member.titlePrefix && t(`saefte.member.${member.id}.prefix`, member.titlePrefix)}
                  </p>
                  <h3 className="text-sm sm:text-base font-black text-[#0A1C3A] mt-0.5">
                    {member.name}
                  </h3>
                  <p className="text-[11px] font-bold text-amber-900 mt-1 leading-snug">
                    {t(`saefte.member.${member.id}.role`, member.role)}
                  </p>
                </div>
              </div>

              <div className="p-3 pt-0 text-center">
                <button
                  type="button"
                  onClick={() => setActiveTeamMember(member)}
                  className="w-full py-1.5 px-2 rounded-lg bg-white border border-amber-300 text-amber-950 font-extrabold text-[11px] hover:bg-[#0A1C3A] hover:text-amber-300 transition shadow-2xs flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>{t("saefte.team.viewProfile", "Profil ansehen")}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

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

          {/* Interactive Graphic Image with Hotspots */}
          <div className="relative rounded-2xl overflow-hidden border border-amber-300/70 shadow-md">
            <img
              src={PRODUCTION_CENTER_IMAGE}
              alt={t("saefte.center.alt", "Das Forschungs- und Produktionszentrum FONTES VITAE")}
              className="w-full h-auto object-cover max-h-[520px]"
            />

            {/* Hotspot Markers on Graphic */}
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
                  style={{ left: station.leftPercent, top: "28%" }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 transition-all flex items-center justify-center cursor-pointer ${
                    isActive
                      ? "bg-amber-400 border-white text-[#0A1C3A] scale-125 shadow-lg z-20"
                      : "bg-white/80 border-amber-500 text-slate-800 hover:scale-110 z-10"
                  }`}
                  aria-label={t("saefte.center.stationAria", "Station {n}: {name}", { n: station.id, name: t(`saefte.station.${station.id}.name`, station.name) })}
                >
                  <span className="text-xs font-black">{station.id}</span>
                </button>
              );
            })}

            {/* Active Station Banner Badge over bottom of image */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
              <span className="px-5 py-2 rounded-xl bg-white/95 text-[#0A1C3A] font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg border border-amber-300">
                {t(`saefte.station.${activeStation.id}.name`, activeStation.name)}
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
                  {t(`saefte.station.${st.id}.name`, st.name)}
                </button>
              );
            })}
          </div>

          {/* Active Station Detail Info Box */}
          <div className="p-5 sm:p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200/90 text-left space-y-2">
            <span className="text-emerald-800 font-extrabold text-xs uppercase tracking-wider block">
              {t(`saefte.station.${activeStation.id}.character`, activeStation.characterName)}
            </span>
            <h4 className="text-lg sm:text-xl font-black text-[#0A1C3A]">
              {t(`saefte.station.${activeStation.id}.name`, activeStation.name)}
            </h4>
            <p className="text-xs font-bold text-emerald-900">
              {t(`saefte.station.${activeStation.id}.role`, activeStation.role)}
            </p>
            <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed pt-1">
              {t(`saefte.station.${activeStation.id}.description`, activeStation.description)}
            </p>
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
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#0A1C3A] text-white font-extrabold text-xs uppercase tracking-wider shadow-md hover:bg-[#12284c] transition"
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
          {PREMIUM_JUICES.map((juice, idx) => {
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
                          alt={t("saefte.juiceAlt", "FONTES VITAE {name} {flavor} Dose", { name: juice.name, flavor: t(`saefte.juice.${juice.id}.flavor`, juice.flavor) })}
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
                          {t(`saefte.juice.${juice.id}.flavor`, juice.flavor)}
                        </span>
                        <span className="text-xs font-extrabold text-[#0A1C3A] bg-amber-100/90 border border-amber-300/80 px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                          {t(`saefte.juice.${juice.id}.badge`, juice.categoryBadge)}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight">
                        {juice.name} <span className="font-normal text-slate-700">– {t(`saefte.juice.${juice.id}.flavor`, juice.flavor)}</span>
                      </h3>
                      <p className={`text-xs sm:text-sm font-bold ${juice.colorTheme.accent} mt-0.5 italic`}>
                        {t(`saefte.juice.${juice.id}.tagline`, juice.tagline)}
                      </p>
                      
                      {/* Description */}
                      <div className="mt-3">
                        <p className={`text-slate-800 text-xs sm:text-sm font-medium leading-relaxed ${
                          !isDescExpanded ? "line-clamp-3 sm:line-clamp-none" : ""
                        }`}>
                          {t(`saefte.juice.${juice.id}.description`, juice.description)}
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
                        const Icon = hl.icon;
                        return (
                          <div
                            key={hIdx}
                            className="bg-white/90 backdrop-blur-sm p-3 rounded-xl border border-slate-200/80 shadow-xs flex items-start gap-2.5"
                          >
                            <div className={`p-1.5 rounded-lg ${juice.colorTheme.badgeBg} shrink-0`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-xs font-extrabold text-[#0A1C3A]">{t(`saefte.juice.${juice.id}.hl${hIdx}.title`, hl.title)}</p>
                              <p className="text-[11px] text-slate-700 leading-tight mt-0.5 font-medium">{t(`saefte.juice.${juice.id}.hl${hIdx}.desc`, hl.desc)}</p>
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

                    {/* Accordion Content (Zutaten & Nährwerte) */}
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
                            
                            {/* Zutaten */}
                            <div>
                              <h5 className="font-extrabold uppercase tracking-wider text-[#0A1C3A] mb-2 flex items-center gap-1.5 text-xs">
                                <Leaf className="w-4 h-4 text-emerald-600" />
                                {t("saefte.ingredients", "Zutaten")}
                              </h5>
                              <p className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 leading-relaxed text-slate-700 font-medium">
                                {t(`saefte.juice.${juice.id}.ingredients`, juice.ingredients)}
                              </p>
                              <p className="mt-2 text-[11px] text-slate-600 italic font-medium">
                                {t("saefte.ingredientsNote", "* Ohne künstliche Zusätze, ohne Aspartam, ohne Konservierungsstoffe.")}
                              </p>
                            </div>

                            {/* Nährwertangaben pro 100 ml */}
                            <div>
                              <h5 className="font-extrabold uppercase tracking-wider text-[#0A1C3A] mb-2 flex items-center gap-1.5 text-xs">
                                <Sparkles className="w-4 h-4 text-amber-500" />
                                {t("saefte.nutrition.title", "Nährwerte pro 100 ml")}
                              </h5>
                              <div className="bg-slate-50 rounded-xl border border-slate-200/80 overflow-hidden divide-y divide-slate-200/60">
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">{t("saefte.nutrition.energy", "Brennwert:")}</span>
                                  <span className="font-bold text-slate-900">{num(juice.nutrition.energy)}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">{t("saefte.nutrition.fat", "Fett:")}</span>
                                  <span className="font-bold text-slate-900">{num(juice.nutrition.fat)}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5 pl-5 text-[11px]">
                                  <span className="text-slate-500">{t("saefte.nutrition.fatSat", "davon gesättigte Fettsäuren:")}</span>
                                  <span className="font-semibold text-slate-800">{num(juice.nutrition.fatSat)}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">{t("saefte.nutrition.carbs", "Kohlenhydrate:")}</span>
                                  <span className="font-bold text-slate-900">{num(juice.nutrition.carbs)}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5 pl-5 text-[11px]">
                                  <span className="text-slate-500">{t("saefte.nutrition.sugar", "davon fruchteigener Zucker:")}</span>
                                  <span className="font-semibold text-slate-800">{num(juice.nutrition.sugar)}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">{t("saefte.nutrition.protein", "Eiweiß:")}</span>
                                  <span className="font-bold text-slate-900">{num(juice.nutrition.protein)}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">{t("saefte.nutrition.salt", "Salz:")}</span>
                                  <span className="font-bold text-slate-900">{num(juice.nutrition.salt)}</span>
                                </div>
                                {juice.nutrition.vitaminC && (
                                  <div className="flex justify-between px-3 py-1.5 bg-amber-50 text-amber-900">
                                    <span className="font-extrabold">{t("saefte.nutrition.vitaminC", "Vitamin C:")}</span>
                                    <span className="font-extrabold">{t(`saefte.juice.${juice.id}.vitaminC`, juice.nutrition.vitaminC)}</span>
                                  </div>
                                )}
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
