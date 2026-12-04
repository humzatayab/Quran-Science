import React, { useState } from 'react';
import { Copy, Check, ShieldCheck, BookOpen } from 'lucide-react';
import { TopicHadithRef } from '../types';
import { useSettings } from '../hooks/useSettings';

interface HadithCardProps {
  hadith: TopicHadithRef;
}

export const HadithCard: React.FC<HadithCardProps> = ({ hadith }) => {
  const [copied, setCopied] = useState(false);
  const { arabicFontSize, translationFontSize } = useSettings();

  const handleCopy = () => {
    let text = `${hadith.collection} - Hadith #${hadith.hadithNumber} (Grade: ${hadith.grade})\n\n`;
    if (hadith.arabicText) text += `${hadith.arabicText}\n\n`;
    if (hadith.englishText) text += `"${hadith.englishText}"\n\n`;
    if (hadith.urduText) text += `"${hadith.urduText}"\n\n`;
    text += `Relevance: ${hadith.relevance.en}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl border border-amber-900/15 dark:border-amber-400/15 bg-surface-light dark:bg-surface-dark space-y-4 shadow-sm">
      {/* Header with collection, number, and grade */}
      <div className="flex items-center justify-between pb-3 border-b border-border-light dark:border-border-dark gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-mono font-bold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{hadith.collection} #{hadith.hadithNumber}</span>
          </span>
          {hadith.bookNumber && (
            <span className="text-xs text-text-mutedLight dark:text-text-mutedDark">
              Book {hadith.bookNumber}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
              hadith.grade === 'Sahih'
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>
              {hadith.grade}
              {hadith.gradedBy ? ` • ${hadith.gradedBy}` : ''}
            </span>
          </span>

          <button
            onClick={handleCopy}
            className={`p-1.5 rounded-lg border text-xs font-medium transition-all ${
              copied
                ? 'bg-emerald-500 text-white border-emerald-500'
                : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green hover:bg-black/5 dark:hover:bg-white/5'
            }`}
            title="Copy Hadith"
            aria-label="Copy Hadith"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Arabic Hadith Text in minimal box */}
      {hadith.arabicText && (
        <div className="p-4 sm:p-5 rounded-2xl bg-surfaceElevated-light/80 dark:bg-surfaceElevated-dark/80 border border-border-light dark:border-border-dark shadow-xs">
          <div
            className="font-arabic-prose text-text-light dark:text-text-dark text-center px-1 sm:px-4 leading-loose select-text"
            style={{ fontSize: `${arabicFontSize - 4}px` }}
            dir="rtl"
          >
            {hadith.arabicText}
          </div>
        </div>
      )}

      {/* Roman Urdu Translation (when available) */}
      {hadith.romanUrduText && (
        <div className="pt-2 border-t border-border-light dark:border-border-dark space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-brand-green dark:text-emerald-400">
            Roman Urdu Translation
          </span>
          <p
            className="text-text-light dark:text-text-dark leading-relaxed"
            style={{ fontSize: `${translationFontSize}px` }}
          >
            "{hadith.romanUrduText}"
          </p>
        </div>
      )}

      {/* English Translation */}
      {hadith.englishText && (
        <div className="pt-2 border-t border-border-light dark:border-border-dark space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark">
            English Translation
          </span>
          <p
            className="text-text-light dark:text-text-dark italic leading-relaxed"
            style={{ fontSize: `${translationFontSize}px` }}
          >
            "{hadith.englishText}"
          </p>
        </div>
      )}

      {/* Urdu Translation with generous line spacing */}
      {hadith.urduText && (
        <div className="pt-2 space-y-1.5" dir="rtl">
          <span className="text-[10px] font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark">
            اردو ترجمہ
          </span>
          <p
            className="font-urdu text-brand-green dark:text-emerald-400 font-medium"
            style={{ fontSize: `${translationFontSize + 2}px` }}
          >
            "{hadith.urduText}"
          </p>
        </div>
      )}

      {/* Relevance Note */}
      <div className="p-3.5 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark space-y-1 text-xs">
        <span className="font-bold text-text-light dark:text-text-dark">Relevance to Scientific Topic:</span>
        <p className="text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
          {hadith.relevance.en}
        </p>
        {hadith.relevance.ur && (
          <p className="font-urdu text-text-mutedLight dark:text-text-mutedDark pt-1" dir="rtl">
            {hadith.relevance.ur}
          </p>
        )}
      </div>
    </div>
  );
};
