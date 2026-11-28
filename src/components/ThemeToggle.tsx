import React from 'react';
import { Sun, Moon, BookOpen } from 'lucide-react';
import { useSettings } from '../hooks/useSettings';
import { ThemeMode } from '../types';

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useSettings();

  const themes: { id: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { id: 'light', label: 'Light Theme', icon: <Sun className="w-3.5 h-3.5" /> },
    { id: 'sepia', label: 'Sepia Eye-comfort', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'dark', label: 'Dark Theme', icon: <Moon className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="flex items-center bg-black/5 dark:bg-white/10 p-0.5 rounded-lg border border-black/5 dark:border-white/10" role="group" aria-label="Theme mode switcher">
      {themes.map((t) => (
        <button
          key={t.id}
          onClick={() => setTheme(t.id)}
          aria-label={t.label}
          title={t.label}
          className={`p-1.5 rounded-md text-xs font-medium flex items-center justify-center transition-all ${
            theme === t.id
              ? 'bg-white dark:bg-[#1A211D] text-brand-green dark:text-emerald-400 shadow-xs'
              : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark'
          }`}
        >
          {t.icon}
          <span className="sr-only">{t.label}</span>
        </button>
      ))}
    </div>
  );
};
