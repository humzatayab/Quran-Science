import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Scale,
  CheckCircle2,
  XCircle,
  HelpCircle,
  BookOpen,
  Youtube,
  ExternalLink,
  ShieldCheck,
  Award,
  HeartHandshake,
  Layers,
  ListChecks,
  Globe,
  Library,
  StickyNote,
  BookOpenCheck,
} from 'lucide-react';
import { getIkhtilafTopicBySlug } from '../data/ikhtilafTopics';
import { getGuidesForIkhtilaf } from '../lib/guideCrossLinks';
import { IkhtilafAudioPlayer } from '../components/IkhtilafAudioPlayer';
import { useSettings } from '../hooks/useSettings';
import { useReturnNavigation } from '../lib/useReturnNavigation';
import { MarkAsReadButton } from '../components/MarkAsReadButton';
import { NoteModal } from '../components/NoteModal';
import { useNotes } from '../hooks/useNotes';

const STEPS = [
  { num: 1, titleRoman: 'Ta’aruf & Masalik', titleEn: 'What & Who', titleUr: 'تعارف اور مسالک' },
  { num: 2, titleRoman: 'Dono Taraf Ke Dalail', titleEn: 'Both Sides', titleUr: 'دلائل کا تقابل' },
  { num: 3, titleRoman: 'Ulama Video Clips', titleEn: 'Video Clips', titleUr: 'ویڈیو بیانات' },
  { num: 4, titleRoman: 'Quran & Hadith Tahqeeq', titleEn: 'Quran & Hadith', titleUr: 'قرآن و حدیث' },
  { num: 5, titleRoman: 'Summary & Bare Ulama', titleEn: 'Verdict & Ulama', titleUr: 'خلاصہ اور علماء' },
];

export const IkhtilafDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const topic = slug ? getIkhtilafTopicBySlug(slug) : undefined;
  const { language } = useSettings();
  const { backTo, backLabel } = useReturnNavigation('/ikhtilaf', 'All Ikhtilafi Masail');

  const [langMode, setLangMode] = useState<'roman' | 'en' | 'ur'>(
    language === 'ur' ? 'ur' : 'roman'
  );
  const [activeStep, setActiveStep] = useState<number>(1);
  const [viewAll, setViewAll] = useState<boolean>(false);
  const [noteModalOpen, setNoteModalOpen] = useState<boolean>(false);
  const ikhtilafNoteCount = useNotes((s) => (slug ? s.notes.filter((n) => n.targetType === 'ikhtilaf' && n.targetId === slug).length : 0));

  if (!topic) {
    return (
      <div className="max-w-3xl mx-auto py-16 text-center space-y-4">
        <Scale className="w-12 h-12 text-brand-green mx-auto opacity-60" />
        <h1 className="text-2xl font-bold text-text-light dark:text-text-dark">
          Topic Not Found
        </h1>
        <p className="text-sm text-text-mutedLight dark:text-text-mutedDark">
          Yeh Ikhtilafi Masla maujood nahi hai.
        </p>
        <Link
          to="/ikhtilaf"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-green text-white text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Ikhtilafi Masail</span>
        </Link>
      </div>
    );
  }

  const showStep = (stepNum: number) => viewAll || activeStep === stepNum;

  const perspectiveBadgeClass = (color: 'emerald' | 'blue' | 'amber' | 'purple') => {
    switch (color) {
      case 'emerald':
        return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
      case 'blue':
        return 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30';
      case 'amber':
        return 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30';
      case 'purple':
        return 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30';
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5 sm:space-y-6 pb-14">
      {/* Top Breadcrumb & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <Link
          to={backTo}
          className="self-start inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{backLabel}</span>
        </Link>

        <div className="flex flex-col xs:flex-row sm:flex-row items-stretch xs:items-center gap-2">
          <MarkAsReadButton type="ikhtilaf" slug={topic.slug} />

          <button
            type="button"
            onClick={() => setNoteModalOpen(true)}
            className={`h-9 inline-flex items-center justify-center gap-1.5 px-3.5 rounded-full text-xs font-bold border transition-all whitespace-nowrap ${
              ikhtilafNoteCount > 0
                ? 'bg-brand-green/15 text-brand-green dark:text-emerald-400 border-brand-green/35'
                : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green/40 hover:text-brand-green dark:hover:text-emerald-400'
            }`}
            title="Add or view study notes on this masla"
          >
            <StickyNote className="w-3.5 h-3.5" />
            <span>Notes</span>
            {ikhtilafNoteCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-brand-green text-white text-[10px] font-bold leading-none">
                {ikhtilafNoteCount}
              </span>
            )}
          </button>

          {/* View All vs Step-by-Step Toggle */}
          <button
            type="button"
            onClick={() => setViewAll(!viewAll)}
            className={`h-9 inline-flex items-center justify-center gap-1.5 px-3.5 rounded-full text-xs font-bold border transition-all whitespace-nowrap ${
              viewAll
                ? 'bg-brand-green/15 text-brand-green dark:text-emerald-400 border-brand-green/30 shadow-xs'
                : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green/40 hover:text-text-light dark:hover:text-text-dark'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{viewAll ? 'Step-by-Step Mode' : 'View All Steps (Ek Sath)'}</span>
          </button>

          {/* Language Mode Switcher */}
          <div className="inline-flex items-center justify-between sm:justify-start gap-1 rounded-full border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-1 shadow-xs">
            <span className="hidden sm:flex pl-2 pr-0.5 text-text-mutedLight dark:text-text-mutedDark items-center">
              <Globe className="w-3.5 h-3.5" />
            </span>
            <button
              type="button"
              onClick={() => setLangMode('roman')}
              className={`flex-1 sm:flex-none h-7 px-2.5 sm:px-3 rounded-full text-[11px] sm:text-xs font-bold flex items-center justify-center whitespace-nowrap transition-all ${
                langMode === 'roman'
                  ? 'bg-brand-green text-white shadow-xs'
                  : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              Roman Urdu
            </button>
            <button
              type="button"
              onClick={() => setLangMode('en')}
              className={`flex-1 sm:flex-none h-7 px-2.5 sm:px-3 rounded-full text-[11px] sm:text-xs font-bold flex items-center justify-center whitespace-nowrap transition-all ${
                langMode === 'en'
                  ? 'bg-brand-green text-white shadow-xs'
                  : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLangMode('ur')}
              className={`flex-1 sm:flex-none h-7 px-3 sm:px-3.5 rounded-full text-[11px] sm:text-xs font-bold flex items-center justify-center whitespace-nowrap transition-all ${
                langMode === 'ur'
                  ? 'bg-brand-green text-white shadow-xs'
                  : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <span className="font-urdu leading-none pb-0.5">اردو</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Title Card */}
      <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-border-light dark:border-border-dark sepia:border-border-sepia bg-surface-light dark:bg-surface-dark sepia:bg-surface-sepia shadow-sm">
        <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-gradient-to-br from-[#0B2018] via-[#133829] to-[#1D2D24]">
          <Scale className="absolute right-6 top-6 w-24 h-24 text-amber-400/10 pointer-events-none" />
          <img
            src={`/images/ikhtilaf/${topic.slug}.png`}
            alt={topic.titleEn}
            onError={(e) => {
              if (!e.currentTarget.dataset.fallbackApplied) {
                e.currentTarget.dataset.fallbackApplied = '1';
                e.currentTarget.src = '/images/banners/ikhtilaf-banner.png';
              }
            }}
            className="relative z-10 w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute z-20 bottom-3.5 left-4 right-4 sm:left-6 sm:right-6 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/75 backdrop-blur-md text-amber-300 text-xs font-bold border border-amber-400/30">
              <Scale className="w-3.5 h-3.5" />
              <span>{topic.category}</span>
            </span>
            <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-xs font-semibold text-white/90 border border-white/15">
              {topic.readTime} • 5-Step Guided Study
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-8 space-y-3">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-light dark:text-text-dark">
            {langMode === 'en' ? topic.titleEn : topic.titleRomanUr}
          </h1>
          <p className="font-urdu text-xl text-brand-green dark:text-emerald-400 font-bold" dir="rtl">
            {topic.titleUr}
          </p>
          <p
            className={`text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed ${
              langMode === 'ur' ? 'font-urdu text-right text-base leading-loose' : ''
            }`}
            dir={langMode === 'ur' ? 'rtl' : 'ltr'}
          >
            {langMode === 'ur'
              ? topic.taglineUr
              : langMode === 'roman'
              ? topic.taglineRomanUr
              : topic.taglineEn}
          </p>
        </div>
      </div>

      {/* Linked Sunnat Guide(s) */}
      {(() => {
        const linkedGuides = getGuidesForIkhtilaf(topic.slug);
        if (linkedGuides.length === 0) return null;
        return (
          <div className="p-3.5 sm:p-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 dark:bg-emerald-500/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-300">
              <BookOpenCheck className="w-4 h-4 text-brand-green dark:text-emerald-400 shrink-0" />
              <span>
                {langMode === 'ur'
                  ? 'متعلقہ مسنون طریقہ (سنت گائیڈ):'
                  : langMode === 'en'
                  ? 'Related Step-by-Step Sunnat Guide:'
                  : 'Is Masle Ka Masnoon Tariqa (Sunnat Guide):'}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {linkedGuides.map((g) => (
                <Link
                  key={g.slug}
                  to={`/guides/${g.slug}#step-${g.stepOrder}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-green text-white text-xs font-bold hover:opacity-95 transition-all shadow-xs"
                >
                  <span>
                    {langMode === 'ur' ? g.titleUr : langMode === 'en' ? g.titleEn : g.titleRomanUr}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>
        );
      })()}

      {/* Full Audio Explanation Player */}
      <IkhtilafAudioPlayer
        slug={topic.slug}
        titleRomanUr={topic.titleRomanUr}
        titleUr={topic.titleUr}
        variant="full"
      />

      {/* Interactive 5-Step Progress Bar (Horizontal Swipe on Mobile, 5-Col Grid on Desktop) */}
      {!viewAll && (
        <div className="flex overflow-x-auto pb-1.5 gap-2 snap-x sm:grid sm:grid-cols-5 sm:overflow-visible sm:pb-0">
          {STEPS.map((s) => {
            const isActive = activeStep === s.num;
            const isDone = activeStep > s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => setActiveStep(s.num)}
                className={`min-w-[138px] sm:min-w-0 shrink-0 snap-start text-left p-3 rounded-2xl border transition-all ${
                  isActive
                    ? 'bg-brand-green text-white border-brand-green shadow-md'
                    : isDone
                    ? 'bg-brand-green/10 dark:bg-emerald-500/15 border-brand-green/30 text-brand-green dark:text-emerald-400'
                    : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green/40'
                }`}
              >
                <div className="text-[10px] font-mono font-bold uppercase opacity-80">
                  Step {s.num}
                </div>
                <div className="text-xs font-bold mt-0.5 truncate">
                  {langMode === 'en' ? s.titleEn : s.titleRoman}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* ================= STEP 1: WHAT IS IT & WHO PRACTICES IT ================= */}
      {showStep(1) && (
        <section className="rounded-2xl sm:rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 sm:p-8 space-y-5 sm:space-y-6 shadow-sm">
          <div className="flex items-center gap-3 pb-3 border-b border-border-light dark:border-border-dark">
            <div className="w-9 h-9 rounded-xl bg-brand-green/15 text-brand-green dark:text-emerald-400 flex items-center justify-center font-bold text-sm shrink-0">
              1
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-bold text-text-light dark:text-text-dark">
                {langMode === 'en'
                  ? 'What Is This Issue & Who Practices It?'
                  : 'Masla Kya Hai aur Kaun Karta Hai?'}
              </h2>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                Step 1 — Definition &amp; Schools of Thought
              </p>
            </div>
          </div>

          {/* Definition */}
          <div className="rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark p-4 sm:p-5 border border-border-light/60 dark:border-border-dark/60 space-y-3">
            <p
              className={`text-sm sm:text-base text-text-light dark:text-text-dark leading-relaxed ${
                langMode === 'ur' ? 'font-urdu text-right text-lg leading-loose' : ''
              }`}
              dir={langMode === 'ur' ? 'rtl' : 'ltr'}
            >
              {langMode === 'ur'
                ? topic.step1.definitionUr
                : langMode === 'roman'
                ? topic.step1.definitionRomanUr
                : topic.step1.definitionEn}
            </p>

            <div className="pt-2">
              <div className="text-xs font-bold uppercase tracking-wider text-brand-green dark:text-emerald-400 mb-2 flex items-center gap-1.5">
                <ListChecks className="w-4 h-4 shrink-0" />
                <span>Key Points (Aham Nukat):</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {topic.step1.whenPerformed.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-xs font-medium text-text-light dark:text-text-dark bg-background-light dark:bg-background-dark px-3 py-2 rounded-xl border border-border-light/50 dark:border-border-dark/50"
                  >
                    <span className="w-5 h-5 rounded-full bg-brand-green/15 text-brand-green dark:text-emerald-400 flex items-center justify-center text-[11px] font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Who does it vs Who doesn't */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-text-light dark:text-text-dark">
              {langMode === 'en'
                ? 'Which Schools Practice It vs Omit It?'
                : 'Kaun Kaun Se Masalik / Firqay Karte Hain aur Kaun Nahi?'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {topic.step1.groups.map((g) => (
                <div
                  key={g.group}
                  className="rounded-2xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark p-4 space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-text-light dark:text-text-dark">
                        {g.group}
                      </div>
                      <div className="font-urdu text-sm text-text-mutedLight dark:text-text-mutedDark" dir="rtl">
                        {g.groupUr}
                      </div>
                    </div>
                    <span
                      className={`self-start inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                        g.status === 'practice'
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : g.status === 'omit'
                          ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                          : 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
                      }`}
                    >
                      {g.status === 'practice' ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : g.status === 'omit' ? (
                        <XCircle className="w-3 h-3" />
                      ) : (
                        <HelpCircle className="w-3 h-3" />
                      )}
                      {g.badge}
                    </span>
                  </div>
                  <p
                    className={`text-xs text-text-mutedLight dark:text-text-mutedDark leading-relaxed ${
                      langMode === 'ur' ? 'font-urdu text-right text-sm leading-loose' : ''
                    }`}
                    dir={langMode === 'ur' ? 'rtl' : 'ltr'}
                  >
                    {langMode === 'ur'
                      ? g.descriptionUr
                      : langMode === 'roman'
                      ? g.descriptionRomanUr
                      : g.descriptionEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= STEP 2: BOTH SIDES' ARGUMENTS ================= */}
      {showStep(2) && (
        <section className="rounded-2xl sm:rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 sm:p-8 space-y-5 sm:space-y-6 shadow-sm">
          <div className="flex items-center gap-3 pb-3 border-b border-border-light dark:border-border-dark">
            <div className="w-9 h-9 rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm shrink-0">
              2
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-bold text-text-light dark:text-text-dark">
                {langMode === 'en'
                  ? 'Why Do Some Omit It & Why Do Others Practice It?'
                  : 'Log Kyun Nahi Karte aur Jo Karte Hain Woh Kyun Karte Hain?'}
              </h2>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                Step 2 — Side-by-Side Dalail (Arguments of Both Sides)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Column A: Why Some Don't */}
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 space-y-4">
              <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold text-sm">
                <XCircle className="w-4 h-4 shrink-0" />
                <span>
                  {langMode === 'en'
                    ? 'Why Some Do NOT Do It (Hanafi View)'
                    : 'Jo Log Nahi Karte — Un Ke Dalail'}
                </span>
              </div>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
                {langMode === 'en' ? topic.step2.whyNotEn : topic.step2.whyNotRomanUr}
              </p>
              <div className="space-y-3">
                {topic.step2.whyNotArguments.map((arg, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-surface-light dark:bg-surface-dark p-3.5 border border-border-light dark:border-border-dark space-y-1.5"
                  >
                    <div className="text-xs font-bold text-text-light dark:text-text-dark">
                      {langMode === 'en' ? arg.titleEn : arg.titleRomanUr}
                    </div>
                    <div className="text-[11px] font-mono text-amber-700 dark:text-amber-400">
                      {arg.reference}
                    </div>
                    <p
                      className={`text-xs text-text-mutedLight dark:text-text-mutedDark leading-relaxed ${
                        langMode === 'ur' ? 'font-urdu text-right text-sm leading-loose' : ''
                      }`}
                      dir={langMode === 'ur' ? 'rtl' : 'ltr'}
                    >
                      {langMode === 'ur'
                        ? arg.summaryUr
                        : langMode === 'roman'
                        ? arg.summaryRomanUr
                        : arg.summaryEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Column B: Why Others Do */}
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 space-y-4">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  {langMode === 'en'
                    ? 'Why Others DO It (Ahl-e-Hadith / Shafi’i / Hanbali)'
                    : 'Jo Log Karte Hain — Un Ke Dalail'}
                </span>
              </div>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
                {langMode === 'en' ? topic.step2.whyYesEn : topic.step2.whyYesRomanUr}
              </p>
              <div className="space-y-3">
                {topic.step2.whyYesArguments.map((arg, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-surface-light dark:bg-surface-dark p-3.5 border border-border-light dark:border-border-dark space-y-1.5"
                  >
                    <div className="text-xs font-bold text-text-light dark:text-text-dark">
                      {langMode === 'en' ? arg.titleEn : arg.titleRomanUr}
                    </div>
                    <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
                      {arg.reference}
                    </div>
                    <p
                      className={`text-xs text-text-mutedLight dark:text-text-mutedDark leading-relaxed ${
                        langMode === 'ur' ? 'font-urdu text-right text-sm leading-loose' : ''
                      }`}
                      dir={langMode === 'ur' ? 'rtl' : 'ltr'}
                    >
                      {langMode === 'ur'
                        ? arg.summaryUr
                        : langMode === 'roman'
                        ? arg.summaryRomanUr
                        : arg.summaryEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================= STEP 3: YOUTUBE VIDEO CLIPS ================= */}
      {showStep(3) && (
        <section className="rounded-2xl sm:rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 sm:p-8 space-y-5 sm:space-y-6 shadow-sm">
          <div className="flex items-center gap-3 pb-3 border-b border-border-light dark:border-border-dark">
            <div className="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold text-sm shrink-0">
              3
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-bold text-text-light dark:text-text-dark">
                {langMode === 'en'
                  ? 'Scholarly Video Explanations (YouTube)'
                  : 'Ulama ke Video Clips & Bayanat (YouTube)'}
              </h2>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                Step 3 — Verified YouTube Lectures Across Perspectives
              </p>
            </div>
          </div>

          <p className="text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
            {langMode === 'en' ? topic.step3.introEn : topic.step3.introRomanUr}
          </p>

          {topic.step3.videos.length === 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  speaker: 'Engineer Muhammad Ali Mirza',
                  perspective: 'Research / Sahih Hadith' as const,
                  perspectiveColor: 'emerald' as const,
                  fallbackThumb: '/images/characters/open-quran-glow.png',
                  descRoman: `${topic.titleRomanUr} par Quran o Sahih Hadith ki roshni mein ilmi o tehqeeqi lecture.`,
                  descEn: `Evidence-based Quran and Sahih Hadith lecture on ${topic.titleEn}.`,
                },
                {
                  speaker: 'Mufti Tariq Masood',
                  perspective: 'Hanafi / Deobandi' as const,
                  perspectiveColor: 'blue' as const,
                  fallbackThumb: '/images/characters/muslim-scholar-student.png',
                  descRoman: `Hanafi maslak ke dalail aur is maslay par fiqhi wazahat.`,
                  descEn: `Hanafi juristic explanation and perspective on ${topic.titleEn}.`,
                },
                {
                  speaker: 'Mufti Muhammad Akmal',
                  perspective: 'Sunni / Barelvi' as const,
                  perspectiveColor: 'amber' as const,
                  fallbackThumb: '/images/characters/muslim-praying-salah.png',
                  descRoman: `Sunni Hanafi nuqta-e-nazar se sharai hukm aur sawal-o-jawab.`,
                  descEn: `Sunni Hanafi perspective and Q&A on ${topic.titleEn}.`,
                },
                {
                  speaker: 'Dr. Zakir Naik / Sheikh Assim Al Hakeem',
                  perspective: 'Ahl-e-Hadith' as const,
                  perspectiveColor: 'purple' as const,
                  fallbackThumb: '/images/characters/muslim-man-dua.png',
                  descRoman: `Sahih Bukhari o Muslim ke hawalon ke sath mukhtasar aur wazeh jawab.`,
                  descEn: `Concise Sahih Hadith Q&A on ${topic.titleEn}.`,
                },
              ].map((item, idx) => {
                const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
                  `${topic.titleRomanUr} ${item.speaker}`
                )}`;
                return (
                  <a
                    key={idx}
                    href={searchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark overflow-hidden hover:border-rose-500/50 hover:shadow-lg transition-all flex flex-col"
                  >
                    {/* Thumbnail Preview (Matches Original Video Cards) */}
                    <div className="relative aspect-video w-full bg-[#09120F] overflow-hidden">
                      <img
                        src={`/images/ikhtilaf/${topic.slug}.png`}
                        alt={item.speaker}
                        loading="lazy"
                        onError={(e) => {
                          if (!e.currentTarget.dataset.fallbackApplied) {
                            e.currentTarget.dataset.fallbackApplied = '1';
                            e.currentTarget.src = item.fallbackThumb;
                          }
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Youtube className="w-6 h-6" />
                        </div>
                      </div>
                      <span
                        className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[10px] font-bold border backdrop-blur-md bg-white/90 dark:bg-black/80 ${perspectiveBadgeClass(
                          item.perspectiveColor
                        )}`}
                      >
                        {item.perspective}
                      </span>
                      <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/75 text-white text-[10px] font-semibold">
                        YouTube Lecture
                      </span>
                    </div>

                    {/* Video Info */}
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                      <div className="space-y-1">
                        <div className="text-xs font-bold text-brand-green dark:text-emerald-400">
                          {item.speaker}
                        </div>
                        <h3 className="text-sm font-bold text-text-light dark:text-text-dark line-clamp-2 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                          {topic.titleRomanUr} — {item.speaker}
                        </h3>
                        <p className="text-xs text-text-mutedLight dark:text-text-mutedDark line-clamp-2">
                          {langMode === 'en' ? item.descEn : item.descRoman}
                        </p>
                      </div>

                      <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                        <span>YouTube par Dekhein</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {topic.step3.videos.map((vid) => (
              <a
                key={vid.id}
                href={vid.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark overflow-hidden hover:border-rose-500/50 hover:shadow-lg transition-all flex flex-col"
              >
                {/* YouTube Thumbnail */}
                <div className="relative aspect-video w-full bg-black overflow-hidden">
                  <img
                    src={`https://img.youtube.com/vi/${vid.id}/hqdefault.jpg`}
                    alt={vid.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Youtube className="w-6 h-6" />
                    </div>
                  </div>
                  <span
                    className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[10px] font-bold border backdrop-blur-md bg-white/90 dark:bg-black/80 ${perspectiveBadgeClass(
                      vid.perspectiveColor
                    )}`}
                  >
                    {vid.perspective}
                  </span>
                </div>

                {/* Video Info */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-brand-green dark:text-emerald-400">
                      {vid.speaker}
                    </div>
                    <h3 className="text-sm font-bold text-text-light dark:text-text-dark line-clamp-2 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                      {vid.title}
                    </h3>
                    <p className="text-xs text-text-mutedLight dark:text-text-mutedDark line-clamp-2">
                      {langMode === 'en' ? vid.descriptionEn : vid.descriptionRomanUr}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                    <span>YouTube par Dekhein</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>
              </a>
            ))}
          </div>
          )}
        </section>
      )}

      {/* ================= STEP 4: QURAN & SAHIH HADITH VERIFICATION ================= */}
      {showStep(4) && (
        <section className="rounded-2xl sm:rounded-3xl border border-brand-green/30 bg-surface-light dark:bg-surface-dark p-4 sm:p-8 space-y-5 sm:space-y-6 shadow-sm">
          <div className="flex items-center gap-3 pb-3 border-b border-border-light dark:border-border-dark">
            <div className="w-9 h-9 rounded-xl bg-brand-green text-white flex items-center justify-center font-bold text-sm shrink-0">
              4
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-bold text-text-light dark:text-text-dark">
                {langMode === 'en'
                  ? 'Verified Stance from Quran & Sahih Hadith'
                  : 'Quran aur Sahih Hadith Se Saboot (Hamara Mauqaf)'}
              </h2>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                Step 4 — Direct Authentic Scripture Evidence
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-brand-green/10 dark:bg-emerald-500/10 border border-brand-green/25 p-5">
            <div className="flex items-center gap-2 text-brand-green dark:text-emerald-400 font-bold text-sm mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Evidence-Based Conclusion</span>
            </div>
            <p
              className={`text-sm sm:text-base text-text-light dark:text-text-dark leading-relaxed ${
                langMode === 'ur' ? 'font-urdu text-right text-lg leading-loose' : ''
              }`}
              dir={langMode === 'ur' ? 'rtl' : 'ltr'}
            >
              {langMode === 'ur'
                ? topic.step4.stanceSummaryUr
                : langMode === 'roman'
                ? topic.step4.stanceSummaryRomanUr
                : topic.step4.stanceSummaryEn}
            </p>
          </div>

          <div className="space-y-4">
            {topic.step4.evidences.map((ev, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                      ev.type === 'Quran'
                        ? 'bg-brand-gold/15 text-amber-800 dark:text-amber-300'
                        : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    {ev.type}
                  </span>
                  <span className="text-xs font-mono font-bold text-text-mutedLight dark:text-text-mutedDark">
                    {ev.source}
                  </span>
                </div>

                {ev.arabic && (
                  <p
                    className="font-arabic-prose text-xl sm:text-2xl text-right leading-[2.2] text-text-light dark:text-text-dark bg-surface-light dark:bg-surface-dark p-4 rounded-xl border border-border-light/50 dark:border-border-dark/50"
                    dir="rtl"
                  >
                    {ev.arabic}
                  </p>
                )}

                <p
                  className={`text-sm text-text-light dark:text-text-dark leading-relaxed ${
                    langMode === 'ur' ? 'font-urdu text-right text-base leading-loose' : ''
                  }`}
                  dir={langMode === 'ur' ? 'rtl' : 'ltr'}
                >
                  {langMode === 'ur'
                    ? ev.translationUr
                    : langMode === 'roman'
                    ? ev.translationRomanUr
                    : ev.translationEn}
                </p>

                <div className="text-xs text-brand-green dark:text-emerald-400 font-semibold pt-1">
                  💡 {ev.noteRomanUr}
                </div>
              </div>
            ))}
          </div>

          {/* Additional 12+ Verified Hadith Numbers Across Sihah Sittah */}
          {topic.step4.additionalHadithRefs && topic.step4.additionalHadithRefs.length > 0 && (
            <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-sm">
                  <Library className="w-4 h-4 shrink-0" />
                  <span>
                    {langMode === 'en'
                      ? `Additional ${topic.step4.additionalHadithRefs.length} Authentic Hadith Numbers (Sihah Sittah)`
                      : `Mazeed ${topic.step4.additionalHadithRefs.length} Mustanad Ahadees Numbers (Sahih Bukhari o Sihah Sittah)`}
                  </span>
                </div>
                <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                  Verified References
                </span>
              </div>

              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
                {langMode === 'en'
                  ? `Besides the main proofs above, ${topic.titleEn} is also recorded in these exact references across canonical Hadith and Quranic sources:`
                  : `Ooper di gayi sab se mashhoor ahadees ke ilawa, in tamaam exact Hadith aur Quranic references mein bhi ${topic.titleRomanUr} ka zikr maujood hai:`}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {topic.step4.additionalHadithRefs.map((ref, rIdx) => (
                  <div
                    key={rIdx}
                    className="rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-brand-green dark:text-emerald-400">
                        {ref.book}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-brand-gold/15 text-amber-800 dark:text-amber-300 text-[11px] font-mono font-bold">
                        #{ref.number}
                      </span>
                    </div>
                    <div className="text-[11px] font-semibold text-text-light dark:text-text-dark">
                      {ref.narrator}
                    </div>
                    <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
                      {langMode === 'en' ? ref.summaryEn : ref.summaryRomanUr}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* ================= STEP 5: SUMMARY & MAJOR SCHOLARS ================= */}
      {showStep(5) && (
        <section className="rounded-2xl sm:rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 sm:p-8 space-y-5 sm:space-y-6 shadow-sm">
          <div className="flex items-center gap-3 pb-3 border-b border-border-light dark:border-border-dark">
            <div className="w-9 h-9 rounded-xl bg-brand-gold/20 text-amber-800 dark:text-amber-300 flex items-center justify-center font-bold text-sm shrink-0">
              5
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-bold text-text-light dark:text-text-dark">
                {langMode === 'en'
                  ? 'Final Summary & What Major Scholars Said'
                  : 'Aakhri Summary & Bare Ulama ne Kya Farmaya'}
              </h2>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                Step 5 — Practical Action &amp; Scholarly Verification
              </p>
            </div>
          </div>

          {/* Practical Summary */}
          <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-5 space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <span>Hadees ke Mutabiq Kya Karna Chahiye?</span>
            </div>
            <p
              className={`text-sm sm:text-base text-text-light dark:text-text-dark leading-relaxed ${
                langMode === 'ur' ? 'font-urdu text-right text-lg leading-loose' : ''
              }`}
              dir={langMode === 'ur' ? 'rtl' : 'ltr'}
            >
              {langMode === 'ur'
                ? topic.step5.conclusionUr
                : langMode === 'roman'
                ? topic.step5.conclusionRomanUr
                : topic.step5.conclusionEn}
            </p>
          </div>

          {/* Adab of Ikhtilaf */}
          <div className="rounded-2xl bg-blue-500/10 border border-blue-500/25 p-5 space-y-2">
            <div className="flex items-center gap-2 text-blue-700 dark:text-blue-300 font-bold text-sm">
              <HeartHandshake className="w-4 h-4" />
              <span>Ikhtilaf ka Adab aur Ittihad-e-Ummat</span>
            </div>
            <p className="text-xs sm:text-sm text-text-light dark:text-text-dark leading-relaxed">
              {langMode === 'en' ? topic.step5.adabNoteEn : topic.step5.adabNoteRomanUr}
            </p>
          </div>

          {/* Major Scholars Verification */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-text-light dark:text-text-dark flex items-center gap-2">
              <Award className="w-4 h-4 text-brand-gold" />
              <span>Bare Bare Ulama o Muhadditheen ka Mauqaf:</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {topic.step5.scholars.map((sc, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark p-4 space-y-2"
                >
                  <div>
                    <div className="text-sm font-bold text-text-light dark:text-text-dark">
                      {sc.scholar}
                    </div>
                    <div className="text-[11px] font-semibold text-brand-green dark:text-emerald-400">
                      {sc.era} • {sc.school}
                    </div>
                  </div>
                  <p
                    className={`text-xs text-text-mutedLight dark:text-text-mutedDark leading-relaxed ${
                      langMode === 'ur' ? 'font-urdu text-right text-sm leading-loose' : ''
                    }`}
                    dir={langMode === 'ur' ? 'rtl' : 'ltr'}
                  >
                    {langMode === 'ur'
                      ? sc.stanceUr
                      : langMode === 'roman'
                      ? sc.stanceRomanUr
                      : sc.stanceEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Step Navigation Footer */}
      {!viewAll && (
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={activeStep === 1}
            onClick={() => {
              setActiveStep((prev) => Math.max(1, prev - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs sm:text-sm font-bold text-text-light dark:text-text-dark disabled:opacity-40 hover:border-brand-green/50 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous Step</span>
          </button>

          <span className="text-xs font-mono font-bold text-text-mutedLight dark:text-text-mutedDark">
            Step {activeStep} of 5
          </span>

          {activeStep < 5 ? (
            <button
              type="button"
              onClick={() => {
                setActiveStep((prev) => Math.min(5, prev + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-green text-white text-xs sm:text-sm font-bold shadow-sm hover:opacity-95 transition-all"
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <Link
              to="/ikhtilaf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-gold text-black text-xs sm:text-sm font-bold shadow-sm hover:opacity-95 transition-all"
            >
              <span>All Topics</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      )}

      <NoteModal
        isOpen={noteModalOpen}
        onClose={() => setNoteModalOpen(false)}
        targetType="ikhtilaf"
        targetId={topic.slug}
        targetTitle={topic.titleRomanUr}
        targetSubtitle={topic.titleUr}
        targetRoute={`/ikhtilaf/${topic.slug}`}
      />
    </div>
  );
};

export default IkhtilafDetail;
