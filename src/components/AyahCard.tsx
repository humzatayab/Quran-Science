import React, { useState } from 'react';
import { Copy, Check, Bookmark, BookOpen, Info, Share2, StickyNote } from 'lucide-react';
import { ResolvedAyah } from '../types';
import { useSettings } from '../hooks/useSettings';
import { useBookmarks } from '../hooks/useBookmarks';
import { useNotes } from '../hooks/useNotes';
import { formatAyahWithEndMarker } from '../lib/arabicUtils';
import { ShareCardModal } from './ShareCardModal';
import { AyahFolderModal } from './AyahFolderModal';
import { NoteModal } from './NoteModal';

interface AyahCardProps {
  ayah: ResolvedAyah;
  topicTitle?: string;
  topicSlug?: string;
}

export const AyahCard: React.FC<AyahCardProps> = ({ ayah, topicTitle, topicSlug }) => {
  const [copied, setCopied] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [folderModalOpen, setFolderModalOpen] = useState(false);
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const { arabicFontSize, translationFontSize, showTranslations, showUrdu, showEnglish } = useSettings();
  const { isAyahBookmarked } = useBookmarks();
  const noteCount = useNotes((s) => s.notes.filter((n) => n.targetType === 'ayah' && n.targetId === `${ayah.surah}:${ayah.ayah}`).length);

  const isBookmarked = isAyahBookmarked(ayah.surah, ayah.ayah);

  const formattedArabic = formatAyahWithEndMarker(ayah.arabic, ayah.ayah);

  const handleCopy = () => {
    let text = `${formattedArabic}\n\n`;
    if (showEnglish && ayah.translationEn) {
      text += `"${ayah.translationEn}"\n(Sahih International)\n\n`;
    }
    if (showUrdu && ayah.translationUr) {
      text += `"${ayah.translationUr}"\n(فتح محمد جالندھری)\n\n`;
    }
    text += `[Surah ${ayah.surah}:${ayah.ayah} - ${ayah.surahNameEnglish}]`;
    if (topicTitle) {
      text += `\nTopic: ${topicTitle}`;
    }

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBookmarkToggle = () => {
    setFolderModalOpen(true);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-4 shadow-sm hover:border-brand-green/40 dark:hover:border-emerald-500/40 transition-all">
      {/* Header bar: Reference badge and quick actions */}
      <div className="flex items-center justify-between pb-3 border-b border-border-light dark:border-border-dark gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 text-xs font-mono font-bold tracking-tight">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Surah {ayah.surah}:{ayah.ayah}</span>
          </span>
          <span className="text-xs font-medium text-text-mutedLight dark:text-text-mutedDark">
            {ayah.surahNameEnglish} ({ayah.surahNameArabic})
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => setShareModalOpen(true)}
            className="p-1.5 rounded-lg border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green hover:bg-black/5 dark:hover:bg-white/5 text-xs font-medium flex items-center gap-1 transition-all"
            title="Create and share visual image card"
            aria-label="Share as image"
          >
            <Share2 className="w-4 h-4 text-brand-gold" />
            <span className="hidden sm:inline text-[11px]">Card</span>
          </button>

          <button
            onClick={handleCopy}
            className={`p-1.5 rounded-lg border text-xs font-medium flex items-center gap-1 transition-all ${
              copied
                ? 'bg-emerald-500 text-white border-emerald-500'
                : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green hover:bg-black/5 dark:hover:bg-white/5'
            }`}
            title="Copy verse and translation"
            aria-label="Copy verse"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span className="hidden sm:inline text-[11px]">{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            onClick={() => setNoteModalOpen(true)}
            className={`p-1.5 rounded-lg border text-xs font-medium flex items-center gap-1 transition-all ${
              noteCount > 0
                ? 'bg-brand-green/15 text-brand-green dark:text-emerald-400 border-brand-green/40 font-bold'
                : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400 hover:bg-black/5 dark:hover:bg-white/5'
            }`}
            title="Add or view study notes on this ayah"
            aria-label="Ayah notes"
          >
            <StickyNote className="w-4 h-4" />
            {noteCount > 0 ? (
              <span className="px-1.5 py-0.2 rounded-full bg-brand-green text-white text-[10px] font-bold">
                {noteCount}
              </span>
            ) : (
              <span className="hidden sm:inline text-[11px]">Note</span>
            )}
          </button>

          <button
            onClick={handleBookmarkToggle}
            className={`p-1.5 rounded-lg border text-xs font-medium transition-all ${
              isBookmarked
                ? 'bg-brand-gold text-white border-brand-gold shadow-sm'
                : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-gold hover:bg-black/5 dark:hover:bg-white/5'
            }`}
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark verse'}
            aria-label="Bookmark verse"
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Primary Quranic Arabic Text in minimal dedicated reading card */}
      <div className="p-5 sm:p-8 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark shadow-xs transition-all">
        <div
          className="font-arabic text-text-light dark:text-text-dark text-center px-1 sm:px-4 leading-[2.6] sm:leading-[2.8] transition-all select-text font-normal"
          style={{ fontSize: `${arabicFontSize}px` }}
          dir="rtl"
        >
          {formattedArabic}
        </div>
      </div>

      {/* Translations Area */}
      {showTranslations && (
        <div className="space-y-4 pt-3 border-t border-border-light dark:border-border-dark">
          {showEnglish && ayah.translationEn && (
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark">
                English (Sahih International)
              </span>
              <p
                className="text-text-light dark:text-text-dark leading-relaxed font-sans"
                style={{ fontSize: `${translationFontSize}px` }}
              >
                "{ayah.translationEn}"
              </p>
            </div>
          )}

          {showUrdu && ayah.translationUr && (
            <div className="space-y-1.5 pt-1" dir="rtl">
              <span className="text-[10px] font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark">
                اردو ترجمہ (فتح محمد جالندھری)
              </span>
              <p
                className="font-urdu text-brand-green dark:text-emerald-400 font-medium leading-[2.9] sm:leading-[3.1] overflow-visible py-1"
                style={{ fontSize: `${translationFontSize + 2}px` }}
              >
                "{ayah.translationUr}"
              </p>
            </div>
          )}
        </div>
      )}

      {/* Relevance & Tafsir Box */}
      <div className="p-4 sm:p-5 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark space-y-2 text-xs">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-brand-green dark:text-emerald-400">
            <Info className="w-3.5 h-3.5" />
            <span>Scientific &amp; Thematic Correlation</span>
          </div>
          <p className="text-text-light dark:text-text-dark leading-relaxed">
            {ayah.relevance.en}
          </p>
          {ayah.relevance.ur && (
            <p className="font-urdu text-text-mutedLight dark:text-text-mutedDark pt-1.5 leading-[2.8] overflow-visible" dir="rtl">
              {ayah.relevance.ur}
            </p>
          )}
        </div>

        {ayah.tafsirNote && (
          <div className="pt-2.5 border-t border-border-light dark:border-border-dark space-y-1.5">
            <span className="font-bold text-brand-gold">Scholarly Tafsir Note:</span>
            <p className="text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
              {ayah.tafsirNote.en}
            </p>
            {ayah.tafsirNote.ur && (
              <p className="font-urdu text-text-mutedLight dark:text-text-mutedDark pt-1.5 leading-[2.8] overflow-visible" dir="rtl">
                {ayah.tafsirNote.ur}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Share Image Card Modal */}
      <ShareCardModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        ayah={ayah}
        topicTitle={topicTitle}
      />

      {/* Bookmark Folder Modal */}
      <AyahFolderModal
        isOpen={folderModalOpen}
        onClose={() => setFolderModalOpen(false)}
        ayah={{
          surah: ayah.surah,
          ayah: ayah.ayah,
          surahName: ayah.surahNameEnglish,
          arabic: ayah.arabic,
          translationEn: ayah.translationEn,
          translationUr: ayah.translationUr,
          topicSlug,
          topicTitle,
        }}
      />

      {/* Study Notes Modal */}
      <NoteModal
        isOpen={noteModalOpen}
        onClose={() => setNoteModalOpen(false)}
        targetType="ayah"
        targetId={`${ayah.surah}:${ayah.ayah}`}
        targetTitle={`Surah ${ayah.surahNameEnglish} (${ayah.surah}:${ayah.ayah})`}
        targetSubtitle={ayah.arabic}
        targetRoute={`/quran/${ayah.surah}?ayah=${ayah.ayah}`}
      />
    </div>
  );
};
