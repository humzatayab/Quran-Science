import React from 'react';
import { Calendar, User, Building, FileText, ExternalLink } from 'lucide-react';
import { DiscoveryItem } from '../types';

interface DiscoveryTimelineProps {
  discoveries: DiscoveryItem[];
  title?: string;
}

export const DiscoveryTimeline: React.FC<DiscoveryTimelineProps> = ({ discoveries, title }) => {
  if (!discoveries || discoveries.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-brand-gold" />
        <h2 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark">
          {title || 'Empirical Discoveries & Scientific Milestones'}
        </h2>
      </div>

      <div className="space-y-3.5">
        {discoveries.map((item, idx) => (
          <div
            key={idx}
            className="p-4 sm:p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3 shadow-sm"
          >
            {/* Header: Scientist & Year */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-2.5 border-b border-border-light dark:border-border-dark">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-brand-green/10 text-brand-green dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <span className="font-bold text-sm sm:text-base text-text-light dark:text-text-dark">
                  {item.scientist}
                </span>
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10 text-brand-gold">
                  {item.year}
                </span>
              </div>

              {item.institution && (
                <div className="flex items-center gap-1.5 text-xs text-text-mutedLight dark:text-text-mutedDark">
                  <Building className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.institution}</span>
                </div>
              )}
            </div>

            {/* Description in EN & UR */}
            <div className="space-y-2 text-xs sm:text-sm">
              <p className="text-text-light dark:text-text-dark leading-relaxed">
                {item.description.en}
              </p>
              {item.description.ur && (
                <p className="font-urdu text-text-mutedLight dark:text-text-mutedDark pt-1" dir="rtl">
                  {item.description.ur}
                </p>
              )}
            </div>

            {/* Citation & Offline reference */}
            <div className="pt-2 text-xs font-medium text-brand-gold flex flex-wrap items-center justify-between gap-2 border-t border-border-light dark:border-border-dark">
              <div className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span className="text-text-mutedLight dark:text-text-mutedDark">Citation:</span>
                <span className="font-semibold text-text-light dark:text-text-dark">{item.sourceTitle}</span>
              </div>

              {item.sourceUrl && (
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-brand-green dark:text-emerald-400 hover:underline text-[11px]"
                  title="View primary academic source (requires internet)"
                >
                  <span>Journal Archive</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
