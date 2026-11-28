import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Compass,
  Bookmark,
  Search,
  Settings as SettingsIcon,
  Menu,
  X,
  Sparkles,
  HelpCircle,
  Map,
  Instagram,
} from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSelector } from './LanguageSelector';
import { OfflineBadge } from './OfflineBadge';
import { useSettings } from '../hooks/useSettings';
import { APP_CONFIG } from '../config';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language } = useSettings();

  const navLinks = [
    { to: '/', label: 'Home', labelUr: 'صفحۂ اول', labelAr: 'الرئيسية', icon: <Sparkles className="w-4 h-4" /> },
    { to: '/topics', label: 'Topics', labelUr: 'موضوعات', labelAr: 'المواضيع', icon: <Compass className="w-4 h-4" /> },
    { to: '/paths', label: 'Paths', labelUr: 'سفرِ علم', labelAr: 'المسارات', icon: <Map className="w-4 h-4" /> },
    { to: '/quran', label: 'Quran', labelUr: 'قرآن کریم', labelAr: 'القرآن الكريم', icon: <BookOpen className="w-4 h-4" /> },
    { to: '/explore', label: 'Explore', labelUr: 'اشاریہ', labelAr: 'استكشاف', icon: <Compass className="w-4 h-4" /> },
    { to: '/bookmarks', label: 'Bookmarks', labelUr: 'محفوظات', labelAr: 'الإشارات المرجعية', icon: <Bookmark className="w-4 h-4" /> },
    { to: '/methodology', label: 'Methodology', labelUr: 'طریقۂ کار', labelAr: 'المنهجية', icon: <HelpCircle className="w-4 h-4" /> },
  ];

  const getLocalizedNavLabel = (item: (typeof navLinks)[0]) => {
    if (language === 'ur') return item.labelUr;
    if (language === 'ar') return item.labelAr;
    return item.label;
  };

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-light dark:border-border-dark bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md transition-colors">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3 sm:gap-4">
          
          {/* Logo & Brand (Aafaq Identity) */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-lg py-1"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-green flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform overflow-hidden p-1.5 border border-brand-gold/30">
              <img src="/favicon.svg" alt="Aafaq Logo" className="w-full h-full object-contain" />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-text-light dark:text-text-dark whitespace-nowrap">
                Aafaq
              </span>
              <span className="font-arabic text-sm font-bold text-brand-green dark:text-emerald-400">
                آفاق
              </span>
              <span className="font-sans text-[11px] font-semibold px-2 py-0.5 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 whitespace-nowrap hidden 2xl:inline-block">
                Quran &amp; Science
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-2.5 2xl:px-3 py-1.5 rounded-lg text-xs 2xl:text-sm font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 font-semibold'
                      : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  {link.icon}
                  <span>{getLocalizedNavLabel(link)}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls & Utilities */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Instagram Social Link */}
            <a
              href={APP_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Aafaq on Instagram (@aafaq.app)"
              className="p-2 rounded-lg text-text-mutedLight dark:text-text-mutedDark hover:text-[#E1306C] dark:hover:text-[#F77737] hover:bg-black/5 dark:hover:bg-white/5 transition-all group"
              title="Instagram @aafaq.app"
            >
              <Instagram className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </a>

            <Link
              to="/search"
              aria-label="Search topics and verses"
              className="p-2 rounded-lg text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              title="Search"
            >
              <Search className="w-4 h-4" />
            </Link>

            <div className="hidden md:flex items-center gap-1.5">
              <OfflineBadge />
              <LanguageSelector />
              <ThemeToggle />
            </div>

            <Link
              to="/settings"
              aria-label="Settings"
              className={`p-2 rounded-lg transition-colors ${
                location.pathname === '/settings'
                  ? 'bg-brand-green/10 text-brand-green dark:text-emerald-400'
                  : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:bg-black/5 dark:hover:bg-white/5'
              }`}
              title="Settings"
            >
              <SettingsIcon className="w-4 h-4" />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark focus:outline-none"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-4 pt-3 pb-5 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-border-light dark:border-border-dark">
            <OfflineBadge />
            <ThemeToggle />
          </div>

          <div className="py-1">
            <LanguageSelector />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2">
            {navLinks.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`p-2.5 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-2 ${
                    active
                      ? 'bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 font-semibold'
                      : 'text-text-light dark:text-text-dark hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  {link.icon}
                  <span>{getLocalizedNavLabel(link)}</span>
                </Link>
              );
            })}
          </div>
          <div className="pt-2 border-t border-border-light dark:border-border-dark">
            <a
              href={APP_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl border border-border-light dark:border-border-dark text-xs font-semibold text-text-light dark:text-text-dark hover:border-[#E1306C] hover:text-[#E1306C] transition-all bg-surfaceElevated-light dark:bg-surfaceElevated-dark"
            >
              <Instagram className="w-4 h-4 text-[#E1306C]" />
              <span>Follow @aafaq.app on Instagram</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
