import React from 'react';
import { BookOpen, Quote } from 'lucide-react';
import { TafsirSnippet } from '../types';

interface TafsirSnippetsProps {
  snippets: TafsirSnippet[];
}

export const TafsirSnippets: React.FC<TafsirSnippetsProps> = ({ snippets }) => {
  if (!snippets || snippets.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between pb-1.5 border-b border-border-light dark:border-border-dark">
        <div className="flex items-center gap-2 text-text-light dark:text-text-dark">
          <BookOpen className="w-5 h-5 text-brand-green dark:text-emerald-400" />
          <h2 className="text-base sm:text-lg font-bold">
            Classical Exegesis &amp; Tafsir Commentary ({snippets.length})
          </h2>
        </div>
        <span className="text-xs text-brand-gold font-medium">
          Authoritative Classical Exegetes
        </span>
      </div>

      <div className="space-y-3.5">
        {snippets.map((snip, idx) => (
          <div
            key={idx}
            className="p-4 sm:p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3 shadow-xs"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap pb-2 border-b border-black/5 dark:border-white/5">
              <div className="flex items-center gap-2">
                <Quote className="w-4 h-4 text-brand-gold" />
                <span className="font-bold text-xs sm:text-sm text-text-light dark:text-text-dark">
                  {snip.scholar}
                </span>
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/10 text-brand-gold">
                  Surah {snip.surah}:{snip.ayah}
                </span>
              </div>
              <span className="text-[11px] text-text-mutedLight dark:text-text-mutedDark italic">
                {snip.sourceTitle}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-text-light dark:text-text-dark leading-relaxed font-sans">
              "{snip.text.en}"
            </p>

            {snip.text.ur && (
              <div className="pt-2 border-t border-black/5 dark:border-white/5" dir="rtl">
                <p className="font-urdu text-sm text-brand-green dark:text-emerald-400 font-medium">
                  "{snip.text.ur}"
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
