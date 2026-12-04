import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  Scale,
  Volume2,
  CheckCircle2,
  HelpCircle,
  ExternalLink,
  Globe,
} from 'lucide-react';
import { loadGuideBySlug } from '../lib/guideLoader';
import { useBookmarks } from '../hooks/useBookmarks';
import { useSettings } from '../hooks/useSettings';
import { AyahCard } from '../components/AyahCard';
import { HadithCard } from '../components/HadithCard';
import { GuideStepStatus, ResolvedSunnatGuide } from '../types';

const STATUS_BADGE: Record<GuideStepStatus, { label: string; labelUr: string; cls: string }> = {
  pillar: {
    label: 'Rukn (Pillar)',
    labelUr: 'رکن (فرض)',
    cls: 'bg-brand-green/15 text-brand-green dark:text-emerald-400 border-brand-green/30',
  },
  obligatory: {
    label: 'Fard / Wajib',
    labelUr: 'فرض / واجب',
    cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  },
  sunnah: {
    label: 'Sunnah',
    labelUr: 'سنت',
    cls: 'bg-brand-gold/15 text-brand-gold border-brand-gold/30',
  },
  recommended: {
    label: 'Mustahab',
    labelUr: 'مستحب',
    cls: 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30',
  },
  adab: {
    label: 'Adab',
    labelUr: 'آداب',
    cls: 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30',
  },
  'classification-differs': {
    label: 'Ikhtilaf-e-Hukm',
    labelUr: 'حکم میں اختلاف',
    cls: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
  },
};

export const GuideDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { arabicFontSize } = useSettings();
  const { isGuideBookmarked, toggleGuideBookmark } = useBookmarks();

  const [guide, setGuide] = useState<ResolvedSunnatGuide | null>(null);
  const [loading, setLoading] = useState(true);
  const [langMode, setLangMode] = useState<'roman' | 'ur' | 'en'>('roman');
  const [openRefs, setOpenRefs] = useState<Record<string, boolean>>({});
  const [openDiffs, setOpenDiffs] = useState<Record<string, boolean>>({});
  const [mistakesOpen, setMistakesOpen] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setOpenRefs({});
    setOpenDiffs({});
    setMistakesOpen(false);

    if (!slug) {
      setGuide(null);
      setLoading(false);
      return;
    }

    loadGuideBySlug(slug)
      .then((res) => {
        if (active) {
          setGuide(res);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setGuide(null);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!guide) return;
    const rawHash = location.hash || window.location.hash;
    const m = rawHash.match(/step-(\d+)/i);
    if (m) {
      const el = document.getElementById(`step-${m[1]}`);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
      }
    }
  }, [guide, location.hash]);

  const pickText = (obj?: { en: string; ur: string; romanUr?: string }): string => {
    if (!obj) return '';
    if (langMode === 'ur') return obj.ur;
    if (langMode === 'en') return obj.en;
    return obj.romanUr || obj.en;
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-pulse py-4">
        <div className="h-8 bg-black/5 dark:bg-white/10 rounded-xl w-56" />
        <div className="h-40 rounded-2xl bg-black/5 dark:bg-white/5 border border-border-light/40 dark:border-border-dark/40" />
        <div className="h-32 rounded-2xl bg-black/5 dark:bg-white/5 border border-border-light/40 dark:border-border-dark/40" />
      </div>
    );
  }

  if (!guide) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <h1 className="text-xl font-bold text-text-light dark:text-text-dark">
          Guide Not Found
        </h1>
        <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
          The requested Sunnat Guide is unavailable.
        </p>
        <button
          type="button"
          onClick={() => navigate('/guides')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Sunnat Guide</span>
        </button>
      </div>
    );
  }

  const isBookmarked = isGuideBookmarked(guide.slug);
  const isUrdu = langMode === 'ur';

  return (
    <article className="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in duration-200 pb-10">
      {/* Top Action Bar with Language Switcher (Default: Roman Urdu) */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <Link
          to="/guides"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Sunnat Guide</span>
        </Link>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Language Mode Switcher */}
          <div className="inline-flex items-center gap-1 rounded-full border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-1 shadow-xs">
            <span className="pl-2 pr-0.5 text-text-mutedLight dark:text-text-mutedDark flex items-center">
              <Globe className="w-3.5 h-3.5" />
            </span>
            {(
              [
                { id: 'roman', label: 'Roman Urdu' },
                { id: 'ur', label: 'اردو' },
                { id: 'en', label: 'English' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLangMode(opt.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  langMode === opt.id
                    ? 'bg-brand-green text-white shadow-xs'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              toggleGuideBookmark({
                id: guide.id,
                slug: guide.slug,
                type: guide.type,
                titleEn: guide.title.en,
                titleUr: guide.title.ur,
                savedAt: Date.now(),
              })
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-bold transition-colors ${
              isBookmarked
                ? 'bg-brand-gold text-white border-brand-gold shadow-sm'
                : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-gold'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
            <span>{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>

      {/* Guide Header (Clean Single-Language Display) */}
      <header className="p-5 sm:p-7 rounded-3xl border border-border-light dark:border-border-dark bg-gradient-to-b from-surface-light to-surfaceElevated-light dark:from-surface-dark dark:to-surfaceElevated-dark space-y-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-brand-green/10 text-brand-green dark:text-emerald-400 border border-brand-green/30">
              {guide.type.replace('-', ' ')}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black/5 dark:bg-white/10 text-text-mutedLight dark:text-text-mutedDark">
              <Clock className="w-3 h-3" />
              <span>{guide.steps.length} Steps • ~{guide.estimatedMinutes} min</span>
            </span>
          </div>

          <span className="font-arabic text-sm sm:text-base text-brand-gold font-semibold" dir="rtl">
            {guide.title.ar}
          </span>
        </div>

        <div className="space-y-2" dir={isUrdu ? 'rtl' : 'ltr'}>
          <h1
            className={`text-2xl sm:text-3xl font-extrabold text-text-light dark:text-text-dark leading-tight ${
              isUrdu ? 'font-urdu leading-[2.5]' : ''
            }`}
          >
            {pickText(guide.title)}
          </h1>
          <p
            className={`text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed ${
              isUrdu ? 'font-urdu leading-[2.6]' : ''
            }`}
          >
            {pickText(guide.summary)}
          </p>
        </div>

        {/* Prerequisites */}
        {guide.prerequisites && guide.prerequisites.length > 0 && (
          <div className="pt-1 flex items-center gap-2 flex-wrap text-xs">
            <span className="font-bold text-text-mutedLight dark:text-text-mutedDark">
              {isUrdu ? 'پہلے یہ سیکھیں:' : langMode === 'en' ? 'Prerequisites:' : 'Pehle yeh seekhein:'}
            </span>
            {guide.prerequisites.map((pre) => (
              <Link
                key={pre}
                to={`/guides/${pre}`}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-brand-green/30 bg-brand-green/10 text-brand-green dark:text-emerald-400 font-bold hover:underline capitalize"
              >
                <span>{pre.replace(/-/g, ' ')}</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            ))}
          </div>
        )}

        {/* Mandatory Educational & Teacher Disclaimers (R6) */}
        <div className="pt-3 border-t border-border-light dark:border-border-dark grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px] sm:text-xs text-text-mutedLight dark:text-text-mutedDark">
          <div className="p-3 rounded-xl bg-surface-light/80 dark:bg-surface-dark/80 border border-border-light dark:border-border-dark">
            <strong className="text-text-light dark:text-text-dark">Note:</strong>{' '}
            {isUrdu
              ? 'یہ صرف تعلیمی رہنمائی ہے، فتویٰ نہیں۔ خاص مسئلے میں عالمِ دین سے پوچھیں۔'
              : langMode === 'en'
              ? 'Educational only. This is not a fatwa. For your situation, ask a qualified scholar.'
              : 'Yeh sirf taleemi rahnumai hai, fatwa nahi. Apne khaas masle ke liye kisi mustanad aalim se poochein.'}
          </div>
          <div className="p-3 rounded-xl bg-surface-light/80 dark:bg-surface-dark/80 border border-border-light dark:border-border-dark">
            <strong className="text-text-light dark:text-text-dark">Recitation:</strong>{' '}
            {isUrdu
              ? 'تلاوت اور تلفظ کسی مستند استاد سے بالمشافہ سیکھیں۔'
              : langMode === 'en'
              ? 'Learn the recitation from a qualified teacher in person.'
              : 'Quran aur duaon ki sahi adaigi kisi ustad se barah-e-rast seekhein.'}
          </div>
        </div>
      </header>

      {/* Optional: Conduct Yourself Section (e.g. Nikah) */}
      {guide.conductYourself && (
        <section className="p-5 sm:p-6 rounded-2xl border border-brand-gold/30 bg-brand-gold/5 space-y-4" dir={isUrdu ? 'rtl' : 'ltr'}>
          <h2 className={`text-base sm:text-lg font-extrabold text-text-light dark:text-text-dark ${isUrdu ? 'font-urdu leading-[2.4]' : ''}`}>
            {pickText(guide.conductYourself.title)}
          </h2>

          <ul className="space-y-2">
            {guide.conductYourself.requirements.map((req, idx) => (
              <li
                key={idx}
                className={`p-3 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-xs sm:text-sm text-text-light dark:text-text-dark ${
                  isUrdu ? 'font-urdu leading-[2.5]' : ''
                }`}
              >
                • {pickText(req)}
              </li>
            ))}
          </ul>

          {guide.conductYourself.localLawNote && (
            <div className={`p-3 rounded-xl border border-amber-400/30 bg-amber-500/10 text-xs text-amber-950 dark:text-amber-100 font-semibold ${isUrdu ? 'font-urdu leading-[2.4]' : ''}`}>
              {pickText(guide.conductYourself.localLawNote)}
            </div>
          )}
        </section>
      )}

      {/* Numbered Steps */}
      <section className="space-y-4" aria-label="Guide Steps">
        {guide.steps.map((step) => {
          const badge = STATUS_BADGE[step.status];
          const refsOpen = !!openRefs[step.id];
          const diffsOpen = !!openDiffs[step.id];
          const hasRefs =
            step.resolvedAyat.length > 0 ||
            step.resolvedHadiths.length > 0 ||
            (step.scholarSources && step.scholarSources.length > 0);
          const hasDiffs = Boolean(step.differences && step.differences.length > 0);

          const meaningText =
            langMode === 'ur'
              ? step.recitation?.meaning?.ur || step.recitation?.hydratedUr
              : langMode === 'en'
              ? step.recitation?.meaning?.en || step.recitation?.hydratedEn
              : step.recitation?.meaning?.romanUr ||
                step.recitation?.meaning?.en ||
                step.recitation?.hydratedEn;

          return (
            <div
              key={step.id}
              id={`step-${step.order}`}
              className="p-5 sm:p-6 rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-sm space-y-4 scroll-mt-24"
            >
              {/* Step Header */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-brand-green text-white font-mono text-sm font-extrabold flex items-center justify-center shrink-0">
                    {step.order}
                  </div>
                  <div className="space-y-0.5 min-w-0 flex-1" dir={isUrdu ? 'rtl' : 'ltr'}>
                    <h2
                      className={`text-base sm:text-lg font-extrabold text-text-light dark:text-text-dark ${
                        isUrdu ? 'font-urdu leading-[2.4]' : ''
                      }`}
                    >
                      {pickText(step.title)}
                    </h2>
                    {step.title.ar && (
                      <p className="font-arabic text-xs sm:text-sm text-brand-gold" dir="rtl">
                        {step.title.ar}
                      </p>
                    )}
                  </div>
                </div>

                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border shrink-0 ${badge.cls}`}>
                  {isUrdu ? badge.labelUr : badge.label}
                </span>
              </div>

              {/* Plain Instruction (Single Active Language) */}
              <p
                dir={isUrdu ? 'rtl' : 'ltr'}
                className={`text-xs sm:text-sm text-text-light dark:text-text-dark leading-relaxed ${
                  isUrdu ? 'font-urdu text-sm sm:text-base leading-[2.8]' : ''
                }`}
              >
                {pickText(step.instruction)}
              </p>

              {/* What to say block (Arabic + Single-Language Meaning) */}
              {step.recitation && step.recitation.arabicText && (
                <div className="p-4 sm:p-5 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold uppercase tracking-wider text-brand-green dark:text-emerald-400">
                      {isUrdu ? 'کیا پڑھیں' : langMode === 'en' ? 'What to Say' : 'Kya Parhein'}
                    </span>
                    <div className="flex items-center gap-2 flex-wrap text-[11px] font-semibold text-text-mutedLight dark:text-text-mutedDark">
                      {step.recitation.repeat && (
                        <span className="px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/10">
                          Repeat: {step.recitation.repeat}
                        </span>
                      )}
                      {step.recitation.volume && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/10 capitalize">
                          <Volume2 className="w-3 h-3" />
                          <span>{step.recitation.volume.replace('-', ' ')}</span>
                        </span>
                      )}
                      {step.recitation.duaSlug && (
                        <Link
                          to={`/duas/${step.recitation.duaSlug}`}
                          className="inline-flex items-center gap-1 text-brand-green dark:text-emerald-400 hover:underline"
                        >
                          <span>Open Dua</span>
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      )}
                    </div>
                  </div>

                  <div
                    className={`${
                      step.recitation.kind === 'quran' ? 'font-arabic' : 'font-arabic-prose'
                    } text-center text-text-light dark:text-text-dark leading-[2.6] px-2 select-text`}
                    style={{ fontSize: `${Math.max(20, arabicFontSize - 2)}px` }}
                    dir="rtl"
                  >
                    {step.recitation.arabicText}
                  </div>

                  {meaningText && (
                    <p
                      dir={isUrdu ? 'rtl' : 'ltr'}
                      className={`text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark text-center ${
                        isUrdu ? 'font-urdu leading-[2.6]' : 'italic'
                      }`}
                    >
                      {meaningText}
                    </p>
                  )}
                </div>
              )}

              {/* Related Ikhtilaf / Topics / Duas Links for this Step */}
              {step.relatedLinks && step.relatedLinks.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[11px] font-bold text-text-mutedLight dark:text-text-mutedDark">
                    {isUrdu ? 'مزید مطالعہ:' : langMode === 'en' ? 'Connected Studies:' : 'Mazeed Tafseel:'}
                  </span>
                  {step.relatedLinks.map((lnk) => {
                    const to =
                      lnk.type === 'ikhtilaf'
                        ? `/ikhtilaf/${lnk.slug}`
                        : lnk.type === 'dua'
                        ? `/duas/${lnk.slug}`
                        : `/topics/${lnk.slug}`;
                    const label =
                      langMode === 'ur'
                        ? lnk.titleUr
                        : langMode === 'en'
                        ? lnk.titleEn
                        : lnk.titleRomanUr;
                    return (
                      <Link
                        key={`${lnk.type}-${lnk.slug}`}
                        to={to}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-brand-green/30 bg-brand-green/10 text-[11px] font-bold text-brand-green dark:text-emerald-400 hover:bg-brand-green/20 transition-colors"
                      >
                        <span className="uppercase text-[9px] opacity-80">{lnk.type}:</span>
                        <span>{label}</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    );
                  })}
                </div>
              )}

              {/* Closed-by-Default Dropdowns */}
              <div className="space-y-2.5 pt-1 no-print">
                {hasRefs && (
                  <div className="rounded-2xl border border-border-light dark:border-border-dark overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={refsOpen}
                      onClick={() =>
                        setOpenRefs((prev) => ({ ...prev, [step.id]: !prev[step.id] }))
                      }
                      className="w-full px-4 py-3 flex items-center justify-between gap-2 bg-surfaceElevated-light/60 dark:bg-surfaceElevated-dark/60 text-xs sm:text-sm font-bold text-text-light dark:text-text-dark hover:text-brand-green dark:hover:text-emerald-400 transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-brand-green dark:text-emerald-400" />
                        <span>
                          {isUrdu
                            ? `حوالہ جات (${step.resolvedAyat.length + step.resolvedHadiths.length})`
                            : langMode === 'en'
                            ? `References (${step.resolvedAyat.length + step.resolvedHadiths.length})`
                            : `Quran & Hadith Dalail (${step.resolvedAyat.length + step.resolvedHadiths.length})`}
                        </span>
                      </span>
                      {refsOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    {refsOpen && (
                      <div className="p-4 space-y-4 border-t border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark">
                        {step.resolvedAyat.map((ayah, idx) => (
                          <AyahCard key={`ayah-${idx}`} ayah={ayah} />
                        ))}

                        {step.resolvedHadiths.map((h, idx) => (
                          <HadithCard key={`hadith-${idx}`} hadith={h} />
                        ))}

                        {step.scholarSources && step.scholarSources.length > 0 && (
                          <div className="p-3.5 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark space-y-1.5 text-xs">
                            <div className="font-bold text-text-light dark:text-text-dark">
                              Scholarly Citations
                            </div>
                            {step.scholarSources.map((src, idx) => (
                              <div key={idx} className="text-text-mutedLight dark:text-text-mutedDark">
                                • <strong>{src.scholar}</strong> — <em>{src.work}</em>
                                {src.locator ? ` (${src.locator})` : ''}
                                {src.note ? `: ${src.note}` : ''}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {hasDiffs && (
                  <div className="rounded-2xl border border-amber-400/30 overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={diffsOpen}
                      onClick={() =>
                        setOpenDiffs((prev) => ({ ...prev, [step.id]: !prev[step.id] }))
                      }
                      className="w-full px-4 py-3 flex items-center justify-between gap-2 bg-amber-500/10 text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-300 hover:bg-amber-500/15 transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Scale className="w-4 h-4" />
                        <span>
                          {isUrdu
                            ? `فقہی مذاہب کا اختلاف (${step.differences?.length})`
                            : langMode === 'en'
                            ? `Where Scholars Differ (${step.differences?.length})`
                            : `Masalik & Ulama ki Aara (${step.differences?.length})`}
                        </span>
                      </span>
                      {diffsOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    {diffsOpen && (
                      <div className="p-4 space-y-3 border-t border-amber-400/20 bg-surface-light dark:bg-surface-dark">
                        {step.differences?.map((diff, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light/60 dark:bg-surfaceElevated-dark/60 space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="px-2 py-0.5 rounded-md text-[11px] font-bold uppercase bg-amber-500/15 text-amber-800 dark:text-amber-300">
                                {diff.school}
                              </span>
                              <span className="text-[11px] text-text-mutedLight dark:text-text-mutedDark italic">
                                {diff.source.scholar ? `${diff.source.scholar} — ` : ''}
                                {diff.source.work}
                              </span>
                            </div>
                            <p
                              dir={isUrdu ? 'rtl' : 'ltr'}
                              className={`text-xs sm:text-sm text-text-light dark:text-text-dark ${
                                isUrdu ? 'font-urdu leading-[2.5]' : ''
                              }`}
                            >
                              {pickText(diff.position)}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Common Mistakes & Questions (Closed Dropdown) */}
      {guide.commonMistakes && guide.commonMistakes.length > 0 && (
        <section className="rounded-2xl border border-border-light dark:border-border-dark overflow-hidden no-print">
          <button
            type="button"
            aria-expanded={mistakesOpen}
            onClick={() => setMistakesOpen(!mistakesOpen)}
            className="w-full px-5 py-4 flex items-center justify-between gap-2 bg-surface-light dark:bg-surface-dark text-sm sm:text-base font-bold text-text-light dark:text-text-dark"
          >
            <span className="inline-flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-brand-gold" />
              <span>
                {isUrdu
                  ? 'عام غلطیاں اور احتیاط'
                  : langMode === 'en'
                  ? 'Common Mistakes & Questions'
                  : 'Aam Ghalatiyan aur Sawalat'}
              </span>
            </span>
            {mistakesOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {mistakesOpen && (
            <div className="p-5 space-y-2.5 border-t border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark">
              {guide.commonMistakes.map((m, idx) => (
                <div
                  key={idx}
                  dir={isUrdu ? 'rtl' : 'ltr'}
                  className={`p-3 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-xs sm:text-sm text-text-light dark:text-text-dark ${
                    isUrdu ? 'font-urdu leading-[2.5]' : ''
                  }`}
                >
                  • {pickText(m)}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Quick Recap */}
      {guide.recap && guide.recap.length > 0 && (
        <section className="p-5 sm:p-6 rounded-2xl border border-brand-green/30 bg-brand-green/5 space-y-3" dir={isUrdu ? 'rtl' : 'ltr'}>
          <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-brand-green dark:text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
            <span>{isUrdu ? 'مختصر خلاصہ' : langMode === 'en' ? 'Quick Recap' : 'Mukhtasar Khulasa'}</span>
          </div>
          <ul className="space-y-2">
            {guide.recap.map((item, idx) => (
              <li
                key={idx}
                className={`text-xs sm:text-sm text-text-light dark:text-text-dark ${
                  isUrdu ? 'font-urdu leading-[2.6]' : ''
                }`}
              >
                {idx + 1}. {pickText(item)}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Related Guides */}
      {guide.relatedGuideSlugs && guide.relatedGuideSlugs.length > 0 && (
        <section className="space-y-3 no-print">
          <h3 className="text-sm font-bold text-text-light dark:text-text-dark">
            Related Sunnat Guides
          </h3>
          <div className="flex flex-wrap gap-2">
            {guide.relatedGuideSlugs.map((relSlug) => (
              <Link
                key={relSlug}
                to={`/guides/${relSlug}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green text-xs font-bold text-text-light dark:text-text-dark capitalize transition-all"
              >
                <span>{relSlug.replace(/-/g, ' ')}</span>
                <ArrowRight className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
