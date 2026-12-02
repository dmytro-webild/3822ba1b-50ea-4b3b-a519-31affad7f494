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
    <section className="relative overflow-hidden bg-transparent pt-28 sm:pt-32 pb-10 sm:pb-14 px-4 sm:px-6">
      {/* Continuous light background styling */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-3 sm:space-y-4 font-sans">
        {badge && (
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100/90 text-[#0A1C3A] border border-sky-300 text-xs font-extrabold uppercase tracking-widest backdrop-blur-md shadow-xs">
            {badge}
          </div>
        )}

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#0A1C3A] leading-tight">
          {title}
        </h1>

        {subtitle && (
          <p className="text-[#0A1C3A] text-xs sm:text-sm sm:text-base max-w-2xl mx-auto font-medium leading-relaxed">
            {subtitle}
          </p>
        )}

        {children}
      </div>
    </section>
  );
}
