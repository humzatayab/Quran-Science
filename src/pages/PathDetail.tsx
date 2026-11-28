import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Compass,
  ArrowRight,
  Orbit,
  Dna,
  Globe2,
  TreePine,
  Award,
} from 'lucide-react';
import { getLearningPath, getTopicById } from '../lib/dataLoader';
import { usePathProgress } from '../hooks/usePathProgress';
import { StatusBadge } from '../components/StatusBadge';

const PATH_ICONS: Record<string, React.ReactNode> = {
  Orbit: <Orbit className="w-6 h-6" />,
  Dna: <Dna className="w-6 h-6" />,
  Globe: <Globe2 className="w-6 h-6" />,
  Globe2: <Globe2 className="w-6 h-6" />,
  Tree: <TreePine className="w-6 h-6" />,
  TreePine: <TreePine className="w-6 h-6" />,
};

export const PathDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const path = id ? getLearningPath(id) : undefined;
  const { isTopicCompleted, toggleTopicCompletion, getPathProgress } = usePathProgress();

  if (!path) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <h1 className="text-xl font-bold text-text-light dark:text-text-dark">Learning Path Not Found</h1>
        <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
          The requested learning path does not exist in the offline catalog.
        </p>
        <button
          onClick={() => navigate('/paths')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Learning Paths</span>
        </button>
      </div>
    );
  }

  const progress = getPathProgress(path);
  const icon = PATH_ICONS[path.icon] || <Compass className="w-6 h-6" />;
  const nextTopic = progress.nextIncompleteTopicId ? getTopicById(progress.nextIncompleteTopicId) : undefined;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/paths')}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Learning Paths</span>
        </button>

        <span className="text-xs font-mono font-bold text-brand-green dark:text-emerald-400">
          {progress.completed} / {progress.total} Completed ({progress.percent}%)
        </span>
      </div>

      {/* Path Header Hero */}
      <div className="p-6 sm:p-8 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 flex items-center justify-center shrink-0">
              {icon}
            </div>
            <div>
              <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">
                Structured Learning Track
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
                {path.title.en}
              </h1>
            </div>
          </div>

          {nextTopic && !progress.isCompleted && (
            <Link
              to={`/topics/${nextTopic.slug}?path=${path.id}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-green text-white text-xs sm:text-sm font-bold shadow-sm hover:bg-brand-green/90 transition-all shrink-0 active:scale-95"
            >
              <span>{progress.completed === 0 ? 'Start Learning' : 'Continue Path'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Urdu Title & Details */}
        <div className="pt-1" dir="rtl">
          <h2 className="font-urdu text-xl sm:text-2xl text-brand-green dark:text-emerald-400 font-bold leading-[2.6]">
            {path.title.ur}
          </h2>
        </div>

        <p className="text-sm text-text-light dark:text-text-dark leading-relaxed font-sans">
          {path.description.en}
        </p>

        {path.description.ur && (
          <p className="font-urdu text-sm text-text-mutedLight dark:text-text-mutedDark leading-[2.7]" dir="rtl">
            {path.description.ur}
          </p>
        )}

        {/* Progress Bar */}
        <div className="pt-2 space-y-2">
          <div className="w-full h-2.5 rounded-full bg-black/5 dark:bg-white/5 overflow-hidden">
            <div
              className="h-full bg-brand-green dark:bg-emerald-400 transition-all duration-300 rounded-full"
              style={{ width: `${progress.percent}%` }}
            />
          </div>
          {progress.isCompleted && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300 font-bold">
              <Award className="w-4 h-4 text-brand-gold shrink-0" />
              <span>Congratulations! You have completed all research topics in this learning path.</span>
            </div>
          )}
        </div>
      </div>

      {/* Ordered Steps List */}
      <div className="space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark flex items-center gap-2">
          <span>Curriculum Outline</span>
          <span className="text-xs text-text-mutedLight dark:text-text-mutedDark font-normal">
            ({path.topicIds.length} sequential topics)
          </span>
        </h3>

        <div className="space-y-3">
          {path.topicIds.map((topicId, idx) => {
            const topic = getTopicById(topicId);
            if (!topic) return null;
            const completed = isTopicCompleted(topic.id);

            return (
              <div
                key={topic.id}
                className={`p-5 rounded-2xl border transition-all ${
                  completed
                    ? 'border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/10'
                    : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green/40'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    {/* Step Number or Checkmark */}
                    <button
                      onClick={() => toggleTopicCompletion(topic.id)}
                      className="mt-0.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors shrink-0"
                      title={completed ? 'Mark as incomplete' : 'Mark as complete'}
                      aria-label="Toggle completion"
                    >
                      {completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 fill-emerald-100 dark:fill-emerald-950" />
                      ) : (
                        <Circle className="w-5 h-5 text-text-mutedLight dark:text-text-mutedDark" />
                      )}
                    </button>

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-mono font-bold text-text-mutedLight dark:text-text-mutedDark">
                          Step {String(idx + 1).padStart(2, '0')}
                        </span>
                        <StatusBadge status={topic.scienceStatus || 'established'} />
                        <span className="text-[11px] font-semibold text-brand-gold">
                          {topic.ayat.length} {topic.ayat.length === 1 ? 'Ayah' : 'Ayat'}
                        </span>
                      </div>

                      <h4 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark">
                        {topic.title.en}
                      </h4>

                      <p className="font-urdu text-sm text-brand-green dark:text-emerald-400 font-medium leading-[2.4]" dir="rtl">
                        {topic.title.ur}
                      </p>

                      <p className="text-xs text-text-mutedLight dark:text-text-mutedDark line-clamp-2">
                        {topic.summary.en}
                      </p>
                    </div>
                  </div>

                  {/* Action Link */}
                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <Link
                      to={`/topics/${topic.slug}?path=${path.id}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark hover:border-brand-green text-xs font-semibold text-text-light dark:text-text-dark transition-all group"
                    >
                      <span>Study Topic</span>
                      <ArrowRight className="w-3.5 h-3.5 text-brand-green group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
