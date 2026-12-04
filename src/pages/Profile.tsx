import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  User,
  Settings as SettingsIcon,
  Bookmark,
  Sparkles,
  CheckCircle2,
  Circle,
  ArrowRight,
  Edit3,
  ShieldCheck,
  BookOpen,
  HeartHandshake,
  Scale,
  History,
  Compass,
  Sun,
} from 'lucide-react';
import {
  useUserProfile,
  calculateAge,
  getAgeGroup,
  getKnowledgeLevel,
  AGE_GROUP_LABELS,
  KNOWLEDGE_LEVEL_LABELS,
} from '../hooks/useUserProfile';
import { buildPersonalizedPath } from '../lib/personalizedPath';
import { getStepRoute, usePathProgress } from '../hooks/usePathProgress';
import { buildReturnState } from '../lib/useReturnNavigation';
import { LearningStepType } from '../types';

const STEP_META: Record<LearningStepType, { label: string; badge: string; icon: React.ReactNode }> = {
  quran: {
    label: 'Quran',
    badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    icon: <BookOpen className="w-3 h-3" />,
  },
  dua: {
    label: 'Dua',
    badge: 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30',
    icon: <HeartHandshake className="w-3 h-3" />,
  },
  topic: {
    label: 'Study',
    badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    icon: <Sparkles className="w-3 h-3" />,
  },
  ikhtilaf: {
    label: 'Ikhtilaf',
    badge: 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30',
    icon: <Scale className="w-3 h-3" />,
  },
};

export const Profile: React.FC = () => {
  const location = useLocation();
  const returnState = buildReturnState(location, 'Back to My Profile');
  const { profile, openWizard } = useUserProfile();
  const { isTopicCompleted, toggleTopicCompletion, getPathProgress, lastSeen, recordLastSeen } =
    usePathProgress();

  const age = calculateAge(profile.dateOfBirth);
  const ageGroup = getAgeGroup(age);
  const level = getKnowledgeLevel(profile);
  const personalizedPath = useMemo(() => buildPersonalizedPath(profile), [profile]);
  const progress = getPathProgress(personalizedPath);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
      {/* Profile Hero Card */}
      <div className="p-6 sm:p-8 rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-brand-green/15 border-2 border-brand-green/40 flex items-center justify-center shrink-0">
              {profile.avatarDataUrl ? (
                <img src={profile.avatarDataUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User className="w-8 h-8 text-brand-green dark:text-emerald-400" />
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-extrabold text-text-light dark:text-text-dark">
                  {profile.name || 'Aafaq Learner'}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Local Profile</span>
                </span>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {age !== null && (
                  <span className="text-xs font-semibold text-text-mutedLight dark:text-text-mutedDark">
                    Age {age}
                  </span>
                )}
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 border border-brand-green/20">
                  {AGE_GROUP_LABELS[ageGroup].romanUr}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-brand-gold/15 text-brand-gold border border-brand-gold/30">
                  {KNOWLEDGE_LEVEL_LABELS[level].en}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap shrink-0">
            <button
              type="button"
              onClick={openWizard}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-green text-white text-xs font-bold hover:bg-brand-greenHover transition-all whitespace-nowrap shrink-0"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{profile.completedWizard ? 'Edit Profile' : 'Setup Profile'}</span>
            </button>

            <Link
              to="/settings"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-xs font-semibold text-text-light dark:text-text-dark hover:border-brand-green transition-colors whitespace-nowrap shrink-0"
            >
              <SettingsIcon className="w-3.5 h-3.5" />
              <span>Settings</span>
            </Link>

            <Link
              to="/bookmarks"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-xs font-semibold text-text-light dark:text-text-dark hover:border-brand-gold transition-colors whitespace-nowrap shrink-0"
            >
              <Bookmark className="w-3.5 h-3.5 text-brand-gold" />
              <span>Bookmarks</span>
            </Link>
          </div>
        </div>

        {/* Assessment Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-3 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark">
            <p className="text-[10px] font-bold uppercase text-text-mutedLight dark:text-text-mutedDark">Daily Namaz</p>
            <p className="text-xs font-bold text-text-light dark:text-text-dark mt-0.5 capitalize">
              {profile.dailyPrayers === '5' ? '5 Waqt Baqaida' : profile.dailyPrayers === 'some' ? 'Koshish / Kabhi Kabhi' : 'Abhi Shuru'}
            </p>
          </div>
          <div className="p-3 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark">
            <p className="text-[10px] font-bold uppercase text-text-mutedLight dark:text-text-mutedDark">Quran Translation</p>
            <p className="text-xs font-bold text-text-light dark:text-text-dark mt-0.5">
              {profile.quranWithTranslation === 'regular'
                ? 'Baqaida Tarjuma'
                : profile.quranWithTranslation === 'some'
                ? 'Kuch Surahs'
                : profile.quranWithTranslation === 'arabic-only'
                ? 'Sirf Arabic'
                : 'Abhi Shuru'}
            </p>
          </div>
          <div className="p-3 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark">
            <p className="text-[10px] font-bold uppercase text-text-mutedLight dark:text-text-mutedDark">Masnoon Duas</p>
            <p className="text-xs font-bold text-text-light dark:text-text-dark mt-0.5">
              {profile.duasKnown === 'many' ? 'Kaafi Saari' : profile.duasKnown === 'few' ? 'Thori Bohat' : 'Buniyadi 2-3'}
            </p>
          </div>
          <div className="p-3 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark">
            <p className="text-[10px] font-bold uppercase text-text-mutedLight dark:text-text-mutedDark">Path Progress</p>
            <p className="text-xs font-bold text-brand-green dark:text-emerald-400 mt-0.5">
              {progress.completed} / {progress.total} ({progress.percent}%)
            </p>
          </div>
        </div>
      </div>

      {/* Personalized Learning Roadmap */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-gold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Custom Generated For You</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-text-light dark:text-text-dark">
              {personalizedPath.title.en}
            </h2>
          </div>

          <Link
            to="/paths"
            className="text-xs font-bold text-brand-green dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
          >
            <span>Explore All 11 Paths</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="w-full h-2.5 rounded-full bg-black/5 dark:bg-white/5 overflow-hidden">
          <div
            className="h-full bg-brand-green dark:bg-emerald-400 transition-all duration-300 rounded-full"
            style={{ width: `${progress.percent}%` }}
          />
        </div>

        <div className="space-y-3">
          {(personalizedPath.steps || []).map((step, idx) => {
            const completed = isTopicCompleted(step.id, step.type === 'topic' ? step.ref : undefined);
            const isLastSeen = lastSeen?.pathId === personalizedPath.id && lastSeen?.stepId === step.id;
            const meta = STEP_META[step.type];
            const route = getStepRoute(step, personalizedPath.id);

            return (
              <div
                key={step.id}
                className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                  completed
                    ? 'border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/10'
                    : isLastSeen
                    ? 'border-brand-gold/50 bg-brand-gold/5'
                    : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => toggleTopicCompletion(step.id)}
                      className="mt-0.5 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 shrink-0"
                      aria-label="Toggle step completion"
                    >
                      {completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Circle className="w-5 h-5 text-text-mutedLight dark:text-text-mutedDark" />
                      )}
                    </button>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-mono font-bold text-text-mutedLight dark:text-text-mutedDark">
                          Step {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${meta.badge}`}>
                          {meta.icon}
                          <span>{meta.label}</span>
                        </span>
                        <span className="text-[10px] font-semibold text-text-mutedLight dark:text-text-mutedDark">
                          {step.phase.en}
                        </span>
                        {isLastSeen && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-gold/20 text-brand-gold">
                            <History className="w-3 h-3" />
                            <span>Last Seen</span>
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-text-light dark:text-text-dark">
                        {step.title.en}
                      </h3>
                      <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                        {step.guidance.romanUr || step.guidance.en}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={route}
                    state={returnState}
                    onClick={() =>
                      recordLastSeen({
                        pathId: personalizedPath.id,
                        pathTitleEn: personalizedPath.title.en,
                        stepId: step.id,
                        stepTitleEn: step.title.en,
                        stepType: step.type,
                        route,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-bold hover:bg-brand-greenHover transition-all self-end sm:self-center shrink-0"
                  >
                    <span>Start / Read</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}

          {/* Final Step: Daily Routine & Next Steps After Completing This Path */}
          <div
            className={`p-5 sm:p-6 rounded-2xl border transition-all ${
              progress.percent === 100
                ? 'border-emerald-500/40 bg-gradient-to-br from-emerald-500/10 via-surface-light to-brand-gold/5 dark:from-emerald-950/25 dark:via-surface-dark dark:to-brand-gold/5'
                : 'border-brand-gold/40 bg-gradient-to-br from-brand-gold/10 via-surface-light to-surface-light dark:from-brand-gold/10 dark:via-surface-dark dark:to-surface-dark'
            }`}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-mono font-bold text-brand-gold">
                    Final Step • Next Journey
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border bg-brand-gold/15 text-brand-gold border-brand-gold/30">
                    <Sun className="w-3 h-3" />
                    <span>Daily Routine &amp; Aage Kya Karein</span>
                  </span>
                </div>
                {progress.percent === 100 && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Path Completed!</span>
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-extrabold text-text-light dark:text-text-dark">
                  Sab Steps Mukammal Karne Ke Baad — Ab Rozana Kya Karna Hai?
                </h3>
                <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
                  Yeh roadmap aapki buniyad mazboot karne ke liye tha. Iske baad rukna nahi hai — neeche diye gaye rozana ke mamool (daily routine) ko apni zindagi ka hissa banayein aur baaki topics aur learning paths se seekhna jari rakhein:
                </p>
              </div>

              {/* Daily Routine Checklist */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light/80 dark:bg-surface-dark/80 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-brand-green dark:text-emerald-400">
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>1. Rozana Namaz &amp; Quran</span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
                    5 waqt Namaz ki pabandi karein aur rozana kam az kam 10–15 minute Quran tarjume ke sath parhein.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light/80 dark:bg-surface-dark/80 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-brand-green dark:text-emerald-400">
                    <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
                    <span>2. Subah-Shaam Duas &amp; Azkar</span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
                    Ayat al-Kursi, sone-jaagne, khane aur ghar se nikalne ki Masnoon Duas ko rozana ki aadat banayein.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light/80 dark:bg-surface-dark/80 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-brand-green dark:text-emerald-400">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>3. Rozana 1 Naya Topic / Masla</span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
                    Har din kam az kam 1 naya Quran &amp; Science topic ya Ikhtilafi masla parhein ya audio sunein.
                  </p>
                </div>
              </div>

              {/* Next Exploration Links */}
              <div className="pt-2 border-t border-border-light/70 dark:border-border-dark/70 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-text-light dark:text-text-dark">
                  <Compass className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>Ab Aage Yahan Se Seekhna Jari Rakhein:</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  <Link
                    to="/topics"
                    className="group flex items-center justify-between gap-2 p-3 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green/50 transition-all"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors">
                        Explore All Topics
                      </div>
                      <div className="text-[11px] text-text-mutedLight dark:text-text-mutedDark truncate">
                        Science, Real Life &amp; Akhlaq
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </Link>

                  <Link
                    to="/paths"
                    className="group flex items-center justify-between gap-2 p-3 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green/50 transition-all"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors">
                        Follow Other Paths
                      </div>
                      <div className="text-[11px] text-text-mutedLight dark:text-text-mutedDark truncate">
                        11 Structured Learning Paths
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </Link>

                  <Link
                    to="/duas"
                    className="group flex items-center justify-between gap-2 p-3 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green/50 transition-all"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors">
                        Masnoon Duas
                      </div>
                      <div className="text-[11px] text-text-mutedLight dark:text-text-mutedDark truncate">
                        Rozmarra ki Sunnah Duas
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </Link>

                  <Link
                    to="/ikhtilaf"
                    className="group flex items-center justify-between gap-2 p-3 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green/50 transition-all"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors">
                        Ikhtilafi Masail
                      </div>
                      <div className="text-[11px] text-text-mutedLight dark:text-text-mutedDark truncate">
                        Quran &amp; Hadith Tahqeeq
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
