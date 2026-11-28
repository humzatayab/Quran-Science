import React from 'react';
import { Sun, Moon, BookOpen } from 'lucide-react';
import { useSettings } from '../hooks/useSettings';
import { ThemeMode } from '../types';

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useSettings();

  const themes: { id: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { id: 'light', label: 'Light', icon: <Sun className="w-4 h-4" /> },
    { id: 'sepia', label: 'Sepia', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'dark', label: 'Dark', icon: <Moon className="w-4 h-4" /> },
  ];

  return (
    <div className="flex items-center bg-black/5 dark:bg-white/10 p-0.5 rounded-lg border border-black/5 dark:border-white/10">
      {themes.map((t) => (
        <button
          key={t.id}
          onClick={() => setTheme(t.id)}
          aria-label={`Switch to ${t.label} theme`}
          className={`px-2 py-1 rounded-md text-xs font-medium flex items-center gap-1 transition-all ${
            theme === t.id
              ? 'bg-white dark:bg-[#1A211D] text-brand-green dark:text-emerald-400 shadow-sm'
              : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark'
          }`}
          title={t.label}
        >
          {t.icon}
          <span className="hidden sm:inline">{t.label}</span>
        </button>
      ))}
    </div>
  );
};
