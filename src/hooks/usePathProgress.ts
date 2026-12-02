import { useState, useEffect, useCallback } from 'react';
import { LearningPath, LearningPathStep } from '../types';

const STORAGE_KEY = 'aafaq_completed_topics_v1';
const LAST_SEEN_KEY = 'aafaq_path_last_seen_v1';
const SYNC_EVENT = 'aafaq-path-progress-updated';

export interface PathLastSeen {
  pathId: string;
  pathTitleEn: string;
  stepId: string;
  stepTitleEn: string;
  stepType: string;
  route: string;
  updatedAt: number;
}

export interface PathProgressBackup {
  completedIds: string[];
  lastSeen: PathLastSeen | null;
}

export function getCompletedTopicIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (e) {
    console.warn('Failed to parse completed topics', e);
  }
  return [];
}

export function saveCompletedTopicIds(ids: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    window.dispatchEvent(new Event(SYNC_EVENT));
  } catch (e) {
    console.warn('Failed to save completed topics', e);
  }
}

export function getLastSeenPathStep(): PathLastSeen | null {
  try {
    const raw = localStorage.getItem(LAST_SEEN_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.pathId === 'string' && typeof parsed.stepId === 'string') {
        return parsed as PathLastSeen;
      }
    }
  } catch (e) {
    console.warn('Failed to parse last seen path step', e);
  }
  return null;
}

export function saveLastSeenPathStep(entry: PathLastSeen | null): void {
  try {
    if (entry) {
      localStorage.setItem(LAST_SEEN_KEY, JSON.stringify(entry));
    } else {
      localStorage.removeItem(LAST_SEEN_KEY);
    }
    window.dispatchEvent(new Event(SYNC_EVENT));
  } catch (e) {
    console.warn('Failed to save last seen path step', e);
  }
}

export function exportPathProgressBackup(): PathProgressBackup {
  return {
    completedIds: getCompletedTopicIds(),
    lastSeen: getLastSeenPathStep(),
  };
}

export function importPathProgressBackup(backup: unknown): void {
  if (!backup || typeof backup !== 'object') return;
  const data = backup as Partial<PathProgressBackup>;

  if (Array.isArray(data.completedIds)) {
    const existing = getCompletedTopicIds();
    const merged = Array.from(
      new Set([...existing, ...data.completedIds.filter((id): id is string => typeof id === 'string')])
    );
    saveCompletedTopicIds(merged);
  }

  if (data.lastSeen && typeof data.lastSeen === 'object' && data.lastSeen.pathId && data.lastSeen.stepId) {
    const current = getLastSeenPathStep();
    if (!current || (data.lastSeen.updatedAt || 0) >= (current.updatedAt || 0)) {
      saveLastSeenPathStep(data.lastSeen);
    }
  }
}

export function getStepRoute(step: LearningPathStep, pathId: string): string {
  switch (step.type) {
    case 'quran': {
      const [surah, ayah] = step.ref.split(':');
      return `/quran/${surah || '1'}/${ayah || '1'}`;
    }
    case 'dua':
      return `/duas/${step.ref}`;
    case 'ikhtilaf':
      return `/ikhtilaf/${step.ref}`;
    case 'topic':
    default:
      return `/topics/${step.ref}?path=${pathId}`;
  }
}

export function usePathProgress() {
  const [completedTopics, setCompletedTopics] = useState<string[]>(getCompletedTopicIds);
  const [lastSeen, setLastSeen] = useState<PathLastSeen | null>(getLastSeenPathStep);

  useEffect(() => {
    const syncState = () => {
      setCompletedTopics(getCompletedTopicIds());
      setLastSeen(getLastSeenPathStep());
    };
    window.addEventListener('storage', syncState);
    window.addEventListener(SYNC_EVENT, syncState);
    return () => {
      window.removeEventListener('storage', syncState);
      window.removeEventListener(SYNC_EVENT, syncState);
    };
  }, []);

  const toggleTopicCompletion = useCallback((id: string) => {
    setCompletedTopics((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      saveCompletedTopicIds(next);
      return next;
    });
  }, []);

  const isTopicCompleted = useCallback(
    (id: string, fallbackRef?: string) => {
      return completedTopics.includes(id) || (fallbackRef ? completedTopics.includes(fallbackRef) : false);
    },
    [completedTopics]
  );

  const recordLastSeen = useCallback((entry: Omit<PathLastSeen, 'updatedAt'>) => {
    const full: PathLastSeen = { ...entry, updatedAt: Date.now() };
    saveLastSeenPathStep(full);
    setLastSeen(full);
  }, []);

  const getPathProgress = useCallback(
    (path: LearningPath) => {
      if (path.steps && path.steps.length > 0) {
        const total = path.steps.length;
        const completed = path.steps.filter(
          (s) => completedTopics.includes(s.id) || (s.type === 'topic' && completedTopics.includes(s.ref))
        ).length;
        const percent = Math.round((completed / total) * 100);
        const nextIncompleteStep = path.steps.find(
          (s) => !completedTopics.includes(s.id) && !(s.type === 'topic' && completedTopics.includes(s.ref))
        );
        return {
          completed,
          total,
          percent,
          isCompleted: completed === total,
          nextIncompleteTopicId: nextIncompleteStep?.ref || path.topicIds[0],
          nextIncompleteStep: nextIncompleteStep || path.steps[0],
        };
      }

      const total = path.topicIds.length;
      if (total === 0) {
        return {
          completed: 0,
          total: 0,
          percent: 0,
          isCompleted: false,
          nextIncompleteTopicId: undefined,
          nextIncompleteStep: undefined,
        };
      }
      const completed = path.topicIds.filter((id) => completedTopics.includes(id)).length;
      const percent = Math.round((completed / total) * 100);
      const nextIncompleteTopicId = path.topicIds.find((id) => !completedTopics.includes(id));

      return {
        completed,
        total,
        percent,
        isCompleted: completed === total,
        nextIncompleteTopicId: nextIncompleteTopicId || path.topicIds[0],
        nextIncompleteStep: undefined,
      };
    },
    [completedTopics]
  );

  return {
    completedTopics,
    lastSeen,
    toggleTopicCompletion,
    isTopicCompleted,
    recordLastSeen,
    getPathProgress,
  };
}
