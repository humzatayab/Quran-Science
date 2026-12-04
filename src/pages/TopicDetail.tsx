import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Share2,
  Printer,
  Compass,
  BookOpen,
  FileText,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Bookmark,
  Award,
  AlertCircle,
  Map,
  ArrowRight,
  UserCheck,
  Layers,
  StickyNote,
  BookOpenCheck,
} from 'lucide-react';
import { getTopicBySlug as getTopic, getLearningPath } from '../lib/dataLoader';
import { getGuidesForTopic } from '../lib/guideCrossLinks';
import { AyahCard } from '../components/AyahCard';
import { HadithCard } from '../components/HadithCard';
import { DiscoveryTimeline } from '../components/DiscoveryTimeline';
import { ScholarlyNote } from '../components/ScholarlyNote';
import { StatusBadge } from '../components/StatusBadge';
import { TafsirSnippets } from '../components/TafsirSnippets';
import { ObjectionsAccordion } from '../components/ObjectionsAccordion';
import { UrduExplanationDropdown } from '../components/UrduExplanationDropdown';
import { HealthDisclaimer } from '../components/HealthDisclaimer';
import { TopicAudioPlayer } from '../components/TopicAudioPlayer';
import { useBookmarks } from '../hooks/useBookmarks';
import { useReturnNavigation } from '../lib/useReturnNavigation';
import { MarkAsReadButton } from '../components/MarkAsReadButton';
import { NoteModal } from '../components/NoteModal';
import { useNotes } from '../hooks/useNotes';
import { APP_CONFIG } from '../config';

const TOPIC_STEPS = [
  { num: 1, title: 'Audio & Overview', subtitle: 'کہانی اور خلاصہ' },
  { num: 2, title: 'Science & History', subtitle: 'سائنسی پس منظر' },
  { num: 3, title: 'Quran & Hadith', subtitle: 'آیات و احادیث' },
  { num: 4, title: 'Tafsir & Objections', subtitle: 'تفسیر اور سوالات' },
  { num: 5, title: 'Quiz & Related', subtitle: 'کوئز اور حوالہ جات' },
];

export const TopicDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isTopicBookmarked, toggleTopicBookmark } = useBookmarks();
  const { backTo, backLabel } = useReturnNavigation('/topics', 'Back to Topics');
  const [searchParams] = useSearchParams();

  const [activeStep, setActiveStep] = useState<number>(1);
  const [viewAll, setViewAll] = useState<boolean>(false);
  const [noteModalOpen, setNoteModalOpen] = useState<boolean>(false);
  const topicNoteCount = useNotes((s) => (slug ? s.notes.filter((n) => n.targetType === 'topic' && n.targetId === slug).length : 0));

  useEffect(() => {
    setActiveStep(1);
  }, [slug]);

  const showStep = (stepNum: number) => viewAll || activeStep === stepNum;

  const currentPathId = searchParams.get('path');
  const currentPath = currentPathId ? getLearningPath(currentPathId) : undefined;

  const topic = slug ? getTopic(slug) : undefined;
  const isBookmarked = topic ? isTopicBookmarked(topic.slug) : false;

  let prevTopicInPath: { slug: string; title: string } | null = null;
  let nextTopicInPath: { slug: string; title: string } | null = null;

  if (currentPath && topic) {
    const idx = currentPath.topicIds.indexOf(topic.id);
    if (idx > 0) {
      const prevId = currentPath.topicIds[idx - 1];
      const prevT = getTopic(prevId);
      if (prevT) prevTopicInPath = { slug: prevT.slug, title: prevT.title.en };
    }
    if (idx >= 0 && idx < currentPath.topicIds.length - 1) {
      const nextId = currentPath.topicIds[idx + 1];
      const nextT = getTopic(nextId);
      if (nextT) nextTopicInPath = { slug: nextT.slug, title: nextT.title.en };
    }
  }

  if (!topic) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <h1 className="text-xl font-bold text-text-light dark:text-text-dark">Topic Not Found</h1>
        <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
          The requested scientific topic could not be located in the local offline database.
        </p>
        <button
          onClick={() => navigate('/topics')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Topics Catalog</span>
        </button>
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${topic.title.en} - Quran & Science`,
        text: topic.summary.en,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <article className="max-w-4xl mx-auto space-y-8 sm:space-y-10 animate-in fade-in duration-200">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between gap-2 no-print">
        <button
          onClick={() => navigate(backTo)}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{backLabel}</span>
        </button>

        <div className="flex items-center gap-1.5 flex-wrap">
          {topic && <MarkAsReadButton type="topic" slug={topic.slug} />}

          {topic && (
            <button
              type="button"
              onClick={() => setNoteModalOpen(true)}
              className={`h-9 inline-flex items-center gap-1.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                topicNoteCount > 0
                  ? 'bg-brand-green/15 text-brand-green dark:text-emerald-400 border-brand-green/35'
                  : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green/40 hover:text-brand-green dark:hover:text-emerald-400'
              }`}
              title="Add or view study notes on this topic"
            >
              <StickyNote className="w-3.5 h-3.5" />
              <span>Notes</span>
              {topicNoteCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-brand-green text-white text-[10px] font-bold leading-none">
                  {topicNoteCount}
                </span>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setViewAll(!viewAll)}
            className={`h-9 inline-flex items-center gap-1.5 px-3.5 rounded-xl text-xs font-bold border transition-all ${
              viewAll
                ? 'bg-brand-green/15 text-brand-green dark:text-emerald-400 border-brand-green/30 shadow-xs'
                : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green/40 hover:text-text-light dark:hover:text-text-dark'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{viewAll ? 'Step-by-Step Mode' : 'View All Layers'}</span>
          </button>

          <button
            onClick={() => {
              if (topic) {
                toggleTopicBookmark({
                  id: topic.id,
                  slug: topic.slug,
                  titleEn: topic.title.en,
                  titleUr: topic.title.ur,
                  category: topic.category,
                  savedAt: Date.now(),
                });
              }
            }}
            className={`p-2 rounded-xl border transition-colors ${
              isBookmarked
                ? 'bg-brand-gold text-white border-brand-gold shadow-sm'
                : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-gold hover:bg-black/5 dark:hover:bg-white/5'
            }`}
            title={isBookmarked ? 'Remove topic bookmark' : 'Bookmark this topic'}
            aria-label="Bookmark topic"
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>

          <button
            onClick={handlePrint}
            className="p-2 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            title="Print or save as PDF"
            aria-label="Print topic"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            onClick={handleShare}
            className="p-2 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            title="Share this topic"
            aria-label="Share topic"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Reusable Health & Lifestyle Medical Disclaimer */}
      {(topic.medicalDisclaimer || topic.category === 'health-lifestyle') && (
        <HealthDisclaimer />
      )}

      {/* Header and Title Block with Atmospheric Artwork */}
      <header className="space-y-5 pb-6 border-b border-border-light dark:border-border-dark">
        <div className="relative h-44 sm:h-60 w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-border-light/40 dark:border-white/10 shadow-md bg-[#09120F]">
          <img
            src={`/images/topics/${topic.slug}.png`}
            alt={topic.title.en}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070D0B]/90 via-[#070D0B]/25 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-black/55 backdrop-blur-md text-emerald-300 border border-emerald-400/30">
              {topic.category.replace('-', ' ')}
            </span>
            {topic.evidenceType && (
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-blue-950/70 backdrop-blur-md text-blue-300 border border-blue-400/30">
                {topic.evidenceType.replace('-', ' ')}
              </span>
            )}
            {topic.scienceStatus && <StatusBadge status={topic.scienceStatus} />}
            <span
              className={`text-[11px] font-bold px-3 py-1 rounded-full capitalize backdrop-blur-md border ${
                topic.interpretationStrength === 'explicit'
                  ? 'bg-emerald-950/75 text-emerald-300 border-emerald-400/30'
                  : 'bg-amber-950/75 text-amber-300 border-amber-400/30'
              }`}
            >
              {topic.interpretationStrength} Correlation
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight leading-tight">
            {topic.title.en}
          </h1>

          {/* Urdu Title with generous dedicated vertical padding */}
          <div className="pt-2 pb-1" dir="rtl">
            <h2 className="font-urdu text-xl sm:text-2xl md:text-3xl text-brand-green dark:text-emerald-400 font-bold leading-[2.6] py-1">
              {topic.title.ur}
            </h2>
          </div>

          {/* Arabic Title in a dedicated minimal background box with ample breathing room */}
          {topic.title.ar && (
            <div className="pt-2 flex items-center" dir="rtl">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-brand-green/20 dark:border-emerald-500/20 text-text-light dark:text-text-dark shadow-xs">
                <span className="w-2 h-2 rounded-full bg-brand-gold shrink-0"></span>
                <span className="font-arabic text-base sm:text-lg font-bold text-brand-green dark:text-emerald-300">
                  {topic.title.ar}
                </span>
                <span className="text-[11px] font-medium text-text-mutedLight dark:text-text-mutedDark pr-2 border-r border-border-light dark:border-border-dark mr-1 hidden sm:inline">
                  العنوان العربي
                </span>
              </div>
            </div>
          )}
        </div>

        <p className="text-sm sm:text-base text-text-mutedLight dark:text-text-mutedDark leading-relaxed font-sans pt-1">
          {topic.summary.en}
        </p>
      </header>

      {/* Interactive 5-Layer Step Progress Bar */}
      {!viewAll && (
        <div className="flex overflow-x-auto pb-1.5 gap-2 snap-x sm:grid sm:grid-cols-5 sm:overflow-visible sm:pb-0 no-print">
          {TOPIC_STEPS.map((s) => {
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
                <div className="text-xs font-bold mt-0.5 truncate">{s.title}</div>
                <div className="font-urdu text-[11px] opacity-85 truncate" dir="rtl">
                  {s.subtitle}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* ================= STEP 1: AUDIO STORY & OVERVIEW ================= */}
      {showStep(1) && (
        <div className="space-y-6">
          {/* Interactive Story Audio Player */}
          <TopicAudioPlayer
            topicId={topic.id}
            topicTitleEn={topic.title.en}
            topicTitleUr={topic.title.ur}
          />

          {/* Easy Explanation Dropdown (Roman Urdu, Easy Urdu & English) */}
          {topic.urduExplainer && (
            <UrduExplanationDropdown
              explainer={topic.urduExplainer}
              topicSlug={topic.slug}
            />
          )}
        </div>
      )}

      {/* ================= STEP 2: SCIENTIFIC BACKGROUND & DISCOVERY ================= */}
      {showStep(2) && (
        <div className="space-y-6">
          {/* Scientific Explanation Section */}
          <section className="p-5 sm:p-7 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-5 shadow-sm">
            <div className="flex items-center gap-2 text-brand-green dark:text-emerald-400">
              <Compass className="w-5 h-5" />
              <h2 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark">
                {topic.sectionTitles?.explanation?.en || 'Scientific Background & Empirical Mechanism'}
              </h2>
            </div>

            {/* English Explanation */}
            <p className="text-xs sm:text-sm text-text-light dark:text-text-dark leading-relaxed font-sans">
              {topic.scienceExplanation.en}
            </p>

            {/* Dedicated Urdu Explanation Box with generous line spacing & high legibility */}
            {topic.scienceExplanation.ur && (
              <div className="pt-2 space-y-3">
                <div
                  className="p-5 sm:p-7 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark space-y-3 shadow-xs"
                  dir="rtl"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/5 dark:border-white/5">
                    <div className="flex items-center gap-2 text-brand-green dark:text-emerald-400 text-xs font-bold">
                      <span className="w-2 h-2 rounded-full bg-brand-green dark:bg-emerald-400"></span>
                      <span>{topic.sectionTitles?.explanationUr?.ur || topic.sectionTitles?.explanation?.ur || 'سائنسی تشریح و پس منظر (Urdu Scientific Summary)'}</span>
                    </div>
                    <span className="text-[10px] text-text-mutedLight dark:text-text-mutedDark">
                      تحقیق و تفصیل
                    </span>
                  </div>

                  <p className="font-urdu text-sm sm:text-base text-text-light dark:text-text-dark font-medium select-text leading-[2.9] sm:leading-[3.2] py-2 overflow-visible">
                    {topic.scienceExplanation.ur}
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* Scientific Discovery Milestones */}
          {topic.discovery && topic.discovery.length > 0 && (
            <DiscoveryTimeline
              discoveries={topic.discovery}
              title={topic.sectionTitles?.discovery?.en}
            />
          )}

          {/* Confidence Notes & Scope Boundaries (if present) */}
          {topic.confidenceNotes && (
            <div className="p-4 sm:p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark space-y-2 shadow-xs">
              <div className="text-xs font-bold uppercase tracking-wider text-text-light dark:text-text-dark flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-brand-gold" />
                <span>Scope &amp; Scientific Boundaries (تحقیقی حدود و وسعت)</span>
              </div>
              <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
                {topic.confidenceNotes.en}
              </p>
              {topic.confidenceNotes.ur && (
                <p className="font-urdu text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark leading-[2.6] pt-1" dir="rtl">
                  {topic.confidenceNotes.ur}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* ================= STEP 3: QURANIC AYAT & AUTHENTIC HADITH ================= */}
      {showStep(3) && (
        <div className="space-y-6">
          {/* Relevant Quranic Ayat Cards (Hydrated from verified Tanzil database) */}
          {topic.ayat && topic.ayat.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center justify-between pb-1 border-b border-border-light dark:border-border-dark">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-brand-green dark:text-emerald-400" />
                  <h2 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark">
                    Ayat Related to this Topic ({topic.ayat.length})
                  </h2>
                </div>

                <span className="text-[11px] font-semibold text-brand-gold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Tanzil.net Verified Uthmani Script</span>
                </span>
              </div>

              <div className="space-y-5">
                {topic.ayat.map((ayah, idx) => (
                  <AyahCard key={idx} ayah={ayah} topicTitle={topic.title.en} topicSlug={topic.slug} />
                ))}
              </div>
            </section>
          )}

          {/* Relevant Authentic Hadiths */}
          {topic.hadith.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center justify-between pb-1 border-b border-border-light dark:border-border-dark">
                <h2 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-brand-gold" />
                  <span>Authentic Hadith References ({topic.hadith.length})</span>
                </h2>
                <span className="text-[11px] font-semibold text-text-mutedLight dark:text-text-mutedDark">
                  Sahih / Hasan Only
                </span>
              </div>

              <div className="space-y-4">
                {topic.hadith.map((h, idx) => (
                  <HadithCard key={idx} hadith={h} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* ================= STEP 4: TAFSIR, OBJECTIONS & CITATIONS ================= */}
      {showStep(4) && (
        <div className="space-y-6">
          {/* Classical Tafsir Exegesis Snippets */}
          {topic.tafsirSnippets && topic.tafsirSnippets.length > 0 && (
            <TafsirSnippets snippets={topic.tafsirSnippets} />
          )}

          {/* Scholarly Exegetical Note */}
          {topic.scholarlyNote && (
            <ScholarlyNote
              note={topic.scholarlyNote}
              strength={topic.interpretationStrength}
              title={topic.sectionTitles?.scholarlyNote?.en}
            />
          )}

          {/* Counter-Arguments & Scholarly Objections Accordion */}
          {topic.objections && topic.objections.length > 0 && (
            <ObjectionsAccordion
              objections={topic.objections}
              title={topic.sectionTitles?.objections?.en}
            />
          )}

          {/* Scientific Literature Citations */}
          {topic.discovery && topic.discovery.length > 0 && (
          <section className="p-5 sm:p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3 shadow-sm">
            <h3 className="text-sm font-bold text-text-light dark:text-text-dark flex items-center gap-2">
              <FileText className="w-4 h-4 text-brand-green" />
              <span>{topic.sectionTitles?.citations?.en || 'Scientific Citations & Academic Documentation'}</span>
            </h3>

            <ul className="space-y-2 text-xs">
              {topic.discovery.map((disc, idx) => (
                <li
                  key={idx}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-2 border-b border-border-light dark:border-border-dark last:border-b-0 last:pb-0"
                >
                  <div>
                    <span className="font-semibold text-text-light dark:text-text-dark">
                      • {disc.scientist} ({disc.year}):
                    </span>{' '}
                    <span className="text-text-mutedLight dark:text-text-mutedDark italic">
                      {disc.sourceTitle}
                    </span>
                  </div>
                  {disc.sourceUrl && (
                    <a
                      href={disc.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-green dark:text-emerald-400 hover:underline flex items-center gap-1 text-[11px] shrink-0"
                    >
                      <span>DOI/Link</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
          )}

          {/* Scholarly Reviewer Verification */}
          {topic.reviewedBy && (
            <section className="p-4 sm:p-5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div className="text-xs space-y-0.5">
                <div className="font-bold text-text-light dark:text-text-dark flex items-center gap-1.5">
                  <span>Academic Peer Review:</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{topic.reviewedBy.name}</span>
                </div>
                <p className="text-text-mutedLight dark:text-text-mutedDark text-[11px]">
                  {topic.reviewedBy.credential} • Verified {topic.reviewedBy.date}
                </p>
              </div>
            </section>
          )}
        </div>
      )}

      {/* ================= STEP 5: QUIZ, LEARNING PATH & RELATED ================= */}
      {showStep(5) && (
        <div className="space-y-6">

      {/* Interactive Quiz Mode CTA */}
      {topic.quiz && topic.quiz.length > 0 && (
        <section className="p-6 sm:p-7 rounded-2xl border-2 border-brand-green/20 dark:border-emerald-500/20 bg-gradient-to-br from-brand-green/5 via-surface-light to-brand-gold/5 dark:from-brand-green/10 dark:via-surface-dark dark:to-brand-gold/10 space-y-4 shadow-sm no-print">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-brand-green dark:text-emerald-400 font-bold text-sm">
                <Award className="w-5 h-5 text-brand-gold" />
                <span>Test Your Understanding</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark">
                Take the Topic Quiz ({topic.quiz.length} Questions)
              </h3>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                Evaluate your grasp of the scientific concepts, empirical history, and Quranic correlations.
              </p>
            </div>

            <Link
              to={`/topics/${topic.slug}/quiz`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-green text-white text-xs sm:text-sm font-bold shadow-md hover:bg-brand-green/90 transition-all shrink-0 active:scale-95"
            >
              <Award className="w-4 h-4" />
              <span>Start Quiz</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}

      {/* Learning Path Progression Navigation (If viewing within a Path) */}
      {currentPath && (
        <section className="p-4 sm:p-5 rounded-2xl border border-brand-gold/30 bg-brand-gold/5 space-y-3 no-print">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 font-bold text-brand-gold">
              <Map className="w-4 h-4" />
              <span>Learning Path: {currentPath.title.en}</span>
            </div>
            <Link
              to={`/paths/${currentPath.id}`}
              className="text-brand-green dark:text-emerald-400 hover:underline font-semibold"
            >
              View Full Path
            </Link>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            {prevTopicInPath ? (
              <Link
                to={`/topics/${prevTopicInPath.slug}?path=${currentPath.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-semibold hover:border-brand-green transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="truncate max-w-[140px] sm:max-w-none">Prev: {prevTopicInPath.title}</span>
              </Link>
            ) : (
              <div />
            )}

            {nextTopicInPath && (
              <Link
                to={`/topics/${nextTopicInPath.slug}?path=${currentPath.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-green text-white text-xs font-semibold shadow-sm hover:bg-brand-green/90 transition-all"
              >
                <span className="truncate max-w-[140px] sm:max-w-none">Next: {nextTopicInPath.title}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </section>
      )}

      {/* Report an Error Section (Mailto with offline fallback) */}
      <section className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs no-print">
        <div className="space-y-0.5">
          <span className="font-bold text-text-light dark:text-text-dark flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-text-mutedLight dark:text-text-mutedDark" />
            <span>Spotted an inaccuracy or interpretive error?</span>
          </span>
          <p className="text-text-mutedLight dark:text-text-mutedDark text-[11px]">
            Help maintain rigorous scientific accuracy and authentic tafsir.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`mailto:${APP_CONFIG.feedbackEmail}?subject=Correction%20Report:%20${encodeURIComponent(
              topic.title.en
            )}%20(ID:%20${topic.id})&body=Topic:%20${encodeURIComponent(
              topic.title.en
            )}%0D%0AURL:%20${encodeURIComponent(
              window.location.href
            )}%0D%0A%0D%0APlease%20describe%20the%20error%20or%20suggested%20correction:`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green text-text-light dark:text-text-dark font-medium transition-colors"
          >
            <span>Report Error</span>
          </a>
          <span className="text-[11px] text-text-mutedLight dark:text-text-mutedDark font-mono">
            {APP_CONFIG.feedbackEmail}
          </span>
        </div>
      </section>

      {/* Related Topics Cross Links */}
      {topic.relatedTopicIds.length > 0 && (
        <section className="space-y-3 no-print pt-2">
          <h3 className="text-sm font-bold text-text-light dark:text-text-dark">
            Related Research Topics
          </h3>
          <div className="flex flex-wrap gap-2">
            {topic.relatedTopicIds.map((relId) => {
              const relTopic = getTopic(relId);
              if (!relTopic) return null;
              return (
                <Link
                  key={relId}
                  to={`/topics/${relTopic.slug}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green text-xs font-semibold text-text-light dark:text-text-dark transition-all group"
                >
                  <span>{relTopic.title.en}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-brand-green group-hover:translate-x-0.5 transition-transform" />
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Related Sunnat Guides Cross Links */}
      {(() => {
        const linkedGuides = getGuidesForTopic(topic.slug);
        if (linkedGuides.length === 0) return null;
        return (
          <section className="space-y-3 no-print pt-2">
            <h3 className="text-sm font-bold text-text-light dark:text-text-dark flex items-center gap-2">
              <BookOpenCheck className="w-4 h-4 text-brand-green dark:text-emerald-400" />
              <span>Related Sunnat Guides (Masnoon Tariqa)</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {linkedGuides.map((g) => (
                <Link
                  key={g.slug}
                  to={`/guides/${g.slug}#step-${g.stepOrder}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-brand-green hover:text-white text-xs font-semibold text-emerald-800 dark:text-emerald-300 transition-all group"
                >
                  <span>{g.titleRomanUr}</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              ))}
            </div>
          </section>
        );
      })()}
        </div>
      )}

      {/* Step-by-Step Bottom Prev / Next Controls */}
      {!viewAll && (
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-border-light dark:border-border-dark no-print">
          <button
            type="button"
            disabled={activeStep === 1}
            onClick={() => setActiveStep((s) => Math.max(1, s - 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-bold text-text-light dark:text-text-dark disabled:opacity-40 hover:border-brand-green transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Step</span>
          </button>

          <span className="text-xs font-mono text-text-mutedLight dark:text-text-mutedDark">
            Layer {activeStep} / {TOPIC_STEPS.length}
          </span>

          <button
            type="button"
            disabled={activeStep === TOPIC_STEPS.length}
            onClick={() => setActiveStep((s) => Math.min(TOPIC_STEPS.length, s + 1))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-bold disabled:opacity-40 hover:bg-brand-greenHover transition-all shadow-sm"
          >
            <span>Next Step</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {topic && (
        <NoteModal
          isOpen={noteModalOpen}
          onClose={() => setNoteModalOpen(false)}
          targetType="topic"
          targetId={topic.slug}
          targetTitle={topic.title.en}
          targetSubtitle={topic.title.ur}
          targetRoute={`/topics/${topic.slug}`}
        />
      )}
    </article>
  );
};
