import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Compass, ChevronRight } from 'lucide-react';
import { getTopicsByCategory, getCategory, getCategories } from '../lib/dataLoader';
import { TopicCard } from '../components/TopicCard';
import { CategoryId } from '../types';

export const Category: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const categoryId = id as CategoryId;
  const category = getCategory(categoryId);
  const topics = getTopicsByCategory(categoryId);
  const allCategories = getCategories();

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Back button */}
      <div>
        <Link
          to="/topics"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Topics</span>
        </Link>
      </div>

      {/* Category Header */}
      <div className="pb-4 border-b border-border-light dark:border-border-dark space-y-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h1 className="text-2xl sm:text-3xl font-extrabold capitalize text-text-light dark:text-text-dark">
            {category ? category.title.en : id?.replace('-', ' ')}
          </h1>
          <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-brand-green/10 text-brand-green dark:text-emerald-400">
            {topics.length} {topics.length === 1 ? 'Topic' : 'Topics'}
          </span>
        </div>

        {category && (
          <div>
            <p className="font-urdu text-base sm:text-lg text-brand-green dark:text-emerald-400" dir="rtl">
              {category.title.ur}
            </p>
            <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark mt-1">
              {category.description.en}
            </p>
          </div>
        )}
      </div>

      {/* Topics Grid */}
      {topics.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {topics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      ) : (
        <div className="p-8 text-center rounded-2xl border border-dashed border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark space-y-3">
          <Compass className="w-8 h-8 mx-auto text-brand-gold opacity-60" />
          <p className="text-sm">No topics currently mapped under this specific scientific category.</p>
          <Link
            to="/topics"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold"
          >
            <span>Browse Full Topics Catalog</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Other Categories Strip */}
      <div className="pt-6 border-t border-border-light dark:border-border-dark space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark">
          Explore Other Domains
        </h3>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {allCategories
            .filter((c) => c.id !== categoryId)
            .map((c) => (
              <Link
                key={c.id}
                to={`/category/${c.id}`}
                className="px-3 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-xs font-semibold text-text-light dark:text-text-dark hover:border-brand-green whitespace-nowrap shrink-0 transition-all"
              >
                {c.title.en}
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
};
