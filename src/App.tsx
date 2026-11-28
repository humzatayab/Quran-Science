import React, { useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Topics } from './pages/Topics';
import { TopicDetail } from './pages/TopicDetail';
import { Category } from './pages/Category';
import { Search } from './pages/Search';
import { Bookmarks } from './pages/Bookmarks';
import { QuranBrowser } from './pages/QuranBrowser';
import { QuranSearchResults } from './pages/QuranSearchResults';
import { Explore } from './pages/Explore';
import { Methodology } from './pages/Methodology';
import { About } from './pages/About';
import { Settings } from './pages/Settings';
import { LearningPaths } from './pages/LearningPaths';
import { PathDetail } from './pages/PathDetail';
import { Quiz } from './pages/Quiz';
import { NotFound } from './pages/NotFound';
import { useSettings, applyThemeToDocument, applyLanguageToDocument, applyUrduFontToDocument, applyArabicFontToDocument } from './hooks/useSettings';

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

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="topics" element={<Topics />} />
          <Route path="topics/:slug" element={<TopicDetail />} />
          <Route path="topics/:slug/quiz" element={<Quiz />} />
          <Route path="paths" element={<LearningPaths />} />
          <Route path="paths/:id" element={<PathDetail />} />
          <Route path="category/:id" element={<Category />} />
          <Route path="search" element={<Search />} />
          <Route path="bookmarks" element={<Bookmarks />} />
          <Route path="quran" element={<QuranBrowser />} />
          <Route path="quran/:surah" element={<QuranBrowser />} />
          <Route path="quran/:surah/:ayah" element={<QuranBrowser />} />
          <Route path="quran/search/:query" element={<QuranSearchResults />} />
          <Route path="explore" element={<Explore />} />
          <Route path="methodology" element={<Methodology />} />
          <Route path="about" element={<About />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
