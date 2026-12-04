import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams, useLocation } from 'react-router-dom';
import {
  Search as SearchIcon,
  X,
  ChevronRight,
  Sparkles,
  BookOpen,
  Copy,
  Check,
  Bookmark,
  Share2,
  ExternalLink,
  Compass,
  ArrowRight,
  CheckCircle2,
  Layers,
  Globe2,
  HeartHandshake,
} from 'lucide-react';
import { searchQuran, SearchAyahResult } from '../lib/quranSearch';
import { searchOffline, searchGuides } from '../lib/searchIndex';
import { getTopicsForAyah, getAllDuas } from '../lib/dataLoader';
import { formatAyahWithEndMarker } from '../lib/arabicUtils';
import { useSettings } from '../hooks/useSettings';
import { useBookmarks } from '../hooks/useBookmarks';
import { ShareCardModal } from '../components/ShareCardModal';
import { AyahFolderModal } from '../components/AyahFolderModal';
import { ShareCardAyah } from '../lib/shareCard';
import { ANNOTATION_CONFIGS } from '../lib/linkIndex';
import { buildReturnState } from '../lib/useReturnNavigation';

type SearchTab = 'all' | 'quran' | 'science' | 'duas' | 'surahs';

const HARAKAT_OPT = '[\\u064B-\\u065F\\u0670\\u06D6-\\u06ED]*';

function buildHighlightRegex(rawQuery: string): RegExp | null {
  const clean = rawQuery.trim();
  if (clean.length < 2) return null;

  const tokens = clean
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2)
    .slice(0, 6);

  if (tokens.length === 0) return null;

  const patterns = tokens.map((token) => {
    let out = '';
    for (const ch of token) {
      if (/[أإآٱا]/.test(ch)) {
        out += `[أإآٱا]${HARAKAT_OPT}`;
      } else if (/[يیى]/.test(ch)) {
        out += `[يیى]${HARAKAT_OPT}`;
      } else if (/[كک]/.test(ch)) {
        out += `[كک]${HARAKAT_OPT}`;
      } else if (/[هہةۀ]/.test(ch)) {
        out += `[هہةۀ]${HARAKAT_OPT}`;
      } else if (/[\u0600-\u06FF]/.test(ch)) {
        if (/[\u064B-\u065F\u0670\u06D6-\u06ED]/.test(ch)) continue;
        out += `${ch}${HARAKAT_OPT}`;
      } else {
        out += ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      }
    }
    return out;
  }).filter(Boolean);

  if (patterns.length === 0) return null;
  try {
    return new RegExp(`(${patterns.join('|')})`, 'gi');
  } catch {
    return null;
  }
}

const HighlightText: React.FC<{ text: string; query: string }> = ({ text, query }) => {
  const regex = useMemo(() => buildHighlightRegex(query), [query]);
  if (!regex || !text) return <>{text}</>;

  const parts = text.split(regex);
  if (parts.length === 1) return <>{text}</>;

  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark
            key={i}
            className="bg-amber-300/45 dark:bg-amber-400/25 text-amber-950 dark:text-amber-200 px-0.5 rounded font-semibold ring-1 ring-amber-400/40"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
};

export const Search: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const returnState = buildReturnState(location, 'Back to Search Results');

  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<SearchTab>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [shareTarget, setShareTarget] = useState<ShareCardAyah | null>(null);
  const [folderModalAyah, setFolderModalAyah] = useState<{
    surah: number;
    ayah: number;
    arabic: string;
    translationEn: string;
    translationUr: string;
    surahName: string;
  } | null>(null);

  const { showUrdu, showEnglish, translationFontSize, arabicFontSize } = useSettings();
  const { isAyahBookmarked, isDuaBookmarked, toggleDuaBookmark } = useBookmarks();

  // Sync state if URL query changes
  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null && q !== query) {
      setQuery(q);
    }
  }, [searchParams]);

  // Update URL search param on change (debounced feel)
  const handleQueryChange = (val: string) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const handleClear = () => {
    setQuery('');
    setSearchParams({}, { replace: true });
  };

  // 1. Quran Full-Text Search (6,236 Ayat across Arabic, Urdu, English + 114 Surahs + Annotations + Quick Jump)
  const quranResults = useMemo(() => {
    if (!query.trim()) return null;
    return searchQuran(query.trim(), 80);
  }, [query]);

  // 2. Science Studies Search (28 empirical research topics, discoveries, and scientists)
  const scienceResults = useMemo(() => {
    if (!query.trim()) return [];
    return searchOffline(query.trim(), 'topic');
  }, [query]);

  // 2.5 Sunnat Guides Search
  const guideResults = useMemo(() => {
    if (!query.trim()) return [];
    return searchGuides(query.trim());
  }, [query]);

  // 3. Islamic Duas Search (20 verified Masnoon & Quranic supplications)
  const allDuas = useMemo(() => getAllDuas(), []);
  const duaResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allDuas.filter((d) => {
      return (
        d.title.en.toLowerCase().includes(q) ||
        d.title.ur.includes(q) ||
        d.title.romanUr.toLowerCase().includes(q) ||
        d.arabic.includes(q) ||
        d.translation.en.toLowerCase().includes(q) ||
        d.translation.ur.includes(q) ||
        d.translation.romanUr.toLowerCase().includes(q) ||
        d.transliteration.toLowerCase().includes(q) ||
        d.source.reference.toLowerCase().includes(q)
      );
    });
  }, [allDuas, query]);

  // Aggregate match counters
  const totalQuranAyat = quranResults?.matchingAyat.length || 0;
  const totalSurahs = quranResults?.matchingSurahs.length || 0;
  const totalAnnotations = quranResults?.matchingAnnotations.length || 0;
  const totalScienceTopics = scienceResults.length;
  const totalGuides = guideResults.length;
  const totalDuas = duaResults.length;
  const quickJump = quranResults?.quickJump;

  const totalAllMatches =
    (quickJump ? 1 : 0) +
    totalQuranAyat +
    totalSurahs +
    totalAnnotations +
    totalScienceTopics +
    totalGuides +
    totalDuas;

  // Clipboard copy handler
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

  // Bookmark toggle handler
  const handleToggleBookmark = (ayah: SearchAyahResult) => {
    setFolderModalAyah({
      surah: ayah.surah,
      ayah: ayah.ayah,
      arabic: ayah.arabic,
      translationEn: ayah.translationEn,
      translationUr: ayah.translationUr,
      surahName: `${ayah.surahMeta.nameTransliterated} (${ayah.surahMeta.nameArabic})`,
    });
  };

  // Curated suggestions categorized
  const suggestionSections = [
    {
      title: 'Popular Quranic Verses',
      titleUr: 'معروف قرآنی آیات',
      items: [
        { label: 'آیت الکرسی (2:255)', q: '2:255' },
        { label: 'سورۃ یٰسٓ (36:1)', q: '36:1' },
        { label: 'سورۃ الکہف (18:10)', q: '18:10' },
        { label: 'سورۃ الملک (67:1)', q: '67:1' },
        { label: 'سورۃ الفاتحہ (1:1)', q: '1:1' },
      ],
    },
    {
      title: 'Quran & Scientific Studies',
      titleUr: 'قرآن اور جدید سائنسی شواہد',
      items: [
        { label: 'Expanding Universe (51:47)', q: '51:47' },
        { label: 'Human Embryology (23:14)', q: '23:14' },
        { label: 'Aquatic Origin of Life (21:30)', q: '21:30' },
        { label: 'Mountains as Pegs (78:6)', q: '78:6' },
        { label: 'Iron from Space (57:25)', q: '57:25' },
        { label: 'Honeybee Navigation (16:68)', q: '16:68' },
        { label: 'Internal Ocean Waves (24:40)', q: '24:40' },
      ],
    },
    {
      title: 'Thematic & Spiritual Keywords',
      titleUr: 'موضوعاتی و روحانی کلمات',
      items: [
        { label: 'صبر و استقامت', q: 'صبر' },
        { label: 'دعائے یونس (لا إله إلا أنت)', q: 'لا اله الا انت' },
        { label: 'رحمت و مغفرت', q: 'رحمت' },
        { label: 'حضرت موسیٰؑ', q: 'موسیٰ' },
        { label: 'نور السموات والأرض', q: 'نور' },
        { label: 'Patience & Gratitude', q: 'patience' },
        { label: 'Repentance (توبہ)', q: 'توبہ' },
      ],
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Search Header Banner */}
      <div className="text-center max-w-2xl mx-auto space-y-2.5 pt-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 text-xs font-semibold tracking-wide border border-brand-green/20">
          <Globe2 className="w-3.5 h-3.5" />
          <span>Universal Scripture &amp; Science Search Engine</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
          Website-Wide Universal Search
        </h1>

        <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark">
          Search across the complete Quran (6,236 Ayat in Arabic, Urdu &amp; English), all 114 Surahs, authentic Islamic Duas, and scientific research topics.
        </p>
      </div>

      {/* Advanced High-Tech Search Bar */}
      <div className="space-y-3">
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-green via-emerald-400 to-brand-gold rounded-3xl blur-sm opacity-25 group-focus-within:opacity-75 transition duration-300 pointer-events-none" />

          <div className="relative flex items-center bg-surface-light dark:bg-surface-dark rounded-3xl border-2 border-border-light dark:border-border-dark group-focus-within:border-brand-green dark:group-focus-within:border-emerald-400 shadow-lg px-4 py-2 sm:py-3 transition-all duration-300">
            <SearchIcon className="w-5 h-5 text-brand-green dark:text-emerald-400 shrink-0 ml-1" />

            <input
              id="search-page-input"
              type="text"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search by any word in English, Urdu, Arabic, verse (e.g. 51:47), or science topic..."
              className="w-full pl-3 pr-10 py-1.5 bg-transparent text-text-light dark:text-text-dark placeholder-text-mutedLight/70 text-sm sm:text-base focus:outline-none"
              autoFocus
            />

            {query ? (
              <button
                onClick={handleClear}
                className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark transition-colors shrink-0"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <kbd className="hidden sm:inline-block px-2.5 py-1 text-[10px] font-mono font-medium text-text-mutedLight dark:text-text-mutedDark bg-black/5 dark:bg-white/10 rounded-lg border border-black/5 dark:border-white/10 shrink-0">
                Ctrl+K
              </kbd>
            )}
          </div>
        </div>

        {/* Filter Tabs & Match Counter */}
        <div className="flex items-center justify-between gap-2 flex-wrap pt-1">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all flex items-center gap-1.5 ${
                activeTab === 'all'
                  ? 'bg-brand-green text-white shadow-sm'
                  : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
              }`}
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>All ({totalAllMatches})</span>
            </button>

            <button
              onClick={() => setActiveTab('quran')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all flex items-center gap-1.5 ${
                activeTab === 'quran'
                  ? 'bg-brand-green text-white shadow-sm'
                  : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Quran Ayat ({totalQuranAyat})</span>
            </button>

            <button
              onClick={() => setActiveTab('science')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all flex items-center gap-1.5 ${
                activeTab === 'science'
                  ? 'bg-brand-green text-white shadow-sm'
                  : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span>Topics &amp; Studies ({totalScienceTopics})</span>
            </button>

            <button
              onClick={() => setActiveTab('duas')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all flex items-center gap-1.5 ${
                activeTab === 'duas'
                  ? 'bg-brand-green text-white shadow-sm'
                  : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
              }`}
            >
              <HeartHandshake className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400" />
              <span>Islamic Duas ({totalDuas})</span>
            </button>

            <button
              onClick={() => setActiveTab('surahs')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all flex items-center gap-1.5 ${
                activeTab === 'surahs'
                  ? 'bg-brand-green text-white shadow-sm'
                  : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Surahs &amp; Annotations ({totalSurahs + totalAnnotations})</span>
            </button>
          </div>

          {query && (
            <span className="text-xs font-mono font-medium text-brand-gold shrink-0">
              {totalAllMatches} {totalAllMatches === 1 ? 'match' : 'matches'} found
            </span>
          )}
        </div>
      </div>

      {/* Results View */}
      {query.trim() ? (
        <div className="space-y-6 pt-2">
          {totalAllMatches === 0 ? (
            /* No Results Empty State */
            <div className="p-8 sm:p-12 text-center rounded-3xl border border-dashed border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-brand-gold flex items-center justify-center mx-auto">
                <SearchIcon className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-text-light dark:text-text-dark">
                  No Results Found for "{query}"
                </h3>
                <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark max-w-md mx-auto leading-relaxed">
                  Try searching by single root word, another language (English, Urdu, or Arabic), a Surah:Ayah reference (e.g. 51:47 or 2:255), or pick from suggested searches below.
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* 1. Direct Scripture Quick Jump Banner */}
              {(activeTab === 'all' || activeTab === 'quran') && quickJump && (
                <div className="relative overflow-hidden p-5 sm:p-6 rounded-3xl border-2 border-brand-green/40 bg-gradient-to-br from-brand-greenLight/30 via-surface-light to-surface-light dark:from-brand-green/15 dark:via-surface-dark dark:to-surface-dark shadow-md space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-green text-white text-xs font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Direct Scripture Match</span>
                      </span>
                      <span className="text-xs font-mono font-bold text-text-light dark:text-text-dark bg-black/5 dark:bg-white/10 px-2.5 py-1 rounded-lg">
                        Surah {quickJump.surah}:{quickJump.ayahStart}
                      </span>
                    </div>

                    <Link
                      to={`/quran/${quickJump.surah}/${quickJump.ayahStart}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green hover:bg-brand-greenHover text-white text-xs font-bold shadow-sm transition-all"
                    >
                      <span>Open in Quran Explorer</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                    Direct scripture jump to Surah {quickJump.surahMeta.nameTransliterated} ({quickJump.surahMeta.nameEnglish}) • {quickJump.surahMeta.nameArabic}
                  </p>
                </div>
              )}

              {/* 2. Matching Surahs Directory Cards */}
              {(activeTab === 'all' || activeTab === 'surahs') &&
                quranResults &&
                quranResults.matchingSurahs.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-brand-green" />
                        <span>Matching Surahs ({quranResults.matchingSurahs.length})</span>
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {quranResults.matchingSurahs.map((surah) => (
                        <Link
                          key={surah.number}
                          to={`/quran/${surah.number}`}
                          className="p-4 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green dark:hover:border-emerald-400 shadow-sm hover:shadow transition-all group flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-9 h-9 rounded-xl bg-brand-green/10 text-brand-green dark:text-emerald-400 font-mono font-bold text-xs flex items-center justify-center">
                              {surah.number}
                            </span>
                            <div>
                              <h3 className="text-sm font-bold text-text-light dark:text-text-dark group-hover:text-brand-green transition-colors leading-tight">
                                {surah.nameTransliterated}
                              </h3>
                              <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark">
                                {surah.nameEnglish} • {surah.totalAyat} Ayat
                              </p>
                            </div>
                          </div>

                          <span className="font-arabic text-lg font-bold text-brand-green dark:text-emerald-400" dir="rtl">
                            {surah.nameArabic}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

              {/* 3. Matching Scientific Studies */}
              {(activeTab === 'all' || activeTab === 'science') && scienceResults.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
                      <span>Topics &amp; Studies ({scienceResults.length})</span>
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {scienceResults.map((item) => (
                      <Link
                        key={item.id}
                        to={`/topics/${item.topicSlug}`}
                        state={returnState}
                        className="group relative overflow-hidden p-5 rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green/60 dark:hover:border-emerald-400/60 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 border border-brand-green/20">
                              {item.category.replace('-', ' ')}
                            </span>
                            {item.strength && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 capitalize">
                                {item.strength} Correlation
                              </span>
                            )}
                          </div>

                          <div>
                            <h3 className="text-sm sm:text-base font-bold text-text-light dark:text-text-dark group-hover:text-brand-green transition-colors leading-snug">
                              <HighlightText text={item.titleEn} query={query} />
                            </h3>
                            <p className="font-urdu text-xs sm:text-sm text-brand-green dark:text-emerald-400 mt-1 leading-[2.2]" dir="rtl">
                              <HighlightText text={item.titleUr} query={query} />
                            </p>
                          </div>

                          <p className="text-xs text-text-mutedLight dark:text-text-mutedDark line-clamp-2 leading-relaxed">
                            <HighlightText text={item.snippetEn} query={query} />
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-border-light dark:border-border-dark flex items-center justify-between text-xs font-semibold text-brand-gold">
                          <span>{item.topic.ayat.length} Verified Ayat</span>
                          <span className="inline-flex items-center gap-1 text-brand-green dark:text-emerald-400 font-bold group-hover:translate-x-1 transition-transform">
                            <span>Explore Study</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* 3.5 Matching Sunnat Guides */}
              {activeTab === 'all' && guideResults.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400" />
                      <span>Sunnat Guides ({guideResults.length})</span>
                    </h2>
                    <Link
                      to="/guides"
                      className="text-xs font-bold text-brand-green dark:text-emerald-400 hover:underline flex items-center gap-1"
                    >
                      <span>View All Guides</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {guideResults.map((g) => (
                      <Link
                        key={g.slug}
                        to={`/guides/${g.slug}`}
                        className="p-4 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green transition-all flex items-center justify-between gap-3 group"
                      >
                        <div className="min-w-0 space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-brand-green dark:text-emerald-400">
                            {g.type.replace('-', ' ')} • {g.stepCount} Steps
                          </span>
                          <div className="text-sm font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 truncate">
                            {g.title.en}
                          </div>
                          <p className="text-xs text-text-mutedLight dark:text-text-mutedDark line-clamp-1">
                            {g.summary.en}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-brand-green dark:text-emerald-400 shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. Matching Authentic Islamic Duas */}
              {(activeTab === 'all' || activeTab === 'duas') && duaResults.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark flex items-center gap-1.5">
                      <HeartHandshake className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400" />
                      <span>Authentic Islamic Duas ({duaResults.length})</span>
                    </h2>
                    <Link
                      to="/duas"
                      className="text-xs font-bold text-brand-green dark:text-emerald-400 hover:underline flex items-center gap-1"
                    >
                      <span>View All Duas</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {duaResults.map((dua) => (
                      <Link
                        key={dua.id}
                        to={`/duas/${dua.slug}`}
                        state={returnState}
                        className="group relative overflow-hidden p-5 rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green dark:hover:border-emerald-400 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 border border-brand-green/20">
                              {dua.category}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/5 text-text-mutedLight dark:text-text-mutedDark">
                                {dua.source.collection}
                              </span>
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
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
                                }}
                                className={`p-1 rounded-md text-xs transition-colors ${
                                  isDuaBookmarked(dua.id)
                                    ? 'bg-brand-gold text-white'
                                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-brand-gold'
                                }`}
                                title={isDuaBookmarked(dua.id) ? 'Remove Bookmark' : 'Bookmark Dua'}
                              >
                                <Bookmark className={`w-3.5 h-3.5 ${isDuaBookmarked(dua.id) ? 'fill-current' : ''}`} />
                              </button>
                            </div>
                          </div>

                          <div>
                            <h3 className="text-sm font-bold text-text-light dark:text-text-dark group-hover:text-brand-green transition-colors leading-snug">
                              <HighlightText text={dua.title.en} query={query} />
                            </h3>
                            <p className="font-urdu text-xs text-brand-green dark:text-emerald-400 mt-1 leading-[2.2]" dir="rtl">
                              <HighlightText text={dua.title.ur} query={query} />
                            </p>
                            <p className="text-[11px] font-medium text-brand-gold italic truncate mt-0.5">
                              <HighlightText text={dua.title.romanUr} query={query} />
                            </p>
                          </div>

                          <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 text-center" dir="rtl">
                            <p className="font-arabic-prose text-sm text-text-light dark:text-text-dark leading-[2.2] line-clamp-2">
                              <HighlightText text={dua.arabic} query={query} />
                            </p>
                          </div>

                          <p className="text-xs text-text-mutedLight dark:text-text-mutedDark line-clamp-2 italic">
                            "<HighlightText text={dua.translation.romanUr || dua.translation.en} query={query} />"
                          </p>
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-border-light dark:border-border-dark flex items-center justify-between text-xs font-semibold text-brand-green dark:text-emerald-400">
                          <span className="text-[11px] text-text-mutedLight dark:text-text-mutedDark font-normal truncate max-w-[140px]">
                            {dua.source.reference}
                          </span>
                          <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform font-bold">
                            <span>Open Dua</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. Matching Quran Ayat Across 6,236 Verses */}
              {(activeTab === 'all' || activeTab === 'quran') &&
                quranResults &&
                quranResults.matchingAyat.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-brand-green" />
                        <span>Matching Quranic Ayat ({quranResults.matchingAyat.length})</span>
                      </h2>
                    </div>

                    <div className="space-y-4">
                      {quranResults.matchingAyat.map((ayah) => {
                        const key = `${ayah.surah}:${ayah.ayah}`;
                        const isSaved = isAyahBookmarked(ayah.surah, ayah.ayah);
                        const formattedArabic = formatAyahWithEndMarker(ayah.arabic, ayah.ayah);
                        const linkedTopics = getTopicsForAyah(ayah.surah, ayah.ayah);

                        return (
                          <div
                            key={key}
                            id={`ayah-match-${key}`}
                            className="p-5 sm:p-6 rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-4 shadow-sm hover:border-brand-green/40 dark:hover:border-emerald-500/40 transition-all duration-200"
                          >
                            {/* Card Header Bar */}
                            <div className="flex items-center justify-between pb-3 border-b border-border-light dark:border-border-dark flex-wrap gap-2">
                              <div className="flex items-center gap-2 flex-wrap">
                                <Link
                                  to={`/quran/${ayah.surah}/${ayah.ayah}`}
                                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-brand-green/10 text-brand-green dark:text-emerald-400 font-mono text-xs font-bold hover:bg-brand-green hover:text-white transition-all border border-brand-green/20"
                                >
                                  <span>Surah {ayah.surah}:{ayah.ayah}</span>
                                  <ExternalLink className="w-3 h-3" />
                                </Link>

                                <span className="text-xs font-bold text-text-light dark:text-text-dark">
                                  {ayah.surahMeta.nameTransliterated} ({ayah.surahMeta.nameEnglish})
                                </span>

                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/5 text-text-mutedLight dark:text-text-mutedDark">
                                  {ayah.surahMeta.revelationType}
                                </span>

                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-gold/10 text-brand-gold capitalize">
                                  Matched in {ayah.matchField}
                                </span>
                              </div>

                              {/* Action Buttons: Card, Copy, Bookmark */}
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
                                  title="Copy verse text"
                                >
                                  {copiedKey === key ? (
                                    <Check className="w-3.5 h-3.5" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>

                                <button
                                  onClick={() => handleToggleBookmark(ayah)}
                                  className={`p-1.5 rounded-lg border text-xs transition-colors ${
                                    isSaved
                                      ? 'bg-brand-gold/10 text-brand-gold border-brand-gold/40'
                                      : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-gold'
                                  }`}
                                  title={isSaved ? 'Remove Bookmark' : 'Bookmark Ayah'}
                                >
                                  <Bookmark
                                    className={`w-3.5 h-3.5 ${isSaved ? 'fill-brand-gold' : ''}`}
                                  />
                                </button>
                              </div>
                            </div>

                            {/* Linked Scientific Topics Banner if applicable */}
                            {linkedTopics.length > 0 && (
                              <div className="p-3 rounded-2xl bg-brand-goldLight/70 dark:bg-brand-gold/15 border border-brand-gold/30 flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-200">
                                  <Sparkles className="w-4 h-4 text-brand-gold shrink-0" />
                                  <span>Linked Science Study:</span>
                                </div>

                                <div className="flex flex-wrap gap-1.5">
                                  {linkedTopics.map((top) => (
                                    <Link
                                      key={top.id}
                                      to={`/topics/${top.slug}`}
                                      className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-brand-green text-white text-xs font-semibold hover:bg-brand-greenHover transition-all shadow-sm"
                                    >
                                      <span>{top.title.en}</span>
                                      <ArrowRight className="w-3 h-3" />
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Arabic Uthmani Script with decorative end marker */}
                            <div className="pt-2 text-center" dir="rtl">
                              <p
                                className="font-arabic font-normal text-text-light dark:text-text-dark leading-[2.5]"
                                style={{ fontSize: `${arabicFontSize || 28}px` }}
                              >
                                <HighlightText text={formattedArabic} query={query} />
                              </p>
                            </div>

                            {/* Translations */}
                            <div className="space-y-3 pt-3 border-t border-border-light dark:border-border-dark">
                              {showEnglish && ayah.translationEn && (
                                <p
                                  className="text-text-mutedLight dark:text-text-mutedDark leading-relaxed font-sans"
                                  style={{ fontSize: `${translationFontSize || 15}px` }}
                                >
                                  "<HighlightText text={ayah.translationEn} query={query} />"
                                </p>
                              )}

                              {showUrdu && ayah.translationUr && (
                                <p
                                  className="font-urdu text-brand-green dark:text-emerald-400 font-medium leading-[2.4]"
                                  style={{ fontSize: `${(translationFontSize || 15) + 3}px` }}
                                  dir="rtl"
                                >
                                  "<HighlightText text={ayah.translationUr} query={query} />"
                                </p>
                              )}
                            </div>

                            {/* Footer link to read in context */}
                            <div className="pt-2 flex justify-end">
                              <Link
                                to={`/quran/${ayah.surah}/${ayah.ayah}`}
                                state={returnState}
                                className="inline-flex items-center gap-1 text-xs font-bold text-brand-green dark:text-emerald-400 hover:underline"
                              >
                                <span>Read in Quran Explorer</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

              {/* 5. Matching Thematic Annotations (Prophets, Duas, Events) */}
              {(activeTab === 'all' || activeTab === 'surahs') &&
                quranResults &&
                quranResults.matchingAnnotations.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 text-brand-gold" />
                        <span>Quranic Thematic Annotations ({quranResults.matchingAnnotations.length})</span>
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {quranResults.matchingAnnotations.map((ann) => {
                        const cfg = ANNOTATION_CONFIGS[ann.type];
                        return (
                          <Link
                            key={ann.id}
                            to={`/quran/${ann.surah}/${ann.ayahStart}`}
                            className="p-4 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green shadow-sm hover:shadow transition-all group flex items-start justify-between gap-3"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md ${
                                    cfg?.badgeClass || 'bg-brand-green/10 text-brand-green'
                                  }`}
                                >
                                  {cfg?.label.en || ann.type}
                                </span>
                                <span className="text-xs font-mono font-bold text-text-mutedLight dark:text-text-mutedDark">
                                  {ann.surah}:{ann.ayahStart}
                                </span>
                              </div>
                              <h3 className="text-sm font-bold text-text-light dark:text-text-dark group-hover:text-brand-green transition-colors">
                                {ann.title.en}
                              </h3>
                              <p className="font-urdu text-xs text-brand-green dark:text-emerald-400 leading-[2.2]" dir="rtl">
                                {ann.title.ur}
                              </p>
                            </div>

                            <ArrowRight className="w-4 h-4 text-text-mutedLight dark:text-text-mutedDark group-hover:text-brand-green group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
            </>
          )}
        </div>
      ) : (
        /* Empty State: Comprehensive Curated Suggestions */
        <div className="space-y-6 pt-2">
          <div className="p-6 sm:p-8 rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-sm space-y-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-green dark:text-emerald-400">
              <Sparkles className="w-4 h-4 text-brand-gold" />
              <span>Suggested &amp; Popular Discoveries</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {suggestionSections.map((sec) => (
                <div key={sec.title} className="space-y-2.5">
                  <div className="border-b border-border-light dark:border-border-dark pb-1.5">
                    <h3 className="text-xs font-bold text-text-light dark:text-text-dark uppercase tracking-wider">
                      {sec.title}
                    </h3>
                    <p className="font-urdu text-[11px] text-text-mutedLight dark:text-text-mutedDark leading-[2]" dir="rtl">
                      {sec.titleUr}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    {sec.items.map((item) => (
                      <button
                        key={item.label}
                        onClick={() => handleQueryChange(item.q)}
                        className="text-left px-3 py-2 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark hover:border-brand-green dark:hover:border-emerald-400 hover:text-brand-green dark:hover:text-emerald-400 text-xs font-semibold text-text-light dark:text-text-dark transition-all flex items-center justify-between group"
                      >
                        <span className="truncate">{item.label}</span>
                        <ChevronRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-border-light dark:border-border-dark flex items-center justify-between text-xs text-text-mutedLight dark:text-text-mutedDark flex-wrap gap-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-green" />
                <span>100% Offline Search • No External Network Requests</span>
              </span>
              <span className="font-mono text-[11px]">
                Indexes 6,236 Ayat, 114 Surahs, 54 Authentic Duas &amp; 28 Empirical Studies
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Share Image Card Modal */}
      {shareTarget && (
        <ShareCardModal
          isOpen={!!shareTarget}
          onClose={() => setShareTarget(null)}
          ayah={shareTarget}
        />
      )}

      {/* Ayah Folder Modal */}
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
