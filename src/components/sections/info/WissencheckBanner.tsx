import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";

export default function WissencheckBanner() {
  const { t } = useLanguage();

  return (
    <div className="bg-gradient-to-r from-sky-50 via-blue-50 to-sky-100 text-[#0A1C3A] rounded-3xl p-6 sm:p-8 shadow-xl border border-sky-200 flex flex-col sm:flex-row items-center justify-between gap-6">
      <div className="space-y-2 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 bg-sky-200/70 text-[#0A1C3A] border border-sky-300 text-xs font-black px-3.5 py-1.5 rounded-full tracking-wider uppercase">
          <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
          {t("h2focus.bannerBadge", "WISSENCHECK")}
        </div>
        <h3 className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight">
          {t("h2focus.bannerTitle", "Die wichtigsten wissenschaftlichen Entdeckungen zum H₂-Molekül im Überblick")}
        </h3>
        <p className="text-slate-600 text-sm sm:text-base font-medium">
          
        </p>
      </div>
      <Link
        to="/wissenschaft"
        className="inline-flex items-center gap-2 bg-[#0A1C3A] hover:bg-[#112a53] text-white font-black text-sm sm:text-base px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 shrink-0"
      >
        <span>{t("h2focus.bannerButton", "News & Studien")}</span>
        <span className="text-lg">→</span>
      </Link>
    </div>
  );
}
