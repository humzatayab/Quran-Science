import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  Trash2,
  Compass,
  Download,
  Upload,
  Copy,
  Check,
  ChevronRight,
  HeartHandshake,
  ArrowRight,
} from 'lucide-react';
import { useBookmarks } from '../hooks/useBookmarks';
import { formatAyahWithEndMarker } from '../lib/arabicUtils';

export const Bookmarks: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'topics' | 'ayat' | 'duas'>('topics');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const {
    topics,
    ayat,
    duas = [],
    removeTopicBookmark,
    removeAyahBookmark,
    removeDuaBookmark,
    clearAllBookmarks,
    exportBookmarksJson,
    importBookmarksJson,
  } = useBookmarks();

  const handleExport = () => {
    const jsonStr = exportBookmarksJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quran-science-bookmarks-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        if (content) {
          const success = importBookmarksJson(content);
          if (success) {
            alert('Bookmarks imported successfully!');
          } else {
            alert('Invalid bookmark file format.');
          }
        }
      };
      reader.readAsText(file);
    }
  };

  const handleCopyAyah = (id: string, arabic: string, en: string, ur: string, ref: string) => {
    const text = `${arabic}\n\n"${en}"\n"${ur}"\n[Surah ${ref}]`;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyDua = (id: string, arabic: string, romanUr: string, ur: string, en: string, ref: string) => {
    const text = `${arabic}\n\n[Roman Urdu]: "${romanUr}"\n[Urdu]: "${ur}"\n[English]: "${en}"\n[Reference]: ${ref}`;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Page Header with Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border-light dark:border-border-dark">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
            Saved Bookmarks &amp; Notes
          </h1>
          <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark mt-1">
            Persisted locally in your device's browser storage for offline recall.
          </p>
        </div>

        {/* Export / Import Utilities */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-text-light hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            title="Export bookmarks as JSON backup"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export</span>
          </button>

          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-text-light hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Import</span>
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
          </label>

          {(topics.length > 0 || ayat.length > 0 || duas.length > 0) && (
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to clear all saved bookmarks?')) {
                  clearAllBookmarks();
                }
              }}
              className="p-2 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
              title="Clear all bookmarks"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Segmented Tab Controls */}
      <div className="flex items-center gap-2 border-b border-border-light dark:border-border-dark overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setActiveTab('topics')}
          className={`pb-3 px-3 text-sm font-semibold flex items-center gap-2 border-b-2 shrink-0 transition-all ${
            activeTab === 'topics'
              ? 'border-brand-green text-brand-green dark:text-emerald-400'
              : 'border-transparent text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Saved Topics ({topics.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('ayat')}
          className={`pb-3 px-3 text-sm font-semibold flex items-center gap-2 border-b-2 shrink-0 transition-all ${
            activeTab === 'ayat'
              ? 'border-brand-green text-brand-green dark:text-emerald-400'
              : 'border-transparent text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Saved Ayat ({ayat.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('duas')}
          className={`pb-3 px-3 text-sm font-semibold flex items-center gap-2 border-b-2 shrink-0 transition-all ${
            activeTab === 'duas'
              ? 'border-brand-green text-brand-green dark:text-emerald-400'
              : 'border-transparent text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
          }`}
        >
          <HeartHandshake className="w-4 h-4" />
          <span>Saved Duas ({duas.length})</span>
        </button>
      </div>

      {/* Tab: Saved Topics */}
      {activeTab === 'topics' && (
        <div className="space-y-4">
          {topics.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topics.map((item) => (
                <div
                  key={item.slug}
                  className="p-4 sm:p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-sm hover:border-brand-green transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-brand-green/10 text-brand-green dark:text-emerald-400">
                        {item.category.replace('-', ' ')}
                      </span>
                      <button
                        onClick={() => removeTopicBookmark(item.slug)}
                        className="p-1 rounded-lg text-text-mutedLight dark:text-text-mutedDark hover:text-rose-500 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                        title="Remove topic bookmark"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <Link to={`/topics/${item.slug}`} className="block">
                      <h3 className="text-base font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors">
                        {item.titleEn}
                      </h3>
                      <p className="font-urdu text-sm text-brand-green dark:text-emerald-400 mt-1" dir="rtl">
                        {item.titleUr}
                      </p>
                    </Link>
                  </div>

                  <div className="mt-4 pt-3 border-t border-border-light dark:border-border-dark flex items-center justify-between text-xs">
                    <span className="text-text-mutedLight dark:text-text-mutedDark text-[11px]">
                      Saved {new Date(item.savedAt).toLocaleDateString()}
                    </span>
                    <Link
                      to={`/topics/${item.slug}`}
                      className="font-semibold text-brand-green dark:text-emerald-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Open Study</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 sm:p-12 text-center rounded-2xl border border-dashed border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div className="w-12 h-12 rounded-full bg-brand-gold/10 text-brand-gold mx-auto flex items-center justify-center">
                <Bookmark className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-text-light dark:text-text-dark">
                No Topics Saved Yet
              </h3>
              <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark max-w-sm mx-auto">
                While exploring scientific research topics, click the bookmark icon in the top header to save them here.
              </p>
              <div className="pt-2">
                <Link
                  to="/topics"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold shadow-sm"
                >
                  <Compass className="w-4 h-4" />
                  <span>Browse Topics Catalog</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab: Saved Ayat */}
      {activeTab === 'ayat' && (
        <div className="space-y-4">
          {ayat.length > 0 ? (
            <div className="space-y-4">
              {ayat.map((item) => (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-border-light dark:border-border-dark gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-brand-green/10 text-brand-green dark:text-emerald-400 text-xs font-mono font-bold">
                        Surah {item.surah}:{item.ayah} ({item.surahName})
                      </span>
                      {item.topicTitle && item.topicSlug && (
                        <Link
                          to={`/topics/${item.topicSlug}`}
                          className="text-xs text-brand-gold hover:underline flex items-center gap-1 hidden sm:inline-flex"
                        >
                          <span>Topic: {item.topicTitle}</span>
                          <ChevronRight className="w-3 h-3" />
                        </Link>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleCopyAyah(item.id, item.arabic, item.translationEn, item.translationUr, `${item.surah}:${item.ayah}`)}
                        className={`p-1.5 rounded-lg border text-xs font-medium transition-all ${
                          copiedId === item.id
                            ? 'bg-emerald-500 text-white border-emerald-500'
                            : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green'
                        }`}
                        title="Copy verse"
                      >
                        {copiedId === item.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </button>

                      <button
                        onClick={() => removeAyahBookmark(item.surah, item.ayah)}
                        className="p-1.5 rounded-lg border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-rose-500 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                        title="Remove saved verse"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Arabic text in dedicated minimal card */}
                  <div className="p-4 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark">
                    <div className="font-arabic text-xl sm:text-2xl text-center text-text-light dark:text-text-dark leading-loose" dir="rtl">
                      {formatAyahWithEndMarker(item.arabic, item.ayah)}
                    </div>
                  </div>

                  {/* Translations */}
                  <div className="space-y-2 pt-2 border-t border-border-light dark:border-border-dark text-xs sm:text-sm">
                    {item.translationEn && (
                      <p className="text-text-light dark:text-text-dark italic font-sans leading-relaxed">
                        "{item.translationEn}"
                      </p>
                    )}
                    {item.translationUr && (
                      <p className="font-urdu text-brand-green dark:text-emerald-400 text-sm sm:text-base pt-1" dir="rtl">
                        "{item.translationUr}"
                      </p>
                    )}
                  </div>

                  {item.topicSlug && (
                    <div className="pt-2 flex justify-end">
                      <Link
                        to={`/topics/${item.topicSlug}`}
                        className="text-xs font-semibold text-brand-green dark:text-emerald-400 hover:underline flex items-center gap-1"
                      >
                        <span>View in Scientific Study</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 sm:p-12 text-center rounded-2xl border border-dashed border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div className="w-12 h-12 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 mx-auto flex items-center justify-center">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-text-light dark:text-text-dark">
                No Quranic Verses Saved Yet
              </h3>
              <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark max-w-sm mx-auto">
                While reviewing Ayat in any scientific topic or the Quran Browser, click the bookmark icon on any card to save it here.
              </p>
              <div className="pt-2">
                <Link
                  to="/quran"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold shadow-sm"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Open Quran Browser</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab: Saved Duas */}
      {activeTab === 'duas' && (
        <div className="space-y-4">
          {duas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {duas.map((item) => (
                <div
                  key={item.id}
                  className="p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-4 shadow-sm flex flex-col justify-between group hover:border-brand-green/50 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 border border-brand-green/20">
                        {item.category}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() =>
                            handleCopyDua(
                              item.id,
                              item.arabic,
                              item.translationRomanUr,
                              item.translationUr,
                              item.translationEn,
                              item.reference
                            )
                          }
                          className={`p-1.5 rounded-lg border text-xs font-medium transition-all ${
                            copiedId === item.id
                              ? 'bg-emerald-500 text-white border-emerald-500'
                              : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green'
                          }`}
                          title="Copy dua text"
                        >
                          {copiedId === item.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>

                        <button
                          onClick={() => removeDuaBookmark(item.id)}
                          className="p-1.5 rounded-lg border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-rose-500 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                          title="Remove saved dua"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <Link to={`/duas/${item.slug}`} className="block group-hover:text-brand-green transition-colors">
                        <h3 className="text-base font-bold text-text-light dark:text-text-dark">
                          {item.titleEn}
                        </h3>
                        <p className="font-urdu text-sm text-brand-green dark:text-emerald-400 mt-0.5" dir="rtl">
                          {item.titleUr}
                        </p>
                        <p className="text-xs font-medium text-brand-gold italic mt-0.5">
                          {item.titleRomanUr}
                        </p>
                      </Link>
                    </div>

                    {/* Arabic vocalized card */}
                    <div className="p-3.5 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light/60 dark:border-border-dark/60 text-center" dir="rtl">
                      <p className="font-arabic text-base sm:text-lg text-text-light dark:text-text-dark leading-[2.4] line-clamp-3">
                        {item.arabic}
                      </p>
                    </div>

                    {/* Translation Preview */}
                    <p className="text-xs text-text-mutedLight dark:text-text-mutedDark italic line-clamp-2">
                      "{item.translationRomanUr || item.translationEn}"
                    </p>
                  </div>

                  <div className="mt-2 pt-3 border-t border-border-light dark:border-border-dark flex items-center justify-between text-xs">
                    <span className="text-[11px] text-text-mutedLight dark:text-text-mutedDark truncate max-w-[170px]">
                      {item.reference}
                    </span>
                    <Link
                      to={`/duas/${item.slug}`}
                      className="font-semibold text-brand-green dark:text-emerald-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Read Dua</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 sm:p-12 text-center rounded-2xl border border-dashed border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div className="w-12 h-12 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 mx-auto flex items-center justify-center">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-text-light dark:text-text-dark">
                No Duas Saved Yet
              </h3>
              <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark max-w-sm mx-auto">
                While exploring authentic Islamic supplications, click the bookmark icon on any Dua card to save it here for quick daily access.
              </p>
              <div className="pt-2">
                <Link
                  to="/duas"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold shadow-sm"
                >
                  <HeartHandshake className="w-4 h-4" />
                  <span>Browse Authentic Duas</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
