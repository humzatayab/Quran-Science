import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LearningPath } from '../types';

export interface MobilePathLastSeen {
  pathId: string;
  pathTitleEn: string;
  stepId: string;
  stepTitleEn: string;
  stepType: string;
  ref: string;
  updatedAt: number;
}

interface PathProgressState {
  completedIds: string[];
  lastSeen: MobilePathLastSeen | null;
  toggleStepCompletion: (id: string) => void;
  isStepCompleted: (id: string, fallbackRef?: string) => boolean;
  recordLastSeen: (entry: Omit<MobilePathLastSeen, 'updatedAt'>) => void;
  getPathProgress: (path: LearningPath) => {
    completed: number;
    total: number;
    percent: number;
    isCompleted: boolean;
  };
  mergeBackup: (backup: { completedIds?: string[]; lastSeen?: MobilePathLastSeen | null }) => void;
}

export const usePathProgress = create<PathProgressState>()(
  persist(
    (set, get) => ({
      completedIds: [],
      lastSeen: null,

      toggleStepCompletion: (id: string) => {
        const prev = get().completedIds;
        const exists = prev.includes(id);
        set({
          completedIds: exists ? prev.filter((item) => item !== id) : [...prev, id],
        });
      },

      isStepCompleted: (id: string, fallbackRef?: string) => {
        const list = get().completedIds;
        return list.includes(id) || (fallbackRef ? list.includes(fallbackRef) : false);
      },

      recordLastSeen: (entry) => {
        set({
          lastSeen: {
            ...entry,
            updatedAt: Date.now(),
          },
        });
      },

      getPathProgress: (path: LearningPath) => {
        const completedIds = get().completedIds;
        if (path.steps && path.steps.length > 0) {
          const total = path.steps.length;
          const completed = path.steps.filter(
            (s) => completedIds.includes(s.id) || (s.type === 'topic' && completedIds.includes(s.ref))
          ).length;
          const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
          return { completed, total, percent, isCompleted: completed === total };
        }
        const total = path.topicIds.length;
        if (total === 0) return { completed: 0, total: 0, percent: 0, isCompleted: false };
        const completed = path.topicIds.filter((id) => completedIds.includes(id)).length;
        const percent = Math.round((completed / total) * 100);
        return { completed, total, percent, isCompleted: completed === total };
      },

      mergeBackup: (backup) => {
        if (!backup || typeof backup !== 'object') return;
        const nextIds = Array.isArray(backup.completedIds)
          ? Array.from(new Set([...get().completedIds, ...backup.completedIds.filter((x) => typeof x === 'string')]))
          : get().completedIds;

        let nextLastSeen = get().lastSeen;
        if (backup.lastSeen && backup.lastSeen.pathId && backup.lastSeen.stepId) {
          if (!nextLastSeen || (backup.lastSeen.updatedAt || 0) >= (nextLastSeen.updatedAt || 0)) {
            nextLastSeen = backup.lastSeen;
          }
        }
        set({ completedIds: nextIds, lastSeen: nextLastSeen });
      },
    }),
    {
      name: 'aafaq-mobile-path-progress',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
