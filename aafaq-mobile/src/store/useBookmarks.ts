import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface BookmarkedAyah {
  surah: number;
  ayah: number;
  timestamp: number;
}

export interface BookmarkedTopic {
  slug: string;
  timestamp: number;
}

export interface AyahNote {
  id: string;
  surah: number;
  ayah: number;
  text: string;
  updatedAt: number;
}

export interface BookmarkCollection {
  id: string;
  name: string;
  description?: string;
  items: Array<{ surah: number; ayah: number }>;
  createdAt: number;
}

export interface BookmarksState {
  ayat: BookmarkedAyah[];
  topics: BookmarkedTopic[];
  notes: AyahNote[];
  collections: BookmarkCollection[];
  searchHistory: string[];

  // Ayah bookmarks
  toggleBookmarkAyah: (surah: number, ayah: number) => void;
  isAyahBookmarked: (surah: number, ayah: number) => boolean;

  // Topic bookmarks
  toggleBookmarkTopic: (slug: string) => void;
  isTopicBookmarked: (slug: string) => boolean;

  // Notes
  saveNote: (surah: number, ayah: number, text: string) => void;
  deleteNote: (id: string) => void;
  getNoteForAyah: (surah: number, ayah: number) => AyahNote | undefined;

  // Search history
  addSearchQuery: (query: string) => void;
  clearSearchHistory: () => void;

  // Backup & Restore
  exportBackup: () => string;
  importBackup: (backupJson: string) => boolean;
  clearAllUserData: () => void;
}

export const useBookmarks = create<BookmarksState>()(
  persist(
    (set, get) => ({
      ayat: [],
      topics: [],
      notes: [],
      collections: [],
      searchHistory: [],

      toggleBookmarkAyah: (surah, ayah) => {
        const existing = get().ayat;
        const index = existing.findIndex((b) => b.surah === surah && b.ayah === ayah);
        if (index >= 0) {
          set({ ayat: existing.filter((_, i) => i !== index) });
        } else {
          set({ ayat: [{ surah, ayah, timestamp: Date.now() }, ...existing] });
        }
      },

      isAyahBookmarked: (surah, ayah) => {
        return get().ayat.some((b) => b.surah === surah && b.ayah === ayah);
      },

      toggleBookmarkTopic: (slug) => {
        const existing = get().topics;
        const index = existing.findIndex((t) => t.slug === slug);
        if (index >= 0) {
          set({ topics: existing.filter((_, i) => i !== index) });
        } else {
          set({ topics: [{ slug, timestamp: Date.now() }, ...existing] });
        }
      },

      isTopicBookmarked: (slug) => {
        return get().topics.some((t) => t.slug === slug);
      },

      saveNote: (surah, ayah, text) => {
        const existingNotes = get().notes;
        const idx = existingNotes.findIndex((n) => n.surah === surah && n.ayah === ayah);

        if (!text.trim()) {
          // If empty text, delete if existed
          if (idx >= 0) {
            set({ notes: existingNotes.filter((_, i) => i !== idx) });
          }
          return;
        }

        if (idx >= 0) {
          const updated = [...existingNotes];
          updated[idx] = {
            ...updated[idx],
            text: text.trim(),
            updatedAt: Date.now(),
          };
          set({ notes: updated });
        } else {
          const newNote: AyahNote = {
            id: `${surah}_${ayah}_${Date.now()}`,
            surah,
            ayah,
            text: text.trim(),
            updatedAt: Date.now(),
          };
          set({ notes: [newNote, ...existingNotes] });
        }
      },

      deleteNote: (id) => {
        set({ notes: get().notes.filter((n) => n.id !== id) });
      },

      getNoteForAyah: (surah, ayah) => {
        return get().notes.find((n) => n.surah === surah && n.ayah === ayah);
      },

      addSearchQuery: (query) => {
        const clean = query.trim();
        if (!clean) return;
        const existing = get().searchHistory.filter((q) => q.toLowerCase() !== clean.toLowerCase());
        set({ searchHistory: [clean, ...existing].slice(0, 20) });
      },

      clearSearchHistory: () => {
        set({ searchHistory: [] });
      },

      exportBackup: () => {
        const state = get();
        const backupData = {
          version: '1.0',
          appName: 'Aafaq',
          exportedAt: new Date().toISOString(),
          ayat: state.ayat,
          topics: state.topics,
          notes: state.notes,
          collections: state.collections,
        };
        return JSON.stringify(backupData, null, 2);
      },

      importBackup: (backupJson: string) => {
        try {
          const parsed = JSON.parse(backupJson);
          if (!parsed || (!parsed.ayat && !parsed.topics && !parsed.notes)) {
            return false;
          }
          set({
            ayat: Array.isArray(parsed.ayat) ? parsed.ayat : [],
            topics: Array.isArray(parsed.topics) ? parsed.topics : [],
            notes: Array.isArray(parsed.notes) ? parsed.notes : [],
            collections: Array.isArray(parsed.collections) ? parsed.collections : [],
          });
          return true;
        } catch {
          return false;
        }
      },

      clearAllUserData: () => {
        set({ ayat: [], topics: [], notes: [], collections: [], searchHistory: [] });
      },
    }),
    {
      name: 'aafaq-bookmarks-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
