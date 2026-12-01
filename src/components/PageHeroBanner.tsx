import React from 'react';

interface PageHeroBannerProps {
  imageSrc: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  urduTitle?: string;
  badge?: React.ReactNode;
  children?: React.ReactNode;
  dir?: 'ltr' | 'rtl';
}

export const PageHeroBanner: React.FC<PageHeroBannerProps> = ({
  imageSrc,
  title,
  subtitle,
  urduTitle,
  badge,
  children,
  dir = 'ltr',
}) => {
  return (
    <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-border-light/40 dark:border-white/10 shadow-lg min-h-[200px] sm:min-h-[240px] lg:min-h-[270px] flex items-center bg-[#09120F]">
      {/* Background Artwork */}
      <img
        src={imageSrc}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-right select-none pointer-events-none"
      />

      {/* Left-Side Dark Gradient Scrim for Crisp Text Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#070D0B]/95 via-[#070D0B]/75 sm:via-[#070D0B]/60 to-[#070D0B]/15"
      />

      {/* Foreground Text Container (Left-Aligned, Compact Size) */}
      <div
        className="relative z-10 w-full max-w-xl p-5 sm:p-8 lg:p-10 space-y-2.5"
        dir={dir}
      >
        {badge && <div>{badge}</div>}

        <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-snug">
          {title}
        </h1>

        {urduTitle && (
          <p
            className="font-urdu text-sm sm:text-base text-emerald-300 font-bold leading-relaxed"
            dir="rtl"
          >
            {urduTitle}
          </p>
        )}

        {subtitle && (
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            {subtitle}
          </p>
        )}

        {children && <div className="pt-1.5">{children}</div>}
      </div>
    </section>
  );
};

export default PageHeroBanner;
