import Media from "@/components/kit/Media";
import Reveal from "@/components/kit/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { Quote } from "lucide-react";

const TYLER_LEBARON_PORTRAIT = "https://img.b2bpic.net/free-photo/one-scientist-analyzing-liquid-concentration-indoors-night-generated-by-ai_188544-44384.jpg";

interface HomepageIntroSectionProps {
  title?: string;
  quoteText?: string;
  quoteAuthor?: string;
  quoteAuthorTitle?: string;
  quoteFootnote?: string;
  quoteImageSrc?: string;
  p1?: string;
  p2?: string;
  p3?: string;
  p4?: string;
  p5?: string;
  p6?: string;
  p7?: string;
  className?: string;
}

export default function HomepageIntroSection({
  title: titleProp,
  quoteText: quoteTextProp,
  quoteAuthor: quoteAuthorProp,
  quoteAuthorTitle: quoteAuthorTitleProp,
  quoteFootnote: quoteFootnoteProp,
  quoteImageSrc = TYLER_LEBARON_PORTRAIT,
  p1: p1Prop,
  p2: p2Prop,
  p3: p3Prop,
  p4: p4Prop,
  p5: p5Prop,
  p6: p6Prop,
  p7: p7Prop,
  className = "",
}: HomepageIntroSectionProps) {
  const { t } = useLanguage();

  const title = titleProp ?? t("home.intro.title", "Molekularer Wasserstoff – von der Wissenschaft zur Produktinnovation");
  const quoteText = quoteTextProp ?? t("home.intro.quoteText", "„Es ist ein göttliches Molekül. Es ist unglaublich. Gott sprach ein Wort, und die Welt ward – dieses Wort wäre Wasserstoff.“¹");
  const quoteAuthor = quoteAuthorProp ?? t("home.intro.quoteAuthor", "Dr. Tyler W. LeBaron, MSc, PhD (USA)");
  const quoteAuthorTitle = quoteAuthorTitleProp ?? t("home.intro.quoteAuthorTitle", "International renommierter Wasserstoffforscher und Gründer des Molecular Hydrogen Institute (MHI).");
  const quoteFootnote = quoteFootnoteProp ?? t("home.intro.quoteFootnote", "1 Quelle: Podcast Paul Saladino, Folge 263 (07/2025), sinngemäß übersetzt. Die Datierung basiert auf Ihrer Angabe. Vor Veröffentlichung bitte die Sendung und das genaue Zitat verifizieren.");

  const p1 = p1Prop ?? t("home.intro.p1", "Die faszinierenden Ausführungen dieses Wissenschaftlers waren für uns der Ausgangspunkt, uns intensiv mit der internationalen Wasserstoffforschung und den technologischen Möglichkeiten der Nährstoffsupplementierung auseinanderzusetzen.");
  const p2 = p2Prop ?? t("home.intro.p2", "Als Ingenieure wollten wir wissen, welche Technologie den wissenschaftlichen Erkenntnissen und gleichzeitig den Anforderungen des täglichen Konsums am besten gerecht wird.");
  const p3 = p3Prop ?? t("home.intro.p3", "Unsere Recherche führte uns zu einem europäischen Getränkeproduzenten, der mit einem eigenen Herstellungsverfahren eine bemerkenswerte Produktinnovation geschaffen hat: natürliches böhmisches Quellwasser mit einer hohen Konzentration an gelöstem molekularem Wasserstoff und außergewöhnlicher Langzeitstabilität.");
  const p4 = p4Prop ?? t("home.intro.p4", "Entscheidend für unsere Wahl waren nicht allein die technologischen Parameter, sondern das gesamte Qualitätskonzept des Herstellers – von der Herkunft des Wassers und der Reinheit des Wasserstoffs über dokumentierte Produktionsstandards bis hin zur unabhängigen universitären Laboranalytik.");
  const p5 = p5Prop ?? t("home.intro.p5", "Ein wissenschaftlich interessantes Molekül, eine anspruchsvolle Technologie und ein denkbar einfaches Produkt für den Verbraucher: Dose öffnen und trinken.");
  const p6 = p6Prop ?? t("home.intro.p6", "Darin sehen wir ein erhebliches Marktpotenzial im Premiumsegment funktioneller Getränke.");
  const p7 = p7Prop ?? t("home.intro.p7", "Fontes Vitae – Innovation mit wissenschaftlicher Substanz und nachprüfbarer Qualität.");

  return (
    <section className={`py-10 sm:py-14 px-4 sm:px-6 text-[#0A1C3A] font-sans ${className}`}>
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-10">
        {/* Main Title */}
        <Reveal variant="up" className="text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#0A1C3A] tracking-tight leading-tight">
            {title}
          </h2>
        </Reveal>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1.3fr] gap-8 sm:gap-10 items-stretch">
          {/* Left Column: Dr. Tyler W. LeBaron Quote Card */}
          <Reveal variant="up" delay={0.1} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-[#B8860B] flex items-center justify-center mb-4">
                <Quote className="w-5 h-5 fill-[#B8860B]/20" />
              </div>

              <blockquote className="font-serif italic text-base sm:text-lg lg:text-xl text-[#0A1C3A] leading-relaxed mb-6 font-medium">
                {quoteText}
              </blockquote>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                <Media
                  src={quoteImageSrc}
                  alt={quoteAuthor}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-slate-100 shadow-xs shrink-0 bg-slate-100"
                />
                <div>
                  <h3 className="font-extrabold text-sm sm:text-base text-[#0A1C3A] leading-snug">
                    {quoteAuthor}
                  </h3>
                  <p className="text-xs text-slate-600 font-medium leading-normal mt-0.5">
                    {quoteAuthorTitle}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-slate-100">
              <p className="text-[10px] sm:text-[11px] text-slate-500 italic leading-relaxed font-normal">
                {quoteFootnote}
              </p>
            </div>
          </Reveal>

          {/* Right Column: Introduction Paragraphs */}
          <Reveal variant="up" delay={0.2} className="bg-white/80 rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-col justify-center space-y-4 text-xs sm:text-sm md:text-base font-medium text-slate-700 leading-relaxed">
            <p>{p1}</p>
            <p>{p2}</p>
            <p>{p3}</p>
            <p>{p4}</p>
            <p>{p5}</p>
            <p>{p6}</p>
            <p className="font-extrabold text-[#0A1C3A] text-sm sm:text-base pt-2 border-t border-slate-100">
              {p7}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
