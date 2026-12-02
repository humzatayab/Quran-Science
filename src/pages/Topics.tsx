import React, { useState } from 'react';
import { Filter, Layers } from 'lucide-react';
import { getAllTopics, getCategories } from '../lib/dataLoader';
import { TopicCard } from '../components/TopicCard';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { useSettings } from '../hooks/useSettings';

const TOPIC_PILLARS: Array<{
  id: string;
  label: string;
  labelUr: string;
  categories: string[] | null;
}> = [
  { id: 'all', label: 'All Topics', labelUr: 'تمام موضوعات', categories: null },
  {
    id: 'science',
    label: 'Science & Cosmos',
    labelUr: 'سائنس اور کائنات',
    categories: ['physics', 'astronomy', 'biology', 'earth-science', 'medicine', 'oceanography', 'environment', 'math-time', 'technology'],
  },
  {
    id: 'history-health',
    label: 'History & Health',
    labelUr: 'تاریخ اور صحت',
    categories: ['history', 'health-lifestyle'],
  },
  { id: 'real-life', label: 'Real Life & Akhlaq', labelUr: 'روزمرہ زندگی', categories: ['real-life'] },
  { id: 'marriage-family', label: 'Marriage & Family', labelUr: 'شادی اور خاندان', categories: ['marriage-family'] },
  { id: 'hadith-studies', label: 'Hadith Studies', labelUr: 'احادیث کا مطالعہ', categories: ['hadith-studies'] },
  { id: 'study-ilm', label: 'Study & Ilm', labelUr: 'تعلیم اور علم', categories: ['study-ilm'] },
];

export const Topics: React.FC = () => {
  const { language } = useSettings();
  const [selectedPillar, setSelectedPillar] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filterStrength, setFilterStrength] = useState<string>('all');

  const categories = getCategories();
  const allTopics = getAllTopics();

  const activePillarDef = TOPIC_PILLARS.find((p) => p.id === selectedPillar) || TOPIC_PILLARS[0];

  const visibleCategories = activePillarDef.categories
    ? categories.filter((c) => activePillarDef.categories!.includes(c.id))
    : categories;

  const filteredTopics = allTopics.filter((t) => {
    const matchesPillar =
      !activePillarDef.categories || activePillarDef.categories.includes(t.category);
    const matchesCat = selectedCategory === 'all' || t.category === selectedCategory;
    const matchesStrength = filterStrength === 'all' || t.interpretationStrength === filterStrength;
    return matchesPillar && matchesCat && matchesStrength;
  });

  const title =
    language === 'ur'
      ? 'علمی موضوعات'
      : language === 'ar'
      ? 'المواضيع المعرفية'
      : 'Knowledge Topics';

  const subtitle =
    language === 'ur'
      ? `قرآن مجید، مستند احادیث اور علمی و سائنسی حقائق پر مشتمل ${allTopics.length} جامع موضوعات کا تفصیلی جائزہ۔`
      : language === 'ar'
      ? `استكشف ${allTopics.length} موضوعاً شاملاً يربط نصوص القرآن والحديث بالعلوم والتاريخ والحياة.`
      : `Explore ${allTopics.length} comprehensive investigations mapping Quranic wisdom and authentic Hadith to verified science, history, and human knowledge.`;

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Full-Width Hero Banner */}
      <PageHeroBanner
        imageSrc="/images/banners/topics-banner.png"
        title={title}
        urduTitle={language !== 'ur' ? 'علمی موضوعات' : undefined}
        subtitle={subtitle}
        badge={
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-400/30">
            <Layers className="w-3 h-3" />
            <span>{allTopics.length} Verified Investigations</span>
          </span>
        }
      />

      {/* Filter Bar with Smooth Horizontal Scrolling */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-brand-green" />
            <span>Filter by Domain</span>
          </span>

          <span className="text-xs font-mono font-semibold text-brand-green dark:text-emerald-400">
            {filteredTopics.length} {filteredTopics.length === 1 ? 'Topic' : 'Topics'}
          </span>
        </div>

        {/* Main Pillar Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {TOPIC_PILLARS.map((pillar) => {
            const count = pillar.categories
              ? allTopics.filter((t) => pillar.categories!.includes(t.category)).length
              : allTopics.length;
            const active = selectedPillar === pillar.id;
            return (
              <button
                key={pillar.id}
                onClick={() => {
                  setSelectedPillar(pillar.id);
                  setSelectedCategory('all');
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  active
                    ? 'bg-brand-green text-white border-brand-green shadow-sm'
                    : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark text-text-light dark:text-text-dark hover:border-brand-green/50'
                }`}
              >
                {language === 'ur' ? pillar.labelUr : pillar.label}{' '}
                <span className="opacity-75 font-mono">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Sub-Domain Chips (shown when multiple sub-domains exist in selected pillar) */}
        {visibleCategories.length > 1 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-brand-green/15 text-brand-green dark:text-emerald-400 border border-brand-green/30 font-bold'
                  : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
              }`}
            >
              All in {activePillarDef.label}
            </button>

            {visibleCategories.map((c) => {
              const count = allTopics.filter((t) => t.category === c.id).length;
              const active = selectedCategory === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-brand-green text-white shadow-sm font-bold'
                      : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                  }`}
                >
                  {c.title.en} ({count})
                </button>
              );
            })}
          </div>
        )}

        {/* Strength Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-semibold text-text-mutedLight dark:text-text-mutedDark shrink-0">
            Correlation:
          </span>
          {['all', 'explicit', 'indicative', 'debated'].map((str) => (
            <button
              key={str}
              onClick={() => setFilterStrength(str)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium capitalize transition-all ${
                filterStrength === str
                  ? 'bg-black/10 dark:bg-white/15 text-text-light dark:text-text-dark font-bold'
                  : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
              }`}
            >
              {str === 'all' ? 'All Tiers' : str}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive Topic Cards Grid (3 Cards Per Row on Desktop) */}
      {filteredTopics.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredTopics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      ) : (
        <div className="p-8 text-center rounded-2xl border border-dashed border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark space-y-3">
          <Layers className="w-8 h-8 mx-auto text-brand-gold opacity-60" />
          <p className="text-sm">No topics match the selected category and filter.</p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setFilterStrength('all');
            }}
            className="px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};
