import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search as SearchIcon,
  X,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { searchOffline } from '../lib/searchIndex';

export const Search: React.FC = () => {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'topic' | 'ayah'>('all');

  const results = useMemo(() => {
    return searchOffline(query, filterType);
  }, [query, filterType]);

  const popularSuggestions = [
    { label: 'Expanding Universe', q: 'Expanding Universe' },
    { label: 'Hubble', q: 'Hubble' },
    { label: '51:47', q: '51:47' },
    { label: 'Embryology', q: 'Embryology' },
    { label: '23:14', q: '23:14' },
    { label: 'Water Cycle', q: 'Water cycle' },
    { label: 'کائنات کا پھیلاؤ', q: 'پھیلاؤ' },
    { label: 'جنین کے مراحل', q: 'جنین' },
    { label: 'Iron (الحديد)', q: 'Iron' },
    { label: 'Honeybee (النحل)', q: 'Honey' },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Search Header */}
      <div className="space-y-2 pb-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
          Offline Fuzzy Search Engine
        </h1>
        <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark">
          Instant multi-lingual search across English, Urdu, Arabic terms, Surah:Ayah numbers, and scientific citations—no internet needed.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="space-y-3">
        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-green dark:text-emerald-400 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by topic, verse (e.g. 51:47), scientist, or Urdu/Arabic term..."
            className="w-full pl-12 pr-10 py-3.5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-light dark:text-text-dark placeholder-text-mutedLight/70 focus:outline-none focus:ring-2 focus:ring-brand-green text-sm sm:text-base shadow-sm transition-all"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-text-mutedLight dark:text-text-mutedDark transition-colors"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-text-mutedLight dark:text-text-mutedDark font-semibold shrink-0">
              Filter:
            </span>
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1 rounded-xl font-medium shrink-0 transition-all ${
                filterType === 'all'
                  ? 'bg-brand-green text-white font-bold shadow-sm'
                  : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
              }`}
            >
              All Types
            </button>
            <button
              onClick={() => setFilterType('topic')}
              className={`px-3 py-1 rounded-xl font-medium shrink-0 transition-all ${
                filterType === 'topic'
                  ? 'bg-brand-green text-white font-bold shadow-sm'
                  : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
              }`}
            >
              Topics Only
            </button>
            <button
              onClick={() => setFilterType('ayah')}
              className={`px-3 py-1 rounded-xl font-medium shrink-0 transition-all ${
                filterType === 'ayah'
                  ? 'bg-brand-green text-white font-bold shadow-sm'
                  : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
              }`}
            >
              Ayat Only
            </button>
          </div>

          {query && (
            <span className="text-xs font-mono font-semibold text-brand-green dark:text-emerald-400 shrink-0">
              {results.length} {results.length === 1 ? 'match' : 'matches'}
            </span>
          )}
        </div>
      </div>

      {/* Results View */}
      {query ? (
        <div className="space-y-4 pt-2">
          {results.length > 0 ? (
            <div className="space-y-3.5">
              {results.map((item) => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-sm hover:border-brand-green dark:hover:border-emerald-500 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] sm:text-[11px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md ${
                          item.type === 'topic'
                            ? 'bg-brand-green/10 text-brand-green dark:text-emerald-400'
                            : 'bg-brand-gold/10 text-brand-gold'
                        }`}
                      >
                        {item.type === 'topic' ? item.category.replace('-', ' ') : 'Quran Ayah'}
                      </span>

                      {item.ayahRef && (
                        <span className="text-xs font-mono font-bold text-text-light dark:text-text-dark bg-black/5 dark:bg-white/10 px-2 py-0.5 rounded-md">
                          {item.ayahRef}
                        </span>
                      )}
                    </div>

                    {item.strength && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 capitalize">
                        {item.strength}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark">
                      {item.titleEn}
                    </h3>
                    <p className="font-urdu text-sm sm:text-base text-brand-green dark:text-emerald-400 mt-1" dir="rtl">
                      {item.titleUr}
                    </p>
                  </div>

                  {item.arabicText && (
                    <div className="pt-2" dir="rtl">
                      <div className="p-3.5 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark">
                        <p className="font-arabic text-base sm:text-lg text-text-light dark:text-text-dark text-center leading-loose">
                          {item.arabicText}
                        </p>
                      </div>
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed line-clamp-3">
                    {item.snippetEn}
                  </p>

                  <div className="pt-2 border-t border-border-light dark:border-border-dark flex items-center justify-between">
                    <span className="text-[11px] text-text-mutedLight dark:text-text-mutedDark">
                      Topic: {item.topic.title.en}
                    </span>
                    <Link
                      to={`/topics/${item.topicSlug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-green dark:text-emerald-400 hover:underline"
                    >
                      <span>Open Study</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center rounded-2xl border border-dashed border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <SearchIcon className="w-8 h-8 text-brand-gold opacity-50 mx-auto" />
              <h3 className="text-base font-bold text-text-light dark:text-text-dark">
                No Results Found for "{query}"
              </h3>
              <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark max-w-sm mx-auto">
                Try searching by a broader keyword, an ayah number (e.g. 51:47), a scientist name, or click one of the suggested topics below.
              </p>
            </div>
          )}
        </div>
      ) : (
        /* Empty State with Popular Searches */
        <div className="p-6 sm:p-8 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark">
            <Sparkles className="w-4 h-4 text-brand-gold" />
            <span>Popular &amp; Suggested Searches</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {popularSuggestions.map((s) => (
              <button
                key={s.label}
                onClick={() => setQuery(s.q)}
                className="px-3 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark hover:border-brand-green text-xs font-medium text-text-light dark:text-text-dark hover:text-brand-green transition-all"
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-border-light dark:border-border-dark flex items-center justify-between text-xs text-text-mutedLight dark:text-text-mutedDark">
            <span>Powered by offline Fuse.js</span>
            <span>Zero external network latency</span>
          </div>
        </div>
      )}
    </div>
  );
};
