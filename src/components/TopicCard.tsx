import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, BookOpen, Calendar, Headphones } from 'lucide-react';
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
      ? 'موضوع کا مطالعہ'
      : language === 'ar'
      ? 'قراءة الموضوع'
      : 'Read topic';

  return (
    <Link
      to={`/topics/${topic.slug}`}
      className="p-4 sm:p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green dark:hover:border-emerald-500 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
    >
      <div className="space-y-3">
        {/* Category & Status & Correlation Tier */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-brand-green/10 text-brand-green dark:text-emerald-400">
              {topic.category.replace('-', ' ')}
            </span>
            {topic.evidenceType && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                {topic.evidenceType.replace('-', ' ')}
              </span>
            )}
            <StatusBadge status={topic.scienceStatus || 'established'} showTooltip={false} />
          </div>

          <span
            className={`text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full capitalize ${
              topic.interpretationStrength === 'explicit'
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
            }`}
          >
            {topic.interpretationStrength}
          </span>
        </div>

        {/* Titles */}
        <div className="space-y-1.5">
          <h2 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors leading-snug">
            {topic.title.en}
          </h2>
          <p className="font-urdu text-sm sm:text-base text-brand-green dark:text-emerald-400 pt-0.5" dir="rtl">
            {topic.title.ur}
          </p>
          {topic.title.ar && (
            <div className="pt-1 flex items-center" dir="rtl">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark text-xs font-arabic font-semibold text-text-mutedLight dark:text-text-mutedDark shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0"></span>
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
      <div className="mt-4 pt-3 border-t border-border-light dark:border-border-dark flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-brand-gold font-medium truncate">
          <span className="inline-flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" />
            {ayahCount > 0 ? (
              <span>{ayahCount} {ayahCount === 1 ? 'Ayah' : 'Ayat'}</span>
            ) : hadithCount > 0 ? (
              <span>{hadithCount} {hadithCount === 1 ? 'Hadith' : 'Ahadith'}</span>
            ) : (
              <span>Documented</span>
            )}
          </span>
          {primaryDiscovery && (
            <span className="hidden sm:inline-flex items-center gap-1 opacity-80">
              • <Calendar className="w-3.5 h-3.5" />
              <span>{primaryDiscovery.year}</span>
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-md">
            <Headphones className="w-3 h-3" />
            <span className="hidden sm:inline">Audio</span>
          </span>
        </div>

        <span className="font-semibold text-brand-green dark:text-emerald-400 flex items-center gap-1 shrink-0 text-xs">
          <span>{readTopicLabel}</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </Link>
  );
};
