import { create } from 'zustand';
import { AppSettings, ThemeMode, AppLanguage, UrduFontFamily, ArabicFontFamily } from '../types';

interface SettingsState extends AppSettings {
  headerThemes: ThemeMode[];
  setTheme: (theme: ThemeMode) => void;
  toggleHeaderTheme: (theme: ThemeMode) => void;
  setLanguage: (language: AppLanguage) => void;
  setArabicFontSize: (size: number) => void;
  setTranslationFontSize: (size: number) => void;
  setUrduFont: (font: UrduFontFamily) => void;
  setArabicFont: (font: ArabicFontFamily) => void;
  toggleTranslations: () => void;
  setShowTranslations: (show: boolean) => void;
  setShowUrdu: (show: boolean) => void;
  setShowEnglish: (show: boolean) => void;
  setFridayModeEnabled: (enabled: boolean) => void;
  resetDefaults: () => void;
}

const DEFAULT_HEADER_THEMES: ThemeMode[] = ['light', 'sepia', 'dark'];

const DEFAULT_SETTINGS: AppSettings & { headerThemes: ThemeMode[] } = {
  theme: 'dark',
  headerThemes: DEFAULT_HEADER_THEMES,
  language: 'en',
  arabicFontSize: 30, // Optimized default size for crystal-clear tashkeel identification
  translationFontSize: 16,
  urduFont: 'noto-nastaliq', // Default Screen Nastaliq typography
  arabicFont: 'uthmanic', // Official Quran.com King Fahd Complex Uthmanic Hafs by default
  showTranslations: true,
  showUrdu: true,
  showEnglish: true,
  fridayModeEnabled: true,
};

const STORAGE_KEY = 'aafaq_settings_v3';
const LEGACY_STORAGE_KEY_V2 = 'aafaq_settings_v2';
const LEGACY_STORAGE_KEY = 'quran_science_settings_v1';

const getInitialSettings = (): AppSettings => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    }
    // Migrate v2 storage to new dark mode + Screen Nastaliq defaults
    const savedV2 = localStorage.getItem(LEGACY_STORAGE_KEY_V2);
    if (savedV2) {
      const parsed = JSON.parse(savedV2);
      const migrated: AppSettings = {
        ...DEFAULT_SETTINGS,
        ...parsed,
        theme: parsed.theme === 'light' ? 'dark' : (parsed.theme || 'dark'),
        urduFont: parsed.urduFont === 'clean' ? 'noto-nastaliq' : (parsed.urduFont || 'noto-nastaliq'),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    }
    // Check legacy storage for backward compatibility, ensuring arabicFont is upgraded to uthmanic
    const legacySaved = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacySaved) {
      const parsed = JSON.parse(legacySaved);
      const migrated: AppSettings = {
        ...DEFAULT_SETTINGS,
        ...parsed,
        theme: 'dark',
        urduFont: 'noto-nastaliq',
        arabicFont: 'uthmanic', // Upgrade to Quran.com Uthmanic Hafs
        arabicFontSize: Math.max(parsed.arabicFontSize || 30, 28),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    }
  } catch (e) {
    console.warn('Failed to load settings from localStorage', e);
  }
  return DEFAULT_SETTINGS;
};

export const applyThemeToDocument = (theme: ThemeMode) => {
  const root = document.documentElement;
  root.classList.remove('dark', 'sepia', 'midnight', 'rosewood', 'desert');
  if (theme === 'dark') {
    root.classList.add('dark');
  } else if (theme === 'midnight') {
    root.classList.add('dark', 'midnight');
  } else if (theme === 'rosewood') {
    root.classList.add('dark', 'rosewood');
  } else if (theme === 'sepia') {
    root.classList.add('sepia');
  } else if (theme === 'desert') {
    root.classList.add('desert');
  }
};

export const applyLanguageToDocument = (lang: AppLanguage) => {
  const root = document.documentElement;
  root.setAttribute('lang', lang);
  if (lang === 'ur' || lang === 'ar') {
    root.setAttribute('dir', 'rtl');
  } else {
    root.setAttribute('dir', 'ltr');
  }
};

export const applyUrduFontToDocument = (font: UrduFontFamily) => {
  const root = document.documentElement;
  root.classList.remove('urdu-font-jameel', 'urdu-font-noto', 'urdu-font-clean');
  if (font === 'jameel') {
    root.classList.add('urdu-font-jameel');
  } else if (font === 'clean') {
    root.classList.add('urdu-font-clean');
  } else {
    root.classList.add('urdu-font-noto');
  }
};

export const applyArabicFontToDocument = (font: ArabicFontFamily) => {
  const root = document.documentElement;
  root.classList.remove('arabic-font-uthmanic', 'arabic-font-indopak', 'arabic-font-amiri');
  if (font === 'indopak') {
    root.classList.add('arabic-font-indopak');
  } else if (font === 'amiri') {
    root.classList.add('arabic-font-amiri');
  } else {
    root.classList.add('arabic-font-uthmanic');
  }
};

export const useSettings = create<SettingsState>((set, get) => {
  const initial = getInitialSettings();
  
  // Apply initial theme, direction, and font on load
  if (typeof window !== 'undefined') {
    applyThemeToDocument(initial.theme);
    applyLanguageToDocument(initial.language);
    applyUrduFontToDocument(initial.urduFont);
    applyArabicFontToDocument(initial.arabicFont);
  }

  const persistSettings = (state: Partial<AppSettings>) => {
    try {
      const current = get();
      const nextSettings: AppSettings = {
        theme: state.theme ?? current.theme,
        headerThemes: state.headerThemes ?? current.headerThemes,
        language: state.language ?? current.language,
        arabicFontSize: state.arabicFontSize ?? current.arabicFontSize,
        translationFontSize: state.translationFontSize ?? current.translationFontSize,
        urduFont: state.urduFont ?? current.urduFont,
        arabicFont: state.arabicFont ?? current.arabicFont,
        showTranslations: state.showTranslations ?? current.showTranslations,
        showUrdu: state.showUrdu ?? current.showUrdu,
        showEnglish: state.showEnglish ?? current.showEnglish,
        fridayModeEnabled: state.fridayModeEnabled ?? current.fridayModeEnabled ?? true,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSettings));
    } catch (e) {
      console.warn('Failed to save settings to localStorage', e);
    }
  };

  return {
    ...initial,
    headerThemes:
      Array.isArray(initial.headerThemes) && initial.headerThemes.length === 3
        ? initial.headerThemes
        : DEFAULT_HEADER_THEMES,
    setTheme: (theme: ThemeMode) => {
      applyThemeToDocument(theme);
      persistSettings({ theme });
      set({ theme });
    },
    toggleHeaderTheme: (theme: ThemeMode) => {
      const current = get().headerThemes;
      if (current.includes(theme)) return; // Already pinned; always keep 3 pinned in header
      const next = [...current.slice(1), theme].slice(0, 3);
      persistSettings({ headerThemes: next });
      set({ headerThemes: next });
    },
    setLanguage: (language: AppLanguage) => {
      applyLanguageToDocument(language);
      persistSettings({ language });
      set({ language });
    },
    setArabicFontSize: (arabicFontSize: number) => {
      persistSettings({ arabicFontSize });
      set({ arabicFontSize });
    },
    setTranslationFontSize: (translationFontSize: number) => {
      persistSettings({ translationFontSize });
      set({ translationFontSize });
    },
    setUrduFont: (urduFont: UrduFontFamily) => {
      applyUrduFontToDocument(urduFont);
      persistSettings({ urduFont });
      set({ urduFont });
    },
    setArabicFont: (arabicFont: ArabicFontFamily) => {
      applyArabicFontToDocument(arabicFont);
      persistSettings({ arabicFont });
      set({ arabicFont });
    },
    toggleTranslations: () => {
      const next = !get().showTranslations;
      persistSettings({ showTranslations: next });
      set({ showTranslations: next });
    },
    setShowTranslations: (showTranslations: boolean) => {
      persistSettings({ showTranslations });
      set({ showTranslations });
    },
    setShowUrdu: (showUrdu: boolean) => {
      persistSettings({ showUrdu });
      set({ showUrdu });
    },
    setShowEnglish: (showEnglish: boolean) => {
      persistSettings({ showEnglish });
      set({ showEnglish });
    },
    setFridayModeEnabled: (fridayModeEnabled: boolean) => {
      persistSettings({ fridayModeEnabled });
      set({ fridayModeEnabled });
    },
    resetDefaults: () => {
      applyThemeToDocument(DEFAULT_SETTINGS.theme);
      applyLanguageToDocument(DEFAULT_SETTINGS.language);
      applyUrduFontToDocument(DEFAULT_SETTINGS.urduFont);
      applyArabicFontToDocument(DEFAULT_SETTINGS.arabicFont);
      persistSettings(DEFAULT_SETTINGS);
      set({ ...DEFAULT_SETTINGS });
    },
  };
});
