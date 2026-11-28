import React from 'react';
import { Globe } from 'lucide-react';
import { useSettings } from '../hooks/useSettings';
import { AppLanguage } from '../types';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useSettings();

  const languages: { code: AppLanguage; label: string; display: string }[] = [
    { code: 'en', label: 'English', display: 'EN' },
    { code: 'ur', label: 'Urdu', display: 'اردو' },
    { code: 'ar', label: 'Arabic', display: 'عربي' },
  ];

  return (
    <div className="relative inline-flex items-center">
      <div className="flex items-center gap-0.5 bg-black/5 dark:bg-white/10 rounded-lg p-0.5 border border-black/5 dark:border-white/10" role="group" aria-label="Language selector">
        <Globe className="w-3.5 h-3.5 mx-1 text-text-mutedLight dark:text-text-mutedDark" />
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            aria-label={`Switch language to ${lang.label}`}
            title={lang.label}
            className={`px-1.5 py-1 rounded-md text-xs font-medium transition-all ${
              language === lang.code
                ? 'bg-white dark:bg-[#1A211D] text-brand-green dark:text-emerald-400 shadow-xs font-bold'
                : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark'
            }`}
          >
            {lang.display}
          </button>
        ))}
      </div>
    </div>
  );
};
