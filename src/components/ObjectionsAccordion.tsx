import React, { useState } from 'react';
import { ChevronDown, ShieldAlert, BookOpen, ExternalLink } from 'lucide-react';
import { ObjectionItem } from '../types';

interface ObjectionsAccordionProps {
  objections: ObjectionItem[];
  title?: string;
}

export const ObjectionsAccordion: React.FC<ObjectionsAccordionProps> = ({ objections, title }) => {
  const [openIndexes, setOpenIndexes] = useState<number[]>([0]); // First item open by default

  const toggleIndex = (index: number) => {
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  if (!objections || objections.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between pb-1.5 border-b border-border-light dark:border-border-dark">
        <div className="flex items-center gap-2 text-text-light dark:text-text-dark">
          <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          <h2 className="text-base sm:text-lg font-bold">
            {title || 'Critical Inquiries, Objections & Scholarly Responses'}
          </h2>
        </div>
        <span className="text-xs text-text-mutedLight dark:text-text-mutedDark">
          {objections.length} {objections.length === 1 ? 'Inquiry' : 'Inquiries'}
        </span>
      </div>

      <div className="space-y-3">
        {objections.map((item, idx) => {
          const isOpen = openIndexes.includes(idx);
          const panelId = `objection-panel-${idx}`;
          const buttonId = `objection-btn-${idx}`;

          return (
            <div
              key={idx}
              className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark overflow-hidden transition-all shadow-xs"
            >
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleIndex(idx)}
                className="w-full p-4 sm:p-5 flex items-start justify-between gap-3 text-left hover:bg-black/5 dark:hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
              >
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    Q{idx + 1}
                  </span>
                  <div className="space-y-1">
                    <span className="text-sm sm:text-base font-bold text-text-light dark:text-text-dark block font-sans">
                      {item.question.en}
                    </span>
                    {item.question.ur && (
                      <span className="font-urdu text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark block" dir="rtl">
                        {item.question.ur}
                      </span>
                    )}
                  </div>
                </div>

                <ChevronDown
                  className={`w-5 h-5 text-text-mutedLight dark:text-text-mutedDark shrink-0 transition-transform duration-200 mt-1 ${
                    isOpen ? 'rotate-180 text-brand-green dark:text-emerald-400' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="px-4 pb-5 sm:px-6 sm:pb-6 pt-2 border-t border-border-light/60 dark:border-border-dark/60 space-y-4 bg-surfaceElevated-light/40 dark:bg-surfaceElevated-dark/40"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-brand-green dark:text-emerald-400 uppercase tracking-wider">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Academic &amp; Exegetical Evaluation</span>
                  </div>

                  <p className="text-xs sm:text-sm text-text-light dark:text-text-dark leading-relaxed font-sans">
                    {item.response.en}
                  </p>

                  {item.response.ur && (
                    <div className="p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark" dir="rtl">
                      <p className="font-urdu text-sm text-text-light dark:text-text-dark font-medium">
                        {item.response.ur}
                      </p>
                    </div>
                  )}

                  {item.sources && item.sources.length > 0 && (
                    <div className="pt-2 border-t border-border-light dark:border-border-dark text-xs flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-text-mutedLight dark:text-text-mutedDark">Citations:</span>
                      {item.sources.map((src, sIdx) => (
                        <span key={sIdx} className="inline-flex items-center gap-1 text-brand-gold">
                          <span>{src.title}</span>
                          {src.url && (
                            <a
                              href={src.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-brand-green hover:underline inline-flex items-center"
                            >
                              <ExternalLink className="w-3 h-3 ml-0.5" />
                            </a>
                          )}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
