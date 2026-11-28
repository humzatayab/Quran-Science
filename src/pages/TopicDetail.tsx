import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Share2,
  Printer,
  Compass,
  BookOpen,
  FileText,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Bookmark,
} from 'lucide-react';
import { getTopicBySlug as getTopic } from '../lib/dataLoader';
import { AyahCard } from '../components/AyahCard';
import { HadithCard } from '../components/HadithCard';
import { DiscoveryTimeline } from '../components/DiscoveryTimeline';
import { ScholarlyNote } from '../components/ScholarlyNote';
import { useBookmarks } from '../hooks/useBookmarks';

export const TopicDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isTopicBookmarked, toggleTopicBookmark } = useBookmarks();

  const topic = slug ? getTopic(slug) : undefined;
  const isBookmarked = topic ? isTopicBookmarked(topic.slug) : false;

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
          onClick={() => navigate('/topics')}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Topics</span>
        </button>

        <div className="flex items-center gap-1.5">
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

      {/* Header and Title Block */}
      <header className="space-y-4 pb-6 border-b border-border-light dark:border-border-dark">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-brand-green/10 text-brand-green dark:text-emerald-400">
            {topic.category.replace('-', ' ')}
          </span>
          <span
            className={`text-xs font-bold px-3 py-1 rounded-full capitalize ${
              topic.interpretationStrength === 'explicit'
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
            }`}
          >
            {topic.interpretationStrength} Correlation
          </span>
        </div>

        <div className="space-y-4">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight leading-tight">
            {topic.title.en}
          </h1>

          {/* Urdu Title with generous dedicated vertical padding */}
          <div className="pt-2 pb-1" dir="rtl">
            <h2 className="font-urdu text-xl sm:text-2xl md:text-3xl text-brand-green dark:text-emerald-400 font-bold">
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

      {/* Scientific Explanation Section */}
      <section className="p-5 sm:p-7 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-5 shadow-sm">
        <div className="flex items-center gap-2 text-brand-green dark:text-emerald-400">
          <Compass className="w-5 h-5" />
          <h2 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark">
            Scientific Background &amp; Empirical Mechanism
          </h2>
        </div>

        {/* English Explanation */}
        <p className="text-xs sm:text-sm text-text-light dark:text-text-dark leading-relaxed font-sans">
          {topic.scienceExplanation.en}
        </p>

        {/* Dedicated Urdu Explanation Box with generous line spacing & high legibility */}
        {topic.scienceExplanation.ur && (
          <div className="pt-2">
            <div
              className="p-5 sm:p-6 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark space-y-3 shadow-xs"
              dir="rtl"
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/5 dark:border-white/5">
                <div className="flex items-center gap-2 text-brand-green dark:text-emerald-400 text-xs font-bold">
                  <span className="w-2 h-2 rounded-full bg-brand-green dark:bg-emerald-400"></span>
                  <span>سائنسی تشریح و پس منظر (Urdu Scientific Summary)</span>
                </div>
                <span className="text-[10px] text-text-mutedLight dark:text-text-mutedDark">
                  تحقیق و تفصیل
                </span>
              </div>

              <p className="font-urdu text-sm sm:text-base text-text-light dark:text-text-dark font-medium select-text">
                {topic.scienceExplanation.ur}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Scientific Discovery Milestones */}
      {topic.discovery.length > 0 && (
        <DiscoveryTimeline discoveries={topic.discovery} />
      )}

      {/* Relevant Quranic Ayat Cards (Hydrated from verified Tanzil database) */}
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

      {/* Scholarly Exegetical Note */}
      {topic.scholarlyNote && (
        <ScholarlyNote note={topic.scholarlyNote} strength={topic.interpretationStrength} />
      )}

      {/* Scientific Literature Citations (Stored as text for 100% offline access) */}
      <section className="p-5 sm:p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3 shadow-sm">
        <h3 className="text-sm font-bold text-text-light dark:text-text-dark flex items-center gap-2">
          <FileText className="w-4 h-4 text-brand-green" />
          <span>Scientific Citations &amp; Academic Documentation</span>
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
    </article>
  );
};
