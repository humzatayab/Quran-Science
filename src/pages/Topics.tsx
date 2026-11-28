import React, { useState } from 'react';
import { Filter, Layers } from 'lucide-react';
import { getAllTopics, getCategories } from '../lib/dataLoader';
import { TopicCard } from '../components/TopicCard';
import { useSettings } from '../hooks/useSettings';

export const Topics: React.FC = () => {
  const { language } = useSettings();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filterStrength, setFilterStrength] = useState<string>('all');

  const categories = getCategories();
  const allTopics = getAllTopics();

  const filteredTopics = allTopics.filter((t) => {
    const matchesCat = selectedCategory === 'all' || t.category === selectedCategory;
    const matchesStrength = filterStrength === 'all' || t.interpretationStrength === filterStrength;
    return matchesCat && matchesStrength;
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
      {/* Title & Description */}
      <div className="space-y-2 pb-4 border-b border-border-light dark:border-border-dark">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
            {title}
          </h1>
          {language !== 'ur' && (
            <span className="font-urdu text-xl text-brand-green dark:text-emerald-400 font-bold" dir="rtl">
              علمی موضوعات
            </span>
          )}
        </div>
        <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark">
          {subtitle}
        </p>
      </div>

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

        {/* Category Chips with Clean Multiline Wrapping (No Horizontal Scrollbar) */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-brand-green text-white shadow-sm font-bold'
                : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
            }`}
          >
            All Domains ({allTopics.length})
          </button>

          {categories.map((c) => {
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

      {/* Responsive Topic Cards Grid */}
      {filteredTopics.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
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
