import { create } from 'zustand';

export type NoteTargetType = 'ayah' | 'topic' | 'ikhtilaf' | 'dua';

export type NoteCategoryTag = 'reflection' | 'tafsir' | 'pointer' | 'action' | 'question';

export type NoteColor = 'gold' | 'emerald' | 'blue' | 'rose' | 'amber';

export interface StudyNote {
  id: string;
  targetType: NoteTargetType;
  targetId: string;
  targetTitle: string;
  targetSubtitle?: string;
  targetRoute: string;
  collection: string;
  tag: NoteCategoryTag;
  color: NoteColor;
  title: string;
  body: string;
  pointers: string[];
  pinned: boolean;
  createdAt: number;
  updatedAt: number;
}

export const DEFAULT_NOTE_COLLECTIONS = [
  'General',
  'Tafsir & Tadabbur',
  'Key Pointers',
  'Daily Amal',
  'Fiqh & Masail',
];

export const NOTE_TAG_META: Record<
  NoteCategoryTag,
  { label: string; labelUr: string; badge: string }
> = {
  reflection: {
    label: 'Tadabbur / Reflection',
    labelUr: 'تدبر و غور',
    badge: 'bg-brand-gold/15 text-brand-gold border-brand-gold/30',
  },
  tafsir: {
    label: 'Tafsir / Explanation',
    labelUr: 'تفسیر و تشریح',
    badge: 'bg-brand-green/15 text-brand-green dark:text-emerald-400 border-brand-green/30',
  },
  pointer: {
    label: 'Key Pointer',
    labelUr: 'اہم نکات',
    badge: 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30',
  },
  action: {
    label: 'Action / Amal',
    labelUr: 'عملی قدم',
    badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  },
  question: {
    label: 'Question / Research',
    labelUr: 'سوال و تحقیق',
    badge: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30',
  },
};

export const NOTE_COLOR_META: Record<
  NoteColor,
  { label: string; dot: string; border: string }
> = {
  gold: {
    label: 'Gold',
    dot: 'bg-amber-400',
    border: 'border-l-amber-400',
  },
  emerald: {
    label: 'Emerald',
    dot: 'bg-emerald-500',
    border: 'border-l-emerald-500',
  },
  blue: {
    label: 'Blue',
    dot: 'bg-blue-500',
    border: 'border-l-blue-500',
  },
  rose: {
    label: 'Rose',
    dot: 'bg-rose-500',
    border: 'border-l-rose-500',
  },
  amber: {
    label: 'Warm Amber',
    dot: 'bg-orange-500',
    border: 'border-l-orange-500',
  },
};

interface NotesState {
  notes: StudyNote[];
  collections: string[];
  addNote: (
    note: Omit<StudyNote, 'id' | 'createdAt' | 'updatedAt'>
  ) => StudyNote;
  updateNote: (
    id: string,
    patch: Partial<Omit<StudyNote, 'id' | 'createdAt'>>
  ) => void;
  deleteNote: (id: string) => void;
  togglePinNote: (id: string) => void;
  moveNoteToCollection: (id: string, collection: string) => void;
  createCollection: (name: string) => void;
  deleteCollection: (name: string) => void;
  getNotesForTarget: (targetType: NoteTargetType, targetId: string) => StudyNote[];
  getNoteCount: (targetType: NoteTargetType, targetId: string) => number;
  clearAllNotes: () => void;
}

const STORAGE_KEY = 'aafaq_notes_v1';

interface StoredNotesPayload {
  notes: StudyNote[];
  collections: string[];
}

function loadInitialNotes(): StoredNotesPayload {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const notes = Array.isArray(parsed.notes) ? parsed.notes : [];
      const colSet = new Set([
        ...DEFAULT_NOTE_COLLECTIONS,
        ...(Array.isArray(parsed.collections) ? parsed.collections : []),
      ]);
      notes.forEach((n: StudyNote) => {
        if (n.collection) colSet.add(n.collection);
      });
      return { notes, collections: Array.from(colSet) };
    }
  } catch (e) {
    console.warn('Failed to parse notes from localStorage', e);
  }
  return { notes: [], collections: [...DEFAULT_NOTE_COLLECTIONS] };
}

function persistNotes(notes: StudyNote[], collections: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ notes, collections }));
  } catch (e) {
    console.warn('Failed to save notes to localStorage', e);
  }
}

export const useNotes = create<NotesState>((set, get) => {
  const initial = loadInitialNotes();

  return {
    notes: initial.notes,
    collections: initial.collections,

    addNote: (input) => {
      const now = Date.now();
      const collection = input.collection?.trim() || 'General';
      const created: StudyNote = {
        ...input,
        collection,
        pointers: (input.pointers || []).map((p) => p.trim()).filter(Boolean),
        id: `note_${now}_${Math.random().toString(36).slice(2, 7)}`,
        createdAt: now,
        updatedAt: now,
      };
      const collections = get().collections.includes(collection)
        ? get().collections
        : [...get().collections, collection];
      const notes = [created, ...get().notes];
      persistNotes(notes, collections);
      set({ notes, collections });
      return created;
    },

    updateNote: (id, patch) => {
      const now = Date.now();
      const notes = get().notes.map((n) => {
        if (n.id !== id) return n;
        const nextCollection = patch.collection?.trim() || n.collection;
        return {
          ...n,
          ...patch,
          collection: nextCollection,
          pointers:
            patch.pointers !== undefined
              ? patch.pointers.map((p) => p.trim()).filter(Boolean)
              : n.pointers,
          updatedAt: now,
        };
      });
      let collections = get().collections;
      if (patch.collection && !collections.includes(patch.collection.trim())) {
        collections = [...collections, patch.collection.trim()];
      }
      persistNotes(notes, collections);
      set({ notes, collections });
    },

    deleteNote: (id) => {
      const notes = get().notes.filter((n) => n.id !== id);
      persistNotes(notes, get().collections);
      set({ notes });
    },

    togglePinNote: (id) => {
      const notes = get().notes.map((n) =>
        n.id === id ? { ...n, pinned: !n.pinned, updatedAt: Date.now() } : n
      );
      persistNotes(notes, get().collections);
      set({ notes });
    },

    moveNoteToCollection: (id, collection) => {
      const targetCol = collection.trim() || 'General';
      const collections = get().collections.includes(targetCol)
        ? get().collections
        : [...get().collections, targetCol];
      const notes = get().notes.map((n) =>
        n.id === id ? { ...n, collection: targetCol, updatedAt: Date.now() } : n
      );
      persistNotes(notes, collections);
      set({ notes, collections });
    },

    createCollection: (name) => {
      const trimmed = name.trim();
      if (!trimmed) return;
      if (get().collections.includes(trimmed)) return;
      const collections = [...get().collections, trimmed];
      persistNotes(get().notes, collections);
      set({ collections });
    },

    deleteCollection: (name) => {
      if (name === 'General') return;
      const collections = get().collections.filter((c) => c !== name);
      const notes = get().notes.map((n) =>
        n.collection === name ? { ...n, collection: 'General' } : n
      );
      persistNotes(notes, collections);
      set({ notes, collections });
    },

    getNotesForTarget: (targetType, targetId) =>
      get()
        .notes.filter((n) => n.targetType === targetType && n.targetId === targetId)
        .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt - a.updatedAt),

    getNoteCount: (targetType, targetId) =>
      get().notes.filter((n) => n.targetType === targetType && n.targetId === targetId).length,

    clearAllNotes: () => {
      const collections = [...DEFAULT_NOTE_COLLECTIONS];
      persistNotes([], collections);
      set({ notes: [], collections });
    },
  };
});

export function exportNotesBackup(): StoredNotesPayload {
  const { notes, collections } = useNotes.getState();
  return { notes, collections };
}

export function importNotesBackup(payload: unknown): void {
  if (!payload || typeof payload !== 'object') return;
  const p = payload as Partial<StoredNotesPayload>;
  const existing = useNotes.getState();
  const incomingNotes = Array.isArray(p.notes) ? p.notes : [];
  const incomingCols = Array.isArray(p.collections) ? p.collections : [];

  const mergedMap = new Map<string, StudyNote>();
  existing.notes.forEach((n) => mergedMap.set(n.id, n));
  incomingNotes.forEach((n) => {
    if (n && n.id && n.targetType && n.targetId) {
      mergedMap.set(n.id, n);
    }
  });

  const colSet = new Set([
    ...DEFAULT_NOTE_COLLECTIONS,
    ...existing.collections,
    ...incomingCols,
  ]);
  const mergedNotes = Array.from(mergedMap.values()).sort((a, b) => b.updatedAt - a.updatedAt);
  const mergedCols = Array.from(colSet);

  persistNotes(mergedNotes, mergedCols);
  useNotes.setState({ notes: mergedNotes, collections: mergedCols });
}
