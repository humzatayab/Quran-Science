import { create } from 'zustand';

export interface LastReadPosition {
  surah: number;
  ayah: number;
  surahNameEnglish: string;
  surahNameArabic: string;
  surahNameTransliterated: string;
  arabicSnippet?: string;
  timestamp: number;
}

interface LastReadState {
  lastRead: LastReadPosition | null;
  setLastRead: (pos: LastReadPosition) => void;
  clearLastRead: () => void;
  isLastRead: (surah: number, ayah: number) => boolean;
}

const STORAGE_KEY = 'quran_last_read_v1';

const getInitialLastRead = (): LastReadPosition | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn('Failed to parse last read position from localStorage', e);
  }
  return null;
};

export const useLastRead = create<LastReadState>((set, get) => ({
  lastRead: getInitialLastRead(),

  setLastRead: (pos: LastReadPosition) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pos));
    } catch (e) {
      console.warn('Failed to save last read position to localStorage', e);
    }
    set({ lastRead: pos });
  },

  clearLastRead: () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn('Failed to remove last read position from localStorage', e);
    }
    set({ lastRead: null });
  },

  isLastRead: (surah: number, ayah: number) => {
    const current = get().lastRead;
    return !!current && current.surah === surah && current.ayah === ayah;
  },
}));
