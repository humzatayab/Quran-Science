import { create } from 'zustand';

export type StudyItemType = 'topic' | 'ikhtilaf' | 'dua';

export interface RecentlyViewedItem {
  type: StudyItemType;
  slug: string;
  viewedAt: number;
}

export interface StudyStatusBackup {
  readKeys: string[];
  lastViewed: RecentlyViewedItem | null;
}

const READ_STORAGE_KEY = 'aafaq_read_items_v1';
const LAST_VIEWED_STORAGE_KEY = 'aafaq_last_viewed_card_v1';

function makeKey(type: StudyItemType, slug: string): string {
  return `${type}:${slug}`;
}

function loadReadKeys(): string[] {
  try {
    const raw = localStorage.getItem(READ_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (e) {
    console.warn('Failed to parse read items', e);
  }
  return [];
}

function loadLastViewed(): RecentlyViewedItem | null {
  try {
    const raw = localStorage.getItem(LAST_VIEWED_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.type && parsed.slug) {
        return parsed as RecentlyViewedItem;
      }
    }
  } catch (e) {
    console.warn('Failed to parse last viewed item', e);
  }
  return null;
}

function saveReadKeys(keys: string[]): void {
  try {
    localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(keys));
  } catch (e) {
    console.warn('Failed to save read items', e);
  }
}

function saveLastViewed(item: RecentlyViewedItem | null): void {
  try {
    if (item) {
      localStorage.setItem(LAST_VIEWED_STORAGE_KEY, JSON.stringify(item));
    } else {
      localStorage.removeItem(LAST_VIEWED_STORAGE_KEY);
    }
  } catch (e) {
    console.warn('Failed to save last viewed item', e);
  }
}

interface StudyStatusState {
  readKeys: string[];
  lastViewed: RecentlyViewedItem | null;
  isRead: (type: StudyItemType, slug: string) => boolean;
  toggleRead: (type: StudyItemType, slug: string) => void;
  markRecentlyViewed: (type: StudyItemType, slug: string) => void;
  isRecentlyViewed: (type: StudyItemType, slug: string) => boolean;
  importBackup: (backup: StudyStatusBackup) => void;
}

export const useStudyStatus = create<StudyStatusState>((set, get) => ({
  readKeys: loadReadKeys(),
  lastViewed: loadLastViewed(),

  isRead: (type, slug) => {
    return get().readKeys.includes(makeKey(type, slug));
  },

  toggleRead: (type, slug) => {
    const key = makeKey(type, slug);
    const prev = get().readKeys;
    const next = prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key];
    saveReadKeys(next);
    set({ readKeys: next });
  },

  markRecentlyViewed: (type, slug) => {
    const current = get().lastViewed;
    if (current && current.type === type && current.slug === slug) {
      return;
    }
    const next: RecentlyViewedItem = { type, slug, viewedAt: Date.now() };
    saveLastViewed(next);
    set({ lastViewed: next });
  },

  isRecentlyViewed: (type, slug) => {
    const lv = get().lastViewed;
    return !!lv && lv.type === type && lv.slug === slug;
  },

  importBackup: (backup) => {
    if (!backup || typeof backup !== 'object') return;
    if (Array.isArray(backup.readKeys)) {
      const merged = Array.from(
        new Set([...get().readKeys, ...backup.readKeys.filter((k): k is string => typeof k === 'string')])
      );
      saveReadKeys(merged);
      set({ readKeys: merged });
    }
    if (backup.lastViewed && backup.lastViewed.type && backup.lastViewed.slug) {
      const cur = get().lastViewed;
      if (!cur || (backup.lastViewed.viewedAt || 0) >= (cur.viewedAt || 0)) {
        saveLastViewed(backup.lastViewed);
        set({ lastViewed: backup.lastViewed });
      }
    }
  },
}));

export function exportStudyStatusBackup(): StudyStatusBackup {
  const s = useStudyStatus.getState();
  return {
    readKeys: s.readKeys,
    lastViewed: s.lastViewed,
  };
}

export function importStudyStatusBackup(data: unknown): void {
  if (!data || typeof data !== 'object') return;
  useStudyStatus.getState().importBackup(data as StudyStatusBackup);
}
