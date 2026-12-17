import HeroWordmarkProduct from "@/components/sections/hero/HeroWordmarkProduct";
import WaterSourceSection from "@/components/sections/info/WaterSourceSection";
import LifestylePurchaseSection from "@/components/sections/lifestyle/LifestylePurchaseSection";
import TechnologyGraphic from "@/components/sections/technology/TechnologyGraphic";
import CustomerReviewsSection from "@/components/sections/feedback/CustomerReviewsSection";
import CompactB2bSection from "@/components/sections/b2b/CompactB2bSection";
import WissencheckBanner from "@/components/sections/info/WissencheckBanner";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import WaterDropIntro from "@/components/loaders/WaterDropIntro";
import { useLanguage } from "@/context/LanguageContext";

const HERO_PRODUCT_IMAGE_URL = "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1796400334508-ectq7xri.png";

export default function HomePage() {
  const { t } = useLanguage();
  return (
    <>
      <ScrollToneBackdrop />

      <WaterDropIntro />

      {/* 1. HERO SECTION */}
      <div id="hero" data-webild-section="HeroWordmarkProduct" data-webild-section-id="HeroWordmarkProduct-1" data-section="hero">
        <HeroWordmarkProduct
          media="image"
          productImageSrc={HERO_PRODUCT_IMAGE_URL}
          productImageAlt={t("hero.productImageAlt", "FONTES VITAE H2 Wasserstoff Dose")}
          brand=""
          title="H2 - HYDROGEN WATER"
          subtitle={t("hero.subtitle", "HYDRATION EINER NEUEN GENERATION ")}
          description={t("hero.description", "Natürliches Quellwasser aus 136 Metern Tiefe, angereichert mit molekularem Wasserstoff (H₂).                     Durch unabhängiges Universitätslabor geprüfter H₂-Gehalt: ≈ 2,91 ± 0,10 mg/L.Inspiriert von der Natur, wissenschaftlich erforscht und durch innovative Verpackungstechnologie geschützt.")}
          tagline={t("hero.tagline", "Ohne Zucker · Ohne Koffein · Ohne Stimulanzien")}
          primaryButton={{
            text: t("hero.primaryButton", "Jetzt Shop entdecken"),
            href: "https://shop.fontes-vitae.com"
          }}
          items={[
            {
              value: "2.8",
              unit: "mg/L",
              title: t("hero.stat.hydrogen", "Gelöster Wasserstoff")
            },
            {
              value: "0",
              unit: "kcal",
              title: t("hero.stat.sugar", "Zucker & Kalorien")
            },
            {
              value: "100",
              unit: "%",
              title: t("hero.stat.bpa", "BPA-Frei & Rein")
            }
          ]}
          introDelay={1.4}
        />
      </div>

      {/* DIE HERKUNFT UNSERES WASSERS (Direkt nach dem Dr. Tyler W. LeBaron Zitat) */}
      <div id="quelle" data-webild-section="WaterSourceSection" data-webild-section-id="WaterSourceSection-1" data-section="source">
        <WaterSourceSection />
      </div>

      {/* 2. TECHNOLOGIE & INNOVATION */}
      <div id="technologie" data-webild-section="TechnologyInnovation" data-webild-section-id="TechnologyInnovation-1" data-section="tech">
        <section className="py-8 sm:py-10 px-4 sm:px-6 bg-transparent text-[#0A1C3A] font-sans">
          <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
            {/* Header */}
            <div className="text-center space-y-2">
              <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-[#f4f6f8] px-4 py-1.5 rounded-full inline-block border border-slate-300">
                {t("home.tech.badge", "TECHNOLOGIE & INNOVATION")}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C3A] tracking-tight">
                {t("home.tech.title", "Was unser Wasser besonders macht.")}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base font-medium max-w-2xl mx-auto">
                {t("home.tech.subtitle", "Natürliches Quellwasser, hochreiner Wasserstoff und eine abgestimmte Verpackungstechnologie.")}
              </p>
            </div>

            {/* Combined Stability Chart & Can Animation Section */}
            <TechnologyGraphic />
          </div>
        </section>
      </div>

      {/* WISSENCHECK BANNER */}
      <div id="wissencheck" data-webild-section="WissencheckBanner" data-webild-section-id="WissencheckBanner-1" data-section="wissencheck" className="py-6 px-4 sm:px-6 max-w-6xl mx-auto">
        <WissencheckBanner />
      </div>

      {/* DEIN TAG. DEIN WASSER. (LIFESTYLE, FAQ & PURCHASE OPTIONS - NOW BELOW TECHNOLOGIE & INNOVATION) */}
      <div id="dein-tag-dein-wasser" data-webild-section="LifestylePurchaseSection" data-webild-section-id="LifestylePurchaseSection-1" data-section="lifestyle-purchase">
        <LifestylePurchaseSection />
      </div>

      {/* 3. COMPACT B2B SECTION (Placed after Product Assortment / LifestylePurchaseSection and before Vitae Community) */}
      <div id="b2b-versorgung" data-webild-section="CompactB2bSection" data-webild-section-id="CompactB2bSection-1" data-section="b2b-versorgung">
        <CompactB2bSection />
      </div>

      {/* 4. VITAE COMMUNITY & FREIGEGEBENE KUNDENBEWERTUNGEN */}
      <div id="kundenbewertungen" data-webild-section="CustomerReviews" data-section="reviews">
        <CustomerReviewsSection
          title={t("home.reviews.title", "Echte Erfahrungen aus der FONTES VITAE Community")}
          subtitle={t("home.reviews.subtitle", "Entdecken Sie, was unsere Kundinnen und Kunden über Geschmack und das Wasserstoff-Erlebnis berichten.")}
          showOrderButton={true}
        />
      </div>
    </>
  );
}
