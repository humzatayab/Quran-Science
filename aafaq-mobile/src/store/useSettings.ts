import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeMode } from '../theme/colors';
import { UrduFontKey } from '../theme/typography';
import { LanguageCode } from '../i18n/strings';

export interface SettingsState {
  theme: ThemeMode;
  language: LanguageCode;
  urduFont: UrduFontKey;
  arabicFontSize: number;
  translationFontSize: number;
  showEnglishTranslation: boolean;
  showUrduTranslation: boolean;
  hapticsEnabled: boolean;
  keepScreenAwake: boolean;
  dailyReminderEnabled: boolean;
  dailyReminderTime: string; // "09:00"

  // Actions
  setTheme: (theme: ThemeMode) => void;
  setLanguage: (lang: LanguageCode) => void;
  setUrduFont: (font: UrduFontKey) => void;
  setArabicFontSize: (size: number) => void;
  setTranslationFontSize: (size: number) => void;
  toggleEnglishTranslation: () => void;
  toggleUrduTranslation: () => void;
  setHapticsEnabled: (enabled: boolean) => void;
  setKeepScreenAwake: (enabled: boolean) => void;
  setDailyReminder: (enabled: boolean, time?: string) => void;
  resetDefaults: () => void;
}

const DEFAULT_SETTINGS = {
  theme: 'dark' as ThemeMode,
  language: 'en' as LanguageCode,
  urduFont: 'clean' as UrduFontKey,
  arabicFontSize: 28,
  translationFontSize: 16,
  showEnglishTranslation: true,
  showUrduTranslation: true,
  hapticsEnabled: true,
  keepScreenAwake: false,
  dailyReminderEnabled: false,
  dailyReminderTime: '08:30',
};

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,

      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      setUrduFont: (urduFont) => set({ urduFont }),
      setArabicFontSize: (arabicFontSize) => set({ arabicFontSize }),
      setTranslationFontSize: (translationFontSize) => set({ translationFontSize }),
      toggleEnglishTranslation: () =>
        set((state) => ({ showEnglishTranslation: !state.showEnglishTranslation })),
      toggleUrduTranslation: () =>
        set((state) => ({ showUrduTranslation: !state.showUrduTranslation })),
      setHapticsEnabled: (hapticsEnabled) => set({ hapticsEnabled }),
      setKeepScreenAwake: (keepScreenAwake) => set({ keepScreenAwake }),
      setDailyReminder: (dailyReminderEnabled, time) =>
        set((state) => ({
          dailyReminderEnabled,
          dailyReminderTime: time || state.dailyReminderTime,
        })),
      resetDefaults: () => set(DEFAULT_SETTINGS),
    }),
    {
      name: 'aafaq-settings-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
