import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { usePathProgress } from './usePathProgress';

export interface BookmarkedAyah {
  surah: number;
  ayah: number;
  timestamp: number;
  folder?: string;
}

export interface BookmarkedTopic {
  slug: string;
  timestamp: number;
}

export interface BookmarkedDua {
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

export const DEFAULT_AYAH_FOLDERS = [
  'General',
  'Favorites',
  'Daily Recitation',
  'Tadabbur & Reflection',
  'Supplications & Duas',
];

export interface BookmarksState {
  ayat: BookmarkedAyah[];
  topics: BookmarkedTopic[];
  duas: BookmarkedDua[];
  folders: string[];
  notes: AyahNote[];
  collections: BookmarkCollection[];
  searchHistory: string[];

  // Ayah bookmarks
  toggleBookmarkAyah: (surah: number, ayah: number) => void;
  toggleBookmarkAyahWithFolder: (surah: number, ayah: number, folder?: string) => void;
  isAyahBookmarked: (surah: number, ayah: number) => boolean;
  getAyahFolder: (surah: number, ayah: number) => string;
  moveAyahToFolder: (surah: number, ayah: number, folder: string) => void;

  // Folder management
  createFolder: (name: string) => void;
  deleteFolder: (name: string) => void;

  // Dua bookmarks
  toggleBookmarkDua: (slug: string) => void;
  toggleDuaBookmark: (slug: string) => void;
  isDuaBookmarked: (slug: string) => boolean;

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
      duas: [],
      folders: DEFAULT_AYAH_FOLDERS,
      notes: [],
      collections: [],
      searchHistory: [],

      toggleBookmarkAyah: (surah, ayah) => {
        const existing = get().ayat;
        const index = existing.findIndex((b) => b.surah === surah && b.ayah === ayah);
        if (index >= 0) {
          set({ ayat: existing.filter((_, i) => i !== index) });
        } else {
          set({ ayat: [{ surah, ayah, timestamp: Date.now(), folder: 'General' }, ...existing] });
        }
      },

      toggleBookmarkAyahWithFolder: (surah, ayah, folder = 'General') => {
        const existing = get().ayat;
        const index = existing.findIndex((b) => b.surah === surah && b.ayah === ayah);
        if (index >= 0) {
          // If already in this folder, remove; if in different folder, update folder
          if (existing[index].folder === folder) {
            set({ ayat: existing.filter((_, i) => i !== index) });
          } else {
            const updated = [...existing];
            updated[index] = { ...updated[index], folder };
            set({ ayat: updated });
          }
        } else {
          set({ ayat: [{ surah, ayah, timestamp: Date.now(), folder }, ...existing] });
        }
      },

      isAyahBookmarked: (surah, ayah) => {
        return get().ayat.some((b) => b.surah === surah && b.ayah === ayah);
      },

      getAyahFolder: (surah, ayah) => {
        const found = get().ayat.find((b) => b.surah === surah && b.ayah === ayah);
        return found?.folder || 'General';
      },

      moveAyahToFolder: (surah, ayah, folder) => {
        const existing = get().ayat;
        const index = existing.findIndex((b) => b.surah === surah && b.ayah === ayah);
        if (index >= 0) {
          const updated = [...existing];
          updated[index] = { ...updated[index], folder };
          set({ ayat: updated });
        } else {
          set({ ayat: [{ surah, ayah, timestamp: Date.now(), folder }, ...existing] });
        }
      },

      createFolder: (name) => {
        const trimmed = name.trim();
        if (!trimmed) return;
        const currentFolders = get().folders;
        if (!currentFolders.includes(trimmed)) {
          set({ folders: [...currentFolders, trimmed] });
        }
      },

      deleteFolder: (name) => {
        const currentFolders = get().folders;
        if (name === 'General') return; // Cannot delete General
        // Move any ayat in this folder back to General
        const updatedAyat = get().ayat.map((a) => (a.folder === name ? { ...a, folder: 'General' } : a));
        set({
          folders: currentFolders.filter((f) => f !== name),
          ayat: updatedAyat,
        });
      },

      toggleBookmarkDua: (slug) => {
        const existing = get().duas || [];
        const index = existing.findIndex((d) => d.slug === slug);
        if (index >= 0) {
          set({ duas: existing.filter((_, i) => i !== index) });
        } else {
          set({ duas: [{ slug, timestamp: Date.now() }, ...existing] });
        }
      },

      toggleDuaBookmark: (slug) => {
        get().toggleBookmarkDua(slug);
      },

      isDuaBookmarked: (slug) => {
        return (get().duas || []).some((d) => d.slug === slug);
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
        const pathState = usePathProgress.getState();
        const backupData = {
          version: '1.2',
          appName: 'Aafaq',
          exportedAt: new Date().toISOString(),
          ayat: state.ayat,
          topics: state.topics,
          duas: state.duas,
          folders: state.folders,
          notes: state.notes,
          collections: state.collections,
          pathProgress: {
            completedIds: pathState.completedIds,
            lastSeen: pathState.lastSeen,
          },
        };
        return JSON.stringify(backupData, null, 2);
      },

      importBackup: (backupJson: string) => {
        try {
          const parsed = JSON.parse(backupJson);
          if (!parsed || (!parsed.ayat && !parsed.topics && !parsed.notes && !parsed.duas && !parsed.pathProgress)) {
            return false;
          }
          set({
            ayat: Array.isArray(parsed.ayat) ? parsed.ayat : [],
            topics: Array.isArray(parsed.topics) ? parsed.topics : [],
            duas: Array.isArray(parsed.duas) ? parsed.duas : [],
            folders: Array.isArray(parsed.folders) ? parsed.folders : DEFAULT_AYAH_FOLDERS,
            notes: Array.isArray(parsed.notes) ? parsed.notes : [],
            collections: Array.isArray(parsed.collections) ? parsed.collections : [],
          });
          if (parsed.pathProgress) {
            usePathProgress.getState().mergeBackup(parsed.pathProgress);
          }
          return true;
        } catch {
          return false;
        }
      },

      clearAllUserData: () => {
        set({
          ayat: [],
          topics: [],
          duas: [],
          folders: DEFAULT_AYAH_FOLDERS,
          notes: [],
          collections: [],
          searchHistory: [],
        });
      },
    }),
    {
      name: 'aafaq-bookmarks-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
