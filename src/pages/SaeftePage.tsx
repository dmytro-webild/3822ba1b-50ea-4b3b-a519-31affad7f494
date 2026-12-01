import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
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
  Building2,
  Utensils,
  Dumbbell,
  GraduationCap,
  PartyPopper,
  Shield,
  Recycle,
  X,
  Award,
  Zap,
  Flame,
  Heart,
  Mountain,
  Droplets,
  Trees,
  Citrus,
  Timer,
  Thermometer,
  Sprout,
  Layers,
  type LucideIcon,
  type LucideProps
} from "lucide-react";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

// ─── DATA DEFINITIONS ────────────────────────────────────────────────────────

interface JuiceBubbleItem {
  id: string;
  title: string;
  subtitle: string;
  popupContent: string;
  icon: LucideIcon;
  floatDuration: number;
}

const LEFT_JUICE_BUBBLES: JuiceBubbleItem[] = [
  {
    id: "natuerlicher-genuss",
    title: "Natürlicher Fruchtgenuss",
    subtitle: "Ausgewählte Früchte",
    popupContent:
      "Unsere Fruchtgetränke werden aus ausgewählten Früchten hergestellt. Je nach Sorte genießen Sie reinen Fruchtsaft oder eine erfrischende Kombination aus Fruchtsaft und natürlichem Quellwasser.",
    icon: Leaf,
    floatDuration: 3.8,
  },
  {
    id: "schonende-pressung",
    title: "Schonende Pressung",
    subtitle: "Direkt aus der Frucht",
    popupContent:
      "Durch schonende Pressverfahren wird der Saft direkt aus den Früchten gewonnen. Dabei steht der natürliche und unverfälschte Fruchtgeschmack im Mittelpunkt.",
    icon: Citrus,
    floatDuration: 4.4,
  },
  {
    id: "max-60-minuten",
    title: "Maximal 60 Minuten",
    subtitle: "Von Pressung bis Abfüllung",
    popupContent:
      "Zwischen der Pressung der Früchte und der Abfüllung vergehen maximal 60 Minuten. So bleiben Frische, Geschmack und wertvolle Inhaltsstoffe optimal erhalten.",
    icon: Timer,
    floatDuration: 4.0,
  },
];

const RIGHT_JUICE_BUBBLES: JuiceBubbleItem[] = [
  {
    id: "vegan",
    title: "Vegan",
    subtitle: "Rein pflanzlich",
    popupContent:
      "Unsere Direktsäfte und Fruchtgetränke sind 100 % vegan und frei von jeglichen tierischen Inhaltsstoffen oder Hilfsstoffen.",
    icon: Sprout,
    floatDuration: 3.6,
  },
  {
    id: "ohne-konservierungsstoffe",
    title: "Ohne Konservierungsstoffe",
    subtitle: "Schonend pasteurisiert",
    popupContent:
      "Wir verzichten komplett auf künstliche Konservierungsstoffe. Die Haltbarkeit wird durch schonende Pasteurisierung erzielt.",
    icon: ShieldCheck,
    floatDuration: 4.2,
  },
  {
    id: "bpani-beschichtung",
    title: "BPANI-Schutzbeschichtung",
    subtitle: "Ohne absichtlichen BPA-Zusatz",
    popupContent:
      "Modernste Innenbeschichtung (BPANI) ohne absichtlichen BPA-Zusatz schützt den Saft und garantiert unverfälschten Fruchtgeschmack.",
    icon: Layers,
    floatDuration: 4.6,
  },
];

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
    starColor: string;
    barColor: string;
  };
  image: string;
  canVolume: string;
  tasteProfile: {
    sweetness: number; // 1-5
    acidity: number; // 1-5
    bitterness: number; // 1-5
    intensity: number; // 1-5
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
    id: "blueberry",
    name: "Blueberry",
    flavor: "Heidelbeere",
    tagline: "Die Kraft der Beere",
    categoryBadge: "100 % Kaltgepresster Saft",
    description:
      "Aus ausgewählten Heidelbeeren durch schonende Kaltpressung gewonnen. Der 100-prozentige Direktsaft überzeugt durch seinen vollmundigen, fruchtig-herben Geschmack. Ohne Wasserzusatz, Farbstoffe, Aromen oder Konservierungsstoffe. Enthält ausschließlich von Natur aus vorkommenden Zucker. Ein authentischer Fruchtgenuss für alle, die besonderen Wert auf Natürlichkeit legen.",
    colorTheme: {
      bg: "bg-purple-900/10 hover:bg-purple-900/15",
      border: "border-purple-300/40",
      text: "text-purple-950",
      accent: "text-purple-700",
      buttonBg: "bg-purple-700 hover:bg-purple-800 text-white shadow-purple-900/20",
      badgeBg: "bg-purple-100 text-purple-900 border-purple-300",
      starColor: "text-purple-600",
      barColor: "bg-purple-600"
    },
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795134384024-101x5eut.png",
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 4,
      acidity: 2,
      bitterness: 2,
      intensity: 5
    },
    highlights: [
      { title: "100 % Kaltgepresst", desc: "Ohne Wasserzusatz schonend gekeltert", icon: Sparkles },
      { title: "Vollmundig & Herb", desc: "Fruchtig-herbes Beerenaroma", icon: Heart },
      { title: "Antioxidantien-Kraft", desc: "Naturgenuss aus Heidelbeeren", icon: Leaf }
    ],
    ingredients: "100 % kaltgepresster Heidelbeersaft. Ohne Wasserzusatz, ohne Zuckerzusatz.",
    nutrition: {
      energy: "198 kJ / 47 kcal",
      fat: "< 0,5 g",
      fatSat: "< 0,1 g",
      carbs: "11,2 g",
      sugar: "9,8 g",
      protein: "0,4 g",
      salt: "< 0,01 g",
      vitaminC: "12 mg (15% NRV)"
    }
  },
  {
    id: "raspberry",
    name: "Raspberry",
    flavor: "Himbeere",
    tagline: "Intensiv & Belebend",
    categoryBadge: "30 % Himbeersaft & 70 % Quellwasser",
    description:
      "Eine erfrischende Kombination aus 30 % natürlichem Himbeersaft und 70 % Quellwasser. Die feinperlige Kohlensäure unterstreicht das intensive Himbeeraroma und sorgt für einen angenehm spritzigen Genuss. Ohne Zuckerzusatz, künstliche Aromen, Farbstoffe oder Konservierungsstoffe. Besonders erfrischend, wenn es gekühlt serviert wird.",
    colorTheme: {
      bg: "bg-rose-900/10 hover:bg-rose-900/15",
      border: "border-rose-300/40",
      text: "text-rose-950",
      accent: "text-rose-700",
      buttonBg: "bg-[#D81B60] hover:bg-[#C2185B] text-white shadow-rose-900/20",
      badgeBg: "bg-rose-100 text-rose-900 border-rose-300",
      starColor: "text-rose-600",
      barColor: "bg-[#D81B60]"
    },
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795134073186-opauqy4r.png",
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 3,
      acidity: 4,
      bitterness: 1,
      intensity: 5
    },
    highlights: [
      { title: "30 % Natürlicher Himbeersaft", desc: "Aromatischer Fruchtgenuss", icon: Zap },
      { title: "70 % Quellwasser", desc: "Reines Wasser für leichte Frische", icon: ShieldCheck },
      { title: "Leicht Kohlensäurehaltig", desc: "Spritzig & erfrischend lecker", icon: Sparkles }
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
      vitaminC: "25 mg (31% NRV)"
    }
  },
  {
    id: "grape",
    name: "Grape",
    flavor: "Traube",
    tagline: "Der Klassiker",
    categoryBadge: "100 % Natürlicher Traubensaft",
    description:
      "Hergestellt aus 100 % natürlichem Traubensaft ausgewählter Trauben. Die dezente Kohlensäure verleiht dem Getränk einen lebendigen und erfrischenden Charakter. Die natürliche Süße stammt ausschließlich aus den Trauben. Ohne Wasserzusatz, zugesetzten Zucker, Aromen oder Konservierungsstoffe. Eine fruchtige, alkoholfreie Alternative für besondere Genussmomente.",
    colorTheme: {
      bg: "bg-emerald-900/10 hover:bg-emerald-900/15",
      border: "border-emerald-300/40",
      text: "text-emerald-950",
      accent: "text-emerald-700",
      buttonBg: "bg-emerald-700 hover:bg-emerald-800 text-white shadow-emerald-900/20",
      badgeBg: "bg-emerald-100 text-emerald-900 border-emerald-300",
      starColor: "text-emerald-600",
      barColor: "bg-emerald-600"
    },
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1794874862677-cd34mdsd.png",
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 5,
      acidity: 2,
      bitterness: 1,
      intensity: 4
    },
    highlights: [
      { title: "100 % Traubensaft", desc: "Aus besten Weintrauben", icon: Leaf },
      { title: "Ohne Wasserzusatz", desc: "Purer Fruchtgeschmack", icon: Heart },
      { title: "Feinperlige Kohlensäure", desc: "Prickelnde Erfrischung", icon: Award }
    ],
    ingredients: "100 % natürlicher Traubensaft, Kohlensäure. Ohne Wasserzusatz.",
    nutrition: {
      energy: "280 kJ / 66 kcal",
      fat: "< 0,5 g",
      fatSat: "< 0,1 g",
      carbs: "16,0 g",
      sugar: "15,5 g",
      protein: "0,3 g",
      salt: "< 0,01 g"
    }
  },
  {
    id: "tonic-ginger",
    name: "Botanical Tonic",
    flavor: "Kräuter & Frucht",
    tagline: "Exklusive Kräuterrezeptur",
    categoryBadge: "Kräuter- & Fruchtspezialität",
    description:
      "Ein außergewöhnliches alkoholfreies Tonic nach einer individuellen Rezeptur aus natürlichen Zutaten, Früchten und Kräutern. Die Kräuter werden vor der Verarbeitung in isländischem Gletscherwasser mazeriert, um ihre charakteristischen Aromen zu gewinnen. Abgerundet mit 4 % Apfelsaft und 4 % Limettensaft. Ideal pur auf Eis oder als Basis für kreative Mixgetränke.",
    colorTheme: {
      bg: "bg-amber-900/10 hover:bg-amber-900/15",
      border: "border-amber-300/40",
      text: "text-amber-950",
      accent: "text-amber-700",
      buttonBg: "bg-[#D97706] hover:bg-[#B45309] text-white shadow-amber-900/20",
      badgeBg: "bg-amber-100 text-amber-900 border-amber-300",
      starColor: "text-amber-600",
      barColor: "bg-[#D97706]"
    },
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795133989332-pq9c0ikc.png",
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 2,
      acidity: 3,
      bitterness: 4,
      intensity: 5
    },
    highlights: [
      { title: "Kräutermazeration", desc: "In isländischem Gletscherwasser", icon: Mountain },
      { title: "Je 4 % Apfel & Limette", desc: "Fruchtig balanciertes Aroma", icon: Sparkles },
      { title: "Pur oder als Mixer", desc: "Mit Chinin & Invertzuckersirup", icon: CheckCircle2 }
    ],
    ingredients: "Isländisches Gletscherwasser, Kräutermazerat, 4 % Apfelsaft, 4 % Limettensaft, Invertzuckersirup, Kohlensäure, Chinin.",
    nutrition: {
      energy: "160 kJ / 38 kcal",
      fat: "< 0,5 g",
      fatSat: "< 0,1 g",
      carbs: "8,8 g",
      sugar: "7,5 g",
      protein: "0,4 g",
      salt: "< 0,01 g"
    }
  },
  {
    id: "apple-ginger",
    name: "Apple & Ginger",
    flavor: "Apfel & Ingwer",
    tagline: "Fruchtig-Würziger Charakter",
    categoryBadge: "96 % Apfel & 4 % Ingwer",
    description:
      "96 % kaltgepresster Apfelsaft aus den eigenen Obstgärten des Herstellers vereinen sich mit 4 % natürlichem, kaltgepresstem Ingwersaft. Die angenehme Apfelsüße wird durch die charakteristische Schärfe des Ingwers ergänzt. Ohne Wasserzusatz, zugesetzten Zucker, künstliche Aromen oder Konservierungsstoffe. Ein außergewöhnliches Geschmackserlebnis mit einer unverwechselbaren würzigen Note.",
    colorTheme: {
      bg: "bg-orange-900/10 hover:bg-orange-900/15",
      border: "border-orange-300/40",
      text: "text-orange-950",
      accent: "text-orange-700",
      buttonBg: "bg-[#EA580C] hover:bg-[#C2410C] text-white shadow-orange-900/20",
      badgeBg: "bg-orange-100 text-orange-900 border-orange-300",
      starColor: "text-orange-600",
      barColor: "bg-[#EA580C]"
    },
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795134384023-6vwzgda1.png",
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 4,
      acidity: 2,
      bitterness: 3,
      intensity: 4
    },
    highlights: [
      { title: "96 % Apfelsaft", desc: "Kaltgepresst aus heimischen Äpfeln", icon: Flame },
      { title: "4 % Ingwersaft", desc: "Kaltgepresste, feurige Schärfe", icon: Leaf },
      { title: "Fruchtig-Würzig", desc: "Belebender Naturgenuss", icon: Heart }
    ],
    ingredients: "96 % kaltgepresster Apfelsaft, 4 % kaltgepresster Ingwersaft. Ohne Zuckerzusatz.",
    nutrition: {
      energy: "195 kJ / 46 kcal",
      fat: "< 0,5 g",
      fatSat: "< 0,1 g",
      carbs: "10,8 g",
      sugar: "9,9 g",
      protein: "0,2 g",
      salt: "< 0,01 g"
    }
  },
  {
    id: "apple-lime",
    name: "Apple & Lime",
    flavor: "Apfel & Limette",
    tagline: "Frisch & Spritzig",
    categoryBadge: "100 % Fruchtsaft (Kaltgepresst)",
    description:
      "Ausgewählte Äpfel aus den eigenen Obstgärten des Herstellers treffen auf natürlichen Limettensaft. Durch schonende Kaltpressung entsteht eine harmonische Verbindung aus fruchtiger Apfelsüße und erfrischender Zitrussäure. 100 % Fruchtsaft ohne Wasserzusatz, Farbstoffe oder Konservierungsstoffe. Ein ausgewogener Genuss mit lebendigem Fruchtcharakter.",
    colorTheme: {
      bg: "bg-lime-900/10 hover:bg-lime-900/15",
      border: "border-lime-300/40",
      text: "text-lime-950",
      accent: "text-lime-700",
      buttonBg: "bg-[#15803D] hover:bg-[#166534] text-white shadow-lime-900/20",
      badgeBg: "bg-lime-100 text-lime-900 border-lime-300",
      starColor: "text-lime-600",
      barColor: "bg-[#15803D]"
    },
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795134219308-nr3iwk4m.png",
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 3,
      acidity: 4,
      bitterness: 2,
      intensity: 4
    },
    highlights: [
      { title: "100 % Fruchtsaft", desc: "Schonend kaltgepresster Genuss", icon: Zap },
      { title: "Eigene Obstgärten", desc: "Äpfel aus eigenem Anbau des Herstellers", icon: ShieldCheck },
      { title: "Natürliche Limette", desc: "Spritzige Frische im Abgang", icon: Sparkles }
    ],
    ingredients: "100 % Fruchtsaft (kaltgepresster Apfelsaft aus eigenen Obstgärten des Herstellers, Limettensaft).",
    nutrition: {
      energy: "188 kJ / 45 kcal",
      fat: "< 0,5 g",
      fatSat: "< 0,1 g",
      carbs: "10,2 g",
      sugar: "9,4 g",
      protein: "0,2 g",
      salt: "< 0,01 g"
    }
  }
];

const FEATURES_10 = [
  { label: "100 % natürlich", sub: "Schonend gepresst", icon: Leaf },
  { label: "Vegan", sub: "Rein pflanzlich", icon: CheckCircle2 },
  { label: "Ohne Zuckerzusatz", sub: "Nur Fruchteigene Süße", icon: Sparkles },
  { label: "Ohne Aspartam", sub: "Keine Süßstoffe", icon: ShieldCheck },
  { label: "Ohne künstliche Süßstoffe", sub: "100% Unverfälscht", icon: Heart },
  { label: "Ohne Konservierungsstoffe", sub: "Frische durch Sterilabfüllung", icon: Shield },
  { label: "Ohne Stabilisatoren", sub: "Reine Natur", icon: Award },
  { label: "Ohne Emulgatoren", sub: "Keine Chemie", icon: Info },
  { label: "BPANI-Schutzbeschichtung", sub: "100% BPA-Frei", icon: LockIcon },
  { label: "Recycelbare Dose", sub: "Nachhaltiges Aluminium", icon: Recycle }
];

const PREMIUM_FEATURES_6 = [
  {
    title: "Isländisches Gletscherwasser",
    desc: "zur Mazeration der Kräuter beim Botanical Tonic.",
    icon: Mountain
  },
  {
    title: "Natürliches Quellwasser",
    desc: "70 % Quellwasser im Himbeergetränk.",
    icon: Droplets
  },
  {
    title: "Eigene Obstgärten",
    desc: "ausgewählte Äpfel aus dem Anbau des Herstellers.",
    icon: Trees
  },
  {
    title: "Schonende Kaltpressung",
    desc: "direkte Verarbeitung ausgewählter Früchte.",
    icon: Citrus
  },
  {
    title: "Maximal 60 Minuten",
    desc: "zwischen Pressung und Abfüllung.",
    icon: Timer
  },
  {
    title: "Modernes Abfüllverfahren",
    desc: "Kaltabfüllung und Tunnelpasteurisierung.",
    icon: Thermometer
  }
];

function LockIcon(props: LucideProps) {
  return <ShieldCheck {...props} />;
}

const USE_CASES = [
  {
    title: "Gastronomie & Hotellerie",
    desc: "Edler Begleiter im Restaurant, Frühstücksbuffet und exklusiven Barbereich.",
    icon: Utensils,
    color: "border-amber-300/50 text-[#0A1C3A]"
  },
  {
    title: "Büro & Unternehmen",
    desc: "Gesundes Getränkeangebot für Konferenzräume, Mitarbeiter & geschäftliche Gäste.",
    icon: Building2,
    color: "border-blue-300/50 text-[#0A1C3A]"
  },
  {
    title: "Sport & Fitness",
    desc: "Natürliche Energie & Erfrischung vor oder nach dem intensivem Workout.",
    icon: Dumbbell,
    color: "border-emerald-300/50 text-[#0A1C3A]"
  },
  {
    title: "Schulen & Bildung",
    desc: "Fruchtiger Naturgenuss ohne Rohrzuckerzusatz für Kinder und Jugendliche.",
    icon: GraduationCap,
    color: "border-purple-300/50 text-[#0A1C3A]"
  },
  {
    title: "Events & Veranstaltungen",
    desc: "Der stilvolle Hingucker auf Messen, Catering-Events & feierlichen Anlässen.",
    icon: PartyPopper,
    color: "border-rose-300/50 text-[#0A1C3A]"
  },
  {
    title: "Einzelhandel & Kioske",
    desc: "Attraktives Premium-Getränk im Kühlregal für qualitätsbewusste Konsumenten.",
    icon: ShoppingBag,
    color: "border-sky-300/50 text-[#0A1C3A]"
  }
];

interface KidCan {
  id: string;
  name: string;
  flavor: string;
  role: string;
  desc: string;
  productImage: string;
  characterImage: string;
  profileImage: string;
  color: string;
  badgeBg: string;
}

const KIDS_CANS: KidCan[] = [
  {
    id: "himbeerixa",
    name: "Himbeerixa",
    flavor: "Himbeere",
    role: "Die Sammlerin & Forscherin",
    desc: "Fruchtige Himbeere mit natürlicher Frische. Der Liebling kleiner Entdecker!",
    productImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684318-4vepg2dg.png",
    characterImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684318-4vepg2dg.png",
    profileImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684318-4vepg2dg.png",
    color: "border-rose-300/60 text-rose-950",
    badgeBg: "bg-[#D81B60] text-white"
  },
  {
    id: "heidelberix",
    name: "Heidelberix",
    flavor: "Heidelbeere",
    role: "Der Anführer",
    desc: "Köstlicher Heidelbeer-Direktsaft für mutige Abenteurer und schlaue Köpfe.",
    productImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684317-dmf43nz0.png",
    characterImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684317-dmf43nz0.png",
    profileImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684317-dmf43nz0.png",
    color: "border-purple-300/60 text-purple-950",
    badgeBg: "bg-purple-700 text-white"
  },
  {
    id: "apfelrix",
    name: "Apfelrix",
    flavor: "Apfel",
    role: "Der Kartograf",
    desc: "Knackig-süßer Apfelsaft aus heimischen Früchten – purer Naturgenuss.",
    productImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684313-6g29t9po.png",
    characterImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684313-6g29t9po.png",
    profileImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684313-6g29t9po.png",
    color: "border-orange-300/60 text-orange-950",
    badgeBg: "bg-[#EA580C] text-white"
  },
  {
    id: "ingwerix",
    name: "Ingwerix",
    flavor: "Apfel mit Ingwer",
    role: "Der Historiker",
    desc: "Milder Apfel mit mohniger Ingwernote – kinderfreundlich ausbalanciert.",
    productImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684315-h4ectgrf.png",
    characterImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684315-h4ectgrf.png",
    profileImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684315-h4ectgrf.png",
    color: "border-amber-300/60 text-amber-950",
    badgeBg: "bg-[#D97706] text-white"
  },
  {
    id: "limetix",
    name: "Limetix",
    flavor: "Apfel mit Limette",
    role: "Der Fruchtexperte",
    desc: "Spritzig-frischer Apfel-Limette-Mix für den ultimativen Erfrischungskick.",
    productImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684319-ney1jb8e.png",
    characterImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684319-ney1jb8e.png",
    profileImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684319-ney1jb8e.png",
    color: "border-lime-300/60 text-lime-950",
    badgeBg: "bg-[#15803D] text-white"
  }
];

interface CharacterProfile {
  id: string;
  name: string;
  role: string;
  tagline: string;
  summary: string;
  fullStory: string;
  favoriteFruit: string;
  productImage: string;
  characterImage: string;
  profileImage: string;
  colorTheme: string;
  bgGradient: string;
  btnBg: string;
}

const CHARACTERS: CharacterProfile[] = [
  {
    id: "himbeerixxa",
    name: "Himbeerixa",
    role: "Die Sammlerin & Forscherin",
    tagline: "Neugierig, mutig und immer auf der Suche nach den besten Himbeeren.",
    summary: "Himbeerixxa kennt jeden Winkel des magischen Fruchtwaldes. Mit ihrer Lupe spürt sie die saftigsten Himbeeren auf.",
    fullStory:
      "Himbeerixxa ist die schlaueste Forscherin im Fruchtwald. Wo immer seltene Beeren wachsen, findet sie den Weg! Mit ihrer magischen Lupe prüft sie die Sonne auf den Früchten und sorgt dafür, dass nur die frischesten Himbeeren geerntet werden. Ihr Motto: Natur pur ist das größte Abenteuer!",
    favoriteFruit: "Sonnengereifte Himbeeren",
    productImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684318-4vepg2dg.png",
    characterImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684318-4vepg2dg.png",
    profileImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684318-4vepg2dg.png",
    colorTheme: "border-rose-300/80 bg-rose-50/70 text-rose-950",
    bgGradient: "bg-gradient-to-b from-rose-100/90 via-rose-200/50 to-rose-300/40 border border-rose-300/60 shadow-inner",
    btnBg: "bg-[#D81B60] hover:bg-[#C2185B]"
  },
  {
    id: "heidelberix",
    name: "Heidelberix",
    role: "Der Anführer",
    tagline: "Clever, sportlich und ein echter Teamplayer mit großem Entdeckergeist.",
    summary: "Er leitet die Truppe der Frucht-Entdecker mit Mut und Weitsicht durch jedes noch so wilde Abenteuer.",
    fullStory:
      "Heidelberix liebt den Sport und die freie Natur. Als Anführer der Frucht-Entdecker hat er stets einen klaren Kopf und motiviert das ganze Team. Seine Lieblingsbeere, die blaue Heidelbeere, spendet ihm die nötige Energie für rasante Abenteuer in den Bergen.",
    favoriteFruit: "Wilde Wald-Heidelbeeren",
    productImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684317-dmf43nz0.png",
    characterImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684317-dmf43nz0.png",
    profileImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684317-dmf43nz0.png",
    colorTheme: "border-purple-300/80 bg-purple-50/70 text-purple-950",
    bgGradient: "bg-gradient-to-b from-purple-100/90 via-purple-200/50 to-purple-300/40 border border-purple-300/60 shadow-inner",
    btnBg: "bg-purple-700 hover:bg-purple-800"
  },
  {
    id: "apfelrix",
    name: "Apfelrix",
    role: "Der Kartograf",
    tagline: "Erkundet neue Orte, zeichnet Karten und liebt knackige Äpfel.",
    summary: "Mit Kompass und Pergament zeichnet Apfelrix die Pfade durch die geheimnisvollen Fruchtwelten.",
    fullStory:
      "Kein Weg ist Apfelrix zu weit. Als meisterhafter Kartograf zeichnet er genaue Landkarten für die Truppe. Ein knackiger roter Apfel ist seine liebste Stärkung auf langen Wanderungen über wogende Wiesen und Hügel.",
    favoriteFruit: "Knackige rote Äpfel",
    productImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684313-6g29t9po.png",
    characterImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684313-6g29t9po.png",
    profileImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684313-6g29t9po.png",
    colorTheme: "border-orange-300/80 bg-orange-50/70 text-orange-950",
    bgGradient: "bg-gradient-to-b from-orange-100/90 via-orange-200/50 to-orange-300/40 border border-orange-300/60 shadow-inner",
    btnBg: "bg-[#EA580C] hover:bg-[#C2410C]"
  },
  {
    id: "ingwerix",
    name: "Ingwerix",
    role: "Der Historiker",
    tagline: "Kennt spannende Geschichten und das Geheimnis des Ingwers.",
    summary: "Der weise Kopf der Gruppe liest in alten Schriften und weiß alles über die Kraft der Wurzeln.",
    fullStory:
      "Ingwerix trägt ein altes Buch voller Geschichten mit sich. Er weiß exakt, wie wertvoll die Ingwerwurzel seit Jahrtausenden für Wohlbefinden und Vitalität ist. Seine spannenden Erzählungen am Lagerfeuer begeistern alle Entdecker.",
    favoriteFruit: "Frische Ingwerwurzel & Apfel",
    productImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684315-h4ectgrf.png",
    characterImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684315-h4ectgrf.png",
    profileImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684315-h4ectgrf.png",
    colorTheme: "border-amber-300/80 bg-amber-50/70 text-amber-950",
    bgGradient: "bg-gradient-to-b from-amber-100/90 via-amber-200/50 to-amber-300/40 border border-amber-300/60 shadow-inner",
    btnBg: "bg-[#D97706] hover:bg-[#B45309]"
  },
  {
    id: "limetix",
    name: "Limetix",
    role: "Der Fruchtexperte",
    tagline: "Der Experte für besondere Früchte und frische Limetten.",
    summary: "Limetix zaubert mit feiner Limettennote die spritzigste Erfrischung in jede Entdeckertour.",
    fullStory:
      "Limetix ist der Gourmet unter den Entdeckern. Mit geschultem Geschmackssinn findet er die saftigsten grünen Limetten und kombiniert sie mit mildem Apfelsaft. Sein Ergebnis ist eine natürliche Erfrischung, die alle strahlen lässt!",
    favoriteFruit: "Sonnige grüne Limetten",
    productImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684319-ney1jb8e.png",
    characterImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684319-ney1jb8e.png",
    profileImage: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795664684319-ney1jb8e.png",
    colorTheme: "border-lime-300/80 bg-lime-50/70 text-lime-950",
    bgGradient: "bg-gradient-to-b from-lime-100/90 via-lime-200/50 to-lime-300/40 border border-lime-300/60 shadow-inner",
    btnBg: "bg-[#15803D] hover:bg-[#166534]"
  }
];

const SAFTE_SHOP_URL = "https://shop.fontes-vitae.com/collections/safte";

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────

export default function SaeftePage() {
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [expandedDescriptions, setExpandedDescriptions] = useState<Record<string, boolean>>({});
  const [activeCharacter, setActiveCharacter] = useState<CharacterProfile | null>(null);
  const [activeJuiceBubble, setActiveJuiceBubble] = useState<JuiceBubbleItem | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenAccordion((prev) => (prev === id ? null : id));
  };

  const toggleDescription = (id: string) => {
    setExpandedDescriptions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderJuiceBubbleButton = (bubble: JuiceBubbleItem, alignment: "left" | "right") => {
    const IconComponent = bubble.icon;
    return (
      <motion.button
        key={bubble.id}
        type="button"
        onClick={() => setActiveJuiceBubble(bubble)}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: [0, -4, 0],
        }}
        transition={{
          opacity: { duration: 0.5, delay: 0.3 },
          scale: { duration: 0.5, delay: 0.3 },
          y: {
            duration: bubble.floatDuration,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          },
        }}
        className={cn(
          "relative backdrop-blur-md bg-white/95 border border-amber-300/80 shadow-lg rounded-xl sm:rounded-2xl p-1.5 xs:p-2 sm:p-3 lg:p-4 text-[#0A1C3A] hover:bg-white hover:border-amber-500 hover:scale-105 transition-all duration-300 cursor-pointer flex items-center gap-1.5 xs:gap-2 sm:gap-3 lg:gap-4 w-full max-w-[105px] min-[360px]:max-w-[120px] xs:max-w-[150px] sm:max-w-[220px] md:max-w-[280px] lg:max-w-[320px] group",
          alignment === "left" ? "text-right flex-row-reverse self-end" : "text-left flex-row self-start"
        )}
      >
        <div className="w-5 h-5 xs:w-6 xs:h-6 sm:w-9 sm:h-9 lg:w-11 lg:h-11 rounded-full bg-amber-500/15 text-amber-800 group-hover:bg-[#0A1C3A] group-hover:text-amber-300 flex items-center justify-center shrink-0 transition-colors shadow-xs">
          <IconComponent className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4.5 sm:h-4.5 lg:w-5.5 lg:h-5.5" />
        </div>
        <div className="flex flex-col min-w-0 flex-1 overflow-hidden">
          <span
            className={cn(
              "font-extrabold text-[8px] min-[360px]:text-[9px] xs:text-[10.5px] sm:text-xs lg:text-sm uppercase tracking-tight text-[#0A1C3A] leading-[1.15] whitespace-normal break-words",
              alignment === "left" ? "text-right" : "text-left"
            )}
          >
            {bubble.title}
          </span>
          <span
            className={cn(
              "text-[7px] min-[360px]:text-[7.5px] xs:text-[8.5px] sm:text-[10px] lg:text-xs text-amber-950/70 font-semibold group-hover:text-[#0A1C3A] transition-colors leading-[1.15] mt-0.5 whitespace-normal break-words",
              alignment === "left" ? "text-right" : "text-left"
            )}
          >
            {bubble.subtitle}
          </span>
        </div>
        {/* Visible Info (i) Icon top corner */}
        <div
          className={cn(
            "absolute -top-1 flex items-center justify-center w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 rounded-full bg-amber-500/20 text-amber-800 border border-amber-400/50 group-hover:bg-amber-500 group-hover:text-white group-hover:border-amber-500 transition-all shadow-xs",
            alignment === "left" ? "-left-1 xs:-left-1.5 sm:-left-2" : "-right-1 xs:-right-1.5 sm:-right-2"
          )}
        >
          <Info className="w-2 h-2 xs:w-2.5 xs:h-2.5 sm:w-3 sm:h-3 lg:w-3.5 lg:h-3.5 stroke-[2.5]" />
        </div>
      </motion.button>
    );
  };

  return (
    <div className="min-h-screen text-slate-900 font-sans pb-20 relative isolate">
      
      {/* Dedicated Warm Natural Background Image for Säfte Page */}
      <div
        className="fixed inset-0 pointer-events-none -z-10 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{
          backgroundImage: `url("https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795661668977-alc320uj.png")`
        }}
        aria-hidden="true"
      />
      
      {/* ─── 1. HERO BANNER SECTION ─────────────────────────────────────────── */}
      <section className="relative pt-28 sm:pt-32 pb-10 sm:pb-14 overflow-hidden">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          
          {/* Header Tagline & Brand Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 text-[#0A1C3A] border border-amber-500/30 text-xs sm:text-sm font-extrabold tracking-wide uppercase mb-4 backdrop-blur-md shadow-xs"
          >
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>FONTES VITAE® Premium Direktsäfte</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0A1C3A] tracking-tight uppercase"
          >
            PREMIUM FRUCHTGENUSS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-3 text-lg sm:text-xl text-amber-950 font-semibold max-w-2xl mx-auto italic"
          >
            „Von der Natur inspiriert. Mit Leidenschaft verfeinert.“
          </motion.p>

          {/* Interactive Product Showcase with 3 Cans & 6 Floating Info Bubbles */}
          <div className="relative z-10 max-w-6xl mx-auto px-1 sm:px-4 w-full flex flex-col items-center gap-4 mt-6 sm:mt-8">
            <div className="relative w-full max-w-5xl flex items-center justify-center py-2 sm:py-4 min-h-[300px] xs:min-h-[340px] sm:min-h-[460px] md:min-h-[520px]">
              
              {/* Dashed Connecting Lines SVG Overlay */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
                aria-hidden="true"
              >
                {/* Left Connecting Lines */}
                <line x1="26%" y1="18%" x2="43%" y2="28%" stroke="#D97706" strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="4 4" />
                <circle cx="43%" cy="28%" r="3.5" fill="#D97706" fillOpacity="0.7" />

                <line x1="26%" y1="50%" x2="42%" y2="50%" stroke="#D97706" strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="4 4" />
                <circle cx="42%" cy="50%" r="3.5" fill="#D97706" fillOpacity="0.7" />

                <line x1="26%" y1="82%" x2="43%" y2="72%" stroke="#D97706" strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="4 4" />
                <circle cx="43%" cy="72%" r="3.5" fill="#D97706" fillOpacity="0.7" />

                {/* Right Connecting Lines */}
                <line x1="74%" y1="18%" x2="57%" y2="28%" stroke="#D97706" strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="4 4" />
                <circle cx="57%" cy="28%" r="3.5" fill="#D97706" fillOpacity="0.7" />

                <line x1="74%" y1="50%" x2="58%" y2="50%" stroke="#D97706" strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="4 4" />
                <circle cx="58%" cy="50%" r="3.5" fill="#D97706" fillOpacity="0.7" />

                <line x1="74%" y1="82%" x2="57%" y2="72%" stroke="#D97706" strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="4 4" />
                <circle cx="57%" cy="72%" r="3.5" fill="#D97706" fillOpacity="0.7" />
              </svg>

              {/* Symmetrical 3-Column Layout: Left Bubbles | Product Cans Center | Right Bubbles */}
              <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1 xs:gap-2 sm:gap-6 lg:gap-12 w-full max-w-5xl mx-auto z-10 px-0.5 sm:px-2">
                {/* 3 Left Bubbles */}
                <div className="flex flex-col justify-between items-end gap-2.5 xs:gap-3.5 sm:gap-6 lg:gap-8 h-full py-1 sm:py-2">
                  {LEFT_JUICE_BUBBLES.map((bubble) => renderJuiceBubbleButton(bubble, "left"))}
                </div>

                {/* Product Cans Center (Blueberry hinten links, Raspberry mittig, Grape hinten rechts) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="relative z-10 flex items-center justify-center px-1 sm:px-2 shrink-0"
                >
                  <img
                    src="https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1796139880310-b9wf8z2x.png"
                    alt="FONTES VITAE Premium Säfte 3 Dosen - Blueberry, Raspberry, Grape"
                    className="w-auto h-[190px] xs:h-[230px] sm:h-[340px] md:h-[440px] lg:h-[500px] max-w-full object-contain filter drop-shadow-2xl"
                  />
                </motion.div>

                {/* 3 Right Bubbles */}
                <div className="flex flex-col justify-between items-start gap-2.5 xs:gap-3.5 sm:gap-6 lg:gap-8 h-full py-1 sm:py-2">
                  {RIGHT_JUICE_BUBBLES.map((bubble) => renderJuiceBubbleButton(bubble, "right"))}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Jump & Shop Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#saefte-detail"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-amber-500/25 transition transform active:scale-95"
            >
              <span>Unsere Säfte entdecken</span>
              <ChevronDown className="w-4 h-4" />
            </a>
            <a
              href={SAFTE_SHOP_URL}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0A1C3A] hover:bg-[#061226] text-amber-300 font-bold text-sm uppercase tracking-wider border border-amber-400/40 shadow-lg transition transform active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 text-amber-300" />
              <span>Direkt zum Shop</span>
            </a>
          </motion.div>

        </div>
      </section>

      {/* ─── 2. SECHS PREMIUM-SÄFTE IM DETAIL ───────────────────────────────── */}
      <section id="saefte-detail" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 text-amber-950 border border-amber-400/30 text-xs font-bold uppercase tracking-wider mb-2 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            Sortiments-Übersicht
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A1C3A] tracking-tight">
            Unsere Premium-Säfte im Detail
          </h2>
          <p className="text-slate-800 text-sm sm:text-base font-medium mt-2">
            Entdecke unsere sechs Premium-Säfte – natürlich, fruchtig und voller erstklassigem Geschmack.
          </p>
        </div>

        {/* HERKUNFT & QUALITÄT KOMPAKT-BLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/85 backdrop-blur-md border border-amber-300/80 shadow-lg"
        >
          <div className="flex items-center gap-2.5 mb-4 border-b border-amber-200/80 pb-3">
            <Award className="w-5 h-5 text-amber-600 shrink-0" />
            <h3 className="text-lg sm:text-xl font-black text-[#0A1C3A] tracking-tight uppercase">
              Herkunft & Qualitätsversprechen
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 shadow-2xs">
              <Trees className="w-5 h-5 text-amber-700 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                Ausgewählte Äpfel aus eigenen Obstgärten des Herstellers
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 shadow-2xs">
              <Leaf className="w-5 h-5 text-emerald-700 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                Rückverfolgbare Herkunft der Zitrusfrüchte und des Ingwers
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 shadow-2xs">
              <Citrus className="w-5 h-5 text-amber-600 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                Schonende Kaltpressung aller Zutaten
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 shadow-2xs">
              <Timer className="w-5 h-5 text-orange-600 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                Maximal 60 Minuten zwischen Pressung und Abfüllung
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 shadow-2xs">
              <Thermometer className="w-5 h-5 text-blue-600 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                Kaltabfüllung und schonende Tunnelpasteurisierung
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 shadow-2xs">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                Zertifizierte HACCP-Qualitätsstandards
              </span>
            </div>
          </div>
        </motion.div>

        {/* List of 6 Juices */}
        <div className="space-y-8">
          {PREMIUM_JUICES.map((juice, idx) => {
            const isAccordionOpen = openAccordion === juice.id;
            const isDescExpanded = !!expandedDescriptions[juice.id];

            return (
              <motion.div
                key={juice.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`rounded-2xl sm:rounded-3xl border ${juice.colorTheme.border} ${juice.colorTheme.bg} bg-white/75 backdrop-blur-md p-5 sm:p-8 transition-all duration-300 shadow-lg hover:shadow-xl relative overflow-hidden`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Column: Can Presentation (Single View) */}
                  <div className="lg:col-span-4 flex flex-col items-center justify-center relative">
                    <div className="relative group">
                      {/* Glow backdrop */}
                      <div className="absolute inset-0 bg-white/70 blur-2xl rounded-full scale-110 pointer-events-none" />
                      
                      {/* Can Image (Single View) */}
                      <div className="relative flex items-center justify-center py-2">
                        <Media
                          src={juice.image}
                          alt={`FONTES VITAE ${juice.name} ${juice.flavor} Dose`}
                          className="h-64 sm:h-72 w-auto object-contain filter drop-shadow-xl transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    {/* Can Volume Badge */}
                    <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-300 text-xs font-extrabold text-[#0A1C3A] shadow-xs">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>Füllmenge: {juice.canVolume}</span>
                    </div>
                  </div>

                  {/* Right Column: Details & Taste Profile */}
                  <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
                    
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
                      
                      {/* Description with Mobile Expandable Toggle */}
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
                              <span>Weniger anzeigen</span>
                              <ChevronUp className="w-3.5 h-3.5" />
                            </>
                          ) : (
                            <>
                              <span>Mehr anzeigen</span>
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
                        Geschmacksprofil
                      </h4>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        
                        {/* Süße */}
                        <div>
                          <div className="flex justify-between text-[11px] font-bold text-slate-800 mb-1">
                            <span>Süße</span>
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
                            <span>Säure</span>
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
                            <span>Herbheit</span>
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
                            <span>Intensität</span>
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

                    {/* Action Bar (Füllmenge, Zutaten/Nährwerte Toggle & Shop CTA) */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-300/60">
                      
                      <div className="flex items-center gap-2 text-xs font-extrabold text-[#0A1C3A] bg-white/80 px-3 py-1.5 rounded-lg border border-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Füllmenge: {juice.canVolume}</span>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 ml-auto">
                        <button
                          type="button"
                          onClick={() => toggleAccordion(juice.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/90 text-slate-900 text-xs font-bold border border-slate-300 hover:bg-white transition shadow-2xs"
                        >
                          <Info className="w-3.5 h-3.5 text-slate-600" />
                          <span>Zutaten & Nährwerte</span>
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
                          <span>Zum Shop</span>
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
                                Zutaten
                              </h5>
                              <p className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 leading-relaxed text-slate-700 font-medium">
                                {juice.ingredients}
                              </p>
                              <p className="mt-2 text-[11px] text-slate-600 italic font-medium">
                                * Ohne künstliche Zusätze, ohne Aspartam, ohne Konservierungsstoffe.
                              </p>
                            </div>

                            {/* Nährwertangaben pro 100 ml */}
                            <div>
                              <h5 className="font-extrabold uppercase tracking-wider text-[#0A1C3A] mb-2 flex items-center gap-1.5 text-xs">
                                <Sparkles className="w-4 h-4 text-amber-500" />
                                Nährwerte pro 100 ml
                              </h5>
                              <div className="bg-slate-50 rounded-xl border border-slate-200/80 overflow-hidden divide-y divide-slate-200/60">
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">Brennwert:</span>
                                  <span className="font-bold text-slate-900">{juice.nutrition.energy}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">Fett:</span>
                                  <span className="font-bold text-slate-900">{juice.nutrition.fat}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5 pl-5 text-[11px]">
                                  <span className="text-slate-500">davon gesättigte Fettsäuren:</span>
                                  <span className="font-semibold text-slate-800">{juice.nutrition.fatSat}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">Kohlenhydrate:</span>
                                  <span className="font-bold text-slate-900">{juice.nutrition.carbs}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5 pl-5 text-[11px]">
                                  <span className="text-slate-500">davon fruchteigener Zucker:</span>
                                  <span className="font-semibold text-slate-800">{juice.nutrition.sugar}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">Eiweiß:</span>
                                  <span className="font-bold text-slate-900">{juice.nutrition.protein}</span>
                                </div>
                                <div className="flex justify-between px-3 py-1.5">
                                  <span className="font-semibold text-slate-600">Salz:</span>
                                  <span className="font-bold text-slate-900">{juice.nutrition.salt}</span>
                                </div>
                                {juice.nutrition.vitaminC && (
                                  <div className="flex justify-between px-3 py-1.5 bg-amber-50 text-amber-900">
                                    <span className="font-extrabold">Vitamin C:</span>
                                    <span className="font-extrabold">{juice.nutrition.vitaminC}</span>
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

      {/* ─── 3. BESONDERHEITEN UNSERER SÄFTE (PREMIUM KACHELN + 10 ICON-GRID) ─── */}
      <section className="py-12 sm:py-16 bg-white/60 backdrop-blur-md border-y border-amber-300/40 my-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="px-3.5 py-1 rounded-full bg-[#0A1C3A] text-amber-300 text-xs font-extrabold uppercase tracking-wider inline-block mb-2 shadow-xs">
              Warum unsere Säfte so besonders sind?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A1C3A] tracking-tight">
              100 % Natur & Höchste Qualitätsstandards
            </h2>
            <p className="text-slate-800 font-medium text-sm sm:text-base mt-2">
              Unverfälschter Fruchtgenuss in einer nachhaltigen Premium-Verpackung.
            </p>
          </div>

          {/* 6 Premium-Kacheln: Premium beginnt beim Ursprung */}
          <div className="mb-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0A1C3A] text-center mb-6 tracking-tight">
              Premium beginnt beim Ursprung
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {PREMIUM_FEATURES_6.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="bg-amber-50/70 hover:bg-amber-50 backdrop-blur-sm rounded-2xl p-5 border border-amber-300/80 shadow-sm hover:shadow-md transition text-left flex items-start space-x-4 group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-amber-400/20 text-[#0A1C3A] flex items-center justify-center shrink-0 group-hover:bg-[#0A1C3A] group-hover:text-amber-300 transition duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-base font-extrabold text-[#0A1C3A] leading-tight">
                        {feat.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#0A1C3A]/85 font-medium mt-1 leading-snug">
                        {feat.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {FEATURES_10.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="bg-white/85 hover:bg-white backdrop-blur-sm rounded-2xl p-4 border border-amber-300/60 shadow-sm hover:shadow-md transition text-center flex flex-col items-center justify-center group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-[#0A1C3A] flex items-center justify-center mb-3 group-hover:bg-[#0A1C3A] group-hover:text-amber-300 transition duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-[#0A1C3A] leading-tight">
                    {feat.label}
                  </h4>
                  <p className="text-[11px] text-slate-700 font-medium mt-1">{feat.sub}</p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ─── 4. EINSATZBEREICHE & ANWENDUNGSGEBIETE ─────────────────────────── */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="px-3.5 py-1 rounded-full bg-emerald-600/15 text-emerald-950 border border-emerald-500/30 text-xs font-extrabold uppercase tracking-wider inline-block mb-2 backdrop-blur-md">
            Vielseitige Einsatzbereiche
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A1C3A] tracking-tight">
            Perfekt für jeden Anlass & jedes Umfeld
          </h2>
          <p className="text-slate-800 font-medium text-sm sm:text-base mt-2">
            Unsere Säfte sind die ideale, natürliche Erfrischung – perfekt für viele Gelegenheiten:
          </p>
        </div>

        {/* Desktop Grid (3 columns) / Mobile Horizontal Swipe Carousel without visible scrollbar */}
        <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-4 md:grid md:grid-cols-3 md:overflow-visible">
          {USE_CASES.map((uc, idx) => {
            const Icon = uc.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`min-w-[82vw] sm:min-w-[280px] md:min-w-0 snap-center shrink-0 rounded-2xl bg-white/80 backdrop-blur-md border ${uc.color} p-6 shadow-md hover:shadow-lg transition flex flex-col justify-between`}
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white text-[#0A1C3A] flex items-center justify-center mb-4 shadow-sm border border-slate-200/60">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0A1C3A] mb-2">
                    {uc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                    {uc.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-300/60 flex items-center justify-between text-xs font-extrabold text-[#0A1C3A]">
                  <span>Premium Partner</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </section>

      {/* ─── 5. DIE FRUCHT-ENTDECKER (GROSSFLÄCHIGES BANNER) ────────────────── */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden border-2 border-amber-400/80 shadow-2xl group bg-white/40 backdrop-blur-md"
        >
          <Media
            src="https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795660656826-jcetsu9g.png"
            alt="Die Frucht-Entdecker Originalbanner"
            className="w-full h-auto object-cover max-h-[550px] transition-transform duration-700 group-hover:scale-[1.01]"
          />
        </motion.div>
      </section>

      {/* ─── 6. UNSERE KINDERSERIE ─────────────────────────────────────────── */}
      <section className="py-12 sm:py-16 bg-white/60 backdrop-blur-md border-t border-amber-300/40 my-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="px-3.5 py-1.5 rounded-full bg-orange-600 text-white text-xs font-extrabold uppercase tracking-wider inline-block mb-3 shadow-xs">
              Demnächst Erhältlich
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0A1C3A] tracking-tight">
              Unsere Kinderserie – Die Frucht-Entdecker®
            </h2>
            <p className="text-slate-800 font-medium text-sm sm:text-base mt-2">
              Spannend, lehrreich und natürlich fruchtig! Speziell entwickelte Rezepturen in 5 tollen Geschmacksrichtungen.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {KIDS_CANS.map((can, idx) => (
              <motion.div
                key={can.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`rounded-2xl border ${can.color} bg-white/90 backdrop-blur-md p-4 flex flex-col items-center text-center justify-between shadow-md hover:shadow-xl transition group overflow-hidden`}
              >
                <div className="w-full flex flex-col items-center">
                  
                  {/* Status Badge */}
                  <span className={`px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider mb-2 shadow-xs ${can.badgeBg}`}>
                    Demnächst
                  </span>

                  {/* Significantly enlarged Can Presentation without unnecessary white space */}
                  <div className="w-full h-64 sm:h-72 lg:h-80 flex items-center justify-center p-1 my-1 relative overflow-hidden">
                    <Media
                      src={can.productImage}
                      alt={`Kinderserie ${can.name} Dose`}
                      className="h-full w-auto max-w-full object-contain filter drop-shadow-xl group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <h3 className="text-lg sm:text-xl font-black text-[#0A1C3A] mt-1">
                    {can.name}
                  </h3>
                  <p className="text-xs font-extrabold text-amber-900 mt-0.5">
                    {can.flavor}
                  </p>
                  <p className="text-[11px] font-semibold text-slate-600 italic mt-0.5">
                    {can.role}
                  </p>

                  <p className="text-xs text-slate-800 font-medium mt-2 leading-relaxed">
                    {can.desc}
                  </p>
                </div>

                <div className="w-full mt-3 pt-2.5 border-t border-slate-300/70 flex flex-col gap-1 text-[11px]">
                  <div className="flex items-center justify-center gap-1 font-bold text-slate-800">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Füllmenge: 250 ml</span>
                  </div>
                  <div className="flex items-center justify-center gap-1 text-slate-800 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Ohne Zuckerzusatz</span>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ─── 7. WER SIND DIE FRUCHT-ENTDECKER? (FIGUREN-PROFILE) ───────────── */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="px-3.5 py-1.5 rounded-full bg-[#0A1C3A] text-amber-300 text-xs font-extrabold uppercase tracking-wider inline-block mb-3 shadow-xs">
            Charaktere & Geschichten
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0A1C3A] tracking-tight">
            Die Figuren der Frucht-Entdecker® – Ihre Profile
          </h2>
          <p className="text-slate-800 font-medium text-sm sm:text-base mt-2">
            Lerne die fünf mutigen Helden kennen! Klicke auf ein Profil, um mehr über ihre Abenteuer zu erfahren.
          </p>
        </div>

        {/* 5 Character Cards with Large Full-Figure Display & Color-Coordinated Background */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {CHARACTERS.map((char, idx) => (
            <motion.div
              key={char.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className={`rounded-2xl border ${char.colorTheme} backdrop-blur-md p-4 flex flex-col items-center text-center justify-between shadow-md hover:shadow-xl transition group overflow-hidden`}
            >
              <div className="w-full flex flex-col items-center">
                
                {/* Full-Figure Character Motif with Color-Coordinated Background Frame */}
                <div className={`w-full h-64 sm:h-72 rounded-xl overflow-hidden flex items-center justify-center p-3 mb-3 relative group-hover:scale-[1.02] transition duration-300 ${char.bgGradient}`}>
                  <Media
                    src={char.characterImage}
                    alt={char.name}
                    className="h-full w-auto max-w-full object-contain filter drop-shadow-xl"
                  />
                </div>

                <h3 className="text-xl font-black text-[#0A1C3A]">
                  {char.name}
                </h3>
                <p className="text-xs font-extrabold text-amber-800 mt-0.5">
                  {char.role}
                </p>

                <p className="text-xs text-slate-800 font-medium mt-2 leading-relaxed">
                  {char.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveCharacter(char)}
                className={`mt-4 w-full py-2.5 px-3 rounded-xl text-white font-extrabold text-xs uppercase tracking-wider shadow-md transition transform active:scale-95 flex items-center justify-center gap-1.5 ${char.btnBg}`}
              >
                <span>Zum Profil</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

            </motion.div>
          ))}
        </div>

      </section>

      {/* ─── CHARACTER PROFILE MODAL ────────────────────────────────────────── */}
      <AnimatePresence>
        {activeCharacter && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1C3A]/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-200 text-slate-900"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveCharacter(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition z-10"
                aria-label="Schließen"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col items-center text-center">
                {/* Large Full-Figure Display with Color-Coordinated Background in Modal */}
                <div className={`w-full h-64 sm:h-72 rounded-2xl p-4 flex items-center justify-center overflow-hidden mb-4 ${activeCharacter.bgGradient}`}>
                  <Media
                    src={activeCharacter.profileImage}
                    alt={activeCharacter.name}
                    className="h-full w-auto max-w-full object-contain filter drop-shadow-2xl"
                  />
                </div>

                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-1">
                  {activeCharacter.role}
                </span>

                <h3 className="text-2xl sm:text-3xl font-black text-[#0A1C3A]">
                  {activeCharacter.name}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-amber-800 italic mt-1">
                  „{activeCharacter.tagline}“
                </p>

                <div className="my-4 p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-left text-xs sm:text-sm text-slate-800 leading-relaxed">
                  <p className="font-bold text-amber-900 mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    Die Geschichte von {activeCharacter.name}:
                  </p>
                  <p className="mt-1 text-slate-700 font-medium">{activeCharacter.fullStory}</p>
                  
                  <div className="mt-3 pt-3 border-t border-amber-200/60 flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span>Lieblingsfrucht:</span>
                    <span className="font-bold text-amber-900">{activeCharacter.favoriteFruit}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCharacter(null)}
                  className="w-full py-3 rounded-xl bg-[#0A1C3A] hover:bg-[#061226] text-white font-extrabold text-xs uppercase tracking-wider transition"
                >
                  Profil Schließen
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─── JUICE INFO BUBBLE MODAL ────────────────────────────────────────── */}
      <AnimatePresence>
        {activeJuiceBubble && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1C3A]/60 backdrop-blur-md animate-in fade-in duration-200"
            onClick={() => setActiveJuiceBubble(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-white/95 backdrop-blur-md rounded-2xl p-6 sm:p-7 shadow-2xl border border-amber-300 text-[#0A1C3A]"
            >
              <button
                type="button"
                onClick={() => setActiveJuiceBubble(null)}
                className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-[#0A1C3A] hover:bg-slate-100 transition cursor-pointer"
                aria-label="Schließen"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-md shrink-0">
                  <activeJuiceBubble.icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-800 block">
                    FONTES VITAE Qualitätsversprechen
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#0A1C3A] uppercase tracking-tight">
                    {activeJuiceBubble.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base font-semibold text-slate-700 leading-relaxed pt-4 border-t border-slate-200">
                {activeJuiceBubble.popupContent}
              </p>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveJuiceBubble(null)}
                  className="bg-[#0A1C3A] hover:bg-[#12284c] text-amber-300 text-xs font-extrabold uppercase tracking-wider px-6 py-3 rounded-xl shadow-md transition cursor-pointer"
                >
                  Schließen
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
