import React from 'react';
import { Scale } from 'lucide-react';
import { InterpretationStrength } from '../types';

interface ScholarlyNoteProps {
  note: {
    en: string;
    ur: string;
  };
  strength: InterpretationStrength;
  title?: string;
}

export const ScholarlyNote: React.FC<ScholarlyNoteProps> = ({ note, strength, title }) => {
  return (
    <section className="p-4 sm:p-6 rounded-2xl border border-amber-300/80 dark:border-amber-800/60 bg-amber-50/60 dark:bg-amber-950/25 space-y-3.5 shadow-sm">
      <div className="flex items-center justify-between gap-2 flex-wrap pb-2 border-b border-amber-200/80 dark:border-amber-900/40">
        <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300">
          <Scale className="w-5 h-5 shrink-0" />
          <h3 className="font-bold text-sm sm:text-base">
            {title || 'Scholarly Exegesis & Critical Academic Note'}
          </h3>
        </div>

        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-200/80 dark:bg-amber-900/60 text-amber-950 dark:text-amber-200 capitalize">
          {strength} Correlation
        </span>
      </div>

      <p className="text-xs sm:text-sm text-amber-950/90 dark:text-amber-100/90 leading-relaxed font-sans">
        {note.en}
      </p>

      {note.ur && (
        <div className="pt-2 border-t border-amber-200/60 dark:border-amber-900/40" dir="rtl">
          <p className="font-urdu text-sm sm:text-base text-amber-950/90 dark:text-amber-100/90">
            {note.ur}
          </p>
        </div>
      )}
    </section>
  );
};
