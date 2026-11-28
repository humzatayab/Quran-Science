import { create } from 'zustand';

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
  savedAt: number;
}

interface BookmarksState {
  topics: BookmarkedTopic[];
  ayat: BookmarkedAyah[];
  addTopicBookmark: (topic: BookmarkedTopic) => void;
  removeTopicBookmark: (slug: string) => void;
  isTopicBookmarked: (slug: string) => boolean;
  toggleTopicBookmark: (topic: BookmarkedTopic) => void;
  addAyahBookmark: (ayah: BookmarkedAyah) => void;
  removeAyahBookmark: (surah: number, ayah: number) => void;
  isAyahBookmarked: (surah: number, ayah: number) => boolean;
  toggleAyahBookmark: (ayah: BookmarkedAyah) => void;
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
      return {
        topics: parsed.topics || [],
        ayat: parsed.ayat || [],
      };
    }
  } catch (e) {
    console.warn('Failed to parse bookmarks from localStorage', e);
  }
  return { topics: [], ayat: [] };
};

export const useBookmarks = create<BookmarksState>((set, get) => {
  const initial = getInitialBookmarks();

  const persist = (topics: BookmarkedTopic[], ayat: BookmarkedAyah[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ topics, ayat }));
    } catch (e) {
      console.warn('Failed to save bookmarks to localStorage', e);
    }
  };

  return {
    topics: initial.topics,
    ayat: initial.ayat,

    addTopicBookmark: (topic) => {
      const current = get().topics;
      if (!current.some((t) => t.slug === topic.slug)) {
        const next = [topic, ...current];
        persist(next, get().ayat);
        set({ topics: next });
      }
    },

    removeTopicBookmark: (slug) => {
      const next = get().topics.filter((t) => t.slug !== slug);
      persist(next, get().ayat);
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
      if (!current.some((a) => a.id === key)) {
        const next = [ayah, ...current];
        persist(get().topics, next);
        set({ ayat: next });
      }
    },

    removeAyahBookmark: (surah, ayah) => {
      const key = `${surah}:${ayah}`;
      const next = get().ayat.filter((a) => a.id !== key);
      persist(get().topics, next);
      set({ ayat: next });
    },

    isAyahBookmarked: (surah, ayah) => {
      const key = `${surah}:${ayah}`;
      return get().ayat.some((a) => a.id === key);
    },

    toggleAyahBookmark: (ayah) => {
      if (get().isAyahBookmarked(ayah.surah, ayah.ayah)) {
        get().removeAyahBookmark(ayah.surah, ayah.ayah);
      } else {
        get().addAyahBookmark(ayah);
      }
    },

    clearAllBookmarks: () => {
      persist([], []);
      set({ topics: [], ayat: [] });
    },

    exportBookmarksJson: () => {
      return JSON.stringify({ topics: get().topics, ayat: get().ayat }, null, 2);
    },

    importBookmarksJson: (jsonStr: string) => {
      try {
        const data = JSON.parse(jsonStr);
        if (Array.isArray(data.topics) && Array.isArray(data.ayat)) {
          persist(data.topics, data.ayat);
          set({ topics: data.topics, ayat: data.ayat });
          return true;
        }
      } catch (e) {
        console.error('Failed to import bookmarks', e);
      }
      return false;
    },
  };
});
