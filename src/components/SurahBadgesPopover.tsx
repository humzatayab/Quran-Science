import React from 'react';
import { X, ExternalLink, Sparkles, UserCheck, Calendar, HeartHandshake, Compass, Scale, Award, BookMarked, Quote, Flame, Sun } from 'lucide-react';
import { Annotation, AnnotationType } from '../types';
import { ANNOTATION_CONFIGS } from '../lib/linkIndex';

interface SurahBadgesPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  surahNumber: number;
  surahName: string;
  badgeGroups: Array<{ type: AnnotationType; count: number; items: Annotation[] }>;
  onSelectAyah?: (ayah: number) => void;
}

const ICONS: Record<string, React.FC<{ className?: string }>> = {
  Sparkles,
  UserCheck,
  Calendar,
  HeartHandshake,
  Compass,
  Scale,
  Award,
  BookMarked,
  Quote,
  Flame,
  Sun,
};

export const SurahBadgesPopover: React.FC<SurahBadgesPopoverProps> = ({
  isOpen,
  onClose,
  surahNumber,
  surahName,
  badgeGroups,
  onSelectAyah,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-3xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark p-5 sm:p-6 space-y-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-border-light dark:border-border-dark">
          <div>
            <span className="text-xs font-mono font-bold text-brand-green dark:text-emerald-400">
              SURAH {surahNumber}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark">
              {surahName} • Categorical Index
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-text-mutedLight dark:text-text-mutedDark transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Group list */}
        <div className="space-y-4">
          {badgeGroups.map(({ type, items }) => {
            const config = ANNOTATION_CONFIGS[type];
            if (!config) return null;
            const IconComponent = ICONS[config.iconName] || Sparkles;

            return (
              <div
                key={type}
                className="p-3.5 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark space-y-2.5"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-xs font-bold border ${config.badgeClass}`}
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                    <span>{config.label.en}</span>
                    <span className="opacity-70 font-mono">({items.length})</span>
                  </span>
                </div>

                <div className="space-y-2">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        if (onSelectAyah) {
                          onSelectAyah(item.ayahStart);
                          onClose();
                        }
                      }}
                      className="p-2.5 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark hover:border-brand-green cursor-pointer transition-all flex items-start justify-between gap-2 group"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-bold text-text-light dark:text-text-dark group-hover:text-brand-green transition-colors">
                            {item.title.en}
                          </span>
                          {item.title.ur && (
                            <span className="font-urdu text-[11px] text-text-mutedLight dark:text-text-mutedDark">
                              ({item.title.ur})
                            </span>
                          )}
                        </div>
                        {item.summary && (
                          <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark line-clamp-2">
                            {item.summary.en}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-1 shrink-0 text-brand-green dark:text-emerald-400 font-mono text-xs font-semibold">
                        <span>
                          {item.ayahStart}
                          {item.ayahEnd && item.ayahEnd !== item.ayahStart ? `-${item.ayahEnd}` : ''}
                        </span>
                        <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
