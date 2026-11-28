import React from 'react';
import { BookOpen, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-200">
      <div className="pb-4 border-b border-border-light dark:border-border-dark space-y-2">
        <h1 className="text-3xl font-extrabold text-text-light dark:text-text-dark">
          About "Quran &amp; Science"
        </h1>
        <p className="text-sm text-text-mutedLight dark:text-text-mutedDark">
          An offline-first educational platform presenting scientific concepts alongside authentic Islamic scripture.
        </p>
      </div>

      <div className="prose dark:prose-invert max-w-none text-sm space-y-4 text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
        <p>
          The <strong>Quran &amp; Science</strong> project was engineered to deliver a dependable, scholarly, and technically pristine offline reference for researchers, students, and curious readers worldwide.
        </p>

        <p>
          Unlike unverified internet lists, every ayah cited in this app is sourced directly from verified digital archives (Tanzil.net), paired with authentic Hadith collections (with strict grading), and accompanied by verifiable scientific literature citations from recognized bodies like NASA and peer-reviewed journals.
        </p>

        <div className="p-5 rounded-2xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark space-y-3 not-prose my-6">
          <h3 className="font-bold text-base text-text-light dark:text-text-dark">App Highlights</h3>
          <ul className="space-y-2 text-xs">
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-green" />
              <span>100% Offline PWA - Works in airplanes, remote locations, and without internet.</span>
            </li>
            <li className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-gold" />
              <span>Triple Language Display: Arabic, Urdu, and English.</span>
            </li>
            <li className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-green" />
              <span>Academic integrity: No overreaching claims; clear distinction between explicit, indicative, and debated topics.</span>
            </li>
          </ul>
        </div>

        <p>
          For more details on how topics and ayat are selected and reviewed, please consult our{' '}
          <Link to="/methodology" className="text-brand-green dark:text-emerald-400 font-semibold underline">
            Methodology &amp; Standards
          </Link>{' '}
          page.
        </p>
      </div>
    </div>
  );
};
