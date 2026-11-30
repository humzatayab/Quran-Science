import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ChevronLeft,
  BookOpen,
  Copy,
  Check,
  Bookmark,
  Share2,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { searchQuran, SearchAyahResult } from '../lib/quranSearch';
import { formatAyahWithEndMarker } from '../lib/arabicUtils';
import { useSettings } from '../hooks/useSettings';
import { useBookmarks } from '../hooks/useBookmarks';
import { ShareCardModal } from '../components/ShareCardModal';
import { AyahFolderModal } from '../components/AyahFolderModal';
import { ShareCardAyah } from '../lib/shareCard';
import { ANNOTATION_CONFIGS } from '../lib/linkIndex';
import defaultKeywords from '../data/search-keywords.json';

export const QuranSearchResults: React.FC = () => {
  const { query: urlQuery } = useParams<{ query: string }>();
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState(urlQuery ? decodeURIComponent(urlQuery) : '');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [shareTarget, setShareTarget] = useState<ShareCardAyah | null>(null);
  const [folderModalAyah, setFolderModalAyah] = useState<{
    surah: number;
    ayah: number;
    surahName: string;
    arabic: string;
    translationEn: string;
    translationUr: string;
  } | null>(null);

  const { arabicFontSize, translationFontSize, showTranslations, showUrdu, showEnglish } =
    useSettings();
  const { isAyahBookmarked } = useBookmarks();

  const currentQuery = urlQuery ? decodeURIComponent(urlQuery) : '';

  // Execute Quran search
  const results = useMemo(() => {
    return searchQuran(currentQuery, 80);
  }, [currentQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/quran/search/${encodeURIComponent(searchInput.trim())}`);
    }
  };

  const handleCopyAyah = (ayah: SearchAyahResult) => {
    const key = `${ayah.surah}:${ayah.ayah}`;
    let text = `${ayah.arabic}\n\n`;
    if (showEnglish && ayah.translationEn) {
      text += `"${ayah.translationEn}"\n(Sahih International)\n\n`;
    }
    if (showUrdu && ayah.translationUr) {
      text += `"${ayah.translationUr}"\n(فتح محمد جالندھری)\n\n`;
    }
    text += `[Surah ${ayah.surahMeta.nameTransliterated} ${ayah.surah}:${ayah.ayah}]`;

    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Top Header & Search Bar */}
      <div className="space-y-4 pb-4 border-b border-border-light dark:border-border-dark">
        <Link
          to="/quran"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Quran Explorer</span>
        </Link>

        <form onSubmit={handleSearchSubmit} className="relative max-w-2xl">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-mutedLight dark:text-text-mutedDark pointer-events-none" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search Quran (Arabic, English, Urdu, Surahs, Duas, Prophets)..."
            className="w-full pl-10 pr-24 py-2.5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs sm:text-sm text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-brand-green"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 rounded-xl bg-brand-green text-white text-xs font-semibold hover:bg-brand-greenHover transition-all"
          >
            Search
          </button>
        </form>

        {/* Popular keywords */}
        <div className="flex items-center gap-1.5 flex-wrap text-xs">
          <span className="text-text-mutedLight dark:text-text-mutedDark text-[11px] font-semibold">
            Suggested:
          </span>
          {defaultKeywords.slice(0, 6).map((kw) => (
            <button
              key={kw.id}
              onClick={() => {
                setSearchInput(kw.query);
                navigate(`/quran/search/${encodeURIComponent(kw.query)}`);
              }}
              className="px-2.5 py-1 rounded-lg bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark text-text-light dark:text-text-dark text-[11px] hover:border-brand-green transition-all"
            >
              {kw.label.en}
            </button>
          ))}
        </div>
      </div>

      {/* Query Stats Banner */}
      <div className="flex items-center justify-between gap-2 flex-wrap text-xs text-text-mutedLight dark:text-text-mutedDark">
        <p>
          Results for <strong className="text-text-light dark:text-text-dark">"{currentQuery}"</strong>:{' '}
          <span className="font-semibold text-brand-green dark:text-emerald-400">
            {results.totalMatches} matches found
          </span>
        </p>
      </div>

      {/* Quick Jump Suggestion (if input matches a scripture reference) */}
      {results.quickJump && (
        <div className="p-4 rounded-2xl bg-brand-green/10 dark:bg-brand-green/20 border border-brand-green/30 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-gold shrink-0" />
            <div>
              <p className="text-xs sm:text-sm font-bold text-text-light dark:text-text-dark">
                Direct Verse Reference: Surah {results.quickJump.surahMeta.nameTransliterated} (
                {results.quickJump.surah}:{results.quickJump.ayahStart})
              </p>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                {results.quickJump.surahMeta.nameEnglish} • {results.quickJump.surahMeta.nameArabic}
              </p>
            </div>
          </div>
          <Link
            to={results.quickJump.deepLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-green text-white text-xs font-semibold hover:bg-brand-greenHover transition-all shrink-0"
          >
            <span>Jump to Ayah</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Matching Surahs */}
      {results.matchingSurahs.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-text-light dark:text-text-dark uppercase tracking-wider">
            Matching Surahs ({results.matchingSurahs.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {results.matchingSurahs.map((surah) => (
              <Link
                key={surah.number}
                to={`/quran/${surah.number}`}
                className="p-3.5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-brand-green/10 text-brand-green font-mono font-bold text-xs flex items-center justify-center">
                    {surah.number}
                  </span>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-text-light dark:text-text-dark group-hover:text-brand-green transition-colors">
                      {surah.nameTransliterated}
                    </h3>
                    <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark">
                      {surah.nameEnglish} • {surah.totalAyat} ayat
                    </p>
                  </div>
                </div>
                <span className="font-arabic text-base font-bold text-brand-green" dir="rtl">
                  {surah.nameArabic}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Matching Annotations (Prophets, Events, Duas, Stories, Virtues) */}
      {results.matchingAnnotations.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-text-light dark:text-text-dark uppercase tracking-wider">
            Matching Topics &amp; Annotations ({results.matchingAnnotations.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {results.matchingAnnotations.map((ann) => {
              const config = ANNOTATION_CONFIGS[ann.type];
              return (
                <Link
                  key={ann.id}
                  to={`/quran/${ann.surah}/${ann.ayahStart}`}
                  className="p-3.5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green transition-all space-y-1.5 group"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${config?.badgeClass || 'bg-black/5'}`}
                    >
                      {config?.label.en || ann.type}
                    </span>
                    <span className="font-mono text-xs font-semibold text-text-mutedLight dark:text-text-mutedDark">
                      Surah {ann.surah}:{ann.ayahStart}
                      {ann.ayahEnd && ann.ayahEnd !== ann.ayahStart ? `-${ann.ayahEnd}` : ''}
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-text-light dark:text-text-dark group-hover:text-brand-green transition-colors">
                    {ann.title.en}
                  </h4>
                  {ann.summary?.en && (
                    <p className="text-xs text-text-mutedLight dark:text-text-mutedDark line-clamp-2">
                      {ann.summary.en}
                    </p>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Matching Ayat */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-text-light dark:text-text-dark uppercase tracking-wider">
          Matching Quranic Ayat ({results.matchingAyat.length})
        </h2>

        {results.matchingAyat.length === 0 ? (
          <div className="p-8 text-center rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-2">
            <BookOpen className="w-8 h-8 text-text-mutedLight mx-auto opacity-50" />
            <p className="text-sm font-semibold text-text-light dark:text-text-dark">
              No matching verses found for "{currentQuery}"
            </p>
            <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
              Try searching for related keywords like "patience", "mercy", "water", "heavens", or a
              specific surah name.
            </p>
          </div>
        ) : (
          results.matchingAyat.map((ayah) => {
            const key = `${ayah.surah}:${ayah.ayah}`;
            const isSaved = isAyahBookmarked(ayah.surah, ayah.ayah);
            const formattedArabic = formatAyahWithEndMarker(ayah.arabic, ayah.ayah);

            return (
              <div
                key={key}
                className="p-5 sm:p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-4 shadow-sm hover:border-brand-green/40 transition-all"
              >
                {/* Header bar */}
                <div className="flex items-center justify-between pb-2 border-b border-border-light dark:border-border-dark flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/quran/${ayah.surah}/${ayah.ayah}`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-green/10 text-brand-green dark:text-emerald-400 font-mono text-xs font-bold hover:bg-brand-green hover:text-white transition-all"
                    >
                      <span>
                        Surah {ayah.surah}:{ayah.ayah}
                      </span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                    <span className="text-xs font-medium text-text-mutedLight dark:text-text-mutedDark">
                      {ayah.surahMeta.nameTransliterated} ({ayah.surahMeta.nameEnglish})
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() =>
                        setShareTarget({
                          surah: ayah.surah,
                          ayah: ayah.ayah,
                          arabic: ayah.arabic,
                          translationEn: ayah.translationEn,
                          translationUr: ayah.translationUr,
                          surahNameEnglish: ayah.surahMeta.nameEnglish,
                          surahNameArabic: ayah.surahMeta.nameArabic,
                        })
                      }
                      className="p-1.5 rounded-lg border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green text-xs flex items-center gap-1 transition-all"
                      title="Share Ayah Image Card"
                    >
                      <Share2 className="w-3.5 h-3.5 text-brand-gold" />
                      <span className="hidden sm:inline text-[11px]">Card</span>
                    </button>

                    <button
                      onClick={() => handleCopyAyah(ayah)}
                      className={`p-1.5 rounded-lg border text-xs transition-colors ${
                        copiedKey === key
                          ? 'bg-emerald-500 text-white border-emerald-500'
                          : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green'
                      }`}
                      title="Copy verse"
                    >
                      {copiedKey === key ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <button
                      onClick={() =>
                        setFolderModalAyah({
                          surah: ayah.surah,
                          ayah: ayah.ayah,
                          surahName: ayah.surahMeta.nameEnglish,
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
                      title={isSaved ? 'Bookmark Saved' : 'Bookmark verse'}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Quranic Arabic Box */}
                <div className="p-4 sm:p-5 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark shadow-xs">
                  <div
                    className="font-arabic text-text-light dark:text-text-dark text-center leading-[2.6] px-2 select-text"
                    style={{ fontSize: `${arabicFontSize}px` }}
                    dir="rtl"
                  >
                    {formattedArabic}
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
              </div>
            );
          })
        )}
      </div>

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
    </div>
  );
};
