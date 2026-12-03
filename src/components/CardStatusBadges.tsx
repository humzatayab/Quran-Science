import React from 'react';
import { CheckCircle2, History } from 'lucide-react';
import { StudyItemType, useStudyStatus } from '../hooks/useStudyStatus';

interface CardStatusBadgesProps {
  type: StudyItemType;
  slug: string;
}

export const CardStatusBadges: React.FC<CardStatusBadgesProps> = ({ type, slug }) => {
  const isRead = useStudyStatus((s) => s.readKeys.includes(`${type}:${slug}`));
  const isRecent = useStudyStatus(
    (s) => !!s.lastViewed && s.lastViewed.type === type && s.lastViewed.slug === slug
  );

  if (!isRead && !isRecent) return null;

  return (
    <div className="absolute top-2.5 right-3 left-3 z-20 flex items-center justify-end gap-1.5 flex-wrap pointer-events-none">
      {isRecent && (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/95 text-slate-950 shadow-md backdrop-blur-md border border-amber-200/60">
          <History className="w-3 h-3" />
          <span>Recently Viewed</span>
        </span>
      )}
      {isRead && (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/95 text-white shadow-md backdrop-blur-md border border-emerald-300/50">
          <CheckCircle2 className="w-3 h-3" />
          <span>Read</span>
        </span>
      )}
    </div>
  );
};
