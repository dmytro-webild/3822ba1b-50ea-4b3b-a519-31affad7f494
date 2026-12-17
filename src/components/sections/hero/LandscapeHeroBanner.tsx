import Media from "@/components/kit/Media";
import { useLanguage } from "@/context/LanguageContext";

const LANDSCAPE_BANNER_IMAGE =
  "https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797531137253-h4z8ohf2.jpg";

interface LandscapeHeroBannerProps {
  imageSrc?: string;
  brand?: string;
  headline?: string;
  subtitle?: string;
  className?: string;
}

export default function LandscapeHeroBanner({
  imageSrc = LANDSCAPE_BANNER_IMAGE,
  brand: brandProp,
  headline: headlineProp,
  subtitle: subtitleProp,
  className = "",
}: LandscapeHeroBannerProps) {
  const { t } = useLanguage();

  const brand = brandProp ?? t("hero.bannerBrand", "FONTES VITAE®");
  const headline =
    headlineProp ??
    t(
      "hero.bannerHeadline",
      "AUS DER TIEFE DER NATUR.\nMIT DER PRÄZISION DER WISSENSCHAFT."
    );
  const subtitle =
    subtitleProp ??
    t(
      "hero.bannerSubtitle",
      "Natürliches böhmisches Quellwasser aus 136 Metern Tiefe – vereint mit moderner Wasserstofftechnologie."
    );

  return (
    <section className={`relative w-full overflow-hidden font-sans text-white ${className}`}>
      {/* Background Image Container with Gradient Overlay */}
      <div className="relative w-full min-h-[380px] sm:min-h-[480px] lg:min-h-[540px] flex items-center justify-center py-16 sm:py-24 px-4 sm:px-6">
        <Media
          src={imageSrc}
          alt={brand}
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        {/* Natural gradient overlay to ensure full readability while preserving photo clarity */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1C3A]/70 via-[#0A1C3A]/50 to-[#0A1C3A]/80 backdrop-brightness-[0.88]" />

        {/* Content Box */}
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-4 sm:space-y-6">
          {/* Brand Wordmark at Top of Banner */}
          <div className="inline-block">
            <span className="text-white text-xs sm:text-sm md:text-base font-extrabold uppercase tracking-[0.35em] drop-shadow-md border-b border-white/30 pb-1">
              {brand}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[1.15] drop-shadow-xl max-w-4xl mx-auto whitespace-pre-line">
            {headline}
          </h1>

          {/* Subtitle */}
          <p className="text-slate-100 text-sm sm:text-lg md:text-xl font-medium leading-relaxed max-w-3xl mx-auto drop-shadow-md">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
