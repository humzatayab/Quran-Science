import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Search,
  ChevronLeft,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  Bookmark,
  Share2,
  Info,
  Filter,
  Clock,
  Trash2,
  StickyNote,
  BookOpenCheck,
} from 'lucide-react';
import { getSurahs, getSurah, getSurahAyat, getTopicsForAyah, getTopicsForSurah } from '../lib/dataLoader';
import { getGuidesForSurah, getGuidesForAyah } from '../lib/guideCrossLinks';
import { useSettings } from '../hooks/useSettings';
import { useBookmarks } from '../hooks/useBookmarks';
import { useLastRead } from '../hooks/useLastRead';
import { useReturnNavigation } from '../lib/useReturnNavigation';
import { formatAyahWithEndMarker } from '../lib/arabicUtils';
import { QuickJump } from '../components/QuickJump';
import { BadgeGuideModal } from '../components/BadgeGuideModal';
import { SurahBadgesPopover } from '../components/SurahBadgesPopover';
import { ShareCardModal } from '../components/ShareCardModal';
import { AyahFolderModal } from '../components/AyahFolderModal';
import { NoteModal } from '../components/NoteModal';
import { useNotes } from '../hooks/useNotes';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { ShareCardAyah } from '../lib/shareCard';
import { getSurahBadges, getAyahAnnotations, ANNOTATION_CONFIGS } from '../lib/linkIndex';
import { AnnotationType } from '../types';
import defaultKeywords from '../data/search-keywords.json';

const FILTER_CATEGORIES: Array<{ id: string; label: { en: string; ur: string }; type?: AnnotationType }> = [
  { id: 'all', label: { en: 'All Surahs', ur: 'تمام سورتیں' } },
  { id: 'science', label: { en: 'Science', ur: 'سائنس' }, type: 'science' },
  { id: 'prophet', label: { en: 'Prophets', ur: 'انبیاء' }, type: 'prophet' },
  { id: 'event', label: { en: 'Events', ur: 'واقعات' }, type: 'event' },
  { id: 'dua', label: { en: 'Duas', ur: 'دعائیں' }, type: 'dua' },
  { id: 'sajdah', label: { en: 'Sajdah', ur: 'سجدہ' }, type: 'sajdah' },
  { id: 'law', label: { en: 'Laws', ur: 'احکام' }, type: 'law' },
  { id: 'virtue', label: { en: 'Virtues', ur: 'فضائل' }, type: 'virtue' },
  { id: 'story', label: { en: 'Stories', ur: 'قصص' }, type: 'story' },
];

export const QuranBrowser: React.FC = () => {
  const { surah: routeSurah, ayah: routeAyah } = useParams<{ surah?: string; ayah?: string }>();
  const navigate = useNavigate();

  const [selectedSurahNumber, setSelectedSurahNumber] = useState<number | null>(
    routeSurah ? parseInt(routeSurah, 10) : null
  );
  const [filterQuery, setFilterQuery] = useState('');
  const [activeFilterCategory, setActiveFilterCategory] = useState('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Modals state
  const [badgeGuideOpen, setBadgeGuideOpen] = useState(false);
  const [popoverSurah, setPopoverSurah] = useState<{ number: number; name: string } | null>(null);
  const [shareTarget, setShareTarget] = useState<ShareCardAyah | null>(null);
  const [folderModalAyah, setFolderModalAyah] = useState<{
    surah: number;
    ayah: number;
    surahName: string;
    arabic: string;
    translationEn: string;
    translationUr: string;
  } | null>(null);

  const { arabicFontSize, translationFontSize, showTranslations, showUrdu, showEnglish } = useSettings();
  const { isAyahBookmarked } = useBookmarks();
  const allNotes = useNotes((s) => s.notes);
  const [noteModalAyah, setNoteModalAyah] = useState<{
    surah: number;
    ayah: number;
    surahName: string;
    arabic: string;
  } | null>(null);
  const { lastRead, setLastRead, clearLastRead, isLastRead } = useLastRead();

  const allSurahs = useMemo(() => getSurahs(), []);

  // Sync with URL params
  useEffect(() => {
    if (routeSurah) {
      const num = parseInt(routeSurah, 10);
      if (!isNaN(num) && num >= 1 && num <= 114) {
        setSelectedSurahNumber(num);
      }
    } else {
      setSelectedSurahNumber(null);
    }
  }, [routeSurah]);

  // Scroll to ayah if specified in URL with rock-solid multi-frame positioning
  useEffect(() => {
    if (selectedSurahNumber && routeAyah) {
      let isCancelled = false;

      const scrollToAyah = () => {
        const el = document.getElementById(`ayah-${routeAyah}`);
        if (!el) return false;

        // Position element in center with offset
        el.scrollIntoView({ behavior: 'auto', block: 'center' });

        // Highlight with glowing green ring and light tint
        el.classList.add('ring-4', 'ring-brand-green', 'bg-brand-green/10', 'transition-all', 'duration-300');
        setTimeout(() => {
          if (!isCancelled) {
            el.classList.remove('bg-brand-green/10');
            setTimeout(() => {
              if (!isCancelled) {
                el.classList.remove('ring-4', 'ring-brand-green');
              }
            }, 2500);
          }
        }, 1500);

        return true;
      };

      // Frame 1: Immediate scroll attempt on next animation frame
      const raf = requestAnimationFrame(() => {
        if (!scrollToAyah()) {
          setTimeout(scrollToAyah, 60);
        }
      });

      // Frame 2: Refined scroll after full DOM paint & font layout stabilization
      const timer1 = setTimeout(scrollToAyah, 150);
      const timer2 = setTimeout(scrollToAyah, 400);

      return () => {
        isCancelled = true;
        cancelAnimationFrame(raf);
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [selectedSurahNumber, routeAyah]);

  // Filter surahs in catalog mode
  const filteredSurahs = useMemo(() => {
    let list = allSurahs;

    // Filter by category badge if not 'all'
    if (activeFilterCategory !== 'all') {
      const filterType = FILTER_CATEGORIES.find((c) => c.id === activeFilterCategory)?.type;
      if (filterType) {
        list = list.filter((s) => {
          const badges = getSurahBadges(s.number);
          return badges.some((b) => b.type === filterType);
        });
      }
    }

    const q = filterQuery.toLowerCase().trim();
    if (!q) return list;

    return list.filter(
      (s) =>
        s.number.toString() === q ||
        s.nameEnglish.toLowerCase().includes(q) ||
        s.nameTransliterated.toLowerCase().includes(q) ||
        s.nameArabic.includes(q)
    );
  }, [allSurahs, filterQuery, activeFilterCategory]);

  const currentSurah = selectedSurahNumber ? getSurah(selectedSurahNumber) : null;
  const currentAyat = selectedSurahNumber ? getSurahAyat(selectedSurahNumber) : [];
  const linkedTopicsForCurrentSurah = selectedSurahNumber ? getTopicsForSurah(selectedSurahNumber) : [];
  const linkedGuidesForCurrentSurah = selectedSurahNumber ? getGuidesForSurah(selectedSurahNumber) : [];

  const handleCopyAyah = (surah: number, ayah: number, arabic: string, en: string, ur: string) => {
    const key = `${surah}:${ayah}`;
    let text = `${arabic}\n\n`;
    if (showEnglish && en) text += `"${en}"\n(Sahih International)\n\n`;
    if (showUrdu && ur) text += `"${ur}"\n(فتح محمد جالندھری)\n\n`;
    text += `[Surah ${currentSurah?.nameTransliterated || surah} ${surah}:${ayah}]`;

    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSurahClick = (num: number) => {
    setSelectedSurahNumber(num);
    navigate(`/quran/${num}`);
  };

  const { backTo, backLabel, isContextual } = useReturnNavigation('/quran', 'Back to All 114 Surahs');

  const handleBackToCatalog = () => {
    if (isContextual) {
      navigate(backTo);
      return;
    }
    setSelectedSurahNumber(null);
    navigate('/quran');
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Resume Recitation / Last Read Banner */}
      {lastRead && (
        <div className="max-w-4xl mx-auto p-4 sm:p-5 rounded-2xl border border-brand-green/30 bg-gradient-to-r from-brand-green/10 via-surfaceElevated-light to-surface-light dark:from-brand-green/20 dark:via-surfaceElevated-dark dark:to-surface-dark flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-green text-white flex items-center justify-center shrink-0 shadow-sm">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-green dark:text-emerald-400">
                  Resume Recitation • آخری تلاوت
                </span>
                <span className="text-[10px] text-text-mutedLight dark:text-text-mutedDark">
                  {new Date(lastRead.timestamp).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm font-bold text-text-light dark:text-text-dark">
                Surah {lastRead.surahNameEnglish} ({lastRead.surahNameArabic}) — {lastRead.surah}:{lastRead.ayah}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              onClick={() => clearLastRead()}
              className="p-2 rounded-xl text-text-mutedLight dark:text-text-mutedDark hover:text-rose-500 hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-xs"
              title="Clear Last Read marker"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                if (selectedSurahNumber === lastRead.surah) {
                  const el = document.getElementById(`ayah-${lastRead.ayah}`);
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    el.classList.add('ring-4', 'ring-brand-green', 'bg-brand-green/10', 'transition-all', 'duration-300');
                    setTimeout(() => {
                      el.classList.remove('bg-brand-green/10');
                      setTimeout(() => el.classList.remove('ring-4', 'ring-brand-green'), 2500);
                    }, 1500);
                  }
                } else {
                  navigate(`/quran/${lastRead.surah}/${lastRead.ayah}`);
                }
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green hover:bg-brand-greenHover text-white text-xs font-bold transition-all shadow-sm"
            >
              <span>Continue Reading</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* If viewing a single Surah */}
      {currentSurah ? (
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Top navigation back & Surah jumper */}
          <div className="flex items-center justify-between gap-2 flex-wrap pb-4 border-b border-border-light dark:border-border-dark">
            <button
              onClick={handleBackToCatalog}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{backLabel}</span>
            </button>

            {/* Previous & Next Surah Buttons */}
            <div className="flex items-center gap-1.5">
              <button
                disabled={currentSurah.number <= 1}
                onClick={() => handleSurahClick(currentSurah.number - 1)}
                className="px-2.5 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-semibold disabled:opacity-30 disabled:pointer-events-none hover:text-brand-green transition-all"
              >
                Previous
              </button>
              <span className="text-xs font-mono font-bold px-2">
                {currentSurah.number} / 114
              </span>
              <button
                disabled={currentSurah.number >= 114}
                onClick={() => handleSurahClick(currentSurah.number + 1)}
                className="px-2.5 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-semibold disabled:opacity-30 disabled:pointer-events-none hover:text-brand-green transition-all"
              >
                Next
              </button>
            </div>
          </div>

          {/* Quick Jump Bar */}
          <QuickJump
            onJump={(s, a) => {
              if (s === currentSurah.number) {
                const el = document.getElementById(`ayah-${a}`);
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  el.classList.add('ring-4', 'ring-brand-green', 'bg-brand-green/10', 'transition-all', 'duration-300');
                  setTimeout(() => {
                    el.classList.remove('bg-brand-green/10');
                    setTimeout(() => el.classList.remove('ring-4', 'ring-brand-green'), 2500);
                  }, 1500);
                }
              } else {
                navigate(`/quran/${s}/${a}`);
              }
            }}
          />

          {/* Surah Banner */}
          <div className="p-6 sm:p-8 rounded-3xl border border-brand-green/30 bg-gradient-to-br from-brand-greenLight/30 via-surface-light to-surface-light dark:from-brand-green/10 dark:via-surface-dark dark:to-surface-dark text-center space-y-3 shadow-sm">
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <span className="w-8 h-8 rounded-xl bg-brand-green text-white font-mono font-bold text-xs flex items-center justify-center">
                {currentSurah.number}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400">
                {currentSurah.revelationType} Revelation
              </span>
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-text-light dark:text-text-dark">
                {currentSurah.nameTransliterated} ({currentSurah.nameEnglish})
              </h1>
              <p className="font-arabic text-2xl sm:text-3xl font-bold text-brand-green dark:text-emerald-400" dir="rtl">
                {currentSurah.nameArabic}
              </p>
            </div>

            <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
              Total {currentSurah.totalAyat} Ayat • Verified Tanzil Uthmani Script
            </p>

            {/* Scientific cross reference summary */}
            {linkedTopicsForCurrentSurah.length > 0 && (
              <div className="pt-3 border-t border-brand-green/20 flex flex-wrap items-center justify-center gap-2">
                <span className="text-xs font-semibold text-brand-gold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Linked Scientific Studies:</span>
                </span>
                {linkedTopicsForCurrentSurah.map((top) => (
                  <Link
                    key={top.id}
                    to={`/topics/${top.slug}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-green/10 text-brand-green dark:text-emerald-400 hover:bg-brand-green hover:text-white text-xs font-bold transition-all"
                  >
                    <span>{top.title.en}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                ))}
              </div>
            )}
            {/* Sunnat Guide cross reference summary */}
            {linkedGuidesForCurrentSurah.length > 0 && (
              <div className="pt-2.5 border-t border-brand-green/20 flex flex-wrap items-center justify-center gap-2">
                <span className="text-xs font-semibold text-brand-green dark:text-emerald-400 flex items-center gap-1">
                  <BookOpenCheck className="w-3.5 h-3.5" />
                  <span>Sunnat Guide (Masnoon Tariqa):</span>
                </span>
                {linkedGuidesForCurrentSurah.map((g) => (
                  <Link
                    key={g.slug}
                    to={`/guides/${g.slug}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 hover:bg-brand-green hover:text-white text-xs font-bold transition-all"
                  >
                    <span>{g.titleRomanUr}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Bismillah Header (for all Surahs except Al-Fatiha and At-Tawbah) */}
          {currentSurah.number !== 1 && currentSurah.number !== 9 && (
            <div className="p-6 sm:p-8 rounded-2xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-center space-y-3 shadow-xs">
              <p
                className="font-arabic text-2xl sm:text-3xl text-brand-green dark:text-emerald-400 font-normal leading-loose select-text"
                dir="rtl"
              >
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </p>
              {showTranslations && (
                <div className="space-y-1 text-xs text-text-mutedLight dark:text-text-mutedDark pt-1">
                  {showEnglish && (
                    <p className="italic font-sans">
                      "In the name of Allah, the Entirely Merciful, the Especially Merciful."
                    </p>
                  )}
                  {showUrdu && (
                    <p className="font-urdu pt-0.5 text-sm text-text-mutedLight dark:text-text-mutedDark" dir="rtl">
                      "شروع اللہ کا نام لے کر جو بڑا مہربان نہایت رحم والا ہے"
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Ayah List */}
          <div className="space-y-4">
            {currentAyat.map((ayah) => {
              const linkedTopics = getTopicsForAyah(currentSurah.number, ayah.ayah);
              const linkedGuides = getGuidesForAyah(currentSurah.number, ayah.ayah);
              const annotations = getAyahAnnotations(currentSurah.number, ayah.ayah).filter(
                (a) => a.type !== 'science' && a.type !== 'makki-madani'
              );
              const isSaved = isAyahBookmarked(currentSurah.number, ayah.ayah);
              const key = `${currentSurah.number}:${ayah.ayah}`;

              return (
                <div
                  key={ayah.ayah}
                  id={`ayah-${ayah.ayah}`}
                  className="ayah-card-viewport p-5 sm:p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-4 shadow-sm hover:border-brand-green/40 transition-all"
                >
                  {/* Top Bar with Number, Annotations chips and Actions */}
                  <div className="flex items-center justify-between pb-2 border-b border-border-light dark:border-border-dark flex-wrap gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/10 text-text-light dark:text-text-dark font-mono text-xs font-bold flex items-center justify-center tracking-tight">
                        {currentSurah.number}:{ayah.ayah}
                      </span>

                      {/* Categorical Annotation Chips */}
                      {annotations.map((ann) => {
                        const cfg = ANNOTATION_CONFIGS[ann.type];
                        return (
                          <span
                            key={ann.id}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                              cfg?.badgeClass || 'bg-black/5'
                            }`}
                            title={ann.title.en}
                          >
                            <span>{ann.title.en}</span>
                          </span>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {/* Last Read / Last Seen Button */}
                      <button
                        onClick={() =>
                          setLastRead({
                            surah: currentSurah.number,
                            ayah: ayah.ayah,
                            surahNameEnglish: currentSurah.nameEnglish,
                            surahNameArabic: currentSurah.nameArabic,
                            surahNameTransliterated: currentSurah.nameTransliterated,
                            arabicSnippet: ayah.arabic.slice(0, 50),
                            timestamp: Date.now(),
                          })
                        }
                        className={`p-1.5 rounded-lg border text-xs flex items-center gap-1 transition-all ${
                          isLastRead(currentSurah.number, ayah.ayah)
                            ? 'bg-brand-green text-white border-brand-green font-semibold shadow-xs'
                            : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green hover:border-brand-green'
                        }`}
                        title={
                          isLastRead(currentSurah.number, ayah.ayah)
                            ? 'Current Last Read / آخری تلاوت'
                            : 'Mark as Last Read / یہاں تک تلاوت محفوظ کریں'
                        }
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline text-[11px]">
                          {isLastRead(currentSurah.number, ayah.ayah) ? 'Last Read' : 'Last Seen'}
                        </span>
                      </button>

                      {/* Share Card Button */}
                      <button
                        onClick={() =>
                          setShareTarget({
                            surah: currentSurah.number,
                            ayah: ayah.ayah,
                            arabic: ayah.arabic,
                            translationEn: ayah.translationEn,
                            translationUr: ayah.translationUr,
                            surahNameEnglish: currentSurah.nameEnglish,
                            surahNameArabic: currentSurah.nameArabic,
                          })
                        }
                        className="p-1.5 rounded-lg border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green text-xs flex items-center gap-1 transition-all"
                        title="Share Ayah Image Card"
                      >
                        <Share2 className="w-3.5 h-3.5 text-brand-gold" />
                        <span className="hidden sm:inline text-[11px]">Card</span>
                      </button>

                      {/* Copy Button */}
                      <button
                        onClick={() =>
                          handleCopyAyah(
                            currentSurah.number,
                            ayah.ayah,
                            ayah.arabic,
                            ayah.translationEn,
                            ayah.translationUr
                          )
                        }
                        className={`p-1.5 rounded-lg border text-xs transition-colors ${
                          copiedKey === key
                            ? 'bg-emerald-500 text-white border-emerald-500'
                            : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green'
                        }`}
                        title="Copy Ayah"
                      >
                        {copiedKey === key ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {/* Notes Button with Count */}
                      {(() => {
                        const ayahNoteCount = allNotes.filter(
                          (n) => n.targetType === 'ayah' && n.targetId === `${currentSurah.number}:${ayah.ayah}`
                        ).length;
                        return (
                          <button
                            onClick={() =>
                              setNoteModalAyah({
                                surah: currentSurah.number,
                                ayah: ayah.ayah,
                                surahName: currentSurah.nameEnglish,
                                arabic: ayah.arabic,
                              })
                            }
                            className={`p-1.5 rounded-lg border text-xs inline-flex items-center gap-1 transition-colors ${
                              ayahNoteCount > 0
                                ? 'bg-brand-green/15 text-brand-green dark:text-emerald-400 border-brand-green/40 font-bold'
                                : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400'
                            }`}
                            title="Add or view study notes on this Ayah"
                            aria-label="Ayah notes"
                          >
                            <StickyNote className="w-3.5 h-3.5" />
                            {ayahNoteCount > 0 && (
                              <span className="px-1 rounded-full bg-brand-green text-white text-[10px] font-bold leading-tight">
                                {ayahNoteCount}
                              </span>
                            )}
                          </button>
                        );
                      })()}

                      {/* Bookmark Button (Opens Folder Modal) */}
                      <button
                        onClick={() =>
                          setFolderModalAyah({
                            surah: currentSurah.number,
                            ayah: ayah.ayah,
                            surahName: currentSurah.nameEnglish,
                            arabic: ayah.arabic,
                            translationEn: ayah.translationEn,
                            translationUr: ayah.translationUr,
                          })
                        }
                        className={`p-1.5 rounded-lg border text-xs transition-colors ${
                          isSaved
                            ? 'bg-brand-gold text-white border-brand-gold'
                            : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-gold'
                        }`}
                        title="Bookmark Ayah to Folder"
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Quranic Arabic Text Box with crystal clear font and end marker */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-surfaceElevated-light/80 dark:bg-surfaceElevated-dark/80 border border-border-light dark:border-border-dark shadow-xs">
                    <div
                      className="font-arabic text-text-light dark:text-text-dark text-center leading-[2.6] px-2 select-text"
                      style={{ fontSize: `${arabicFontSize}px` }}
                      dir="rtl"
                    >
                      {formatAyahWithEndMarker(ayah.arabic, ayah.ayah)}
                    </div>
                  </div>

                  {/* Translations */}
                  {showTranslations && (
                    <div className="space-y-3 pt-2 border-t border-border-light dark:border-border-dark text-xs sm:text-sm">
                      {showEnglish && ayah.translationEn && (
                        <p
                          className="text-text-light dark:text-text-dark italic font-sans leading-relaxed"
                          style={{ fontSize: `${translationFontSize}px` }}
                        >
                          "{ayah.translationEn}"
                        </p>
                      )}

                      {showUrdu && ayah.translationUr && (
                        <p
                          className="font-urdu text-brand-green dark:text-emerald-400 font-medium"
                          style={{ fontSize: `${translationFontSize + 2}px` }}
                          dir="rtl"
                        >
                          "{ayah.translationUr}"
                        </p>
                      )}
                    </div>
                  )}

                  {/* Linked Scientific Topics Banner */}
                  {linkedTopics.length > 0 && (
                    <div className="mt-3 p-3 rounded-xl bg-brand-goldLight/70 dark:bg-brand-gold/15 border border-brand-gold/30 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-200">
                        <Sparkles className="w-4 h-4 text-brand-gold shrink-0" />
                        <span>Scientific Study Linked to this Ayah:</span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {linkedTopics.map((top) => (
                          <Link
                            key={top.id}
                            to={`/topics/${top.slug}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-green text-white text-xs font-semibold hover:bg-brand-greenHover transition-all shadow-sm"
                          >
                            <span>{top.title.en}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                  {/* Linked Sunnat Guides Banner */}
                  {linkedGuides.length > 0 && (
                    <div className="mt-2.5 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                        <BookOpenCheck className="w-4 h-4 text-brand-green dark:text-emerald-400 shrink-0" />
                        <span>Sunnat Guide Linked to this Ayah:</span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {linkedGuides.map((g) => (
                          <Link
                            key={g.slug}
                            to={`/guides/${g.slug}#step-${g.stepOrder}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-green text-white text-xs font-semibold hover:bg-brand-greenHover transition-all shadow-sm"
                          >
                            <span>{g.titleRomanUr}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* 114 Surahs Directory View */
        <div className="space-y-6">
          {/* Full-Width Hero Banner */}
          <PageHeroBanner
            imageSrc="/images/banners/quran-banner.png"
            title="Quranic Surah Explorer"
            urduTitle="القرآن الکریم — 114 سورتیں اور آیات"
            subtitle="Browse all 114 Surahs offline with verified Uthmani script and badges for Prophets, Events, Duas, Sajdah, Laws, and Science."
            badge={
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-400/30">
                <Sparkles className="w-3 h-3" />
                <span>114 Surahs • 6,236 Ayat</span>
              </span>
            }
          >
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setBadgeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/20 bg-black/40 backdrop-blur-md text-xs font-semibold text-white hover:bg-black/60 transition-all"
              >
                <Info className="w-3.5 h-3.5 text-brand-gold" />
                <span>Badge Guide</span>
              </button>

              <Link
                to="/explore"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-green text-white text-xs font-semibold hover:bg-brand-greenHover transition-all shadow-xs"
              >
                <Filter className="w-3.5 h-3.5" />
                <span>Explore Index</span>
              </Link>
            </div>
          </PageHeroBanner>

          {/* Top Quick Jump */}
          <div className="space-y-4 pb-4 border-b border-border-light dark:border-border-dark">

            {/* Quick Jump Input */}
            <QuickJump onJump={(s, a) => navigate(`/quran/${s}/${a}`)} />

            {/* Full Quran Search Bar */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-mutedLight dark:text-text-mutedDark pointer-events-none" />
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && filterQuery.trim()) {
                    navigate(`/quran/search/${encodeURIComponent(filterQuery.trim())}`);
                  }
                }}
                placeholder="Search across all 114 Surahs or press Enter to search full Quran text..."
                className="w-full pl-10 pr-24 py-2.5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs sm:text-sm text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-brand-green"
              />
              {filterQuery.trim() && (
                <button
                  onClick={() => navigate(`/quran/search/${encodeURIComponent(filterQuery.trim())}`)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 rounded-xl bg-brand-green text-white text-xs font-semibold hover:bg-brand-greenHover transition-all"
                >
                  Search Text
                </button>
              )}
            </div>

            {/* Popular keyword suggestions */}
            <div className="flex items-center gap-1.5 flex-wrap text-xs">
              <span className="text-text-mutedLight dark:text-text-mutedDark text-[11px] font-semibold">
                Keywords:
              </span>
              {defaultKeywords.map((kw) => (
                <button
                  key={kw.id}
                  onClick={() => navigate(`/quran/search/${encodeURIComponent(kw.query)}`)}
                  className="px-2 py-0.5 rounded-lg bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark text-[11px] text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green hover:border-brand-green transition-all"
                >
                  {kw.label.en}
                </button>
              ))}
            </div>

            {/* Category Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 no-scrollbar">
              {FILTER_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilterCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    activeFilterCategory === cat.id
                      ? 'bg-brand-green text-white shadow-xs'
                      : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green'
                  }`}
                >
                  <span>{cat.label.en}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Surahs Grid with Multi-Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            {filteredSurahs.map((surah) => {
              const badgeGroups = getSurahBadges(surah.number);
              const maxVisibleBadges = 3;
              const visibleBadges = badgeGroups.slice(0, maxVisibleBadges);
              const extraBadgesCount = badgeGroups.length - maxVisibleBadges;

              return (
                <div
                  key={surah.number}
                  className="p-4 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green/60 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between group"
                >
                  <div
                    onClick={() => handleSurahClick(surah.number)}
                    className="cursor-pointer flex items-start justify-between gap-2"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 font-mono font-bold text-xs flex items-center justify-center shrink-0 group-hover:bg-brand-green group-hover:text-white transition-colors">
                        {surah.number}
                      </span>

                      <div>
                        <h3 className="text-sm font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors">
                          {surah.nameTransliterated}
                        </h3>
                        <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                          {surah.nameEnglish} • {surah.totalAyat} ayat
                        </p>
                      </div>
                    </div>

                    <div className="text-right flex flex-col items-end">
                      <span className="font-arabic text-lg font-bold text-text-light dark:text-text-dark" dir="rtl">
                        {surah.nameArabic}
                      </span>
                      <span className="text-[10px] text-text-mutedLight dark:text-text-mutedDark mt-0.5">
                        {surah.revelationType}
                      </span>
                    </div>
                  </div>

                  {/* Badges Bar (Categorical Annotations) */}
                  {badgeGroups.length > 0 && (
                    <div className="pt-3 mt-3 border-t border-border-light dark:border-border-dark flex items-center gap-1.5 flex-wrap">
                      {visibleBadges.map(({ type, count }) => {
                        const cfg = ANNOTATION_CONFIGS[type];
                        if (!cfg) return null;
                        return (
                          <button
                            key={type}
                            onClick={(e) => {
                              e.stopPropagation();
                              setPopoverSurah({ number: surah.number, name: surah.nameTransliterated });
                            }}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border transition-transform hover:scale-105 ${cfg.badgeClass}`}
                          >
                            <span>{cfg.label.en}</span>
                            <span className="opacity-70 font-mono">({count})</span>
                          </button>
                        );
                      })}

                      {extraBadgesCount > 0 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setPopoverSurah({ number: surah.number, name: surah.nameTransliterated });
                          }}
                          className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-black/5 dark:bg-white/10 text-text-mutedLight dark:text-text-mutedDark border border-border-light dark:border-border-dark hover:border-brand-green transition-all"
                        >
                          +{extraBadgesCount}
                        </button>
                      )}
                    </div>
                  )}
                  {getGuidesForSurah(surah.number).length > 0 && (
                    <div className="mt-2 pt-2 border-t border-border-light/60 dark:border-border-dark/60 flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                        <BookOpenCheck className="w-3 h-3" />
                        <span>
                          {getGuidesForSurah(surah.number).length} Sunnat Guide
                          {getGuidesForSurah(surah.number).length > 1 ? 's' : ''}
                        </span>
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quranic Scripture Verification Strip with Spot Art */}
          <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/characters/open-quran-glow.png"
                alt="The Noble Quran"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover shrink-0 border border-brand-green/20"
              />
              <div>
                <h3 className="text-sm font-bold text-text-light dark:text-text-dark">
                  Verified Tanzil.net Uthmani Text
                </h3>
                <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                  100% offline-first script with Urdu &amp; English translations, cross-referenced badges, and instant verse jump.
                </p>
              </div>
            </div>
            <Link
              to="/explore"
              className="text-xs font-bold px-3.5 py-2 rounded-xl bg-brand-green/10 text-brand-green dark:text-emerald-400 hover:bg-brand-green hover:text-white transition-all shrink-0"
            >
              Explore Thematic Index
            </Link>
          </div>
        </div>
      )}

      {/* Badge Guide Modal */}
      <BadgeGuideModal isOpen={badgeGuideOpen} onClose={() => setBadgeGuideOpen(false)} />

      {/* Popover Listing Surah Badges */}
      {popoverSurah && (
        <SurahBadgesPopover
          isOpen={!!popoverSurah}
          onClose={() => setPopoverSurah(null)}
          surahNumber={popoverSurah.number}
          surahName={popoverSurah.name}
          badgeGroups={getSurahBadges(popoverSurah.number)}
          onSelectAyah={(a) => {
            navigate(`/quran/${popoverSurah.number}/${a}`);
          }}
        />
      )}

      {/* Share Image Card Modal */}
      {shareTarget && (
        <ShareCardModal
          isOpen={!!shareTarget}
          onClose={() => setShareTarget(null)}
          ayah={shareTarget}
        />
      )}

      {/* Ayah Bookmark Folder Modal */}
      {folderModalAyah && (
        <AyahFolderModal
          isOpen={!!folderModalAyah}
          onClose={() => setFolderModalAyah(null)}
          ayah={folderModalAyah}
        />
      )}

      {/* Ayah Study Notes Modal */}
      {noteModalAyah && (
        <NoteModal
          isOpen={!!noteModalAyah}
          onClose={() => setNoteModalAyah(null)}
          targetType="ayah"
          targetId={`${noteModalAyah.surah}:${noteModalAyah.ayah}`}
          targetTitle={`Surah ${noteModalAyah.surahName} (${noteModalAyah.surah}:${noteModalAyah.ayah})`}
          targetSubtitle={noteModalAyah.arabic}
          targetRoute={`/quran/${noteModalAyah.surah}?ayah=${noteModalAyah.ayah}`}
        />
      )}
    </div>
  );
};
