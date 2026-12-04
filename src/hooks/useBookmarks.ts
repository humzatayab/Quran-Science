import { create } from 'zustand';
import { exportPathProgressBackup, importPathProgressBackup } from './usePathProgress';
import { exportUserProfileBackup, importUserProfileBackup } from './useUserProfile';

export interface BookmarkedTopic {
  id: string;
  slug: string;
  titleEn: string;
  titleUr: string;
  category: string;
  savedAt: number;
}

export interface BookmarkedAyah {
  id: string; // e.g. "51:47"
  surah: number;
  ayah: number;
  surahName: string;
  arabic: string;
  translationEn: string;
  translationUr: string;
  topicSlug?: string;
  topicTitle?: string;
  folder?: string; // Default: 'General'
  savedAt: number;
}

export interface BookmarkedDua {
  id: string; // e.g. "safar-sawari-dua"
  slug: string;
  titleEn: string;
  titleUr: string;
  titleRomanUr: string;
  arabic: string;
  translationEn: string;
  translationUr: string;
  translationRomanUr: string;
  category: string;
  reference: string;
  savedAt: number;
}

export interface BookmarkedGuide {
  id: string;
  slug: string;
  type: string;
  titleEn: string;
  titleUr: string;
  savedAt: number;
}

export const DEFAULT_AYAH_FOLDERS = [
  'General',
  'Favorites',
  'Daily Recitation',
  'Tadabbur & Reflection',
  'Supplications & Duas',
];

interface BookmarksState {
  topics: BookmarkedTopic[];
  ayat: BookmarkedAyah[];
  duas: BookmarkedDua[];
  guides: BookmarkedGuide[];
  folders: string[];
  addTopicBookmark: (topic: BookmarkedTopic) => void;
  removeTopicBookmark: (slug: string) => void;
  isTopicBookmarked: (slug: string) => boolean;
  toggleTopicBookmark: (topic: BookmarkedTopic) => void;
  addAyahBookmark: (ayah: BookmarkedAyah) => void;
  removeAyahBookmark: (surah: number, ayah: number) => void;
  isAyahBookmarked: (surah: number, ayah: number) => boolean;
  getAyahBookmark: (surah: number, ayah: number) => BookmarkedAyah | undefined;
  toggleAyahBookmark: (ayah: BookmarkedAyah) => void;
  moveAyahToFolder: (surah: number, ayah: number, folder: string) => void;
  createFolder: (folderName: string) => void;
  deleteFolder: (folderName: string) => void;
  addDuaBookmark: (dua: BookmarkedDua) => void;
  removeDuaBookmark: (id: string) => void;
  isDuaBookmarked: (id: string) => boolean;
  toggleDuaBookmark: (dua: BookmarkedDua) => void;
  addGuideBookmark: (guide: BookmarkedGuide) => void;
  removeGuideBookmark: (slug: string) => void;
  isGuideBookmarked: (slug: string) => boolean;
  toggleGuideBookmark: (guide: BookmarkedGuide) => void;
  clearAllBookmarks: () => void;
  exportBookmarksJson: () => string;
  importBookmarksJson: (jsonStr: string) => boolean;
}

const STORAGE_KEY = 'quran_science_bookmarks_v1';

const getInitialBookmarks = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const loadedAyat: BookmarkedAyah[] = (parsed.ayat || []).map((a: BookmarkedAyah) => ({
        ...a,
        folder: a.folder || 'General',
      }));

      const folderSet = new Set<string>(DEFAULT_AYAH_FOLDERS);
      if (Array.isArray(parsed.folders)) {
        parsed.folders.forEach((f: string) => {
          if (f && typeof f === 'string') folderSet.add(f.trim());
        });
      }
      loadedAyat.forEach((a: BookmarkedAyah) => {
        if (a.folder) folderSet.add(a.folder.trim());
      });

      return {
        topics: parsed.topics || [],
        ayat: loadedAyat,
        duas: parsed.duas || [],
        guides: Array.isArray(parsed.guides) ? parsed.guides : [],
        folders: Array.from(folderSet),
      };
    }
  } catch (e) {
    console.warn('Failed to parse bookmarks from localStorage', e);
  }
  return { topics: [], ayat: [], duas: [], guides: [], folders: DEFAULT_AYAH_FOLDERS };
};

export const useBookmarks = create<BookmarksState>((set, get) => {
  const initial = getInitialBookmarks();

  const persist = (
    topics: BookmarkedTopic[],
    ayat: BookmarkedAyah[],
    duas: BookmarkedDua[],
    folders: string[],
    guides: BookmarkedGuide[] = get().guides
  ) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ topics, ayat, duas, guides, folders }));
    } catch (e) {
      console.warn('Failed to save bookmarks to localStorage', e);
    }
  };

  return {
    topics: initial.topics,
    ayat: initial.ayat,
    duas: initial.duas,
    guides: initial.guides,
    folders: initial.folders,

    addTopicBookmark: (topic) => {
      const current = get().topics;
      if (!current.some((t) => t.slug === topic.slug)) {
        const next = [topic, ...current];
        persist(next, get().ayat, get().duas, get().folders);
        set({ topics: next });
      }
    },

    removeTopicBookmark: (slug) => {
      const next = get().topics.filter((t) => t.slug !== slug);
      persist(next, get().ayat, get().duas, get().folders);
      set({ topics: next });
    },

    isTopicBookmarked: (slug) => {
      return get().topics.some((t) => t.slug === slug);
    },

    toggleTopicBookmark: (topic) => {
      if (get().isTopicBookmarked(topic.slug)) {
        get().removeTopicBookmark(topic.slug);
      } else {
        get().addTopicBookmark(topic);
      }
    },

    addAyahBookmark: (ayah) => {
      const current = get().ayat;
      const key = `${ayah.surah}:${ayah.ayah}`;
      const folderName = (ayah.folder || 'General').trim();

      let updatedFolders = get().folders;
      if (!updatedFolders.includes(folderName)) {
        updatedFolders = [...updatedFolders, folderName];
      }

      const existingIndex = current.findIndex((a) => a.id === key);
      let nextAyat: BookmarkedAyah[];
      if (existingIndex >= 0) {
        nextAyat = [...current];
        nextAyat[existingIndex] = { ...ayah, id: key, folder: folderName };
      } else {
        nextAyat = [{ ...ayah, id: key, folder: folderName }, ...current];
      }

      persist(get().topics, nextAyat, get().duas, updatedFolders);
      set({ ayat: nextAyat, folders: updatedFolders });
    },

    removeAyahBookmark: (surah, ayah) => {
      const key = `${surah}:${ayah}`;
      const next = get().ayat.filter((a) => a.id !== key);
      persist(get().topics, next, get().duas, get().folders);
      set({ ayat: next });
    },

    isAyahBookmarked: (surah, ayah) => {
      const key = `${surah}:${ayah}`;
      return get().ayat.some((a) => a.id === key);
    },

    getAyahBookmark: (surah, ayah) => {
      const key = `${surah}:${ayah}`;
      return get().ayat.find((a) => a.id === key);
    },

    toggleAyahBookmark: (ayah) => {
      if (get().isAyahBookmarked(ayah.surah, ayah.ayah)) {
        get().removeAyahBookmark(ayah.surah, ayah.ayah);
      } else {
        get().addAyahBookmark(ayah);
      }
    },

    moveAyahToFolder: (surah, ayah, folder) => {
      const key = `${surah}:${ayah}`;
      const targetFolder = (folder || 'General').trim();
      let updatedFolders = get().folders;
      if (!updatedFolders.includes(targetFolder)) {
        updatedFolders = [...updatedFolders, targetFolder];
      }
      const next = get().ayat.map((a) => (a.id === key ? { ...a, folder: targetFolder } : a));
      persist(get().topics, next, get().duas, updatedFolders);
      set({ ayat: next, folders: updatedFolders });
    },

    createFolder: (folderName) => {
      const trimmed = folderName.trim();
      if (!trimmed) return;
      if (!get().folders.includes(trimmed)) {
        const next = [...get().folders, trimmed];
        persist(get().topics, get().ayat, get().duas, next);
        set({ folders: next });
      }
    },

    deleteFolder: (folderName) => {
      if (folderName === 'General') return;
      const nextFolders = get().folders.filter((f) => f !== folderName);
      const nextAyat = get().ayat.map((a) => (a.folder === folderName ? { ...a, folder: 'General' } : a));
      persist(get().topics, nextAyat, get().duas, nextFolders);
      set({ folders: nextFolders, ayat: nextAyat });
    },

    addDuaBookmark: (dua) => {
      const current = get().duas;
      if (!current.some((d) => d.id === dua.id)) {
        const next = [dua, ...current];
        persist(get().topics, get().ayat, next, get().folders);
        set({ duas: next });
      }
    },

    removeDuaBookmark: (id) => {
      const next = get().duas.filter((d) => d.id !== id);
      persist(get().topics, get().ayat, next, get().folders);
      set({ duas: next });
    },

    isDuaBookmarked: (id) => {
      return get().duas.some((d) => d.id === id);
    },

    toggleDuaBookmark: (dua) => {
      if (get().isDuaBookmarked(dua.id)) {
        get().removeDuaBookmark(dua.id);
      } else {
        get().addDuaBookmark(dua);
      }
    },

    addGuideBookmark: (guide) => {
      const current = get().guides;
      if (!current.some((g) => g.slug === guide.slug)) {
        const next = [guide, ...current];
        persist(get().topics, get().ayat, get().duas, get().folders, next);
        set({ guides: next });
      }
    },

    removeGuideBookmark: (slug) => {
      const next = get().guides.filter((g) => g.slug !== slug);
      persist(get().topics, get().ayat, get().duas, get().folders, next);
      set({ guides: next });
    },

    isGuideBookmarked: (slug) => {
      return get().guides.some((g) => g.slug === slug);
    },

    toggleGuideBookmark: (guide) => {
      if (get().isGuideBookmarked(guide.slug)) {
        get().removeGuideBookmark(guide.slug);
      } else {
        get().addGuideBookmark(guide);
      }
    },

    clearAllBookmarks: () => {
      persist([], [], [], DEFAULT_AYAH_FOLDERS, []);
      set({ topics: [], ayat: [], duas: [], guides: [], folders: DEFAULT_AYAH_FOLDERS });
    },

    exportBookmarksJson: () => {
      return JSON.stringify(
        {
          topics: get().topics,
          ayat: get().ayat,
          duas: get().duas,
          guides: get().guides,
          folders: get().folders,
          pathProgress: exportPathProgressBackup(),
          userProfile: exportUserProfileBackup(),
        },
        null,
        2
      );
    },

    importBookmarksJson: (jsonStr: string) => {
      try {
        const data = JSON.parse(jsonStr);
        if (Array.isArray(data.topics) && Array.isArray(data.ayat)) {
          const importedDuas = Array.isArray(data.duas) ? data.duas : [];
          const importedGuides = Array.isArray(data.guides) ? data.guides : [];
          const folderSet = new Set<string>(DEFAULT_AYAH_FOLDERS);
          if (Array.isArray(data.folders)) {
            data.folders.forEach((f: string) => {
              if (f && typeof f === 'string') folderSet.add(f.trim());
            });
          }
          const loadedAyat: BookmarkedAyah[] = data.ayat.map((a: BookmarkedAyah) => ({
            ...a,
            folder: a.folder || 'General',
          }));
          loadedAyat.forEach((a) => {
            if (a.folder) folderSet.add(a.folder);
          });
          const importedFolders = Array.from(folderSet);

          persist(data.topics, loadedAyat, importedDuas, importedFolders, importedGuides);
          if (data.pathProgress) {
            importPathProgressBackup(data.pathProgress);
          }
          if (data.userProfile) {
            importUserProfileBackup(data.userProfile);
          }
          set({
            topics: data.topics,
            ayat: loadedAyat,
            duas: importedDuas,
            guides: importedGuides,
            folders: importedFolders,
          });
          return true;
        }
      } catch (e) {
        console.error('Failed to import bookmarks', e);
      }
      return false;
    },
  };
});
