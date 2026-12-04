import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  BookOpen,
  Copy,
  Check,
  Share2,
  ExternalLink,
  Clock,
  HelpCircle,
  Award,
  ArrowLeft,
  HeartHandshake,
  Bookmark,
  StickyNote,
  BookOpenCheck,
} from 'lucide-react';
import { getDuaBySlug, getAllDuas } from '../lib/dataLoader';
import { getGuidesForDua } from '../lib/guideCrossLinks';
import { ShareCardModal } from '../components/ShareCardModal';
import { ShareCardAyah } from '../lib/shareCard';
import { useSettings } from '../hooks/useSettings';
import { useBookmarks } from '../hooks/useBookmarks';
import { useReturnNavigation } from '../lib/useReturnNavigation';
import { MarkAsReadButton } from '../components/MarkAsReadButton';
import { NoteModal } from '../components/NoteModal';
import { useNotes } from '../hooks/useNotes';

export const DuaDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const allDuas = getAllDuas();

  const dua = slug ? getDuaBySlug(slug) : undefined;
  const [copied, setCopied] = useState(false);
  const [shareTarget, setShareTarget] = useState<ShareCardAyah | null>(null);
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const duaNoteCount = useNotes((s) => (dua ? s.notes.filter((n) => n.targetType === 'dua' && n.targetId === dua.slug).length : 0));

  const { isDuaBookmarked, toggleDuaBookmark } = useBookmarks();
  const { backTo, backLabel } = useReturnNavigation('/duas', 'Back to All Duas (تمام دعائیں)');
  const isSaved = dua ? isDuaBookmarked(dua.id) : false;

  const handleToggleBookmark = () => {
    if (!dua) return;
    toggleDuaBookmark({
      id: dua.id,
      slug: dua.slug,
      titleEn: dua.title.en,
      titleUr: dua.title.ur,
      titleRomanUr: dua.title.romanUr,
      arabic: dua.arabic,
      translationEn: dua.translation.en,
      translationUr: dua.translation.ur,
      translationRomanUr: dua.translation.romanUr,
      category: dua.category,
      reference: dua.source.reference,
      savedAt: Date.now(),
    });
  };

  const { showUrdu, showEnglish, translationFontSize, arabicFontSize } = useSettings();

  if (!dua) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <HeartHandshake className="w-12 h-12 text-brand-gold mx-auto opacity-60" />
        <h1 className="text-xl sm:text-2xl font-bold text-text-light dark:text-text-dark">
          Dua Not Found
        </h1>
        <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark">
          The requested supplication could not be found in our verified database.
        </p>
        <Link
          to="/duas"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-green text-white text-xs font-bold hover:bg-brand-greenHover transition-all shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Duas</span>
        </Link>
      </div>
    );
  }

  // Find previous & next duas for smooth navigation
  const currentIndex = allDuas.findIndex((d) => d.id === dua.id);
  const prevDua = currentIndex > 0 ? allDuas[currentIndex - 1] : null;
  const nextDua = currentIndex < allDuas.length - 1 ? allDuas[currentIndex + 1] : null;

  // Copy full Dua to clipboard
  const handleCopy = () => {
    let text = `${dua.arabic}\n\n`;
    text += `[Pronunciation]: ${dua.transliteration}\n\n`;
    text += `[Roman Urdu]: "${dua.translation.romanUr}"\n\n`;
    text += `[Urdu]: "${dua.translation.ur}"\n\n`;
    text += `[English]: "${dua.translation.en}"\n\n`;
    text += `Reference: ${dua.source.reference} (${dua.source.grade || 'Verified'})`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Open share card modal
  const handleShare = () => {
    setShareTarget({
      surah: dua.source.surah || 1,
      ayah: dua.source.ayah || 1,
      arabic: dua.arabic,
      translationEn: dua.translation.en,
      translationUr: dua.translation.ur,
      surahNameEnglish: dua.title.en,
      surahNameArabic: dua.title.ur,
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Top Navigation Bar: Back Button & Next/Prev */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-border-light dark:border-border-dark flex-wrap">
        <Link
          to={backTo}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>{backLabel}</span>
        </Link>

        {/* Prev & Next controls + Mark as Read */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <MarkAsReadButton type="dua" slug={dua.slug} compact />

          {prevDua && (
            <Link
              to={`/duas/${prevDua.slug}`}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-semibold hover:border-brand-green hover:text-brand-green transition-all"
              title={prevDua.title.en}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Previous</span>
            </Link>
          )}

          <span className="text-[11px] font-mono font-medium text-text-mutedLight dark:text-text-mutedDark px-2">
            {currentIndex + 1} / {allDuas.length}
          </span>

          {nextDua && (
            <Link
              to={`/duas/${nextDua.slug}`}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-semibold hover:border-brand-green hover:text-brand-green transition-all"
              title={nextDua.title.en}
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Main Dua Card */}
      <div className="overflow-hidden rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-sm">
        {/* Category Artwork Banner */}
        <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-[#09120F]">
          <img
            src={`/images/duas/${dua.category}.png`}
            alt={dua.title.en}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute bottom-3.5 left-5 right-5 flex items-center gap-2 flex-wrap">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-md bg-black/55 backdrop-blur-md text-emerald-300 border border-emerald-400/30">
              {dua.category}
            </span>
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-md bg-amber-950/75 backdrop-blur-md text-amber-300 border border-amber-400/30">
              {dua.source.type === 'quran' ? 'Quranic Supplication' : 'Authentic Hadith Masnoon'}
            </span>
            {dua.source.grade && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-black/55 backdrop-blur-md text-white/85 border border-white/15">
                {dua.source.grade}
              </span>
            )}
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6 sm:space-y-8">
        {/* Title Header */}
        <div className="space-y-2 pb-4 border-b border-border-light dark:border-border-dark">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight leading-tight">
            {dua.title.en}
          </h1>

          <p className="font-urdu text-xl sm:text-2xl text-brand-green dark:text-emerald-400 font-medium leading-[2.2]" dir="rtl">
            {dua.title.ur}
          </p>

          <p className="text-xs sm:text-sm font-semibold text-brand-gold italic">
            {dua.title.romanUr}
          </p>
        </div>

        {/* Large Vocalized Arabic Card */}
        <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-surfaceElevated-light to-surface-light dark:from-surfaceElevated-dark dark:to-surface-dark border-2 border-brand-green/20 text-center shadow-xs group" dir="rtl">
          <p
            className="font-arabic-prose font-normal text-text-light dark:text-text-dark leading-[2.6]"
            style={{ fontSize: `${(arabicFontSize || 28) + 4}px` }}
          >
            {dua.arabic}
          </p>

          {/* Quick Actions */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5" dir="ltr">
            <button
              type="button"
              onClick={() => setNoteModalOpen(true)}
              className={`p-2 rounded-xl border text-xs shadow-xs transition-all flex items-center gap-1.5 ${
                duaNoteCount > 0
                  ? 'bg-brand-green/15 text-brand-green dark:text-emerald-400 border-brand-green/40 font-bold'
                  : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark text-text-mutedLight hover:text-brand-green'
              }`}
              title="Add or view study notes on this Dua"
            >
              <StickyNote className="w-4 h-4" />
              {duaNoteCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-brand-green text-white text-[10px] font-bold leading-none">
                  {duaNoteCount}
                </span>
              )}
            </button>

            <button
              onClick={handleToggleBookmark}
              className={`p-2 rounded-xl border text-xs shadow-xs transition-all flex items-center gap-1.5 ${
                isSaved
                  ? 'bg-brand-gold text-white border-brand-gold font-bold'
                  : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark text-text-mutedLight hover:text-brand-gold'
              }`}
              title={isSaved ? 'Remove Bookmark' : 'Bookmark this Dua'}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              <span className="text-[11px] hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              onClick={handleCopy}
              className={`p-2 rounded-xl border text-xs shadow-xs transition-all flex items-center gap-1.5 ${
                copied
                  ? 'bg-emerald-500 text-white border-emerald-500 font-bold'
                  : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark text-text-mutedLight hover:text-brand-green'
              }`}
              title="Copy Arabic & Translations"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span className="text-[11px]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span className="text-[11px] hidden sm:inline">Copy Dua</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Correct Pronunciation / Transliteration */}
        <div className="p-4 sm:p-5 rounded-2xl bg-black/5 dark:bg-white/5 border border-border-light dark:border-border-dark space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark">
            Correct Pronunciation (تلفظ / ادائیگی):
          </span>
          <p className="text-xs sm:text-sm text-text-light dark:text-text-dark font-mono leading-relaxed">
            "{dua.transliteration}"
          </p>
        </div>

        {/* 3 Multilingual Translations: Roman Urdu, Urdu, English */}
        <div className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-brand-green dark:text-emerald-400 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" />
            <span>Translations (رومن اردو، اردو اور انگریزی ترجمہ)</span>
          </h2>

          {/* 1. Roman Urdu Translation */}
          <div className="p-5 rounded-2xl border-2 border-brand-gold/40 bg-brand-gold/10 dark:bg-brand-gold/5 space-y-1.5">
            <span className="text-[11px] font-bold text-brand-gold uppercase tracking-wider">
              Roman Urdu Tarjuma (رومن اردو ترجمہ):
            </span>
            <p className="text-sm sm:text-base text-text-light dark:text-text-dark leading-relaxed font-sans font-medium">
              "{dua.translation.romanUr}"
            </p>
          </div>

          {/* 2. Urdu Translation */}
          {showUrdu && (
            <div className="p-5 rounded-2xl border border-brand-green/30 bg-brand-green/5 space-y-1.5" dir="rtl">
              <span className="text-xs font-bold text-brand-green dark:text-emerald-400 font-sans">
                اردو ترجمہ:
              </span>
              <p
                className="font-urdu text-text-light dark:text-text-dark font-medium leading-[2.5]"
                style={{ fontSize: `${(translationFontSize || 15) + 3}px` }}
              >
                "{dua.translation.ur}"
              </p>
            </div>
          )}

          {/* 3. English Translation */}
          {showEnglish && (
            <div className="p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark space-y-1.5">
              <span className="text-[11px] font-bold text-text-mutedLight dark:text-text-mutedDark uppercase tracking-wider">
                English Translation:
              </span>
              <p
                className="text-text-light dark:text-text-dark leading-relaxed font-sans text-xs sm:text-sm"
                style={{ fontSize: `${translationFontSize || 15}px` }}
              >
                "{dua.translation.en}"
              </p>
            </div>
          )}
        </div>

        {/* Verified Hadith / Quran Source Box */}
        <div className="p-5 sm:p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-brand-green dark:text-emerald-400" />
              <span className="text-xs sm:text-sm font-bold text-text-light dark:text-text-dark">
                Verified Source: {dua.source.reference}
              </span>
              {dua.source.grade && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                  {dua.source.grade}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {dua.source.surah && dua.source.ayah && (
                <Link
                  to={`/quran/${dua.source.surah}/${dua.source.ayah}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-green text-white text-xs font-bold hover:bg-brand-greenHover transition-all shadow-xs"
                >
                  <span>Read in Quran Explorer</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              )}
              {getGuidesForDua(dua.slug).map((g) => (
                <Link
                  key={g.slug}
                  to={`/guides/${g.slug}#step-${g.stepOrder}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 hover:bg-brand-green hover:text-white text-xs font-bold transition-all shadow-xs"
                >
                  <BookOpenCheck className="w-3.5 h-3.5" />
                  <span>Sunnat Guide: {g.titleRomanUr}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Historical / Hadith Context */}
          <div className="space-y-2 pt-2 text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
            <p>
              <strong className="text-text-light dark:text-text-dark">Hadith Context (حدیث کا پس منظر):</strong> {dua.source.context.en}
            </p>
            <p className="font-urdu text-xs sm:text-sm leading-[2.4] text-brand-green dark:text-emerald-400 pt-1" dir="rtl">
              {dua.source.context.ur}
            </p>
            <p className="text-xs italic text-text-mutedLight dark:text-text-mutedDark">
              <strong>Roman Urdu:</strong> {dua.source.context.romanUr}
            </p>
          </div>
        </div>

        {/* Solid Spiritual Reason & Purpose (حکمت و مقصد - Kyun parhein) */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-brand-gold flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4" />
            <span>Spiritual Purpose &amp; Hikmat (اللہ اور نبی ﷺ نے یہ دعا پڑھنے کا کیوں حکم دیا؟)</span>
          </h2>

          <div className="p-5 sm:p-6 rounded-2xl border-2 border-brand-gold/30 bg-brand-gold/5 space-y-2.5">
            <p className="text-xs sm:text-sm text-text-light dark:text-text-dark leading-relaxed">
              {dua.hikmat.purpose.en}
            </p>
            <p className="font-urdu text-xs sm:text-sm text-brand-green dark:text-emerald-400 leading-[2.4] pt-1" dir="rtl">
              {dua.hikmat.purpose.ur}
            </p>
            <p className="text-xs text-text-mutedLight dark:text-text-mutedDark italic">
              <strong>Roman Urdu:</strong> {dua.hikmat.purpose.romanUr}
            </p>
          </div>
        </div>

        {/* Core Blessings & Benefits (فوائد و برکات) */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-brand-green dark:text-emerald-400 flex items-center gap-1.5">
            <Award className="w-4 h-4" />
            <span>Blessings &amp; Practical Benefits (فوائد و برکات)</span>
          </h2>

          <div className="grid grid-cols-1 gap-3">
            {dua.hikmat.benefits.map((b, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark space-y-1.5"
              >
                <div className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-xl bg-brand-green/10 text-brand-green dark:text-emerald-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-text-light dark:text-text-dark leading-snug">
                    {b.en}
                  </p>
                </div>
                <p className="font-urdu text-xs sm:text-sm text-brand-green dark:text-emerald-400 leading-[2.2] pr-8" dir="rtl">
                  {b.ur}
                </p>
                <p className="text-xs text-text-mutedLight dark:text-text-mutedDark pl-8 italic">
                  {b.romanUr}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* When & How Often to Recite (وقت و تعداد) */}
        <div className="p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark flex items-start gap-3.5">
          <Clock className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm">
            <span className="font-bold text-text-light dark:text-text-dark uppercase tracking-wider text-xs">
              When &amp; How Often to Recite (کب اور کتنی بار پڑھیں):
            </span>
            <p className="text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
              {dua.hikmat.timing.en}
            </p>
            <p className="font-urdu text-xs sm:text-sm text-brand-green dark:text-emerald-400 leading-[2.2]" dir="rtl">
              {dua.hikmat.timing.ur}
            </p>
            <p className="text-xs text-text-mutedLight dark:text-text-mutedDark italic">
              <strong>Roman Urdu:</strong> {dua.hikmat.timing.romanUr}
            </p>
          </div>
        </div>

        {/* Action Buttons Footer */}
        <div className="pt-4 border-t border-border-light dark:border-border-dark flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleBookmark}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold transition-all shadow-xs ${
                isSaved
                  ? 'bg-brand-gold text-white border-brand-gold'
                  : 'border-border-light dark:border-border-dark hover:border-brand-gold text-text-light dark:text-text-dark'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Bookmarked' : 'Bookmark Dua'}</span>
            </button>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border-light dark:border-border-dark hover:border-brand-green text-xs font-bold text-text-light dark:text-text-dark transition-all shadow-xs"
            >
              <Share2 className="w-4 h-4 text-brand-gold" />
              <span>Share Card</span>
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-green hover:bg-brand-greenHover text-white text-xs font-bold shadow-sm transition-all"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Full Dua</span>
              </>
            )}
          </button>
        </div>
        </div>
      </div>

      {/* Share Image Card Modal */}
      {shareTarget && (
        <ShareCardModal
          isOpen={!!shareTarget}
          onClose={() => setShareTarget(null)}
          ayah={shareTarget}
        />
      )}

      {/* Study Notes Modal */}
      {dua && (
        <NoteModal
          isOpen={noteModalOpen}
          onClose={() => setNoteModalOpen(false)}
          targetType="dua"
          targetId={dua.slug}
          targetTitle={dua.title.en}
          targetSubtitle={dua.title.romanUr}
          targetRoute={`/duas/${dua.slug}`}
        />
      )}
    </div>
  );
};
