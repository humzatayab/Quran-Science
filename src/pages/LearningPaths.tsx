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
  History,
  Sparkles,
  User,
} from 'lucide-react';
import { getLearningPaths } from '../lib/dataLoader';
import { usePathProgress } from '../hooks/usePathProgress';
import { useUserProfile } from '../hooks/useUserProfile';
import { buildPersonalizedPath } from '../lib/personalizedPath';
import { PageHeroBanner } from '../components/PageHeroBanner';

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

export const LearningPaths: React.FC = () => {
  const rawPaths = getLearningPaths();
  const paths = [...rawPaths].sort((a, b) => {
    const order = [
      'complete-aafaq-master-journey',
      'real-life-akhlaq-marriage',
      'ikhtilaf-salah-fiqh',
      'hadith-ilm-duas',
    ];
    const ia = order.indexOf(a.id);
    const ib = order.indexOf(b.id);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return 0;
  });
  const { getPathProgress, lastSeen } = usePathProgress();
  const { profile, openWizard } = useUserProfile();
  const personalizedPath = profile.completedWizard ? buildPersonalizedPath(profile) : null;
  const personalizedProgress = personalizedPath ? getPathProgress(personalizedPath) : null;

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Full-Width Hero Banner */}
      <PageHeroBanner
        imageSrc="/images/banners/paths-banner.png"
        title="Learning Paths"
        urduTitle="سفرِ علم — منظم و مربوط سائنسی و قرآنی مطالعہ"
        subtitle="Follow structured thematic curricula bridging empirical discoveries and Quranic verses step by step. Track your progress offline."
        badge={
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-400/30">
            <Map className="w-3 h-3" />
            <span>{paths.length} Curated Knowledge Journeys</span>
          </span>
        }
      />

      {/* Personalized For-You Path Banner */}
      {personalizedPath && personalizedProgress ? (
        <div className="p-5 rounded-2xl border border-brand-gold/40 bg-gradient-to-r from-brand-gold/10 via-surface-light to-surface-light dark:from-brand-gold/10 dark:via-surface-dark dark:to-surface-dark flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-brand-green/15 border border-brand-green/30 flex items-center justify-center shrink-0">
              {profile.avatarDataUrl ? (
                <img src={profile.avatarDataUrl} alt={profile.name || 'Profile'} className="w-full h-full object-cover" />
              ) : (
                <User className="w-6 h-6 text-brand-green dark:text-emerald-400" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-gold/20 text-brand-gold">
                  For You • Custom Roadmap
                </span>
                <span className="text-xs font-mono font-bold text-brand-green dark:text-emerald-400">
                  {personalizedProgress.completed}/{personalizedProgress.total} ({personalizedProgress.percent}%)
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-text-light dark:text-text-dark mt-0.5">
                {personalizedPath.title.en}
              </h2>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                {personalizedPath.description.en}
              </p>
            </div>
          </div>

          <Link
            to="/profile"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-green text-white text-xs font-bold hover:bg-brand-greenHover transition-all shrink-0"
          >
            <span>Open My Path</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="p-5 rounded-2xl border border-dashed border-brand-green/40 bg-brand-green/5 dark:bg-brand-green/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-brand-green/15 text-brand-green dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-text-light dark:text-text-dark">
                Want a Learning Path Tailored to Your Age &amp; Deen Level?
              </h2>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                Apni profile aur 4 asaan sawalat mukammal karein taake Aafaq aapke liye custom roadmap banaye.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={openWizard}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-green text-white text-xs font-bold hover:bg-brand-greenHover transition-all shrink-0"
          >
            <span>Create My Path</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Last Seen / Continue Studying Banner */}
      {lastSeen && (
        <div className="p-4 sm:p-5 rounded-2xl border border-brand-green/35 bg-brand-green/5 dark:bg-brand-green/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-green/15 text-brand-green dark:text-emerald-400 flex items-center justify-center shrink-0">
              <History className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-green dark:text-emerald-400">
                  Last Seen • Jahan Aapne Chhora Tha
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-brand-gold/15 text-brand-gold font-bold uppercase">
                  {lastSeen.stepType}
                </span>
              </div>
              <p className="text-sm sm:text-base font-bold text-text-light dark:text-text-dark mt-0.5">
                {lastSeen.stepTitleEn}
              </p>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                Path: {lastSeen.pathTitleEn}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to={`/paths/${lastSeen.pathId}`}
              className="px-3.5 py-2 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-semibold text-text-light dark:text-text-dark hover:border-brand-green transition-colors"
            >
              Open Path
            </Link>
            <Link
              to={lastSeen.route}
              state={{ returnTo: `/paths/${lastSeen.pathId}`, returnLabel: `Back to ${lastSeen.pathTitleEn}` }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-bold hover:bg-brand-green/90 transition-all"
            >
              <span>Resume Step</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* Grid of Learning Paths (3 Cards Per Row on Desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paths.map((path) => {
          const progress = getPathProgress(path);
          const icon = PATH_ICONS[path.icon] || <Compass className="w-6 h-6" />;
          const totalCount = path.steps ? path.steps.length : path.topicIds.length;
          const isMaster = path.id === 'complete-aafaq-master-journey';

          return (
            <div
              key={path.id}
              className={`p-6 rounded-2xl border bg-surface-light dark:bg-surface-dark space-y-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between ${
                isMaster
                  ? 'border-brand-gold/50 dark:border-brand-gold/40 ring-1 ring-brand-gold/20'
                  : 'border-border-light dark:border-border-dark hover:border-brand-green/40 dark:hover:border-emerald-500/40'
              }`}
            >
              <div className="space-y-4">
                {/* Icon & Count Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div className="w-12 h-12 rounded-xl bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 flex items-center justify-center shrink-0">
                    {icon}
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap justify-end">
                    {isMaster && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-gold/15 text-brand-gold text-[10px] font-bold border border-brand-gold/30">
                        <Sparkles className="w-3 h-3" />
                        <span>All-in-One</span>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark text-xs font-semibold text-text-mutedLight dark:text-text-mutedDark">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{totalCount} Steps</span>
                    </span>
                  </div>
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
