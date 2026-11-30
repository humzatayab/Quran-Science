import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, ArrowRight } from 'lucide-react';
import { ResolvedTopic } from '../types';
import { StatusBadge } from './StatusBadge';
import { useSettings } from '../hooks/useSettings';

interface TopicCardProps {
  topic: ResolvedTopic;
}

export const TopicCard: React.FC<TopicCardProps> = ({ topic }) => {
  const { language } = useSettings();
  const primaryDiscovery = topic.discovery?.[0];
  const ayahCount = topic.ayat?.length || 0;
  const hadithCount = topic.hadith?.length || 0;

  const readTopicLabel =
    language === 'ur'
      ? 'مطالعہ کریں'
      : language === 'ar'
      ? 'قراءة البحث'
      : 'Read Study';

  return (
    <Link
      to={`/topics/${topic.slug}`}
      className="relative overflow-hidden p-5 sm:p-6 rounded-3xl border border-border-light dark:border-border-dark bg-gradient-to-b from-surface-light to-surfaceElevated-light dark:from-surface-dark dark:to-surfaceElevated-dark hover:border-brand-green/60 dark:hover:border-emerald-400/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
    >
      {/* Top subtle highlight glow */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-green/40 dark:via-emerald-400/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="space-y-3.5 z-10">
        {/* Category Pill & Correlation Badge */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1 text-[11px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-lg bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 border border-brand-green/20">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-green dark:bg-emerald-400" />
              <span>{topic.category.replace('-', ' ')}</span>
            </span>

            <StatusBadge status={topic.scienceStatus || 'established'} showTooltip={false} />
          </div>

          <span
            className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full capitalize border ${
              topic.interpretationStrength === 'explicit'
                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30'
            }`}
          >
            {topic.interpretationStrength} Correlation
          </span>
        </div>

        {/* Titles */}
        <div className="space-y-1.5">
          <h2 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors leading-snug">
            {topic.title.en}
          </h2>
          <p className="font-urdu text-sm sm:text-base text-brand-green dark:text-emerald-400 font-medium leading-[2.4]" dir="rtl">
            {topic.title.ur}
          </p>
          {topic.title.ar && (
            <div className="pt-0.5 flex items-center" dir="rtl">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-black/5 dark:bg-white/5 text-xs font-arabic font-medium text-text-mutedLight dark:text-text-mutedDark">
                <span>{topic.title.ar}</span>
              </span>
            </div>
          )}
        </div>

        {/* Summary */}
        <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark line-clamp-2 leading-relaxed">
          {topic.summary.en}
        </p>
      </div>

      {/* Footer Info */}
      <div className="mt-5 pt-3.5 border-t border-border-light dark:border-border-dark flex items-center justify-between gap-2 text-xs z-10">
        <div className="flex items-center gap-2 text-brand-gold font-medium truncate">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-brand-gold/10 text-brand-gold border border-brand-gold/20 font-mono text-[11px] font-bold">
            <BookOpen className="w-3.5 h-3.5" />
            {ayahCount > 0 ? (
              <span>{ayahCount} {ayahCount === 1 ? 'Ayah' : 'Ayat'}</span>
            ) : hadithCount > 0 ? (
              <span>{hadithCount} {hadithCount === 1 ? 'Hadith' : 'Ahadith'}</span>
            ) : (
              <span>Verified</span>
            )}
          </span>
          {primaryDiscovery && (
            <span className="hidden sm:inline-flex items-center gap-1 text-text-mutedLight dark:text-text-mutedDark font-sans text-[11px]">
              • <Calendar className="w-3 h-3 opacity-60" />
              <span>{primaryDiscovery.year} Discovery</span>
            </span>
          )}
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-green dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform">
          <span>{readTopicLabel}</span>
          <div className="w-6 h-6 rounded-full bg-brand-green/10 dark:bg-brand-green/20 flex items-center justify-center text-brand-green dark:text-emerald-400 group-hover:bg-brand-green group-hover:text-white transition-colors">
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </span>
      </div>
    </Link>
  );
};
