import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Sparkles,
  Calendar,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Compass,
  Atom,
  Eye,
  Globe2,
  HeartPulse,
  Waves,
  Landmark,
  Leaf,
  Activity,
  Clock,
  Cpu,
} from 'lucide-react';
import { getAllTopics, getCategories, getLearningPaths } from '../lib/dataLoader';
import { TopicCard } from '../components/TopicCard';
import { Map, Orbit, Dna, TreePine, Scale } from 'lucide-react';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const allTopics = getAllTopics();
  const categories = getCategories();
  const learningPaths = getLearningPaths();

  // Pick an explicit topic for Topic of the Day (e.g. expanding-universe or embryo-development-stages)
  const topicOfTheDay = allTopics.find((t) => t.slug === 'expanding-universe') || allTopics[0];
  const featuredTopics = allTopics.slice(0, 4);

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'physics': return <Atom className="w-5 h-5" />;
      case 'astronomy': return <Sparkles className="w-5 h-5" />;
      case 'biology': return <Eye className="w-5 h-5" />;
      case 'earth-science': return <Globe2 className="w-5 h-5" />;
      case 'medicine': return <HeartPulse className="w-5 h-5" />;
      case 'oceanography': return <Waves className="w-5 h-5" />;
      case 'history': return <Landmark className="w-5 h-5" />;
      case 'environment': return <Leaf className="w-5 h-5" />;
      case 'health-lifestyle': return <Activity className="w-5 h-5" />;
      case 'math-time': return <Clock className="w-5 h-5" />;
      case 'technology': return <Cpu className="w-5 h-5" />;
      default: return <Compass className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-10 sm:space-y-12 animate-in fade-in duration-200">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto space-y-4 pt-2 sm:pt-6 px-1">
        <div className="flex justify-center mb-1">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl overflow-hidden border-2 border-brand-gold/40 shadow-md p-0.5 bg-brand-green/10">
            <img src="/logo-app.png" alt="Aafaq Logo" className="w-full h-full object-cover rounded-[22px]" />
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 text-xs font-semibold tracking-wide">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Tanzil.net Verified Uthmani Quran &amp; Authentic Hadith</span>
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-text-light dark:text-text-dark leading-tight">
          Where Quranic Wisdom Meets Modern Scientific Discovery
        </h1>

        <p className="font-urdu text-xl sm:text-2xl text-brand-green dark:text-emerald-400 py-1" dir="rtl">
          قرآنی آیات، مستند احادیث اور جدید سائنسی حقائق کا ایک مکمل اور تصدیق شدہ مجموعہ
        </p>

        <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark max-w-2xl mx-auto font-sans">
          Explore objective scientific discoveries—from cosmological expansion to human embryogenesis—faithfully cross-referenced with verified scripture and authentic Hadith.
        </p>

        {/* Search Bar Input */}
        <div className="pt-2 max-w-xl mx-auto">
          <div
            onClick={() => navigate('/search')}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-sm hover:border-brand-green dark:hover:border-emerald-500 cursor-pointer transition-all"
          >
            <Search className="w-4 h-4 text-brand-green dark:text-emerald-400 shrink-0" />
            <span className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark flex-1 text-left">
              Search by science topic, ayah (e.g. 51:47), scientist, or keyword...
            </span>
            <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-text-mutedLight dark:text-text-mutedDark bg-black/5 dark:bg-white/10 rounded border border-black/5 dark:border-white/10">
              Ctrl+K
            </kbd>
          </div>
        </div>
      </section>

      {/* Topic of the Day Spotlight */}
      {topicOfTheDay && (
        <section className="p-5 sm:p-7 rounded-2xl border border-brand-gold/40 bg-gradient-to-br from-brand-goldLight/40 via-surface-light to-surface-light dark:from-brand-gold/10 dark:via-surface-dark dark:to-surface-dark shadow-sm">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="p-1 rounded-md bg-brand-gold/20 text-brand-gold">
                  <Calendar className="w-4 h-4" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">
                  Topic of the Day
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold capitalize">
                  {topicOfTheDay.interpretationStrength} Correlation
                </span>
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-text-light dark:text-text-dark">
                  {topicOfTheDay.title.en}
                </h2>
                <p className="font-urdu text-lg sm:text-xl text-brand-green dark:text-emerald-400 mt-1" dir="rtl">
                  {topicOfTheDay.title.ur}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
                {topicOfTheDay.summary.en}
              </p>

              <div className="flex items-center gap-3 text-xs font-medium text-brand-green dark:text-emerald-400 flex-wrap">
                <span className="flex items-center gap-1 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {topicOfTheDay.ayat.length} Verified {topicOfTheDay.ayat.length === 1 ? 'Ayah' : 'Ayat'}
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Peer-Reviewed Citations
                </span>
              </div>
            </div>

            <Link
              to={`/topics/${topicOfTheDay.slug}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-green hover:bg-brand-greenHover text-white font-semibold text-xs sm:text-sm shadow-sm transition-all shrink-0"
            >
              <span>Explore Study</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}

      {/* Scientific Domains Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-text-light dark:text-text-dark">
              Scientific Domains
            </h2>
            <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
              Categorized by major empirical science branches
            </p>
          </div>

          <Link
            to="/topics"
            className="text-xs font-semibold text-brand-green dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            <span>View All ({allTopics.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((cat) => {
            const count = allTopics.filter((t) => t.category === cat.id).length;
            return (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                className="p-3.5 sm:p-4 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green dark:hover:border-emerald-500 shadow-sm hover:shadow transition-all group flex flex-col justify-between"
              >
                <div className="w-8 h-8 rounded-lg bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
                  {getCategoryIcon(cat.id)}
                </div>

                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-text-light dark:text-text-dark leading-tight">
                    {cat.title.en}
                  </h3>
                  <p className="font-urdu text-[11px] text-text-mutedLight dark:text-text-mutedDark mt-0.5" dir="rtl">
                    {cat.title.ur}
                  </p>
                </div>

                <span className="text-[10px] font-mono font-medium text-brand-gold mt-2">
                  {count} {count === 1 ? 'topic' : 'topics'}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Research Topics Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-text-light dark:text-text-dark">
              Featured Investigations
            </h2>
            <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
              Core studies mapping cosmological and biological sciences to divine signs
            </p>
          </div>

          <Link
            to="/topics"
            className="text-xs font-semibold text-brand-green dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            <span>See All Topics</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {featuredTopics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      </section>

      {/* Curated Learning Paths Showcase */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-brand-green dark:text-emerald-400 font-bold text-xs uppercase tracking-wider mb-1">
              <Map className="w-3.5 h-3.5" />
              <span>Step-by-Step Tracks</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-text-light dark:text-text-dark">
              Curated Learning Paths
            </h2>
            <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
              Sequential research tracks structured around core themes of creation and existence
            </p>
          </div>

          <Link
            to="/paths"
            className="text-xs font-semibold text-brand-green dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            <span>Explore All Paths</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {learningPaths.map((lp) => (
            <Link
              key={lp.id}
              to={`/paths/${lp.id}`}
              className="p-4 sm:p-5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green/40 dark:hover:border-emerald-500/40 shadow-sm hover:shadow transition-all group flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                  {lp.id === 'cosmos' ? (
                    <Orbit className="w-5 h-5" />
                  ) : lp.id === 'human-body' ? (
                    <Dna className="w-5 h-5" />
                  ) : lp.id === 'earth-oceans' ? (
                    <Globe2 className="w-5 h-5" />
                  ) : lp.id === 'history-archaeology' ? (
                    <Landmark className="w-5 h-5" />
                  ) : lp.id === 'health-lifestyle' ? (
                    <HeartPulse className="w-5 h-5" />
                  ) : lp.id === 'math-time-balance' ? (
                    <Scale className="w-5 h-5" />
                  ) : (
                    <TreePine className="w-5 h-5" />
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-text-light dark:text-text-dark group-hover:text-brand-green transition-colors">
                    {lp.title.en}
                  </h3>
                  <p className="font-urdu text-xs text-brand-green dark:text-emerald-400 font-medium leading-[2.2] pt-0.5" dir="rtl">
                    {lp.title.ur}
                  </p>
                </div>

                <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark line-clamp-2 leading-relaxed">
                  {lp.description.en}
                </p>
              </div>

              <div className="pt-3 border-t border-border-light dark:border-border-dark mt-3 flex items-center justify-between text-[11px] font-semibold text-brand-gold">
                <span>{lp.topicIds.length} Sequential Topics</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
