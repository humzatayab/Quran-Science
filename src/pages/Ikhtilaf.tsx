import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Scale, ArrowRight, BookOpen, Youtube, CheckCircle2, Clock, Globe, Filter } from 'lucide-react';
import { IKHTILAF_TOPICS } from '../data/ikhtilafTopics';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { CardStatusBadges } from '../components/CardStatusBadges';
import { IkhtilafAudioPlayer } from '../components/IkhtilafAudioPlayer';
import { useSettings } from '../hooks/useSettings';

const CATEGORY_FILTERS = [
  { id: 'all', labelEn: 'All Studies', labelRoman: 'Sabhi Masail', labelUr: 'تمام مسائل' },
  { id: 'Salah', labelEn: 'Salah & Jamaat', labelRoman: 'Namaz (Salah)', labelUr: 'نماز اور جماعت' },
  { id: 'Taharah', labelEn: 'Taharah & Wudu', labelRoman: 'Taharah & Wudu', labelUr: 'طہارت و وضو' },
  { id: 'Ramadan', labelEn: 'Ramadan & Eid', labelRoman: 'Roza & Eid', labelUr: 'روزہ، رمضان و عید' },
  { id: 'Zakat', labelEn: 'Zakat & Finance', labelRoman: 'Zakat & Qurbani', labelUr: 'زکوٰۃ و مالی مسائل' },
  { id: 'Family', labelEn: 'Nikah & Family', labelRoman: 'Nikah & Talaq', labelUr: 'نکاح و طلاق' },
  { id: 'Aqeedah', labelEn: 'Aqeedah & Sunnah', labelRoman: 'Aqeedah & Adab', labelUr: 'عقیدہ و آداب' },
];

function matchesFilter(category: string, filterId: string): boolean {
  if (filterId === 'all') return true;
  if (filterId === 'Salah') return category.startsWith('Salah');
  if (filterId === 'Taharah') return category.startsWith('Taharah');
  if (filterId === 'Ramadan') return category.startsWith('Ramadan');
  if (filterId === 'Zakat') return category.startsWith('Zakat');
  if (filterId === 'Family') return category.startsWith('Family');
  if (filterId === 'Aqeedah') return category.startsWith('Aqeedah');
  return category === filterId;
}

export const Ikhtilaf: React.FC = () => {
  const { language } = useSettings();
  const [selectedLangView, setSelectedLangView] = useState<'roman' | 'en' | 'ur'>(
    language === 'ur' ? 'ur' : 'roman'
  );
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredTopics = useMemo(
    () => IKHTILAF_TOPICS.filter((t) => matchesFilter(t.category, activeCategory)),
    [activeCategory]
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8 pb-12">
      {/* Full-Width Hero Banner */}
      <PageHeroBanner
        imageSrc="/images/banners/ikhtilaf-banner.png"
        badge={
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-200 text-[11px] font-bold border border-amber-400/30">
            <Scale className="w-3 h-3" />
            <span>Ikhtilafi Masail &amp; Tahqeeq • {IKHTILAF_TOPICS.length} Studies</span>
          </span>
        }
        title={
          selectedLangView === 'ur' ? (
            <span className="font-urdu leading-relaxed" dir="rtl">
              اختلافی مسائل اور قرآن و حدیث کی روشنی میں تحقیق
            </span>
          ) : selectedLangView === 'roman' ? (
            'Ikhtilafi Masail — Quran & Sahih Hadith'
          ) : (
            'Fiqhi Ikhtilaf & Evidence-Based Tahqeeq'
          )
        }
        subtitle={
          selectedLangView === 'ur' ? (
            <span className="font-urdu block text-right leading-loose" dir="rtl">
              امتِ مسلمہ کے فقہی مسائل کا غیر جانبدارانہ، باادب اور 5 مرحلہ وار جائزہ۔
            </span>
          ) : selectedLangView === 'roman' ? (
            'Masalik ke darmiyan ikhtilafi masail ko 5 aasan steps mein samjhein — dono taraf ke dalail, YouTube clips aur Sahih Hadith se khulasa.'
          ) : (
            'An objective, respectful 5-step guide to juristic differences within the Ummah grounded in the Quran and Sahih Hadith.'
          )
        }
      >
        {/* Quick Script View Switcher */}
        <div className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-1 rounded-full border border-white/15 bg-black/40 backdrop-blur-md p-1">
          <span className="hidden sm:flex pl-2 pr-1 text-white/70 items-center">
            <Globe className="w-3.5 h-3.5" />
          </span>
          <button
            type="button"
            onClick={() => setSelectedLangView('roman')}
            className={`flex-1 sm:flex-none h-7 px-2.5 sm:px-3 rounded-full text-[11px] font-bold flex items-center justify-center whitespace-nowrap transition-all ${
              selectedLangView === 'roman'
                ? 'bg-brand-green text-white shadow-sm'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`}
          >
            Roman Urdu
          </button>
          <button
            type="button"
            onClick={() => setSelectedLangView('en')}
            className={`flex-1 sm:flex-none h-7 px-2.5 sm:px-3 rounded-full text-[11px] font-bold flex items-center justify-center whitespace-nowrap transition-all ${
              selectedLangView === 'en'
                ? 'bg-brand-green text-white shadow-sm'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setSelectedLangView('ur')}
            className={`flex-1 sm:flex-none h-7 px-3 rounded-full text-[11px] font-bold flex items-center justify-center whitespace-nowrap transition-all ${
              selectedLangView === 'ur'
                ? 'bg-brand-green text-white shadow-sm'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`}
          >
            <span className="font-urdu leading-none pb-0.5">اردو</span>
          </button>
        </div>
      </PageHeroBanner>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-text-mutedLight dark:text-text-mutedDark mr-1">
          <Filter className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400" />
          <span className="hidden sm:inline">Category:</span>
        </span>
        {CATEGORY_FILTERS.map((cat) => {
          const count = IKHTILAF_TOPICS.filter((t) => matchesFilter(t.category, cat.id)).length;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                isActive
                  ? 'bg-brand-green text-white border-brand-green shadow-sm'
                  : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green/40 hover:text-text-light dark:hover:text-text-dark'
              }`}
            >
              <span className={selectedLangView === 'ur' ? 'font-urdu text-sm leading-none' : ''}>
                {selectedLangView === 'ur'
                  ? cat.labelUr
                  : selectedLangView === 'en'
                  ? cat.labelEn
                  : cat.labelRoman}
              </span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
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

      {/* Topic Cards Grid (3 Cards Per Row on Desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredTopics.map((topic) => (
          <Link
            key={topic.slug}
            to={`/ikhtilaf/${topic.slug}`}
            className="group relative overflow-hidden flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-border-light dark:border-border-dark sepia:border-border-sepia bg-surface-light dark:bg-surface-dark sepia:bg-surface-sepia hover:border-brand-green/50 dark:hover:border-emerald-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            {/* Topic Artwork Header */}
            <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-gradient-to-br from-[#0B2018] via-[#133829] to-[#1D2D24]">
              <CardStatusBadges type="ikhtilaf" slug={topic.slug} />
              <Scale className="absolute right-4 top-4 w-16 h-16 text-amber-400/10 pointer-events-none" />
              <img
                src={`/images/ikhtilaf/${topic.slug}.png`}
                alt={topic.titleEn}
                loading="lazy"
                onError={(e) => {
                  if (!e.currentTarget.dataset.fallbackApplied) {
                    e.currentTarget.dataset.fallbackApplied = '1';
                    e.currentTarget.src = '/images/banners/ikhtilaf-banner.png';
                  }
                }}
                className="relative z-10 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute z-20 bottom-2.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-950/75 backdrop-blur-md text-amber-300 text-[11px] font-bold border border-amber-400/30">
                  <Scale className="w-3 h-3" />
                  <span>{topic.category}</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-md text-[11px] text-white/85 font-medium border border-white/15">
                  <Clock className="w-3 h-3" />
                  {topic.readTime}
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex flex-col flex-1">
              <div className="space-y-4">
              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors">
                  {selectedLangView === 'en' ? topic.titleEn : topic.titleRomanUr}
                </h2>
                <p className="font-urdu text-lg text-brand-green dark:text-emerald-400 font-bold" dir="rtl">
                  {topic.titleUr}
                </p>
              </div>

              <p
                className={`text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed ${
                  selectedLangView === 'ur' ? 'font-urdu text-right text-base leading-loose' : ''
                }`}
                dir={selectedLangView === 'ur' ? 'rtl' : 'ltr'}
              >
                {selectedLangView === 'ur'
                  ? topic.taglineUr
                  : selectedLangView === 'roman'
                  ? topic.taglineRomanUr
                  : topic.taglineEn}
              </p>

              {/* Quick Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="w-3 h-3" />
                  {topic.step4.evidences.length} Quran &amp; Sahih Hadith Proofs
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-700 dark:text-rose-300">
                  <Youtube className="w-3 h-3" />
                  {topic.step3.videos.length} Scholar Video Clips
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-700 dark:text-blue-300">
                  <BookOpen className="w-3 h-3" />
                  5 Easy Steps
                </span>
              </div>
            </div>

            {/* Bottom-aligned Audio Player & Footer */}
            <div className="mt-auto pt-4 space-y-4">
              {/* Inline Compact Audio Player (Play directly without opening detail page) */}
              <IkhtilafAudioPlayer
                slug={topic.slug}
                titleRomanUr={topic.titleRomanUr}
                titleUr={topic.titleUr}
                variant="compact"
              />

              <div className="pt-4 border-t border-border-light dark:border-border-dark flex items-center justify-between text-sm font-bold text-brand-green dark:text-emerald-400">
                <span>{selectedLangView === 'en' ? 'Read Step-by-Step Study' : 'Step-by-Step Tahqeeq Parhein'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Coming Soon Footer Strip with Spot Art */}
      <div className="rounded-2xl border border-dashed border-border-light dark:border-border-dark bg-surfaceElevated-light/40 dark:bg-surfaceElevated-dark/40 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <img
            src="/images/characters/muslim-praying-salah.png"
            alt="Salah Adab"
            className="w-12 h-12 rounded-xl object-cover shrink-0 border border-brand-green/20"
          />
          <div>
            <h3 className="text-sm font-bold text-text-light dark:text-text-dark">
              Mazeed Ikhtilafi Masail Jald Add Honge
            </h3>
            <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
              Agar aap kisi aur maslay par 5-step tahqeeq chahte hain to humein batayein — woh bhi isi tarah Quran o Sahih Hadith se shamil kiya jayega.
            </p>
          </div>
        </div>
        <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 shrink-0">
          {IKHTILAF_TOPICS.length} Active Studies
        </span>
      </div>
    </div>
  );
};

export default Ikhtilaf;
