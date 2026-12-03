import React, { useState, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Compass,
  UserCheck,
  Calendar,
  HeartHandshake,
  Scale,
  Award,
  BookMarked,
  ArrowRight,
  ExternalLink,
  Share2,
  Search,
  X,
  Sparkles,
  Flame,
  Leaf,
  Eye,
  Bookmark,
  Layers,
} from 'lucide-react';
import { getAllAnnotations, ANNOTATION_CONFIGS } from '../lib/linkIndex';
import { Annotation, AnnotationType } from '../types';
import { getSurah, getAyah } from '../lib/dataLoader';
import { ShareCardModal } from '../components/ShareCardModal';
import { AyahFolderModal } from '../components/AyahFolderModal';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { ShareCardAyah } from '../lib/shareCard';
import { useBookmarks } from '../hooks/useBookmarks';
import { buildReturnState } from '../lib/useReturnNavigation';
import { formatAyahWithEndMarker } from '../lib/arabicUtils';

type ExploreFilter = 'all' | AnnotationType;

interface TabItem {
  id: ExploreFilter;
  label: { en: string; ur: string };
  icon: React.FC<{ className?: string }>;
}

const TABS: TabItem[] = [
  { id: 'all', label: { en: 'All Themes', ur: 'تمام موضوعات' }, icon: Layers },
  { id: 'prophet', label: { en: 'Prophets', ur: 'انبیاء کرام' }, icon: UserCheck },
  { id: 'science', label: { en: 'Science & Topics', ur: 'سائنس و موضوعات' }, icon: Sparkles },
  { id: 'story', label: { en: 'Stories', ur: 'قرآنی قصے' }, icon: BookMarked },
  { id: 'event', label: { en: 'Events', ur: 'تاریخی واقعات' }, icon: Calendar },
  { id: 'dua', label: { en: 'Quranic Duas', ur: 'قرآنی دعائیں' }, icon: HeartHandshake },
  { id: 'sajdah', label: { en: 'Sajdah', ur: 'سجدۂ تلاوت' }, icon: Compass },
  { id: 'law', label: { en: 'Laws & Fiqh', ur: 'شرعی احکام' }, icon: Scale },
  { id: 'virtue', label: { en: 'Virtues', ur: 'فضائل و برکات' }, icon: Award },
  { id: 'parable', label: { en: 'Parables', ur: 'قرآنی مثالیں' }, icon: Eye },
  { id: 'akhirat', label: { en: 'Hereafter', ur: 'آخرت و قیامت' }, icon: Flame },
  { id: 'nature-sign', label: { en: 'Nature Signs', ur: 'آفاقی نشانیاں' }, icon: Leaf },
];

export const Explore: React.FC = () => {
  const location = useLocation();
  const returnState = buildReturnState(location, 'Back to Explore Themes');

  const [activeTab, setActiveTab] = useState<ExploreFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [shareTarget, setShareTarget] = useState<ShareCardAyah | null>(null);
  const [folderModalAyah, setFolderModalAyah] = useState<{
    surah: number;
    ayah: number;
    arabic: string;
    translationEn: string;
    translationUr: string;
    surahName: string;
  } | null>(null);

  const { isAyahBookmarked } = useBookmarks();

  const allAnnotations = useMemo(
    () => getAllAnnotations().filter((a) => a.type !== 'makki-madani'),
    []
  );

  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allAnnotations.length };
    for (const a of allAnnotations) {
      counts[a.type] = (counts[a.type] || 0) + 1;
    }
    return counts;
  }, [allAnnotations]);

  const currentItems = useMemo(() => {
    const byTab =
      activeTab === 'all'
        ? allAnnotations
        : allAnnotations.filter((a) => a.type === activeTab);

    const q = searchQuery.trim().toLowerCase();
    if (!q) return byTab;

    return byTab.filter((a) => {
      const surahMeta = getSurah(a.surah);
      const refStr = `${a.surah}:${a.ayahStart}`;
      return (
        a.title.en.toLowerCase().includes(q) ||
        (a.title.ur || '').toLowerCase().includes(q) ||
        (a.summary?.en || '').toLowerCase().includes(q) ||
        (a.sourceTitle || '').toLowerCase().includes(q) ||
        (surahMeta?.nameTransliterated || '').toLowerCase().includes(q) ||
        refStr.includes(q)
      );
    });
  }, [allAnnotations, activeTab, searchQuery]);

  const handleOpenShare = (ann: Annotation) => {
    const surahMeta = getSurah(ann.surah);
    const ayahData = getAyah(ann.surah, ann.ayahStart);

    if (ayahData && surahMeta) {
      setShareTarget({
        surah: ann.surah,
        ayah: ann.ayahStart,
        arabic: ayahData.arabic,
        translationEn: ayahData.translationEn,
        translationUr: ayahData.translationUr,
        surahNameEnglish: surahMeta.nameEnglish,
        surahNameArabic: surahMeta.nameArabic,
      });
    }
  };

  const handleOpenBookmark = (ann: Annotation) => {
    const surahMeta = getSurah(ann.surah);
    const ayahData = getAyah(ann.surah, ann.ayahStart);
    if (ayahData && surahMeta) {
      setFolderModalAyah({
        surah: ann.surah,
        ayah: ann.ayahStart,
        arabic: ayahData.arabic,
        translationEn: ayahData.translationEn,
        translationUr: ayahData.translationUr,
        surahName: `${surahMeta.nameTransliterated} (${surahMeta.nameArabic})`,
      });
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Full-Width Hero Banner */}
      <PageHeroBanner
        imageSrc="/images/banners/quran-banner.png"
        title="Explore Quran by Themes"
        urduTitle="موضوعاتی قرآنی انسائیکلوپیڈیا — انبیاء، واقعات، دعائیں اور نشانیاں"
        subtitle="Discover Prophets, Historical Events, Quranic Duas, Sajdah verses, Legal Ordinances, Parables, Hereafter, and Science correlations across all 114 Surahs."
        badge={
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-400/30">
            <Compass className="w-3 h-3" />
            <span>{allAnnotations.length} Verified Thematic Entries</span>
          </span>
        }
      />

      {/* Search & Filter Controls */}
      <div className="space-y-4">
        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-text-mutedLight dark:text-text-mutedDark absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search themes, Prophets (e.g. Musa), Surahs, or Ayah (e.g. 2:255)..."
            className="w-full pl-10 pr-9 py-2.5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs sm:text-sm text-text-light dark:text-text-dark placeholder-text-mutedLight/70 focus:outline-none focus:border-brand-green transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-text-mutedLight dark:text-text-mutedDark"
              aria-label="Clear filter"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 flex-wrap pb-2 border-b border-border-light dark:border-border-dark">
          {TABS.map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            const count = tabCounts[tab.id] || 0;
            if (tab.id !== 'all' && count === 0) return null;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-brand-green text-white shadow-xs'
                    : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green'
                }`}
              >
                <IconComp className="w-3.5 h-3.5" />
                <span>{tab.label.en}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-black/5 dark:bg-white/10 text-text-mutedLight dark:text-text-mutedDark'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-text-mutedLight dark:text-text-mutedDark">
        <span>
          Showing <strong className="text-text-light dark:text-text-dark">{currentItems.length}</strong> thematic entries
        </span>
        {activeTab !== 'all' && ANNOTATION_CONFIGS[activeTab] && (
          <span className="font-urdu text-sm text-brand-green dark:text-emerald-400" dir="rtl">
            {ANNOTATION_CONFIGS[activeTab].label.ur}
          </span>
        )}
      </div>

      {/* Items Grid (3 Cards Per Row on Desktop) */}
      {currentItems.length === 0 ? (
        <div className="p-10 rounded-3xl border border-dashed border-border-light dark:border-border-dark text-center space-y-2">
          <p className="text-sm font-bold text-text-light dark:text-text-dark">No matching themes found</p>
          <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
            Try clearing the search box or switching to All Themes.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {currentItems.map((item) => {
            const surahMeta = getSurah(item.surah);
            const ayahData = getAyah(item.surah, item.ayahStart);
            const config = ANNOTATION_CONFIGS[item.type];
            const isBookmarked = isAyahBookmarked(item.surah, item.ayahStart);

            return (
              <div
                key={item.id}
                className="p-5 rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green/50 shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <div className="space-y-3">
                  {/* Header Tag and Surah Link */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-[10px] font-bold border ${
                        config?.badgeClass || 'bg-black/5'
                      }`}
                    >
                      <span>{config?.label.en}</span>
                    </span>

                    <Link
                      to={`/quran/${item.surah}/${item.ayahStart}`}
                      state={returnState}
                      className="inline-flex items-center gap-1 text-xs font-mono font-bold text-brand-green dark:text-emerald-400 hover:underline"
                    >
                      <span>
                        {surahMeta?.nameTransliterated || `Surah ${item.surah}`} {item.surah}:{item.ayahStart}
                        {item.ayahEnd && item.ayahEnd !== item.ayahStart ? `-${item.ayahEnd}` : ''}
                      </span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>

                  {/* Title */}
                  <div>
                    <h3 className="text-base font-bold text-text-light dark:text-text-dark leading-snug">
                      {item.title.en}
                    </h3>
                    {item.title.ur && (
                      <p
                        className="font-urdu text-xs sm:text-sm text-brand-green dark:text-emerald-400 font-medium pt-1 leading-[2.2]"
                        dir="rtl"
                      >
                        {item.title.ur}
                      </p>
                    )}
                  </div>

                  {/* Live Arabic Ayah Preview */}
                  {ayahData && (
                    <div className="p-3 rounded-2xl bg-surfaceElevated-light/70 dark:bg-surfaceElevated-dark/70 border border-border-light/70 dark:border-border-dark/70 space-y-1.5">
                      <p
                        className="font-arabic text-base text-text-light dark:text-text-dark text-right leading-[2.2] line-clamp-2"
                        dir="rtl"
                      >
                        {formatAyahWithEndMarker(ayahData.arabic, item.ayahStart)}
                      </p>
                      <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark line-clamp-2 leading-relaxed italic">
                        "{ayahData.translationEn}"
                      </p>
                    </div>
                  )}

                  {/* Summary */}
                  {item.summary && (
                    <p className="text-xs text-text-mutedLight dark:text-text-mutedDark leading-relaxed line-clamp-2">
                      {item.summary.en}
                    </p>
                  )}
                </div>

                {/* Bottom-aligned Source + Actions */}
                <div className="mt-auto pt-3 space-y-3">
                  <div className="pt-2.5 border-t border-border-light dark:border-border-dark flex items-center justify-between gap-2 text-[11px] text-text-mutedLight dark:text-text-mutedDark flex-wrap">
                    <span className="font-medium truncate max-w-[180px]">
                      Source: <strong className="text-text-light dark:text-text-dark">{item.sourceTitle}</strong>
                    </span>
                    {item.hadithRef && (
                      <span className="font-mono text-[10px] text-brand-gold font-bold">
                        {item.hadithRef.collection} #{item.hadithRef.number}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-border-light dark:border-border-dark">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleOpenShare(item)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-xs font-semibold text-text-light dark:text-text-dark hover:border-brand-green transition-all"
                        title="Generate shareable graphic card"
                      >
                        <Share2 className="w-3.5 h-3.5 text-brand-gold" />
                        <span>Share</span>
                      </button>

                      <button
                        onClick={() => handleOpenBookmark(item)}
                        className={`p-1.5 rounded-xl border transition-all ${
                          isBookmarked
                            ? 'bg-brand-gold/15 border-brand-gold/40 text-brand-gold'
                            : 'border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-gold'
                        }`}
                        title="Bookmark Ayah"
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-brand-gold' : ''}`} />
                      </button>
                    </div>

                    <Link
                      to={`/quran/${item.surah}/${item.ayahStart}`}
                      state={returnState}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-green text-white text-xs font-semibold hover:bg-brand-greenHover transition-all shadow-xs"
                    >
                      <span>Read Ayah</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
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

      {/* Bookmark Folder Modal */}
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
