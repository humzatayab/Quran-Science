import React from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Search,
  Sparkles,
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
  BookOpen,
  Map,
  Orbit,
  Dna,
  TreePine,
  Scale,
  Calendar,
  HeartHandshake,
  Moon,
} from 'lucide-react';
import { getAllTopics, getCategories, getLearningPaths, getAllDuas } from '../lib/dataLoader';
import { getPublishedGuidesCount } from '../lib/guideLoader';
import { useSettings } from '../hooks/useSettings';
import { TopicCard } from '../components/TopicCard';
import { JumuahModeBanner } from '../components/JumuahModeBanner';
import { getCategoryImage } from '../lib/categoryImages';
import { usePathProgress } from '../hooks/usePathProgress';

interface CategoryTheme {
  gradient: string;
  glowBorder: string;
  iconBg: string;
  iconColor: string;
  badge: string;
  hoverText: string;
  dot: string;
}

const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  physics: {
    gradient: 'from-blue-500/10 via-surface-light to-surface-light dark:from-blue-950/25 dark:via-surface-dark dark:to-surface-dark',
    glowBorder: 'hover:border-blue-500/50 dark:hover:border-blue-400/50',
    iconBg: 'bg-gradient-to-br from-blue-500/20 to-indigo-500/10 border-blue-500/20',
    iconColor: 'text-blue-600 dark:text-blue-400',
    badge: 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20',
    hoverText: 'group-hover:text-blue-600 dark:group-hover:text-blue-400',
    dot: 'bg-blue-500 dark:bg-blue-400',
  },
  astronomy: {
    gradient: 'from-purple-500/10 via-surface-light to-surface-light dark:from-purple-950/25 dark:via-surface-dark dark:to-surface-dark',
    glowBorder: 'hover:border-purple-500/50 dark:hover:border-purple-400/50',
    iconBg: 'bg-gradient-to-br from-purple-500/20 to-indigo-500/10 border-purple-500/20',
    iconColor: 'text-purple-600 dark:text-purple-400',
    badge: 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/20',
    hoverText: 'group-hover:text-purple-600 dark:group-hover:text-purple-400',
    dot: 'bg-purple-500 dark:bg-purple-400',
  },
  biology: {
    gradient: 'from-emerald-500/10 via-surface-light to-surface-light dark:from-emerald-950/25 dark:via-surface-dark dark:to-surface-dark',
    glowBorder: 'hover:border-emerald-500/50 dark:hover:border-emerald-400/50',
    iconBg: 'bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border-emerald-500/20',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
    hoverText: 'group-hover:text-emerald-600 dark:group-hover:text-emerald-400',
    dot: 'bg-emerald-500 dark:bg-emerald-400',
  },
  'earth-science': {
    gradient: 'from-teal-500/10 via-surface-light to-surface-light dark:from-teal-950/25 dark:via-surface-dark dark:to-surface-dark',
    glowBorder: 'hover:border-teal-500/50 dark:hover:border-teal-400/50',
    iconBg: 'bg-gradient-to-br from-teal-500/20 to-emerald-500/10 border-teal-500/20',
    iconColor: 'text-teal-600 dark:text-teal-400',
    badge: 'bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/20',
    hoverText: 'group-hover:text-teal-600 dark:group-hover:text-teal-400',
    dot: 'bg-teal-500 dark:bg-teal-400',
  },
  medicine: {
    gradient: 'from-rose-500/10 via-surface-light to-surface-light dark:from-rose-950/25 dark:via-surface-dark dark:to-surface-dark',
    glowBorder: 'hover:border-rose-500/50 dark:hover:border-rose-400/50',
    iconBg: 'bg-gradient-to-br from-rose-500/20 to-pink-500/10 border-rose-500/20',
    iconColor: 'text-rose-600 dark:text-rose-400',
    badge: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20',
    hoverText: 'group-hover:text-rose-600 dark:group-hover:text-rose-400',
    dot: 'bg-rose-500 dark:bg-rose-400',
  },
  oceanography: {
    gradient: 'from-cyan-500/10 via-surface-light to-surface-light dark:from-cyan-950/25 dark:via-surface-dark dark:to-surface-dark',
    glowBorder: 'hover:border-cyan-500/50 dark:hover:border-cyan-400/50',
    iconBg: 'bg-gradient-to-br from-cyan-500/20 to-blue-500/10 border-cyan-500/20',
    iconColor: 'text-cyan-600 dark:text-cyan-400',
    badge: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/20',
    hoverText: 'group-hover:text-cyan-600 dark:group-hover:text-cyan-400',
    dot: 'bg-cyan-500 dark:bg-cyan-400',
  },
  history: {
    gradient: 'from-amber-500/10 via-surface-light to-surface-light dark:from-amber-950/25 dark:via-surface-dark dark:to-surface-dark',
    glowBorder: 'hover:border-amber-500/50 dark:hover:border-amber-400/50',
    iconBg: 'bg-gradient-to-br from-amber-500/20 to-orange-500/10 border-amber-500/20',
    iconColor: 'text-amber-600 dark:text-amber-400',
    badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20',
    hoverText: 'group-hover:text-amber-600 dark:group-hover:text-amber-400',
    dot: 'bg-amber-500 dark:bg-amber-400',
  },
  environment: {
    gradient: 'from-lime-500/10 via-surface-light to-surface-light dark:from-lime-950/25 dark:via-surface-dark dark:to-surface-dark',
    glowBorder: 'hover:border-lime-500/50 dark:hover:border-lime-400/50',
    iconBg: 'bg-gradient-to-br from-lime-500/20 to-emerald-500/10 border-lime-500/20',
    iconColor: 'text-lime-600 dark:text-lime-400',
    badge: 'bg-lime-500/10 text-lime-700 dark:text-lime-300 border-lime-500/20',
    hoverText: 'group-hover:text-lime-600 dark:group-hover:text-lime-400',
    dot: 'bg-lime-500 dark:bg-lime-400',
  },
  'health-lifestyle': {
    gradient: 'from-pink-500/10 via-surface-light to-surface-light dark:from-pink-950/25 dark:via-surface-dark dark:to-surface-dark',
    glowBorder: 'hover:border-pink-500/50 dark:hover:border-pink-400/50',
    iconBg: 'bg-gradient-to-br from-pink-500/20 to-rose-500/10 border-pink-500/20',
    iconColor: 'text-pink-600 dark:text-pink-400',
    badge: 'bg-pink-500/10 text-pink-700 dark:text-pink-300 border-pink-500/20',
    hoverText: 'group-hover:text-pink-600 dark:group-hover:text-pink-400',
    dot: 'bg-pink-500 dark:bg-pink-400',
  },
  'math-time': {
    gradient: 'from-violet-500/10 via-surface-light to-surface-light dark:from-violet-950/25 dark:via-surface-dark dark:to-surface-dark',
    glowBorder: 'hover:border-violet-500/50 dark:hover:border-violet-400/50',
    iconBg: 'bg-gradient-to-br from-violet-500/20 to-purple-500/10 border-violet-500/20',
    iconColor: 'text-violet-600 dark:text-violet-400',
    badge: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/20',
    hoverText: 'group-hover:text-violet-600 dark:group-hover:text-violet-400',
    dot: 'bg-violet-500 dark:bg-violet-400',
  },
  technology: {
    gradient: 'from-sky-500/10 via-surface-light to-surface-light dark:from-sky-950/25 dark:via-surface-dark dark:to-surface-dark',
    glowBorder: 'hover:border-sky-500/50 dark:hover:border-sky-400/50',
    iconBg: 'bg-gradient-to-br from-sky-500/20 to-cyan-500/10 border-sky-500/20',
    iconColor: 'text-sky-600 dark:text-sky-400',
    badge: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/20',
    hoverText: 'group-hover:text-sky-600 dark:group-hover:text-sky-400',
    dot: 'bg-sky-500 dark:bg-sky-400',
  },
};

const defaultTheme: CategoryTheme = {
  gradient: 'from-emerald-500/10 via-surface-light to-surface-light dark:from-emerald-950/25 dark:via-surface-dark dark:to-surface-dark',
  glowBorder: 'hover:border-brand-green dark:hover:border-emerald-400',
  iconBg: 'bg-brand-green/10 dark:bg-brand-green/20 border-brand-green/20',
  iconColor: 'text-brand-green dark:text-emerald-400',
  badge: 'bg-brand-green/10 text-brand-green dark:text-emerald-400 border-brand-green/20',
  hoverText: 'group-hover:text-brand-green dark:group-hover:text-emerald-400',
  dot: 'bg-brand-green dark:bg-emerald-400',
};

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { fridayModeEnabled } = useSettings();
  const allTopics = getAllTopics();
  const allDuas = getAllDuas();
  const categories = getCategories();
  const learningPaths = getLearningPaths();

  // Deterministic daily rotation based on local calendar date (updates every 24 hours)
  const now = new Date();
  const isFridayMode =
    fridayModeEnabled !== false && (now.getDay() === 5 || searchParams.get('friday') === '1');
  const dayIndex = Math.floor(
    new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 86400000
  );
  const todayLabel = now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const topicOfTheDay = allTopics.length > 0 ? allTopics[dayIndex % allTopics.length] : undefined;
  const dailyAyahTopic =
    allTopics.length > 0 ? allTopics[(dayIndex + 7) % allTopics.length] : undefined;
  const dailyAyah = dailyAyahTopic?.ayat?.[0];
  const dailyDua = allDuas.length > 0 ? allDuas[(dayIndex * 3) % allDuas.length] : undefined;
  const featuredTopics = allTopics.slice(0, 3);
  const { getPathProgress } = usePathProgress();

  const preferredDomainOrder = [
    'real-life',
    'marriage-family',
    'hadith-studies',
    'study-ilm',
    'astronomy',
    'medicine',
    'earth-science',
  ];
  const featuredCategories = [
    ...preferredDomainOrder
      .map((id) => categories.find((c) => c.id === id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c)),
    ...categories.filter((c) => !preferredDomainOrder.includes(c.id)),
  ].slice(0, 7);

  const preferredPathOrder = [
    'complete-aafaq-master-journey',
    'real-life-akhlaq-marriage',
    'ikhtilaf-salah-fiqh',
  ];
  const featuredPaths = [
    ...preferredPathOrder
      .map((id) => learningPaths.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    ...learningPaths.filter((p) => !preferredPathOrder.includes(p.id)),
  ].slice(0, 3);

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
    <div className="space-y-12 sm:space-y-16 animate-in fade-in duration-300">
      {/* Full-Width Edge-to-Edge Curved Hero Banner Section */}
      <section className="relative w-screen left-1/2 -ml-[50vw] -mt-6 overflow-hidden min-h-[370px] sm:min-h-[430px] lg:min-h-[470px] flex items-center bg-[#09120F]">
        {/* Animated Background Artwork (Ken Burns Slow Breathing) */}
        <img
          src="/images/banners/home-hero-banner.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-right select-none pointer-events-none animate-hero-kenburns"
        />

        {/* Subtle Left Scrim for Crisp Text Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070D0B]/95 via-[#070D0B]/75 sm:via-[#070D0B]/55 to-[#070D0B]/15"
        />

        {/* Floating Golden Light Motes */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          <span className="absolute top-[22%] right-[24%] w-1.5 h-1.5 rounded-full bg-amber-300/60 blur-[1px] animate-hero-mote-1" />
          <span className="absolute top-[36%] right-[14%] w-2 h-2 rounded-full bg-emerald-300/40 blur-[1.5px] animate-hero-mote-2" />
          <span className="absolute top-[52%] right-[28%] w-1 h-1 rounded-full bg-amber-200/70 animate-hero-mote-3" />
          <span className="hidden sm:block absolute top-[18%] right-[35%] w-1.5 h-1.5 rounded-full bg-amber-200/50 blur-[1px] animate-hero-mote-2" />
          <span className="hidden sm:block absolute top-[44%] right-[8%] w-1.5 h-1.5 rounded-full bg-amber-300/50 animate-hero-mote-1" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 sm:pt-12 sm:pb-20">
          <div className="max-w-2xl space-y-3.5 text-left">
            <div className="flex items-center gap-3 animate-hero-fade-up" style={{ animationDelay: '0ms' }}>
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl overflow-hidden border border-brand-gold/40 shadow-md bg-brand-green/20 shrink-0">
                <img src="/logo-app.png" alt="Aafaq Logo" className="w-full h-full object-cover" />
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold border border-emerald-400/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Tanzil.net Verified Quran &amp; Authentic Hadith</span>
              </div>
              {isFridayMode && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 text-[11px] font-bold border border-amber-300/40 shadow-sm">
                  <Moon className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                  <span>Jumu&apos;ah Mubarak</span>
                </div>
              )}
            </div>

            <h1
              className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-snug animate-hero-fade-up"
              style={{ animationDelay: '90ms' }}
            >
              Where Quranic Wisdom Meets Modern Scientific Discovery
            </h1>

            <p
              className="font-urdu text-base sm:text-xl text-emerald-300 font-bold leading-relaxed animate-hero-fade-up"
              style={{ animationDelay: '160ms' }}
              dir="rtl"
            >
              قرآنی آیات، مستند احادیث اور جدید سائنسی حقائق کا ایک مکمل اور تصدیق شدہ مجموعہ
            </p>

            <p
              className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed max-w-xl animate-hero-fade-up"
              style={{ animationDelay: '220ms' }}
            >
              Explore objective scientific discoveries—from cosmological expansion to human embryogenesis—faithfully cross-referenced with verified scripture and authentic Hadith.
            </p>

            {/* Search Bar Input */}
            <div className="pt-1 max-w-lg animate-hero-fade-up" style={{ animationDelay: '280ms' }}>
              <div
                onClick={() => navigate('/search')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate('/search');
                  }
                }}
                aria-label="Universal Search (Ctrl+K)"
                className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl border border-white/15 bg-black/45 backdrop-blur-md shadow-sm hover:border-emerald-400/70 hover:shadow-[0_0_24px_rgba(31,92,77,0.45)] cursor-pointer transition-all duration-300 select-none group"
              >
                <Search className="w-4 h-4 text-emerald-400 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-xs sm:text-sm text-white/75 flex-1 text-left truncate">
                  Search topic, ayah (e.g. 51:47), or keyword...
                </span>
                <kbd className="hidden sm:inline-block px-2.5 py-1 text-[10px] font-mono font-medium text-white/75 bg-white/10 rounded-lg border border-white/10 group-hover:text-emerald-300 transition-colors">
                  Ctrl+K
                </kbd>
              </div>
            </div>
          </div>
        </div>

        {/* Smooth Organic Curved Bottom SVG Divider */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-20"
        >
          <svg
            viewBox="0 0 1440 84"
            preserveAspectRatio="none"
            className="relative block w-full h-10 sm:h-14 lg:h-16"
          >
            {/* Subtle Glowing Emerald/Gold Accent Curve */}
            <path
              d="M0,48 C360,92 1080,0 1440,48"
              fill="none"
              stroke="rgba(52, 211, 153, 0.28)"
              strokeWidth="2.5"
            />
            {/* Seamless Page Background Fill Curve */}
            <path
              d="M0,50 C360,94 1080,2 1440,50 L1440,84 L0,84 Z"
              style={{ fill: 'var(--color-bg)' }}
            />
          </svg>
        </div>
      </section>

      {/* Circular 3D Clay Quick-Access Dock (Mega Menu Shortcuts) */}
      <section aria-label="Quick Explore Shortcuts" className="-mt-5 sm:-mt-7 relative z-20">
        <div className="rounded-3xl border border-border-light/80 dark:border-white/10 bg-surface-light/80 dark:bg-[#0B1411]/85 backdrop-blur-xl px-3 py-5 sm:px-6 sm:py-6 shadow-lg">
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3.5 sm:gap-4 justify-items-center">
            {[
              {
                to: '/topics',
                label: 'Science Topics',
                badge: `${allTopics.length}`,
                image: '/images/shortcuts/science-topics.png',
                ring: 'from-emerald-400/50 via-teal-500/20 to-emerald-900/40 group-hover:shadow-emerald-500/25',
                pill: 'bg-emerald-950/90 text-emerald-300 border-emerald-400/40',
              },
              {
                to: '/quran',
                label: 'Noble Quran',
                badge: '114',
                image: '/images/shortcuts/noble-quran.png',
                ring: 'from-amber-400/55 via-yellow-500/20 to-amber-900/40 group-hover:shadow-amber-500/25',
                pill: 'bg-amber-950/90 text-amber-300 border-amber-400/40',
              },
              {
                to: '/duas',
                label: 'Masnoon Duas',
                badge: `${allDuas.length}`,
                image: '/images/shortcuts/masnoon-duas.png',
                ring: 'from-teal-400/50 via-emerald-500/20 to-teal-900/40 group-hover:shadow-teal-500/25',
                pill: 'bg-teal-950/90 text-teal-300 border-teal-400/40',
              },
              {
                to: '/ikhtilaf',
                label: 'Ikhtilafi Masail',
                badge: '12',
                image: '/images/shortcuts/ikhtilafi-masail.png',
                ring: 'from-orange-400/50 via-amber-500/20 to-orange-900/40 group-hover:shadow-orange-500/25',
                pill: 'bg-orange-950/90 text-orange-300 border-orange-400/40',
              },
              {
                to: '/paths',
                label: 'Learning Paths',
                badge: `${learningPaths.length}`,
                image: '/images/shortcuts/learning-paths.png',
                ring: 'from-sky-400/50 via-blue-500/20 to-indigo-900/40 group-hover:shadow-sky-500/25',
                pill: 'bg-sky-950/90 text-sky-300 border-sky-400/40',
              },
              {
                to: '/roadmap',
                label: 'Deen Roadmap',
                badge: '5 Steps',
                image: '/images/shortcuts/deen-roadmap.png',
                ring: 'from-green-400/50 via-emerald-500/20 to-green-900/40 group-hover:shadow-green-500/25',
                pill: 'bg-green-950/90 text-green-300 border-green-400/40',
              },
              {
                to: '/explore',
                label: 'Surah Badges',
                badge: '180+',
                image: '/images/shortcuts/surah-badges.png',
                ring: 'from-purple-400/50 via-violet-500/20 to-purple-900/40 group-hover:shadow-purple-500/25',
                pill: 'bg-purple-950/90 text-purple-300 border-purple-400/40',
              },
              {
                to: '/guides',
                label:
                  useSettings.getState().language === 'ur'
                    ? 'سنت گائیڈ'
                    : useSettings.getState().language === 'ar'
                    ? 'دليل السنة'
                    : 'Sunnat Guide',
                badge: getPublishedGuidesCount() > 0 ? `${getPublishedGuidesCount()}` : 'How-to',
                image: '/images/shortcuts/verse-search.png',
                ring: 'from-rose-400/50 via-pink-500/20 to-rose-900/40 group-hover:shadow-rose-500/25',
                pill: 'bg-rose-950/90 text-rose-300 border-rose-400/40',
              },
              {
                to: '/bookmarks',
                label: 'Bookmarks',
                badge: 'Saved',
                image: '/images/shortcuts/bookmarks.png',
                ring: 'from-cyan-400/50 via-sky-500/20 to-cyan-900/40 group-hover:shadow-cyan-500/25',
                pill: 'bg-cyan-950/90 text-cyan-300 border-cyan-400/40',
              },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex flex-col items-center gap-2 text-center w-full max-w-[106px] py-1"
              >
                <div className="relative">
                  <div
                    className={`w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full p-[2px] bg-gradient-to-br shadow-md group-hover:shadow-xl group-hover:-translate-y-1.5 group-hover:scale-105 transition-all duration-300 ${item.ring}`}
                  >
                    <div className="w-full h-full rounded-full overflow-hidden bg-[#09120F] ring-1 ring-inset ring-white/10">
                      <img
                        src={item.image}
                        alt={item.label}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-500"
                      />
                    </div>
                  </div>
                  <span
                    className={`absolute -top-1 -right-1.5 px-1.5 py-0.5 rounded-full text-[9px] font-mono font-bold border shadow-sm backdrop-blur-md ${item.pill}`}
                  >
                    {item.badge}
                  </span>
                </div>
                <span className="text-[11px] sm:text-xs font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors leading-tight">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Jumu'ah (Friday) Special Mode Banner & Sunnah Checklist */}
      {isFridayMode && <JumuahModeBanner />}

      {/* Today on Aafaq — Daily Rotating Bento Digest */}
      {topicOfTheDay && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/15 text-amber-700 dark:text-brand-gold border border-brand-gold/30 text-xs font-bold uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5" />
                <span>Aaj Ka Paigham • Daily Digest</span>
              </span>
              <span className="text-xs font-mono text-text-mutedLight dark:text-text-mutedDark">
                {todayLabel}
              </span>
            </div>
            <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
              Updates Automatically Every 24h
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left 7 Cols: Topic of the Day Spotlight */}
            <div className="lg:col-span-7 relative overflow-hidden p-6 sm:p-8 rounded-3xl border border-brand-gold/40 bg-[#09120F] shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col justify-between min-h-[290px]">
              <img
                src={`/images/topics/${topicOfTheDay.slug}.png`}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-right opacity-55 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#070D0B]/95 via-[#070D0B]/80 to-[#070D0B]/35 pointer-events-none"
              />

              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/20 text-brand-gold border border-brand-gold/30 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Topic of the Day</span>
                  </span>
                  <span className="text-xs px-3 py-1 rounded-full bg-emerald-950/75 text-emerald-300 font-bold capitalize border border-emerald-400/30">
                    {topicOfTheDay.interpretationStrength} Correlation
                  </span>
                </div>

                <div>
                  <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {topicOfTheDay.title.en}
                  </h2>
                  <p className="font-urdu text-lg sm:text-2xl text-emerald-300 mt-1 leading-[2.2]" dir="rtl">
                    {topicOfTheDay.title.ur}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-xl">
                  {topicOfTheDay.summary.en}
                </p>
              </div>

              <div className="relative z-10 pt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-xs font-medium text-emerald-300 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/30 font-mono text-[11px] font-bold">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{topicOfTheDay.ayat.length} Verified {topicOfTheDay.ayat.length === 1 ? 'Ayah' : 'Ayat'}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-white/85 font-medium text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Peer-Reviewed</span>
                  </span>
                </div>

                <Link
                  to={`/topics/${topicOfTheDay.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-brand-green to-brand-greenHover hover:brightness-110 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200 shrink-0 group/btn"
                >
                  <span>Explore Full Study</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right 5 Cols: Daily Ayah + Daily Dua Stacked Cards */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              {/* Daily Ayah Reflection */}
              {dailyAyah && (
                <Link
                  to={`/quran/${dailyAyah.surah}/${dailyAyah.ayah}`}
                  className="relative overflow-hidden p-5 rounded-3xl border border-emerald-500/30 bg-[#09120F] shadow-sm hover:shadow-xl hover:border-emerald-400/60 transition-all duration-300 group flex-1 flex flex-col justify-between"
                >
                  <img
                    src="/images/characters/open-quran-glow.png"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-[#070D0B]/95 via-[#070D0B]/85 to-[#070D0B]/60 pointer-events-none"
                  />

                  <div className="relative z-10 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-bold uppercase tracking-wider">
                        <BookOpen className="w-3 h-3" />
                        <span>Ayah of the Day</span>
                      </span>
                      <span className="text-[11px] font-mono font-bold text-brand-gold">
                        {dailyAyah.surahNameEnglish} {dailyAyah.surah}:{dailyAyah.ayah}
                      </span>
                    </div>

                    <p className="font-arabic text-base sm:text-lg text-white leading-[2.2] line-clamp-2 text-right" dir="rtl">
                      {dailyAyah.arabic}
                    </p>
                    <p className="text-xs text-white/80 line-clamp-2 leading-relaxed">
                      "{dailyAyah.translationEn}"
                    </p>
                    {dailyAyah.translationUr && (
                      <p className="font-urdu text-xs sm:text-sm text-emerald-300/90 line-clamp-1 leading-[2.2] text-right" dir="rtl">
                        {dailyAyah.translationUr}
                      </p>
                    )}
                  </div>

                  <div className="relative z-10 pt-3 mt-2 border-t border-white/10 flex items-center justify-between text-xs font-bold text-emerald-300">
                    <span>Read Ayah in Context</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              )}

              {/* Daily Masnoon Dua */}
              {dailyDua && (
                <Link
                  to={`/duas/${dailyDua.slug}`}
                  className="relative overflow-hidden p-5 rounded-3xl border border-brand-gold/30 bg-[#09120F] shadow-sm hover:shadow-xl hover:border-brand-gold/60 transition-all duration-300 group flex-1 flex flex-col justify-between"
                >
                  <img
                    src={`/images/duas/${dailyDua.category}.png`}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-[#070D0B]/95 via-[#070D0B]/85 to-[#070D0B]/55 pointer-events-none"
                  />

                  <div className="relative z-10 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-gold/20 text-amber-300 border border-brand-gold/30 text-[10px] font-bold uppercase tracking-wider">
                        <HeartHandshake className="w-3 h-3" />
                        <span>Dua of the Day</span>
                      </span>
                      <span className="text-[10px] uppercase font-bold text-emerald-300 bg-emerald-950/70 px-2 py-0.5 rounded-md border border-emerald-400/25">
                        {dailyDua.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-white line-clamp-1 group-hover:text-amber-300 transition-colors">
                        {dailyDua.title.en}
                      </h3>
                      <p className="text-[11px] text-amber-300/90 italic truncate">
                        {dailyDua.title.romanUr}
                      </p>
                    </div>

                    <p className="font-arabic-prose text-sm sm:text-base text-white/95 leading-[2.2] line-clamp-1 text-right" dir="rtl">
                      {dailyDua.arabic}
                    </p>
                  </div>

                  <div className="relative z-10 pt-3 mt-2 border-t border-white/10 flex items-center justify-between text-xs font-bold text-amber-300">
                    <span>Recite &amp; Save Dua</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Scientific Domains Bento Grid */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-green dark:text-emerald-400 mb-1">
              <Compass className="w-3.5 h-3.5" />
              <span>Disciplines of Knowledge</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
              Scientific Domains
            </h2>
            <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark mt-0.5">
              Empirical sciences cross-referenced with divine signs in the universe and human creation
            </p>
          </div>

          <Link
            to="/topics"
            className="text-xs sm:text-sm font-bold text-brand-green dark:text-emerald-400 hover:underline flex items-center gap-1 group shrink-0"
          >
            <span>View All ({allTopics.length})</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredCategories.map((cat) => {
            const count = allTopics.filter((t) => t.category === cat.id).length;
            const theme = CATEGORY_THEMES[cat.id] || defaultTheme;

            return (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                className={`group relative overflow-hidden rounded-3xl border border-border-light dark:border-border-dark bg-gradient-to-b ${theme.gradient} ${theme.glowBorder} shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between`}
              >
                {/* Category Artwork Header */}
                <div className="relative h-24 w-full overflow-hidden bg-[#09120F]">
                  <img
                    src={getCategoryImage(cat.id)}
                    alt={cat.title.en}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                  <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between gap-2">
                    <div className={`w-8 h-8 rounded-xl bg-black/60 backdrop-blur-md ${theme.iconColor} flex items-center justify-center border border-white/15`}>
                      {getCategoryIcon(cat.id)}
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border bg-black/60 backdrop-blur-md text-white border-white/15">
                      <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
                      <span>{count} {count === 1 ? 'Study' : 'Studies'}</span>
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  {/* Titles */}
                  <div className="space-y-1">
                    <h3 className={`text-sm sm:text-base font-bold text-text-light dark:text-text-dark ${theme.hoverText} transition-colors leading-snug`}>
                      {cat.title.en}
                    </h3>
                    <p className="font-urdu text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark leading-[2.2] group-hover:text-emerald-500/90 transition-colors" dir="rtl">
                      {cat.title.ur}
                    </p>
                  </div>
                </div>

                {/* Footer Micro-Action */}
                <div className="mt-4 pt-3 border-t border-border-light/60 dark:border-border-dark/60 flex items-center justify-between text-xs font-semibold text-text-mutedLight dark:text-text-mutedDark group-hover:text-text-light dark:group-hover:text-text-dark transition-colors">
                  <span>Explore Domain</span>
                  <div className="w-6 h-6 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center group-hover:bg-brand-green group-hover:text-white transition-colors">
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
                </div>
              </Link>
            );
          })}

          {/* 12th Card: Complete Research Index */}
          <Link
            to="/topics"
            className="group relative overflow-hidden p-5 rounded-3xl border border-dashed border-brand-gold/40 hover:border-brand-gold bg-gradient-to-b from-brand-gold/10 via-surface-light to-surface-light dark:from-brand-gold/5 dark:via-surface-dark dark:to-surface-dark shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <div className="w-11 h-11 rounded-2xl bg-brand-gold/20 text-brand-gold flex items-center justify-center border border-brand-gold/30 shadow-xs group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border bg-brand-gold/15 text-brand-gold border-brand-gold/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
                  <span>All {allTopics.length} Studies</span>
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-bold text-brand-gold group-hover:text-brand-goldHover transition-colors leading-snug">
                  Complete Research Index
                </h3>
                <p className="font-urdu text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark leading-[2.2]" dir="rtl">
                  تمام سائنسی تحقیقات کی مکمل فہرست
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3.5 border-t border-brand-gold/25 flex items-center justify-between text-xs font-bold text-brand-gold">
              <span>View All Topics</span>
              <div className="w-6 h-6 rounded-full bg-brand-gold/15 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-white transition-colors">
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Featured Research Topics Grid */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-green dark:text-emerald-400 mb-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Peer-Reviewed Evidence</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
              Featured Investigations
            </h2>
            <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark mt-0.5">
              Core studies mapping cosmological and biological sciences to divine signs
            </p>
          </div>

          <Link
            to="/topics"
            className="text-xs sm:text-sm font-bold text-brand-green dark:text-emerald-400 hover:underline flex items-center gap-1 group shrink-0"
          >
            <span>See All Topics</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {featuredTopics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      </section>

      {/* Curated Learning Paths Showcase */}
      <section className="space-y-5 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-brand-green dark:text-emerald-400 font-bold text-xs uppercase tracking-wider mb-1">
              <Map className="w-3.5 h-3.5" />
              <span>Guided Tracks</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-text-light dark:text-text-dark tracking-tight">
              Curated Learning Paths
            </h2>
            <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark mt-0.5">
              Sequential research tracks structured around core themes of creation and existence
            </p>
          </div>

          <Link
            to="/paths"
            className="text-xs sm:text-sm font-bold text-brand-green dark:text-emerald-400 hover:underline flex items-center gap-1 group shrink-0"
          >
            <span>Explore All {learningPaths.length} Paths</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredPaths.map((lp, index) => {
            const progress = getPathProgress(lp);
            const totalSteps = lp.steps ? lp.steps.length : lp.topicIds.length;
            const isMaster = lp.id === 'complete-aafaq-master-journey';

            return (
              <Link
                key={lp.id}
                to={`/paths/${lp.id}`}
                className={`group relative overflow-hidden p-5 sm:p-6 rounded-3xl border bg-gradient-to-b from-surface-light to-surfaceElevated-light dark:from-surface-dark dark:to-surfaceElevated-dark shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between ${
                  isMaster
                    ? 'border-brand-gold/50 dark:border-brand-gold/40 ring-1 ring-brand-gold/20'
                    : 'border-border-light dark:border-border-dark hover:border-brand-green/50 dark:hover:border-emerald-400/50'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-2xl bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 flex items-center justify-center border border-brand-green/20 group-hover:scale-105 transition-transform duration-300">
                      {lp.icon === 'Compass' ? (
                        <Compass className="w-6 h-6" />
                      ) : lp.icon === 'Orbit' ? (
                        <Orbit className="w-6 h-6" />
                      ) : lp.icon === 'Dna' ? (
                        <Dna className="w-6 h-6" />
                      ) : lp.icon === 'Globe' || lp.icon === 'Globe2' ? (
                        <Globe2 className="w-6 h-6" />
                      ) : lp.icon === 'Landmark' ? (
                        <Landmark className="w-6 h-6" />
                      ) : lp.icon === 'HeartPulse' ? (
                        <HeartPulse className="w-6 h-6" />
                      ) : lp.icon === 'Scale' ? (
                        <Scale className="w-6 h-6" />
                      ) : (
                        <TreePine className="w-6 h-6" />
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {isMaster && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-brand-gold/15 text-brand-gold border border-brand-gold/30">
                          <Sparkles className="w-3 h-3" />
                          <span>All-in-One</span>
                        </span>
                      )}
                      <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-black/5 dark:bg-white/5 text-text-mutedLight dark:text-text-mutedDark border border-border-light dark:border-border-dark">
                        Track 0{index + 1}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors leading-snug">
                      {lp.title.en}
                    </h3>
                    <p className="font-urdu text-xs sm:text-sm text-brand-green dark:text-emerald-400 font-medium leading-[2.3] pt-1" dir="rtl">
                      {lp.title.ur}
                    </p>
                  </div>

                  <p className="text-xs text-text-mutedLight dark:text-text-mutedDark line-clamp-2 leading-relaxed">
                    {lp.description.en}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-border-light dark:border-border-dark space-y-2.5">
                  <div className="w-full h-1.5 rounded-full bg-black/5 dark:bg-white/5 overflow-hidden">
                    <div
                      className="h-full bg-brand-green dark:bg-emerald-400 rounded-full transition-all duration-300"
                      style={{ width: `${progress.percent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold text-brand-gold">
                    <span className="font-mono text-[11px] font-bold">
                      {totalSteps} Guided Steps • {progress.percent}%
                    </span>
                    <div className="w-7 h-7 rounded-full bg-brand-gold/15 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-white transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};
