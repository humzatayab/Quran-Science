import React from 'react';
import { Link } from 'react-router-dom';
import {
  Map,
  Compass,
  Orbit,
  Dna,
  Globe2,
  TreePine,
  ArrowRight,
  BookOpen,
  Landmark,
  HeartPulse,
  Scale,
} from 'lucide-react';
import { getLearningPaths } from '../lib/dataLoader';
import { usePathProgress } from '../hooks/usePathProgress';

const PATH_ICONS: Record<string, React.ReactNode> = {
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

export const LearningPaths: React.FC = () => {
  const paths = getLearningPaths();
  const { getPathProgress } = usePathProgress();

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Page Header */}
      <div className="space-y-3 border-b border-border-light dark:border-border-dark pb-6">
        <div className="flex items-center gap-2 text-brand-green dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
          <Map className="w-4 h-4" />
          <span>Curated Knowledge Journeys</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
          Learning Paths
        </h1>

        <p className="text-sm sm:text-base text-text-mutedLight dark:text-text-mutedDark max-w-2xl leading-relaxed">
          Follow structured thematic curricula bridging empirical discoveries and Quranic verses step by step. Track your progress offline.
        </p>

        <div className="pt-1" dir="rtl">
          <p className="font-urdu text-base sm:text-lg text-brand-green dark:text-emerald-400 font-bold leading-[2.6]">
            سفرِ علم — کائنات، انسانی تخلیق اور مظاہرِ قدرت کا منظم و مربوط سائنسی و قرآنی مطالعہ
          </p>
        </div>
      </div>

      {/* Grid of Learning Paths */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {paths.map((path) => {
          const progress = getPathProgress(path);
          const icon = PATH_ICONS[path.icon] || <Compass className="w-6 h-6" />;

          return (
            <div
              key={path.id}
              className="p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-5 shadow-sm hover:border-brand-green/40 dark:hover:border-emerald-500/40 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Icon & Count Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 flex items-center justify-center">
                    {icon}
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark text-xs font-semibold text-text-mutedLight dark:text-text-mutedDark">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{path.topicIds.length} Topics</span>
                  </span>
                </div>

                {/* Titles */}
                <div className="space-y-1">
                  <h2 className="text-lg sm:text-xl font-bold text-text-light dark:text-text-dark">
                    {path.title.en}
                  </h2>
                  <p className="font-urdu text-sm sm:text-base text-brand-green dark:text-emerald-400 font-medium leading-[2.4]" dir="rtl">
                    {path.title.ur}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
                  {path.description.en}
                </p>

                {path.description.ur && (
                  <p className="font-urdu text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark leading-[2.6] pt-1" dir="rtl">
                    {path.description.ur}
                  </p>
                )}
              </div>

              {/* Progress & CTA */}
              <div className="pt-4 border-t border-border-light dark:border-border-dark space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-text-mutedLight dark:text-text-mutedDark">
                      {progress.completed} of {progress.total} topics studied
                    </span>
                    <span className="font-mono font-bold text-brand-green dark:text-emerald-400">
                      {progress.percent}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-2 rounded-full bg-black/5 dark:bg-white/5 overflow-hidden">
                    <div
                      className="h-full bg-brand-green dark:bg-emerald-400 transition-all duration-300 rounded-full"
                      style={{ width: `${progress.percent}%` }}
                    />
                  </div>
                </div>

                <Link
                  to={`/paths/${path.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-green text-white text-xs sm:text-sm font-bold shadow-sm hover:bg-brand-green/90 transition-all active:scale-[0.98]"
                >
                  <span>{progress.completed === 0 ? 'Start Path' : progress.isCompleted ? 'Review Path' : 'Continue Path'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
