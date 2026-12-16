export interface BeverageNutrition {
  energy: string;
  fat: string;
  fatSat: string;
  carbs: string;
  sugar: string;
  fiber: string;
  protein: string;
  salt: string;
}

export interface TasteProfile {
  sweetness: number; // 0-5
  acidity: number;   // 0-5
  bitterness: number;// 0-5
  intensity: number; // 0-5
}

export interface HighlightItem {
  title: string;
  desc: string;
}

export interface BeverageProduct {
  id: string;
  name: string;
  flavor: string;
  tagline: string;
  categoryBadge: string;
  description: string;
  ingredients: string;
  storageInfo: string;
  allergenInfo: string;
  showWithoutSugarBadge: boolean;
  canVolume: string; // "250 ml"
  tasteProfile: TasteProfile;
  nutrition: BeverageNutrition;
  image: string;
  colorTheme: {
    bg: string;
    border: string;
    text: string;
    accent: string;
    buttonBg: string;
    badgeBg: string;
    barColor: string;
  };
  highlights: HighlightItem[];
}

const STORAGE_KEY_BEVERAGES = "fv_beverage_products_v1";
export const BEVERAGE_UPDATED_EVENT = "fv_beverages_updated";

export const INITIAL_BEVERAGES: BeverageProduct[] = [
  {
    id: "apple-ginger",
    name: "Apingerix",
    flavor: "Apfel & Ingwer",
    tagline: "Fruchtig-Würziger Charakter",
    categoryBadge: "96 % Apfel & 4 % Ingwer",
    description: "Kaltgepresster Direktsaft aus Äpfeln und Ingwer.",
    ingredients: "96 % Apfelsaft, 4 % Ingwersaft. Kaltgepresst und pasteurisiert.",
    storageInfo: "Kühl und dunkel lagern. Nach dem Öffnen gekühlt innerhalb von 3 Tagen verbrauchen.",
    allergenInfo: "Keine deklarationspflichtigen Allergene enthalten.",
    showWithoutSugarBadge: true,
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 4,
      acidity: 2,
      bitterness: 3,
      intensity: 4,
    },
    nutrition: {
      energy: "170 kJ / 40 kcal",
      fat: "<0,1 g",
      fatSat: "<0,1 g",
      carbs: "10,2 g",
      sugar: "9,6 g",
      fiber: "<0,5 g",
      protein: "0,3 g",
      salt: "<0,1 g",
    },
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795134384023-6vwzgda1.png",
    colorTheme: {
      bg: "bg-amber-900/10 hover:bg-amber-900/15",
      border: "border-amber-300/50",
      text: "text-amber-950",
      accent: "text-amber-700",
      buttonBg: "bg-[#EA580C] hover:bg-[#C2410C] text-white shadow-amber-900/20",
      badgeBg: "bg-amber-100 text-amber-900 border-amber-300",
      barColor: "bg-[#EA580C]",
    },
    highlights: [
      { title: "Kaltgepresst", desc: "96 % Apfel & 4 % Ingwer" },
      { title: "Naturrein", desc: "Schonend pasteurisiert" },
      { title: "Charakter", desc: "Fruchtig-Würzige Schärfe" },
    ],
  },
  {
    id: "apple-lime",
    name: "Limetix",
    flavor: "Apfel & Limette",
    tagline: "Frisch & Spritzig",
    categoryBadge: "96 % Apfel & 4 % Limette",
    description: "Kaltgepresster Direktsaft aus Äpfeln und Limetten.",
    ingredients: "96 % Apfelsaft, 4 % Limettensaft. Kaltgepresst und pasteurisiert.",
    storageInfo: "Kühl und dunkel lagern. Nach dem Öffnen gekühlt innerhalb von 3 Tagen verbrauchen.",
    allergenInfo: "Keine deklarationspflichtigen Allergene enthalten.",
    showWithoutSugarBadge: true,
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 3,
      acidity: 4,
      bitterness: 2,
      intensity: 4,
    },
    nutrition: {
      energy: "170 kJ / 40 kcal",
      fat: "<0,1 g",
      fatSat: "<0,1 g",
      carbs: "10,2 g",
      sugar: "9,6 g",
      fiber: "–",
      protein: "0,3 g",
      salt: "<0,1 g",
    },
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795134219308-nr3iwk4m.png",
    colorTheme: {
      bg: "bg-lime-900/10 hover:bg-lime-900/15",
      border: "border-lime-300/50",
      text: "text-lime-950",
      accent: "text-lime-700",
      buttonBg: "bg-[#15803D] hover:bg-[#166534] text-white shadow-lime-900/20",
      badgeBg: "bg-lime-100 text-lime-900 border-lime-300",
      barColor: "bg-[#15803D]",
    },
    highlights: [
      { title: "Kaltgepresst", desc: "96 % Apfel & 4 % Limette" },
      { title: "Erfrischend", desc: "Spritzige Zitrussäure" },
      { title: "Direktsaft", desc: "100 % Fruchtgenuss" },
    ],
  },
  {
    id: "raspberry",
    name: "Himbella",
    flavor: "Himbeere",
    tagline: "Intensiv & Belebend",
    categoryBadge: "30 % Himbeersaft & 70 % Quellwasser",
    description: "Leicht kohlensäurehaltiges Himbeergetränk mit Quellwasser.",
    ingredients: "70 % Quellwasser, 30 % Himbeersaft, Kohlendioxid (CO₂). Pasteurisiert.",
    storageInfo: "Kühl und dunkel lagern.",
    allergenInfo: "Keine deklarationspflichtigen Allergene enthalten.",
    showWithoutSugarBadge: true,
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 3,
      acidity: 4,
      bitterness: 1,
      intensity: 5,
    },
    nutrition: {
      energy: "41 kJ / 10 kcal",
      fat: "0,1 g",
      fatSat: "0 g",
      carbs: "1,1 g",
      sugar: "0,9 g",
      fiber: "1,3 g",
      protein: "0,2 g",
      salt: "<0,01 g",
    },
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795134073186-opauqy4r.png",
    colorTheme: {
      bg: "bg-rose-900/10 hover:bg-rose-900/15",
      border: "border-rose-300/50",
      text: "text-rose-950",
      accent: "text-rose-700",
      buttonBg: "bg-[#D81B60] hover:bg-[#C2185B] text-white shadow-rose-900/20",
      badgeBg: "bg-rose-100 text-rose-900 border-rose-300",
      barColor: "bg-[#D81B60]",
    },
    highlights: [
      { title: "30 % Himbeersaft", desc: "Mit feinem Beerenaroma" },
      { title: "70 % Quellwasser", desc: "Leicht perlendes Wasser" },
      { title: "Pasteurisiert", desc: "Belebende Frische" },
    ],
  },
  {
    id: "grape",
    name: "Traubixa",
    flavor: "Traube",
    tagline: "Der Klassiker",
    categoryBadge: "43 % Traubensaft & Quellwasser",
    description: "Kohlensäurehaltiges Traubengetränk mit Quellwasser.",
    ingredients: "Quellwasser, 43 % Traubensaft, Kohlendioxid (CO₂).",
    storageInfo: "Kühl und dunkel lagern.",
    allergenInfo: "Keine deklarationspflichtigen Allergene enthalten.",
    showWithoutSugarBadge: true,
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 5,
      acidity: 2,
      bitterness: 1,
      intensity: 4,
    },
    nutrition: {
      energy: "123 kJ / 29 kcal",
      fat: "0 g",
      fatSat: "0 g",
      carbs: "6,9 g",
      sugar: "6,5 g",
      fiber: "0,1 g",
      protein: "0,1 g",
      salt: "<0,01 g",
    },
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1794874862677-cd34mdsd.png",
    colorTheme: {
      bg: "bg-emerald-900/10 hover:bg-emerald-900/15",
      border: "border-emerald-300/50",
      text: "text-emerald-950",
      accent: "text-emerald-700",
      buttonBg: "bg-emerald-700 hover:bg-emerald-800 text-white shadow-emerald-900/20",
      badgeBg: "bg-emerald-100 text-emerald-900 border-emerald-300",
      barColor: "bg-emerald-600",
    },
    highlights: [
      { title: "43 % Traubensaft", desc: "Reiches Traubenaroma" },
      { title: "Kohlensäurehaltig", desc: "Perlende Erfrischung" },
      { title: "Quellwasser", desc: "Reines Wasser als Basis" },
    ],
  },
  {
    id: "matcha",
    name: "Matchina",
    flavor: "Matcha",
    tagline: "Belebend & Harmonisch",
    categoryBadge: "Matcha Infusion",
    description: "Kohlensäurehaltiges Matcha-Getränk mit natürlichem Koffeingehalt. Inspiriert von japanischer Teekultur, mit feinherber Grünteenote.",
    ingredients: "Wasser, 3 % Zucker, 0,36 % Matcha-Grünteepulver, 0,3 % Zitronensäure.",
    storageInfo: "Kühl und dunkel lagern.",
    allergenInfo: "Enthält natürliches Koffein. Kann Spuren von Milch und Gluten enthalten.",
    showWithoutSugarBadge: false,
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 2,
      acidity: 1,
      bitterness: 3,
      intensity: 4,
    },
    nutrition: {
      energy: "58 kJ / 14 kcal",
      fat: "0 g",
      fatSat: "0 g",
      carbs: "3 g",
      sugar: "3 g",
      fiber: "–",
      protein: "0 g",
      salt: "0 g",
    },
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797435247023-b987f705.png",
    colorTheme: {
      bg: "bg-teal-900/10 hover:bg-teal-900/15",
      border: "border-teal-300/50",
      text: "text-teal-950",
      accent: "text-teal-700",
      buttonBg: "bg-teal-700 hover:bg-teal-800 text-white shadow-teal-900/20",
      badgeBg: "bg-teal-100 text-teal-900 border-teal-300",
      barColor: "bg-teal-600",
    },
    highlights: [
      { title: "Matcha-Tee", desc: "0,36 % Matcha-Grüntee" },
      { title: "Belebend", desc: "Enthält natürliches Koffein" },
      { title: "Teekultur", desc: "Feinherbe Grünteenote" },
    ],
  },
  {
    id: "tonic-ginger",
    name: "Ingwerix",
    flavor: "Ginger Tonic",
    tagline: "Frisch & Feinherb",
    categoryBadge: "Ginger Tonic",
    description: "Leicht kohlensäurehaltiges Tonic-Getränk mit natürlichen Aromen und Fruchtsaft. Frisch und feinherb.",
    ingredients: "Wasser, 4 % Apfelsaft, 4 % Limettensaft, Kohlendioxid (CO₂), natürliches Chinin-Aroma.",
    storageInfo: "Kühl und dunkel lagern.",
    allergenInfo: "Enthält natürliches Chinin-Aroma.",
    showWithoutSugarBadge: false,
    canVolume: "250 ml",
    tasteProfile: {
      sweetness: 2,
      acidity: 3,
      bitterness: 4,
      intensity: 5,
    },
    nutrition: {
      energy: "143 kJ / 34 kcal",
      fat: "0 g",
      fatSat: "0 g",
      carbs: "7,9 g",
      sugar: "7,9 g",
      fiber: "0 g",
      protein: "0 g",
      salt: "0 g",
    },
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795133989332-pq9c0ikc.png",
    colorTheme: {
      bg: "bg-amber-900/10 hover:bg-amber-900/15",
      border: "border-amber-300/50",
      text: "text-amber-950",
      accent: "text-amber-700",
      buttonBg: "bg-[#D97706] hover:bg-[#B45309] text-white shadow-amber-900/20",
      badgeBg: "bg-amber-100 text-amber-900 border-amber-300",
      barColor: "bg-[#D97706]",
    },
    highlights: [
      { title: "Fruchtsaft", desc: "Je 4 % Apfel & Limette" },
      { title: "Chinin-Aroma", desc: "Feinherbe Tonic-Note" },
      { title: "Leicht perlend", desc: "Spritzige Erfrischung" },
    ],
  },
];

export function getStoredBeverages(): BeverageProduct[] {
  if (typeof window === "undefined") return INITIAL_BEVERAGES;
  try {
    const data = localStorage.getItem(STORAGE_KEY_BEVERAGES);
    if (!data) {
      localStorage.setItem(STORAGE_KEY_BEVERAGES, JSON.stringify(INITIAL_BEVERAGES));
      return INITIAL_BEVERAGES;
    }
    const parsed: BeverageProduct[] = JSON.parse(data);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return INITIAL_BEVERAGES;
    }
    return parsed;
  } catch {
    return INITIAL_BEVERAGES;
  }
}

export function saveBeverages(products: BeverageProduct[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY_BEVERAGES, JSON.stringify(products));
    window.dispatchEvent(new CustomEvent(BEVERAGE_UPDATED_EVENT, { detail: products }));
  } catch (err) {
    console.error("Failed to save beverages:", err);
  }
}

export function updateBeverage(id: string, updatedFields: Partial<BeverageProduct>): void {
  const current = getStoredBeverages();
  const next = current.map((p) => (p.id === id ? { ...p, ...updatedFields } : p));
  saveBeverages(next);
}

export function resetBeveragesToDefault(): void {
  saveBeverages(INITIAL_BEVERAGES);
}
