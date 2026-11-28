import React from 'react';
import { Globe } from 'lucide-react';
import { useSettings } from '../hooks/useSettings';
import { AppLanguage } from '../types';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useSettings();

  const languages: { code: AppLanguage; label: string; nativeName: string }[] = [
    { code: 'en', label: 'English', nativeName: 'English' },
    { code: 'ur', label: 'Urdu', nativeName: 'اردو' },
    { code: 'ar', label: 'Arabic', nativeName: 'العربية' },
  ];

  return (
    <div className="relative inline-flex items-center">
      <div className="flex items-center gap-1 bg-black/5 dark:bg-white/10 rounded-lg p-0.5 border border-black/5 dark:border-white/10">
        <Globe className="w-3.5 h-3.5 ml-1.5 text-text-mutedLight dark:text-text-mutedDark" />
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            aria-label={`Switch language to ${lang.label}`}
            className={`px-2 py-1 rounded-md text-xs font-medium transition-all ${
              language === lang.code
                ? 'bg-white dark:bg-[#1A211D] text-brand-green dark:text-emerald-400 shadow-sm font-bold'
                : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark'
            }`}
          >
            {lang.nativeName}
          </button>
        ))}
      </div>
    </div>
  );
};
