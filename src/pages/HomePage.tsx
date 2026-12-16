import { useRef } from "react";
import HeroWordmarkProduct from "@/components/sections/hero/HeroWordmarkProduct";
import WaterSourceSection from "@/components/sections/info/WaterSourceSection";
import H2FocusSection from "@/components/sections/info/H2FocusSection";
import LifestylePurchaseSection from "@/components/sections/lifestyle/LifestylePurchaseSection";
import TechnologyGraphic from "@/components/sections/technology/TechnologyGraphic";
import CustomerReviewsSection from "@/components/sections/feedback/CustomerReviewsSection";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import WaterDropIntro from "@/components/loaders/WaterDropIntro";
import {
  Briefcase,
  Dumbbell,
  Trophy,
  Activity,
  Target,
  Compass,
  Flame,
  Zap,
  Users,
  UserCheck,
  Utensils,
  Wine,
  GraduationCap,
  Shield,
  Siren,
} from "lucide-react";

const HERO_PRODUCT_IMAGE_URL = "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1796400334508-ectq7xri.png";

interface EinsatzbereichCard {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  icon: typeof Dumbbell;
  badgeColor: string;
}

const EINSATZBEREICHE: EinsatzbereichCard[] = [
  {
    id: "fitnessstudios",
    title: "Fitnessstudios",
    category: "Kraft & Ausdauer",
    description: "Zelluläre Hydration & Erfrischung für intensive Trainingseinheiten und maximale Pump-Leistung.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=compress&w=800&q=80",
    icon: Dumbbell,
    badgeColor: "text-sky-400",
  },
  {
    id: "boxstudios",
    title: "Boxstudios",
    category: "Kampfsport & Reflexe",
    description: "Optimale Flüssigkeitsversorgung im Ring – unterstützt schnelle Reaktionszeit & Ausdauer.",
    image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=compress&w=800&q=80",
    icon: Flame,
    badgeColor: "text-sky-400",
  },
  {
    id: "trainingscamps",
    title: "Trainingscamps",
    category: "Intensiv-Bootcamps",
    description: "Regenerationsschub für mehrtägige Belastungsprofile und kompromisslose Leistungssteigerung.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=compress&w=800&q=80",
    icon: Zap,
    badgeColor: "text-sky-400",
  },
  {
    id: "sportvereine",
    title: "Fußball- & Sportvereine",
    category: "Fußball & Team-Sport",
    description: "Reines H2-Quellwasser für Fußballteams & Mannschaftssportler – Kraft tanken vor, während und nach dem Match.",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=compress&w=800&q=80",
    icon: Users,
    badgeColor: "text-sky-400",
  },
  {
    id: "militaer",
    title: "Militär & Streitkräfte",
    category: "Taktischer Einsatz",
    description: "Höchste Belastungsfähigkeit & mentale Ausdauer unter Extrembedingungen für Streitkräfte und Spezialkräfte.",
    image: "https://images.pexels.com/photos/28288637/pexels-photo-28288637.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=28288637",
    icon: Shield,
    badgeColor: "text-sky-400",
  },
  {
    id: "einsatzkraefte",
    title: "Zivile Einsatzkräfte",
    category: "Feuerwehr, Polizei & Rettung",
    description: "Zuverlässige Hydration im 24/7 Schichteinsatz – schnelle Regeneration für Feuerwehr, Polizei & THW.",
    image: "https://images.pexels.com/photos/32115962/pexels-photo-32115962.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=32115962",
    icon: Siren,
    badgeColor: "text-sky-400",
  },
  {
    id: "personaltraining",
    title: "Personal Training",
    category: "1-zu-1 Coaching",
    description: "Das funktionale Premiumingredienz für exklusive Coaching-Kunden und schnelle Trainingserfolge.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=compress&w=800&q=80",
    icon: UserCheck,
    badgeColor: "text-sky-400",
  },
  {
    id: "profisport",
    title: "Profisport",
    category: "Elite Performance",
    description: "Selektive Reduzierung von oxidativem Stress & Laktatansammlungen in den Wettkampfphasen.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=compress&w=800&q=80",
    icon: Trophy,
    badgeColor: "text-sky-400",
  },
  {
    id: "skifahrer",
    title: "Skifahrer & Wintersport",
    category: "Alpin & Höhe",
    description: "Bessere Sauerstoffverwertung in großer Höhe & schnelle Erholung bei Kältebelastungen.",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=compress&w=800&q=80",
    icon: Trophy,
    badgeColor: "text-sky-400",
  },
  {
    id: "tennisspieler",
    title: "Tennisspieler",
    category: "Schnelligkeit & Fokus",
    description: "Hält die Konzentration über lange Sätze aufrecht & reduziert muskuläre Ermüdung.",
    image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=compress&w=800&q=80",
    icon: Activity,
    badgeColor: "text-sky-400",
  },
  {
    id: "golfspieler",
    title: "Golfspieler",
    category: "Präzision & Konstanz",
    description: "Dauerhafte mentale Schärfe über 18 Löcher hinweg ohne Leistungstiefs.",
    image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=compress&w=800&q=80",
    icon: Target,
    badgeColor: "text-sky-400",
  },
  {
    id: "segler",
    title: "Segler & Wassersport",
    category: "Elemente & Sonne",
    description: "Optimaler Zellschutz vor oxidativem Stress durch Sonnenstrahlung, Wind & Salzwasser.",
    image: "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795131470431-6qvssxou.png",
    icon: Compass,
    badgeColor: "text-sky-400",
  },
  {
    id: "bueroleute",
    title: "Büroleute & Business",
    category: "Office & Fokus",
    description: "Geistige Frische bei Bildschirmarbeit – vertreibt das Nachmittagstief ohne Koffein.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=compress&w=800&q=80",
    icon: Briefcase,
    badgeColor: "text-sky-400",
  },
  {
    id: "restaurants",
    title: "Restaurants",
    category: "Gastronomie & Dining",
    description: "Das exklusive Erfrischungserlebnis für gehobene Gastronomie – feinstes H₂-Wasser als edler Speisenbegleiter.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=compress&w=800&q=80",
    icon: Utensils,
    badgeColor: "text-sky-400",
  },
  {
    id: "bars",
    title: "Bars & Lounges",
    category: "Nightlife & Gastro",
    description: "Alkoholfreier Premium-Genuss & belebende Hydration für lange Nächte und anspruchsvolle Bargäste.",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=compress&w=800&q=80",
    icon: Wine,
    badgeColor: "text-sky-400",
  },
  {
    id: "universitaetsmensen",
    title: "Universitätsmensen",
    category: "Campus & Studium",
    description: "Fokus & Energie für Studierende im Vorlesungsmarathon – die gesunde Hydrationsalternative auf dem Campus.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=compress&w=800&q=80",
    icon: GraduationCap,
    badgeColor: "text-sky-400",
  },
];

export default function HomePage() {
  const einsatzbereicheRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <ScrollToneBackdrop />

      <WaterDropIntro />

      {/* 1. HERO SECTION */}
      <div id="hero" data-webild-section="HeroWordmarkProduct" data-webild-section-id="HeroWordmarkProduct-1" data-section="hero">
        <HeroWordmarkProduct
          media="image"
          productImageSrc={HERO_PRODUCT_IMAGE_URL}
          productImageAlt="FONTES VITAE H2 Wasserstoff Dose"
          brand=""
          title="H2 - HYDROGEN WATER"
          subtitle="CLEAN & PURE – HYDRATION EINER NEUEN GENERATION"
          description="Reines Quellwasser, angereichert mit 2,8 mg/L molekularem Wasserstoff. Inspiriert von der Natur, wissenschaftlich erforscht und durch innovative Verpackungstechnologie geschützt."
          tagline="Ohne Zucker · Ohne Koffein · Ohne Stimulanzien"
          primaryButton={{
            text: "Jetzt Shop entdecken",
            href: "https://shop.fontes-vitae.com"
          }}
          items={[
            {
              value: "2.8",
              unit: "mg/L",
              title: "Gelöster Wasserstoff"
            },
            {
              value: "0",
              unit: "kcal",
              title: "Zucker & Kalorien"
            },
            {
              value: "100",
              unit: "%",
              title: "BPA-Frei & Rein"
            }
          ]}
          introDelay={1.4}
        />
      </div>

      {/* DIE HERKUNFT UNSERES WASSERS (Direkt nach dem Dr. Tyler W. LeBaron Zitat) */}
      <div id="quelle" data-webild-section="WaterSourceSection" data-webild-section-id="WaterSourceSection-1" data-section="source">
        <WaterSourceSection />
      </div>

      {/* H2 IM FOKUS DER WISSENSCHAFT */}
      <div id="h2-fokus" data-webild-section="H2FocusSection" data-webild-section-id="H2FocusSection-1" data-section="h2-fokus">
        <H2FocusSection />
      </div>

      {/* DEIN TAG. DEIN WASSER. (LIFESTYLE, FAQ & PURCHASE OPTIONS) */}
      <div id="dein-tag-dein-wasser" data-webild-section="LifestylePurchaseSection" data-webild-section-id="LifestylePurchaseSection-1" data-section="lifestyle-purchase">
        <LifestylePurchaseSection />
      </div>

      {/* 2. TECHNOLOGIE & INNOVATION */}
      <div id="technologie" data-webild-section="TechnologyInnovation" data-webild-section-id="TechnologyInnovation-1" data-section="tech">
        <section className="py-8 sm:py-10 px-4 sm:px-6 bg-transparent text-[#0A1C3A] font-sans">
          <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
            {/* Header */}
            <div className="text-center space-y-2">
              <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-[#f4f6f8] px-4 py-1.5 rounded-full inline-block border border-slate-300">
                TECHNOLOGIE &amp; INNOVATION
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C3A] tracking-tight">
                Was unser Wasser besonders macht.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base font-medium max-w-2xl mx-auto">
                Natürliches Quellwasser, hochreiner Wasserstoff und eine abgestimmte Verpackungstechnologie.
              </p>
            </div>

            {/* Combined Stability Chart & Can Animation Section */}
            <TechnologyGraphic />
          </div>
        </section>
      </div>

      {/* 4. EINSATZBEREICHE & ANWENDUNGSGEBIETE */}
      <div id="einsatzbereiche" data-webild-section="Einsatzbereiche" data-webild-section-id="Einsatzbereiche-1" data-section="einsatzbereiche">
        <section className="py-8 sm:py-10 px-4 sm:px-6 bg-transparent text-[#0A1C3A] font-sans">
          <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
            {/* Einsatzbereiche Section Header */}
            <div className="space-y-2 max-w-2xl text-center md:text-left">
              <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300">
                Performance &amp; Zielgruppen
              </span>
              <h2 className="text-4xl lg:text-5xl font-black text-[#0A1C3A] uppercase tracking-tight">
                EINSATZBEREICHE &amp; ANWENDUNGSGEBIETE
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Ob Fitnessstudio, Militär &amp; Streitkräfte, zivile Einsatzkräfte, Fußball- &amp; Sportvereine, Gastronomie, Bars, Universitätsmensen, Personal Training oder Profisport – FONTES VITAE liefert zielgerichtete zelluläre Hydration.
              </p>
            </div>

            {/* Grid on Desktop (4 cols), Grid on Tablet (2 cols), Swipe Carousel on Mobile */}
            <div
              ref={einsatzbereicheRef}
              className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 pt-1 scrollbar-none select-none"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              {EINSATZBEREICHE.map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.id}
                    className="snap-start shrink-0 w-[280px] sm:w-[320px] md:w-full md:shrink bg-white rounded-2xl overflow-hidden border border-slate-300 shadow-md hover:border-[#0A1C3A] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group h-full"
                  >
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        <div className="relative h-48 overflow-hidden bg-slate-200 shrink-0">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1C3A]/85 via-transparent to-transparent" />
                          <span className="absolute bottom-3 left-3 text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                            <IconComp className={`w-4 h-4 ${item.badgeColor}`} /> {item.category}
                          </span>
                        </div>
                        <div className="p-5 space-y-2">
                          <h3 className="text-base font-black uppercase text-[#0A1C3A]">{item.title}</h3>
                          <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* FREIGEGEBENE KUNDENBEWERTUNGEN UNTER DER VERGLEICHSTABELLE */}
      <div id="kundenbewertungen" data-webild-section="CustomerReviews" data-section="reviews">
        <CustomerReviewsSection
          title="Echte Erfahrungen aus der FONTES VITAE Community"
          subtitle="Entdecken Sie, was unsere Kundinnen und Kunden über Geschmack und das Wasserstoff-Erlebnis berichten."
          showOrderButton={true}
        />
      </div>
    </>
  );
}
