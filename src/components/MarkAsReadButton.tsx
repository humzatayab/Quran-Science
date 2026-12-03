import React, { useEffect } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { StudyItemType, useStudyStatus } from '../hooks/useStudyStatus';

interface MarkAsReadButtonProps {
  type: StudyItemType;
  slug: string;
  compact?: boolean;
}

export const MarkAsReadButton: React.FC<MarkAsReadButtonProps> = ({ type, slug, compact = false }) => {
  const isRead = useStudyStatus((s) => s.readKeys.includes(`${type}:${slug}`));
  const toggleRead = useStudyStatus((s) => s.toggleRead);
  const markRecentlyViewed = useStudyStatus((s) => s.markRecentlyViewed);

  useEffect(() => {
    if (slug) {
      markRecentlyViewed(type, slug);
    }
  }, [type, slug, markRecentlyViewed]);

  return (
    <button
      type="button"
      onClick={() => toggleRead(type, slug)}
      className={`h-9 inline-flex items-center justify-center gap-1.5 px-3.5 rounded-xl text-xs font-bold border transition-all whitespace-nowrap ${
        isRead
          ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm hover:bg-emerald-600'
          : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark text-text-light dark:text-text-dark hover:border-emerald-500/60 hover:text-emerald-600 dark:hover:text-emerald-400'
      }`}
      title={isRead ? 'Marked as Read (Click to unmark)' : 'Mark this study as Read'}
    >
      {isRead ? (
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
      ) : (
        <Circle className="w-3.5 h-3.5 shrink-0 opacity-70" />
      )}
      <span>{isRead ? 'Read ✓' : compact ? 'Mark Read' : 'Mark as Read'}</span>
    </button>
  );
};
