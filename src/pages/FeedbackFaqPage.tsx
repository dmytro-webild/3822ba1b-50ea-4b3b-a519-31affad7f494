import { useState } from "react";
import FeedbackForm from "@/components/sections/feedback/FeedbackForm";
import AdminModerationPanel from "@/components/sections/feedback/AdminModerationPanel";
import CustomerReviewsSection from "@/components/sections/feedback/CustomerReviewsSection";
import FaqSection from "@/components/sections/feedback/FaqSection";
import HeaderBanner from "@/components/sections/hero/HeaderBanner";
import { Shield } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function FeedbackFaqPage() {
  const [showAdmin, setShowAdmin] = useState(false);
  const { t } = useLanguage();

  return (
    <div className="bg-transparent min-h-screen text-[#0A1C3A] font-sans pb-16 space-y-8 sm:space-y-10">
      {/* Hero Header Banner */}
      <HeaderBanner
        title={t("feedbackfaq.title", "FAQ & FEEDBACK")}
        subtitle={t("feedbackfaq.subtitle", "Erfahren Sie, was unsere Kunden über FONTES VITAE® berichten, geben Sie Ihre eigene Produktbewertung mit Geschmacksprofil ab oder finden Sie Antworten in unserer FAQ-Sektion.")}
        badge={t("feedbackfaq.badge", "Kundenmeinungen & Community")}
      >
        <div className="pt-2 flex justify-center">
          <button
            onClick={() => setShowAdmin(!showAdmin)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A1C3A] hover:bg-[#12284c] text-white text-xs font-bold rounded-xl border border-[#0A1C3A] transition shadow-md cursor-pointer"
          >
            <Shield className="w-4 h-4 text-sky-400" />
            <span>{showAdmin ? t("feedbackfaq.adminHide", "Admin-Moderationsbereich ausblenden") : t("feedbackfaq.adminShow", "Admin-Moderationsbereich öffnen")}</span>
          </button>
        </div>
      </HeaderBanner>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Admin Panel (If open) */}
        {showAdmin && <AdminModerationPanel />}

        {/* 1. Integrated FAQ Section */}
        <section id="faq">
          <FaqSection />
        </section>

        {/* 2. Customer Feedback Submission Form */}
        <section id="bewertung-einreichen">
          <FeedbackForm />
        </section>

        {/* 3. Approved Public Customer Reviews Carousel */}
        <section id="bewertungen">
          <CustomerReviewsSection
            title={t("feedbackfaq.reviewsTitle", "Freigegebene Kundenbewertungen")}
            subtitle={t("feedbackfaq.reviewsSubtitle", "Erfahrungen und Geschmacksprofile aller Kundinnen und Kunden auf einen Blick.")}
            showOrderButton={true}
          />
        </section>
      </div>
    </div>
  );
}
