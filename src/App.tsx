import React, { useEffect, Suspense, lazy } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import {
  useSettings,
  applyThemeToDocument,
  applyLanguageToDocument,
  applyUrduFontToDocument,
  applyArabicFontToDocument,
} from './hooks/useSettings';

// Lazy-loaded route pages for optimal initial load time
const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })));
const Topics = lazy(() => import('./pages/Topics').then((m) => ({ default: m.Topics })));
const TopicDetail = lazy(() => import('./pages/TopicDetail').then((m) => ({ default: m.TopicDetail })));
const Quiz = lazy(() => import('./pages/Quiz').then((m) => ({ default: m.Quiz })));
const LearningPaths = lazy(() => import('./pages/LearningPaths').then((m) => ({ default: m.LearningPaths })));
const PathDetail = lazy(() => import('./pages/PathDetail').then((m) => ({ default: m.PathDetail })));
const Category = lazy(() => import('./pages/Category').then((m) => ({ default: m.Category })));
const Search = lazy(() => import('./pages/Search').then((m) => ({ default: m.Search })));
const Bookmarks = lazy(() => import('./pages/Bookmarks').then((m) => ({ default: m.Bookmarks })));
const Duas = lazy(() => import('./pages/Duas').then((m) => ({ default: m.Duas })));
const DuaDetail = lazy(() => import('./pages/DuaDetail').then((m) => ({ default: m.DuaDetail })));
const QuranBrowser = lazy(() => import('./pages/QuranBrowser').then((m) => ({ default: m.QuranBrowser })));
const QuranSearchResults = lazy(() => import('./pages/QuranSearchResults').then((m) => ({ default: m.QuranSearchResults })));
const Explore = lazy(() => import('./pages/Explore').then((m) => ({ default: m.Explore })));
const Ikhtilaf = lazy(() => import('./pages/Ikhtilaf').then((m) => ({ default: m.Ikhtilaf })));
const IkhtilafDetail = lazy(() => import('./pages/IkhtilafDetail').then((m) => ({ default: m.IkhtilafDetail })));
const Guides = lazy(() => import('./pages/Guides').then((m) => ({ default: m.Guides })));
const GuideDetail = lazy(() => import('./pages/GuideDetail').then((m) => ({ default: m.GuideDetail })));
const Books = lazy(() => import('./pages/Books').then((m) => ({ default: m.Books })));
const Roadmap = lazy(() => import('./pages/Roadmap').then((m) => ({ default: m.Roadmap })));
const Methodology = lazy(() => import('./pages/Methodology').then((m) => ({ default: m.Methodology })));
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Settings = lazy(() => import('./pages/Settings').then((m) => ({ default: m.Settings })));
const Profile = lazy(() => import('./pages/Profile').then((m) => ({ default: m.Profile })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

// Non-blocking content skeleton matching real cards
const PageSkeleton: React.FC = () => (
  <div className="max-w-4xl mx-auto space-y-6 animate-pulse py-2">
    <div className="space-y-2">
      <div className="h-7 bg-black/5 dark:bg-white/10 rounded-xl w-48" />
      <div className="h-4 bg-black/5 dark:bg-white/10 rounded-md w-72" />
    </div>
    <div className="space-y-4 pt-2">
      <div className="h-36 rounded-2xl bg-black/5 dark:bg-white/5 border border-border-light/40 dark:border-border-dark/40" />
      <div className="h-28 rounded-2xl bg-black/5 dark:bg-white/5 border border-border-light/40 dark:border-border-dark/40" />
      <div className="h-28 rounded-2xl bg-black/5 dark:bg-white/5 border border-border-light/40 dark:border-border-dark/40" />
    </div>
  </div>
);

// Global Scroll Restoration (resets scroll on page change, skips if deep-linking to an ayah)
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const isAyahDeepLink = /^\/quran\/\d+\/\d+/.test(pathname);
    if (!isAyahDeepLink) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
};

export const App: React.FC = () => {
  const { theme, language, urduFont, arabicFont } = useSettings();

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  useEffect(() => {
    applyLanguageToDocument(language);
  }, [language]);

  useEffect(() => {
    applyUrduFontToDocument(urduFont);
  }, [urduFont]);

  useEffect(() => {
    applyArabicFontToDocument(arabicFont);
  }, [arabicFont]);

  // Idle prefetching: Silently warms cache for all primary views so clicks feel instant (0ms delay)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const prefetch = () => {
        import('./pages/QuranBrowser');
        import('./pages/Topics');
        import('./pages/Explore');
        import('./pages/Search');
        import('./pages/Bookmarks');
        import('./pages/Duas');
        import('./pages/Ikhtilaf');
        import('./pages/Roadmap');
        import('./pages/Settings');
        import('./pages/LearningPaths');
        import('./pages/Methodology');
        import('./pages/About');
      };

      if ('requestIdleCallback' in window) {
        (window as any).requestIdleCallback(prefetch, { timeout: 2000 });
      } else {
        setTimeout(prefetch, 1200);
      }
    }
  }, []);

  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route
            index
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Home />
              </Suspense>
            }
          />
          <Route
            path="topics"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Topics />
              </Suspense>
            }
          />
          <Route
            path="topics/:slug"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <TopicDetail />
              </Suspense>
            }
          />
          <Route
            path="topics/:slug/quiz"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Quiz />
              </Suspense>
            }
          />
          <Route
            path="paths"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <LearningPaths />
              </Suspense>
            }
          />
          <Route
            path="paths/:id"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <PathDetail />
              </Suspense>
            }
          />
          <Route
            path="category/:id"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Category />
              </Suspense>
            }
          />
          <Route
            path="search"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Search />
              </Suspense>
            }
          />
          <Route
            path="bookmarks"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Bookmarks />
              </Suspense>
            }
          />
          <Route
            path="profile"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Profile />
              </Suspense>
            }
          />
          <Route
            path="duas"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Duas />
              </Suspense>
            }
          />
          <Route
            path="duas/:slug"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <DuaDetail />
              </Suspense>
            }
          />
          <Route
            path="quran"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <QuranBrowser />
              </Suspense>
            }
          />
          <Route
            path="quran/:surah"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <QuranBrowser />
              </Suspense>
            }
          />
          <Route
            path="quran/:surah/:ayah"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <QuranBrowser />
              </Suspense>
            }
          />
          <Route
            path="quran/search/:query"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <QuranSearchResults />
              </Suspense>
            }
          />
          <Route
            path="explore"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Explore />
              </Suspense>
            }
          />
          <Route
            path="ikhtilaf"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Ikhtilaf />
              </Suspense>
            }
          />
          <Route
            path="ikhtilaf/:slug"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <IkhtilafDetail />
              </Suspense>
            }
          />
          <Route
            path="guides"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Guides />
              </Suspense>
            }
          />
          <Route
            path="guides/:slug"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <GuideDetail />
              </Suspense>
            }
          />
          <Route
            path="roadmap"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Roadmap />
              </Suspense>
            }
          />
          <Route
            path="methodology"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Methodology />
              </Suspense>
            }
          />
          <Route
            path="about"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <About />
              </Suspense>
            }
          />
          <Route
            path="books"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Books />
              </Suspense>
            }
          />
          <Route
            path="settings"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <Settings />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<PageSkeleton />}>
                <NotFound />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
