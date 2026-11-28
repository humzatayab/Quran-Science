import { useState, useEffect } from 'react';
import { LearningPath } from '../types';

const STORAGE_KEY = 'aafaq_completed_topics_v1';

export function getCompletedTopicIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Failed to parse completed topics', e);
  }
  return [];
}

export function saveCompletedTopicIds(ids: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch (e) {
    console.warn('Failed to save completed topics', e);
  }
}

export function usePathProgress() {
  const [completedTopics, setCompletedTopics] = useState<string[]>(getCompletedTopicIds);

  useEffect(() => {
    const handleStorage = () => {
      setCompletedTopics(getCompletedTopicIds());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const toggleTopicCompletion = (topicId: string) => {
    setCompletedTopics((prev) => {
      const exists = prev.includes(topicId);
      const next = exists ? prev.filter((id) => id !== topicId) : [...prev, topicId];
      saveCompletedTopicIds(next);
      return next;
    });
  };

  const isTopicCompleted = (topicId: string) => {
    return completedTopics.includes(topicId);
  };

  const getPathProgress = (path: LearningPath) => {
    const total = path.topicIds.length;
    if (total === 0) return { completed: 0, total: 0, percent: 0, isCompleted: false };
    const completed = path.topicIds.filter((id) => completedTopics.includes(id)).length;
    const percent = Math.round((completed / total) * 100);
    const nextIncompleteTopicId = path.topicIds.find((id) => !completedTopics.includes(id));

    return {
      completed,
      total,
      percent,
      isCompleted: completed === total,
      nextIncompleteTopicId: nextIncompleteTopicId || path.topicIds[0],
    };
  };

  return {
    completedTopics,
    toggleTopicCompletion,
    isTopicCompleted,
    getPathProgress,
  };
}
