import React from "react";

interface HeaderBannerProps {
  title: string;
  subtitle?: string;
  badge?: string;
  children?: React.ReactNode;
}

export default function HeaderBanner({
  title,
  subtitle,
  badge,
  children,
}: HeaderBannerProps) {
  return (
    <section className="relative pt-24 sm:pt-28 pb-6 sm:pb-8 px-4 sm:px-6 font-sans text-center">
      <div className="relative z-10 max-w-4xl mx-auto space-y-3 sm:space-y-4">
        {badge && (
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A1C3A]/10 text-[#0A1C3A] border border-[#0A1C3A]/20 text-xs font-extrabold uppercase tracking-widest shadow-xs">
            {badge}
          </div>
        )}

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#0A1C3A] leading-tight">
          {title}
        </h1>

        {subtitle && (
          <p className="text-slate-600 text-xs sm:text-sm sm:text-base max-w-2xl mx-auto font-medium leading-relaxed">
            {subtitle}
          </p>
        )}

        {children}
      </div>
    </section>
  );
}
