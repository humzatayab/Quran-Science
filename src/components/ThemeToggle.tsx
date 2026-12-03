import React from 'react';
import { Sun, Moon, BookOpen, Sparkles, Flame, Compass } from 'lucide-react';
import { useSettings } from '../hooks/useSettings';
import { ThemeMode } from '../types';

export const THEME_CATALOG: Array<{
  id: ThemeMode;
  name: string;
  subtitle: string;
  bgPreview: string;
  surfacePreview: string;
  accentPreview: string;
  icon: React.ReactNode;
}> = [
  {
    id: 'light',
    name: 'Crisp Paper',
    subtitle: 'Soft daylight white',
    bgPreview: '#FAFAF8',
    surfacePreview: '#FFFFFF',
    accentPreview: '#1F5C4D',
    icon: <Sun className="w-3.5 h-3.5" />,
  },
  {
    id: 'sepia',
    name: 'Warm Sepia',
    subtitle: 'Parchment eye-comfort',
    bgPreview: '#F6F1E7',
    surfacePreview: '#EDE5D4',
    accentPreview: '#A9833B',
    icon: <BookOpen className="w-3.5 h-3.5" />,
  },
  {
    id: 'dark',
    name: 'Deep Forest',
    subtitle: 'Signature dark emerald',
    bgPreview: '#121614',
    surfacePreview: '#1A211D',
    accentPreview: '#2B7A66',
    icon: <Moon className="w-3.5 h-3.5" />,
  },
  {
    id: 'midnight',
    name: 'Midnight Sapphire',
    subtitle: 'Royal navy night mode',
    bgPreview: '#090F1D',
    surfacePreview: '#111A2E',
    accentPreview: '#0EA5E9',
    icon: <Sparkles className="w-3.5 h-3.5" />,
  },
  {
    id: 'rosewood',
    name: 'Madinah Rosewood',
    subtitle: 'Deep plum & warm gold',
    bgPreview: '#160D12',
    surfacePreview: '#22141C',
    accentPreview: '#BE185D',
    icon: <Flame className="w-3.5 h-3.5" />,
  },
  {
    id: 'desert',
    name: 'Golden Desert',
    subtitle: 'Warm sandstone daylight',
    bgPreview: '#F5EFE2',
    surfacePreview: '#FFFBF2',
    accentPreview: '#B8860B',
    icon: <Compass className="w-3.5 h-3.5" />,
  },
];

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme, headerThemes } = useSettings();

  const pinnedThemes = (headerThemes && headerThemes.length === 3
    ? headerThemes
    : (['light', 'sepia', 'dark'] as ThemeMode[])
  )
    .map((id) => THEME_CATALOG.find((t) => t.id === id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div
      className="flex items-center bg-black/5 dark:bg-white/10 p-0.5 rounded-lg border border-black/5 dark:border-white/10"
      role="group"
      aria-label="Theme mode switcher"
    >
      {pinnedThemes.map((t) => (
        <button
          key={t.id}
          onClick={() => setTheme(t.id)}
          aria-label={t.name}
          title={t.name}
          className={`p-1.5 rounded-md text-xs font-medium flex items-center justify-center transition-all ${
            theme === t.id
              ? 'bg-white dark:bg-[#1A211D] text-brand-green dark:text-emerald-400 shadow-xs'
              : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark'
          }`}
        >
          {t.icon}
          <span className="sr-only">{t.name}</span>
        </button>
      ))}
    </div>
  );
};
