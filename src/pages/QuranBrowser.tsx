import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ChevronLeft,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  Bookmark,
} from 'lucide-react';
import { getSurahs, getSurah, getSurahAyat, getTopicsForSurah, getTopicsForAyah } from '../lib/dataLoader';
import { useSettings } from '../hooks/useSettings';
import { useBookmarks } from '../hooks/useBookmarks';
import { formatAyahWithEndMarker } from '../lib/arabicUtils';

export const QuranBrowser: React.FC = () => {
  const [selectedSurahNumber, setSelectedSurahNumber] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const { arabicFontSize, translationFontSize, showTranslations, showUrdu, showEnglish } = useSettings();
  const { isAyahBookmarked, toggleAyahBookmark } = useBookmarks();

  const allSurahs = useMemo(() => getSurahs(), []);

  // Filter surahs in catalog mode
  const filteredSurahs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return allSurahs;
    return allSurahs.filter(
      (s) =>
        s.number.toString() === q ||
        s.nameEnglish.toLowerCase().includes(q) ||
        s.nameTransliterated.toLowerCase().includes(q) ||
        s.nameArabic.includes(q)
    );
  }, [allSurahs, searchQuery]);

  // When a surah is selected, load its data
  const currentSurah = selectedSurahNumber ? getSurah(selectedSurahNumber) : null;
  const currentAyat = selectedSurahNumber ? getSurahAyat(selectedSurahNumber) : [];
  const linkedTopicsForCurrentSurah = selectedSurahNumber ? getTopicsForSurah(selectedSurahNumber) : [];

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

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* If viewing a single Surah */}
      {currentSurah ? (
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Top navigation back & Surah jumper */}
          <div className="flex items-center justify-between gap-2 flex-wrap pb-4 border-b border-border-light dark:border-border-dark">
            <button
              onClick={() => setSelectedSurahNumber(null)}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to All 114 Surahs</span>
            </button>

            {/* Previous & Next Surah Buttons */}
            <div className="flex items-center gap-1.5">
              <button
                disabled={currentSurah.number <= 1}
                onClick={() => setSelectedSurahNumber(currentSurah.number - 1)}
                className="px-2.5 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-semibold disabled:opacity-30 disabled:pointer-events-none hover:text-brand-green transition-all"
              >
                Previous
              </button>
              <span className="text-xs font-mono font-bold px-2">
                {currentSurah.number} / 114
              </span>
              <button
                disabled={currentSurah.number >= 114}
                onClick={() => setSelectedSurahNumber(currentSurah.number + 1)}
                className="px-2.5 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-semibold disabled:opacity-30 disabled:pointer-events-none hover:text-brand-green transition-all"
              >
                Next
              </button>
            </div>
          </div>

          {/* Surah Banner */}
          <div className="p-6 sm:p-8 rounded-3xl border border-brand-green/30 bg-gradient-to-br from-brand-greenLight/30 via-surface-light to-surface-light dark:from-brand-green/10 dark:via-surface-dark dark:to-surface-dark text-center space-y-3 shadow-sm">
            <div className="flex items-center justify-center gap-2">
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
                سُورَةُ {currentSurah.nameArabic}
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
          </div>

          {/* Ayah List */}
          <div className="space-y-4">
            {currentAyat.map((ayah) => {
              const linkedTopics = getTopicsForAyah(currentSurah.number, ayah.ayah);
              const isSaved = isAyahBookmarked(currentSurah.number, ayah.ayah);
              const key = `${currentSurah.number}:${ayah.ayah}`;

              return (
                <div
                  key={ayah.ayah}
                  id={`ayah-${ayah.ayah}`}
                  className="p-5 sm:p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-4 shadow-sm hover:border-brand-green/40 transition-all"
                >
                  {/* Top Bar with Number and Actions */}
                  <div className="flex items-center justify-between pb-2 border-b border-border-light dark:border-border-dark">
                    <span className="w-7 h-7 rounded-lg bg-black/5 dark:bg-white/10 text-text-light dark:text-text-dark font-mono text-xs font-bold flex items-center justify-center">
                      {ayah.ayah}
                    </span>

                    <div className="flex items-center gap-1.5">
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
                        {copiedKey === key ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>

                      <button
                        onClick={() =>
                          toggleAyahBookmark({
                            id: key,
                            surah: currentSurah.number,
                            ayah: ayah.ayah,
                            surahName: currentSurah.nameEnglish,
                            arabic: ayah.arabic,
                            translationEn: ayah.translationEn,
                            translationUr: ayah.translationUr,
                            savedAt: Date.now(),
                          })
                        }
                        className={`p-1.5 rounded-lg border text-xs transition-colors ${
                          isSaved
                            ? 'bg-brand-gold text-white border-brand-gold'
                            : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-gold'
                        }`}
                        title="Bookmark Ayah"
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Arabic Text in dedicated minimal box */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-surfaceElevated-light/80 dark:bg-surfaceElevated-dark/80 border border-border-light dark:border-border-dark shadow-xs">
                    <div
                      className="font-arabic text-text-light dark:text-text-dark text-center leading-loose px-2 select-text"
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
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* 114 Surahs Directory View */
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border-light dark:border-border-dark">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
                Quranic Surah Explorer
              </h1>
              <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark mt-1">
                Browse all 114 Surahs offline, with cross-references to scientific topics and verified translations.
              </p>
            </div>

            {/* Quick Filter Search */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-mutedLight dark:text-text-mutedDark pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search surah by name or number..."
                className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs sm:text-sm text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-brand-green"
              />
            </div>
          </div>

          {/* Surahs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            {filteredSurahs.map((surah) => {
              const linkedTopics = getTopicsForSurah(surah.number);
              const hasLinkedTopics = linkedTopics.length > 0;

              return (
                <div
                  key={surah.number}
                  onClick={() => setSelectedSurahNumber(surah.number)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                    hasLinkedTopics
                      ? 'border-brand-green/40 bg-surface-light dark:bg-surface-dark hover:border-brand-green shadow-sm hover:shadow'
                      : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-text-mutedLight/50'
                  }`}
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

                    {hasLinkedTopics && (
                      <span className="text-[10px] font-bold text-brand-gold bg-brand-gold/15 px-2 py-0.5 rounded-full mt-1 flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5" />
                        <span>{linkedTopics.length} {linkedTopics.length === 1 ? 'Study' : 'Studies'}</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
