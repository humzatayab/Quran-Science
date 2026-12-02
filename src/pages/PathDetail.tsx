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
  Landmark,
  HeartPulse,
  Scale,
  Award,
  BookOpen,
  HeartHandshake,
  Sparkles,
  History,
} from 'lucide-react';
import { getLearningPath, getTopicById } from '../lib/dataLoader';
import { getStepRoute, usePathProgress } from '../hooks/usePathProgress';
import { StatusBadge } from '../components/StatusBadge';
import { LearningPathStep, LearningStepType } from '../types';

const PATH_ICONS: Record<string, React.ReactNode> = {
  Compass: <Compass className="w-6 h-6" />,
  Orbit: <Orbit className="w-6 h-6" />,
  Dna: <Dna className="w-6 h-6" />,
  Globe: <Globe2 className="w-6 h-6" />,
  Globe2: <Globe2 className="w-6 h-6" />,
  Tree: <TreePine className="w-6 h-6" />,
  TreePine: <TreePine className="w-6 h-6" />,
  Landmark: <Landmark className="w-6 h-6" />,
  HeartPulse: <HeartPulse className="w-6 h-6" />,
  Scale: <Scale className="w-6 h-6" />,
};

const STEP_TYPE_META: Record<
  LearningStepType,
  { label: string; badgeClass: string; icon: React.ReactNode; actionLabel: string }
> = {
  quran: {
    label: 'Quran Surah / Ayah',
    badgeClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    icon: <BookOpen className="w-3 h-3" />,
    actionLabel: 'Read in Quran',
  },
  dua: {
    label: 'Masnoon Dua',
    badgeClass: 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30',
    icon: <HeartHandshake className="w-3 h-3" />,
    actionLabel: 'Read & Memorize',
  },
  topic: {
    label: 'Study & Topic',
    badgeClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    icon: <Sparkles className="w-3 h-3" />,
    actionLabel: 'Study Topic',
  },
  ikhtilaf: {
    label: 'Ikhtilaf (5-Step Fiqh)',
    badgeClass: 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30',
    icon: <Scale className="w-3 h-3" />,
    actionLabel: 'Read 5-Step Study',
  },
};

export const PathDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const path = id ? getLearningPath(id) : undefined;
  const { isTopicCompleted, toggleTopicCompletion, getPathProgress, lastSeen, recordLastSeen } = usePathProgress();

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
  const nextStep = progress.nextIncompleteStep;
  const nextRoute = nextStep
    ? getStepRoute(nextStep, path.id)
    : progress.nextIncompleteTopicId
    ? `/topics/${progress.nextIncompleteTopicId}?path=${path.id}`
    : undefined;

  const handleOpenStep = (step: LearningPathStep) => {
    const route = getStepRoute(step, path.id);
    recordLastSeen({
      pathId: path.id,
      pathTitleEn: path.title.en,
      stepId: step.id,
      stepTitleEn: step.title.en,
      stepType: step.type,
      route,
    });
  };

  // Group steps by phase when path.steps is provided
  const phaseGroups: Array<{
    phaseEn: string;
    phaseUr: string;
    phaseRoman?: string;
    items: Array<{ step: LearningPathStep; globalIndex: number }>;
  }> = [];

  if (path.steps && path.steps.length > 0) {
    path.steps.forEach((step, idx) => {
      const last = phaseGroups[phaseGroups.length - 1];
      if (!last || last.phaseEn !== step.phase.en) {
        phaseGroups.push({
          phaseEn: step.phase.en,
          phaseUr: step.phase.ur,
          phaseRoman: step.phase.romanUr,
          items: [{ step, globalIndex: idx }],
        });
      } else {
        last.items.push({ step, globalIndex: idx });
      }
    });
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
      {/* Top Navigation */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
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

          {nextRoute && !progress.isCompleted && (
            <Link
              to={nextRoute}
              state={{ returnTo: `/paths/${path.id}`, returnLabel: `Back to ${path.title.en}` }}
              onClick={() => {
                if (nextStep) handleOpenStep(nextStep);
              }}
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
              <span>Congratulations! You have completed all steps in this learning path.</span>
            </div>
          )}
        </div>
      </div>

      {/* Ordered Steps List */}
      <div className="space-y-6">
        <h3 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark flex items-center gap-2 flex-wrap">
          <span>Curriculum Outline &amp; Guided Flow</span>
          <span className="text-xs text-text-mutedLight dark:text-text-mutedDark font-normal">
            ({progress.total} sequential steps — check off as you complete)
          </span>
        </h3>

        {phaseGroups.length > 0 ? (
          <div className="space-y-8">
            {phaseGroups.map((group) => (
              <div key={group.phaseEn} className="space-y-3">
                {/* Phase Header */}
                <div className="p-4 rounded-2xl bg-brand-green/5 dark:bg-brand-green/10 border border-brand-green/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm sm:text-base font-extrabold text-brand-green dark:text-emerald-400">
                      {group.phaseEn}
                    </h4>
                    {group.phaseRoman && (
                      <p className="text-xs text-text-mutedLight dark:text-text-mutedDark mt-0.5">
                        {group.phaseRoman}
                      </p>
                    )}
                  </div>
                  <p className="font-urdu text-sm sm:text-base text-brand-green dark:text-emerald-300 font-bold" dir="rtl">
                    {group.phaseUr}
                  </p>
                </div>

                {/* Phase Steps */}
                <div className="space-y-3">
                  {group.items.map(({ step, globalIndex }) => {
                    const completed = isTopicCompleted(step.id, step.type === 'topic' ? step.ref : undefined);
                    const isLastSeen = lastSeen?.pathId === path.id && lastSeen?.stepId === step.id;
                    const meta = STEP_TYPE_META[step.type];
                    const route = getStepRoute(step, path.id);

                    return (
                      <div
                        key={step.id}
                        className={`p-5 rounded-2xl border transition-all ${
                          completed
                            ? 'border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/10'
                            : isLastSeen
                            ? 'border-brand-gold/50 bg-brand-gold/5 dark:bg-brand-gold/10'
                            : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green/40'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex items-start gap-3.5">
                            <button
                              onClick={() => toggleTopicCompletion(step.id)}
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
                                  Step {String(globalIndex + 1).padStart(2, '0')}
                                </span>
                                <span
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${meta.badgeClass}`}
                                >
                                  {meta.icon}
                                  <span>{meta.label}</span>
                                </span>
                                {isLastSeen && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-gold/20 text-brand-gold border border-brand-gold/40">
                                    <History className="w-3 h-3" />
                                    <span>Last Seen</span>
                                  </span>
                                )}
                              </div>

                              <h5 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark">
                                {step.title.en}
                              </h5>

                              <p className="font-urdu text-sm text-brand-green dark:text-emerald-400 font-medium leading-[2.4]" dir="rtl">
                                {step.title.ur}
                              </p>

                              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
                                {step.guidance.romanUr || step.guidance.en}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                            <Link
                              to={route}
                              state={{ returnTo: `/paths/${path.id}`, returnLabel: `Back to ${path.title.en}` }}
                              onClick={() => handleOpenStep(step)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark hover:border-brand-green text-xs font-semibold text-text-light dark:text-text-dark transition-all group"
                            >
                              <span>{meta.actionLabel}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-brand-green group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {path.topicIds.map((topicId, idx) => {
              const topic = getTopicById(topicId);
              if (!topic) return null;
              const completed = isTopicCompleted(topic.id);
              const isLastSeen = lastSeen?.pathId === path.id && lastSeen?.stepId === topic.id;
              const route = `/topics/${topic.slug}?path=${path.id}`;

              return (
                <div
                  key={topic.id}
                  className={`p-5 rounded-2xl border transition-all ${
                    completed
                      ? 'border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/10'
                      : isLastSeen
                      ? 'border-brand-gold/50 bg-brand-gold/5 dark:bg-brand-gold/10'
                      : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green/40'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5">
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
                          {isLastSeen && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-gold/20 text-brand-gold border border-brand-gold/40">
                              <History className="w-3 h-3" />
                              <span>Last Seen</span>
                            </span>
                          )}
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

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      <Link
                        to={route}
                        state={{ returnTo: `/paths/${path.id}`, returnLabel: `Back to ${path.title.en}` }}
                        onClick={() =>
                          recordLastSeen({
                            pathId: path.id,
                            pathTitleEn: path.title.en,
                            stepId: topic.id,
                            stepTitleEn: topic.title.en,
                            stepType: 'topic',
                            route,
                          })
                        }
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
        )}
      </div>
    </div>
  );
};
