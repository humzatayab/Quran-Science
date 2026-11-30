import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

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

export const useLastRead = create<LastReadState>()(
  persist(
    (set, get) => ({
      lastRead: null,

      setLastRead: (pos) => {
        set({ lastRead: pos });
      },

      clearLastRead: () => {
        set({ lastRead: null });
      },

      isLastRead: (surah, ayah) => {
        const cur = get().lastRead;
        return !!cur && cur.surah === surah && cur.ayah === ayah;
      },
    }),
    {
      name: 'quran_last_read_v1',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
