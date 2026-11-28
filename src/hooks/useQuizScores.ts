import { useState, useEffect } from 'react';

export interface QuizScoreRecord {
  score: number;
  total: number;
  percentage: number;
  timestamp: number;
}

const STORAGE_KEY = 'aafaq_quiz_scores_v1';

export function getQuizScores(): Record<string, QuizScoreRecord> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Failed to parse quiz scores', e);
  }
  return {};
}

export function saveQuizScore(topicId: string, score: number, total: number): void {
  try {
    const all = getQuizScores();
    const percentage = Math.round((score / total) * 100);
    const existing = all[topicId];
    
    // Save best percentage
    if (!existing || percentage > existing.percentage) {
      all[topicId] = {
        score,
        total,
        percentage,
        timestamp: Date.now(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    }
  } catch (e) {
    console.warn('Failed to save quiz score', e);
  }
}

export function useQuizScores() {
  const [scores, setScores] = useState<Record<string, QuizScoreRecord>>(getQuizScores);

  useEffect(() => {
    const handleStorage = () => setScores(getQuizScores());
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const recordScore = (topicId: string, score: number, total: number) => {
    saveQuizScore(topicId, score, total);
    setScores(getQuizScores());
  };

  const getTopicBestScore = (topicId: string): QuizScoreRecord | undefined => {
    return scores[topicId];
  };

  // Compute statistics
  const totalQuizzesTaken = Object.keys(scores).length;
  const averagePercentage =
    totalQuizzesTaken > 0
      ? Math.round(
          Object.values(scores).reduce((acc, curr) => acc + curr.percentage, 0) /
            totalQuizzesTaken
        )
      : 0;

  return {
    scores,
    recordScore,
    getTopicBestScore,
    totalQuizzesTaken,
    averagePercentage,
  };
}
