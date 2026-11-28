import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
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
} from 'lucide-react';
import { getAllAnnotations, ANNOTATION_CONFIGS } from '../lib/linkIndex';
import { Annotation, AnnotationType } from '../types';
import { getSurah, getAyah } from '../lib/dataLoader';
import { ShareCardModal } from '../components/ShareCardModal';
import { ShareCardAyah } from '../lib/shareCard';

interface TabItem {
  id: AnnotationType;
  label: { en: string; ur: string };
  icon: React.FC<{ className?: string }>;
}

const TABS: TabItem[] = [
  { id: 'prophet', label: { en: 'Prophets', ur: 'انبیاء کرام' }, icon: UserCheck },
  { id: 'story', label: { en: 'Stories', ur: 'قرآنی قصے' }, icon: BookMarked },
  { id: 'event', label: { en: 'Events', ur: 'تاریخی واقعات' }, icon: Calendar },
  { id: 'dua', label: { en: 'Duas', ur: 'مسنون دعائیں' }, icon: HeartHandshake },
  { id: 'sajdah', label: { en: 'Sajdah', ur: 'سجدۂ تلاوت' }, icon: Compass },
  { id: 'law', label: { en: 'Laws', ur: 'شرعی احکام' }, icon: Scale },
  { id: 'virtue', label: { en: 'Virtues', ur: 'فضائل و برکات' }, icon: Award },
];

export const Explore: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AnnotationType>('prophet');
  const [shareTarget, setShareTarget] = useState<ShareCardAyah | null>(null);

  const allAnnotations = useMemo(() => getAllAnnotations(), []);

  const currentItems = useMemo(() => {
    return allAnnotations.filter((a) => a.type === activeTab);
  }, [allAnnotations, activeTab]);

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

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Page Header */}
      <div className="space-y-2 pb-4 border-b border-border-light dark:border-border-dark">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-brand-green/10 text-brand-green flex items-center justify-center">
            <Compass className="w-4 h-4" />
          </span>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-gold">
            Comprehensive Thematic Directory
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
          Explore Quran by Themes
        </h1>
        <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark">
          Discover prophets, historical events, supplications, prostrations, legal ordinances, and
          virtues across all 114 Surahs.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar border-b border-border-light dark:border-border-dark">
        {TABS.map((tab) => {
          const IconComp = tab.icon;
          const isActive = activeTab === tab.id;
          const count = allAnnotations.filter((a) => a.type === tab.id).length;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-brand-green text-white shadow-xs'
                  : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green'
              }`}
            >
              <IconComp className="w-4 h-4" />
              <span>{tab.label.en}</span>
              <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                isActive ? 'bg-white/20 text-white' : 'bg-black/5 dark:bg-white/10 text-text-mutedLight'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentItems.map((item) => {
          const surahMeta = getSurah(item.surah);
          const config = ANNOTATION_CONFIGS[item.type];

          return (
            <div
              key={item.id}
              className="p-5 sm:p-6 rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-3.5 hover:border-brand-green/50 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div className="space-y-2">
                {/* Header Tag and Surah Link */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-[10px] font-bold border ${config?.badgeClass || 'bg-black/5'}`}
                  >
                    <span>{config?.label.en}</span>
                  </span>

                  <Link
                    to={`/quran/${item.surah}/${item.ayahStart}`}
                    className="inline-flex items-center gap-1 text-xs font-mono font-bold text-brand-green dark:text-emerald-400 hover:underline"
                  >
                    <span>
                      Surah {surahMeta?.nameTransliterated || item.surah} {item.surah}:{item.ayahStart}
                      {item.ayahEnd && item.ayahEnd !== item.ayahStart ? `-${item.ayahEnd}` : ''}
                    </span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-base font-bold text-text-light dark:text-text-dark">
                    {item.title.en}
                  </h3>
                  {item.title.ur && (
                    <p className="font-urdu text-xs text-brand-green dark:text-emerald-400 font-medium pt-0.5" dir="rtl">
                      {item.title.ur}
                    </p>
                  )}
                </div>

                {/* Summary */}
                {item.summary && (
                  <p className="text-xs text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
                    {item.summary.en}
                  </p>
                )}

                {/* Hadith / Source citation */}
                <div className="pt-2 border-t border-border-light dark:border-border-dark flex items-center justify-between text-[11px] text-text-mutedLight dark:text-text-mutedDark">
                  <span className="font-medium">
                    Source: <strong className="text-text-light dark:text-text-dark">{item.sourceTitle}</strong>
                  </span>
                  {item.hadithRef && (
                    <span className="font-mono text-[10px] text-brand-gold font-bold">
                      {item.hadithRef.collection} #{item.hadithRef.number}
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-border-light dark:border-border-dark">
                <button
                  onClick={() => handleOpenShare(item)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-xs font-semibold text-text-light dark:text-text-dark hover:border-brand-green transition-all"
                  title="Generate shareable graphic card"
                >
                  <Share2 className="w-3.5 h-3.5 text-brand-gold" />
                  <span>Share Card</span>
                </button>

                <Link
                  to={`/quran/${item.surah}/${item.ayahStart}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-green text-white text-xs font-semibold hover:bg-brand-greenHover transition-all shadow-xs"
                >
                  <span>Read Ayah</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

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
