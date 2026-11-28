import React from 'react';
import { X, Sparkles, UserCheck, Calendar, HeartHandshake, Compass, Scale, Award, BookMarked, Quote, Flame, Sun, Info } from 'lucide-react';
import { ANNOTATION_CONFIGS } from '../lib/linkIndex';
import { AnnotationType } from '../types';

interface BadgeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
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
  Info,
};

export const BadgeGuideModal: React.FC<BadgeGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const entries = Object.entries(ANNOTATION_CONFIGS) as [AnnotationType, typeof ANNOTATION_CONFIGS[AnnotationType]][];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark p-5 sm:p-7 space-y-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-border-light dark:border-border-dark">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-brand-green/10 dark:bg-brand-green/20 text-brand-green flex items-center justify-center">
              <Info className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark">
                Quran Browser Badge Guide &amp; Index
              </h3>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                What each categorical badge signifies on Surahs and Ayat
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {entries.map(([type, config]) => {
            const IconComponent = ICONS[config.iconName] || Sparkles;

            return (
              <div
                key={type}
                className="p-3.5 rounded-2xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark/50 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border ${config.badgeClass}`}
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                    <span>{config.label.en}</span>
                  </span>
                  <span className="font-urdu text-xs text-text-mutedLight dark:text-text-mutedDark" dir="rtl">
                    {config.label.ur}
                  </span>
                </div>
                <p className="text-xs text-text-light dark:text-text-dark leading-relaxed">
                  {config.description.en}
                </p>
                <p className="font-urdu text-[11px] text-text-mutedLight dark:text-text-mutedDark leading-relaxed pt-0.5" dir="rtl">
                  {config.description.ur}
                </p>
              </div>
            );
          })}
        </div>

        <div className="pt-2 text-center">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold hover:bg-brand-greenHover transition-all shadow-sm"
          >
            Got it, thanks!
          </button>
        </div>
      </div>
    </div>
  );
};
