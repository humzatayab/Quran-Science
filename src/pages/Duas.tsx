import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  HeartHandshake,
  Search,
  X,
  Copy,
  Check,
  Share2,
  ArrowRight,
  ShieldCheck,
  Bookmark,
} from 'lucide-react';
import { getAllDuas } from '../lib/dataLoader';
import { DuaItem } from '../types';
import { ShareCardModal } from '../components/ShareCardModal';
import { ShareCardAyah } from '../lib/shareCard';
import { useBookmarks } from '../hooks/useBookmarks';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { CardStatusBadges } from '../components/CardStatusBadges';

const CATEGORY_TABS = [
  { id: 'all', label: { en: 'All Duas', ur: 'تمام دعائیں', romanUr: 'Tamam Duain' } },
  { id: 'daily', label: { en: 'Daily Routine', ur: 'روزمرہ کے معمولات', romanUr: 'Rozmarrah' } },
  { id: 'travel', label: { en: 'Travel & Safety', ur: 'سفر و سواری', romanUr: 'Safar' } },
  { id: 'forgiveness', label: { en: 'Forgiveness', ur: 'مغفرت و استغفار', romanUr: 'Istighfar' } },
  { id: 'protection', label: { en: 'Protection & Shield', ur: 'حفاظت و پناہ', romanUr: 'Hifazat' } },
  { id: 'healing', label: { en: 'Health & Healing', ur: 'شفاء و کشائش', romanUr: 'Shifa' } },
  { id: 'quranic', label: { en: 'Quranic Rabbana', ur: 'قرآنی دعائیں', romanUr: 'Quranic' } },
  { id: 'spiritual', label: { en: 'Spiritual & Faith', ur: 'روحانیت و ایمان', romanUr: 'Roohaniyat' } },
];

export const Duas: React.FC = () => {
  const allDuas = useMemo(() => getAllDuas(), []);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [shareTarget, setShareTarget] = useState<ShareCardAyah | null>(null);

  const { isDuaBookmarked, toggleDuaBookmark } = useBookmarks();

  const handleToggleBookmark = (dua: DuaItem, e: React.MouseEvent) => {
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
  };

  // Filter duas based on category & search query
  const filteredDuas = useMemo(() => {
    return allDuas.filter((dua) => {
      // Category filter
      if (selectedCategory !== 'all' && dua.category !== selectedCategory) {
        return false;
      }

      // Search filter
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;

      const matchEn = dua.title.en.toLowerCase().includes(q) || dua.translation.en.toLowerCase().includes(q);
      const matchUr = dua.title.ur.includes(q) || dua.translation.ur.includes(q);
      const matchRoman =
        dua.title.romanUr.toLowerCase().includes(q) ||
        dua.translation.romanUr.toLowerCase().includes(q) ||
        dua.transliteration.toLowerCase().includes(q);
      const matchArabic = dua.arabic.includes(q);
      const matchRef = dua.source.reference.toLowerCase().includes(q);

      return matchEn || matchUr || matchRoman || matchArabic || matchRef;
    });
  }, [allDuas, selectedCategory, searchQuery]);

  // Copy full Dua to clipboard
  const handleCopyDua = (dua: DuaItem, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    let text = `${dua.arabic}\n\n`;
    text += `[Pronunciation]: ${dua.transliteration}\n\n`;
    text += `[Roman Urdu]: "${dua.translation.romanUr}"\n\n`;
    text += `[Urdu]: "${dua.translation.ur}"\n\n`;
    text += `[English]: "${dua.translation.en}"\n\n`;
    text += `Reference: ${dua.source.reference} (${dua.source.grade || 'Verified'})`;

    navigator.clipboard.writeText(text);
    setCopiedId(dua.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Open share card modal
  const handleOpenShare = (dua: DuaItem, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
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
    <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10 animate-in fade-in duration-200">
      {/* Full-Width Hero Banner */}
      <PageHeroBanner
        imageSrc="/images/banners/duas-banner.png"
        title="Authentic Islamic Duas"
        urduTitle="مسنون اور قرآنی دعائیں مع مکمل ترجمہ، فضائل، اور حکمت و مقصد"
        subtitle="Verified daily supplications with full vocalized Arabic, Roman Urdu, Urdu & English translations, and authentic Hadith/Quran citations."
        badge={
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-400/30">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{allDuas.length} Authentic Supplications</span>
          </span>
        }
      />

      {/* Search & Filter Controls: Slider Removed, Wrapped Clean Buttons */}
      <section className="space-y-4 max-w-5xl mx-auto">
        {/* Search Input Box */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-green dark:text-emerald-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Dua name (e.g. Safar, Khana, Neend, Istighfar), Roman Urdu, Arabic or keyword..."
            className="w-full pl-11 pr-10 py-3 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs sm:text-sm text-text-light dark:text-text-dark placeholder-text-mutedLight/70 focus:outline-none focus:ring-2 focus:ring-brand-green shadow-xs transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-text-mutedLight dark:text-text-mutedDark"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Buttons: Wrapped cleanly without horizontal slider */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_TABS.map((tab) => {
              const isActive = selectedCategory === tab.id;
              const count =
                tab.id === 'all'
                  ? allDuas.length
                  : allDuas.filter((d) => d.category === tab.id).length;

              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 shadow-2xs ${
                    isActive
                      ? 'bg-brand-green text-white shadow-xs font-bold'
                      : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green hover:text-text-light'
                  }`}
                >
                  <span>{tab.label.en}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                      isActive ? 'bg-white/20 text-white' : 'bg-black/5 dark:bg-white/10'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="text-xs font-mono font-medium text-brand-gold shrink-0">
            Showing {filteredDuas.length} of {allDuas.length} Duas
          </span>
        </div>
      </section>

      {/* 3-Column Bento Grid of Dua Cards */}
      <section>
        {filteredDuas.length === 0 ? (
          <div className="p-8 sm:p-12 text-center rounded-3xl border border-dashed border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3 max-w-xl mx-auto">
            <HeartHandshake className="w-10 h-10 text-brand-gold opacity-50 mx-auto" />
            <h3 className="text-base font-bold text-text-light dark:text-text-dark">
              No Duas Found for "{searchQuery}"
            </h3>
            <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark max-w-sm mx-auto">
              Try searching with another keyword (e.g. travel, meal, sleep, forgiveness, or health) or pick another category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredDuas.map((dua) => {
              const isQuranic = dua.source.type === 'quran' || dua.source.type === 'both';

              return (
                <Link
                  key={dua.id}
                  to={`/duas/${dua.slug}`}
                  className="group relative overflow-hidden rounded-3xl border border-border-light dark:border-border-dark bg-gradient-to-b from-surface-light to-surfaceElevated-light dark:from-surface-dark dark:to-surfaceElevated-dark hover:border-brand-green/60 dark:hover:border-emerald-400/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Dua Category Artwork Header */}
                  <div className="relative h-32 sm:h-36 w-full overflow-hidden bg-[#09120F]">
                    <CardStatusBadges type="dua" slug={dua.slug} />
                    <img
                      src={`/images/duas/${dua.category}.png`}
                      alt={dua.title.en}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-lg bg-black/55 backdrop-blur-md text-emerald-300 border border-emerald-400/30">
                        {dua.category}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-md border backdrop-blur-md ${
                            isQuranic
                              ? 'bg-amber-950/75 text-amber-300 border-amber-400/30'
                              : 'bg-emerald-950/75 text-emerald-300 border-emerald-400/30'
                          }`}
                        >
                          {isQuranic ? 'Quranic Dua' : 'Hadith Masnoon'}
                        </span>

                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-black/55 backdrop-blur-md text-white/85 border border-white/15">
                          {dua.source.grade || 'Sahih'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                    <div className="space-y-3.5">
                      {/* Titles */}
                      <div>
                        <h2 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors leading-snug line-clamp-1">
                          {dua.title.en}
                        </h2>
                        <p className="font-urdu text-sm sm:text-base text-brand-green dark:text-emerald-400 font-medium leading-[2.2] mt-0.5 truncate" dir="rtl">
                          {dua.title.ur}
                        </p>
                        <p className="text-[11px] font-medium text-brand-gold italic truncate mt-0.5">
                          {dua.title.romanUr}
                        </p>
                      </div>

                      {/* Arabic Text Snippet */}
                      <div className="p-3.5 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light/60 dark:border-border-dark/60 text-center" dir="rtl">
                        <p className="font-arabic-prose text-base sm:text-lg text-text-light dark:text-text-dark leading-[2.4] line-clamp-2">
                          {dua.arabic}
                        </p>
                      </div>

                      {/* Roman Urdu Translation preview */}
                      <div className="space-y-1 text-xs text-text-mutedLight dark:text-text-mutedDark">
                        <p className="line-clamp-2 leading-relaxed">
                          <strong className="text-text-light dark:text-text-dark font-sans">Roman Urdu:</strong> "{dua.translation.romanUr}"
                        </p>
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="mt-5 pt-3.5 border-t border-border-light dark:border-border-dark flex items-center justify-between gap-2 text-xs">
                    <span className="text-[11px] font-semibold text-text-mutedLight dark:text-text-mutedDark truncate max-w-[130px]">
                      {dua.source.reference}
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={(e) => handleToggleBookmark(dua, e)}
                        className={`p-1.5 rounded-lg border text-xs transition-colors ${
                          isDuaBookmarked(dua.id)
                            ? 'bg-brand-gold text-white border-brand-gold'
                            : 'border-border-light dark:border-border-dark hover:border-brand-gold text-text-mutedLight hover:text-brand-gold'
                        }`}
                        title={isDuaBookmarked(dua.id) ? 'Remove Bookmark' : 'Bookmark Dua'}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isDuaBookmarked(dua.id) ? 'fill-current' : ''}`} />
                      </button>

                      <button
                        onClick={(e) => handleOpenShare(dua, e)}
                        className="p-1.5 rounded-lg border border-border-light dark:border-border-dark hover:border-brand-green text-text-mutedLight hover:text-brand-green transition-all"
                        title="Share Image Card"
                      >
                        <Share2 className="w-3.5 h-3.5 text-brand-gold" />
                      </button>

                      <button
                        onClick={(e) => handleCopyDua(dua, e)}
                        className={`p-1.5 rounded-lg border text-xs transition-colors ${
                          copiedId === dua.id
                            ? 'bg-emerald-500 text-white border-emerald-500'
                            : 'border-border-light dark:border-border-dark hover:border-brand-green text-text-mutedLight hover:text-brand-green'
                        }`}
                        title="Copy Dua"
                      >
                        {copiedId === dua.id ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <span className="inline-flex items-center gap-1 font-bold text-brand-green dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform text-xs ml-1">
                        <span>Read Dua</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Spiritual Callout Strip with Spot Art */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3.5">
          <img
            src="/images/characters/muslim-man-dua.png"
            alt="Supplication"
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover shrink-0 border border-brand-green/20"
          />
          <div>
            <h3 className="text-sm font-bold text-text-light dark:text-text-dark">
              Dua is the Essence of Worship
            </h3>
            <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
              Every Dua includes verified Arabic, Roman Urdu, Urdu &amp; English translations with authentic Hadith citations.
            </p>
          </div>
        </div>
        <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 shrink-0">
          100% Authentic
        </span>
      </section>

      {/* Share Image Card Modal */}
      {shareTarget && (
        <ShareCardModal
          isOpen={!!shareTarget}
          onClose={() => setShareTarget(null)}
          ayah={shareTarget}
        />
      )}
    </div>
  );
};
