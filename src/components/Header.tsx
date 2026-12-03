import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Compass,
  Search,
  Settings as SettingsIcon,
  Menu,
  X,
  Sparkles,
  HelpCircle,
  Info,
  ChevronDown,
  Instagram,
  BookOpen,
  Map,
  Bookmark,
  Smartphone,
  Download,
  Scale,
  GraduationCap,
  User,
} from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { ExploreMegaMenu } from './ExploreMegaMenu';
import { useSettings } from '../hooks/useSettings';
import { useUserProfile } from '../hooks/useUserProfile';
import { APP_CONFIG } from '../config';

export const Header: React.FC = () => {
  const { profile } = useUserProfile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const location = useLocation();
  const { language } = useSettings();

  // Close menus on page route changes
  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Click outside and escape key handling
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setMegaMenuOpen(true);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 250);
  };

  const isExploreActive =
    location.pathname.startsWith('/explore') ||
    location.pathname.startsWith('/topics') ||
    location.pathname.startsWith('/paths') ||
    location.pathname.startsWith('/quran') ||
    location.pathname.startsWith('/bookmarks') ||
    location.pathname.startsWith('/ikhtilaf') ||
    location.pathname.startsWith('/roadmap');

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full border-b border-border-light dark:border-border-dark bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md shadow-xs transition-colors"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3 sm:gap-4">
          
          {/* Logo & Brand (Aafaq Identity) - Theme Adaptive Official Brand Mark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-lg py-1"
            title="Aafaq (آفاق) - Quran and Science at a glance"
          >
            {/* Dark Theme: Light Mint Calligraphy & Wordmark */}
            <img
              src="/Logo/logo-light-trimmed.png"
              alt="Aafaq (آفاق)"
              className="hidden dark:block h-9 sm:h-10 w-auto object-contain group-hover:scale-105 transition-transform"
            />
            {/* Light & Sepia Theme: Deep Forest Green Calligraphy & Wordmark */}
            <img
              src="/Logo/logo-dark-trimmed.png"
              alt="Aafaq (آفاق)"
              className="block dark:hidden h-9 sm:h-10 w-auto object-contain group-hover:scale-105 transition-transform"
            />

            <span className="font-sans text-[11px] font-semibold px-2 py-0.5 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 whitespace-nowrap hidden sm:inline-block border border-brand-green/20">
              Quran &amp; Science
            </span>
          </Link>

          {/* Desktop Navigation Links: Exactly 4 Items (Home, Explore MegaMenu, Methodology, About) */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {/* 1. Home */}
            <Link
              to="/"
              className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                location.pathname === '/'
                  ? 'bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 font-bold'
                  : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{language === 'ur' ? 'صفحۂ اول' : language === 'ar' ? 'الرئيسية' : 'Home'}</span>
            </Link>

            {/* 2. Explore (with Interactive Mega Menu on Hover/Click) */}
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setMegaMenuOpen(!megaMenuOpen)}
                className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  isExploreActive || megaMenuOpen
                    ? 'bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 font-bold shadow-xs'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:bg-black/5 dark:hover:bg-white/5'
                }`}
                aria-expanded={megaMenuOpen}
              >
                <Compass className="w-4 h-4" />
                <span>{language === 'ur' ? 'اشاریہ و دریافت' : language === 'ar' ? 'استكشاف' : 'Explore'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    megaMenuOpen
                      ? 'rotate-180 text-brand-green dark:text-emerald-400'
                      : 'text-text-mutedLight dark:text-text-mutedDark'
                  }`}
                />
              </button>
            </div>

            {/* 3. About */}
            <Link
              to="/about"
              className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                location.pathname.startsWith('/about')
                  ? 'bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 font-bold'
                  : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <Info className="w-4 h-4" />
              <span>{language === 'ur' ? 'تعارف' : language === 'ar' ? 'عن آفاق' : 'About'}</span>
            </Link>

            {/* 4. Methodology */}
            <Link
              to="/methodology"
              className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                location.pathname.startsWith('/methodology')
                  ? 'bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 font-bold'
                  : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>{language === 'ur' ? 'طریقۂ کار' : language === 'ar' ? 'المنهجية' : 'Methodology'}</span>
            </Link>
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
              aria-label="Search topics and verses (Ctrl+K)"
              className="p-2 rounded-lg text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              title="Search (Ctrl+K)"
            >
              <Search className="w-4 h-4" />
            </Link>

            {/* Download App Button */}
            <a
              href={typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? '/aafaq.apk' : APP_CONFIG.apkDownloadUrl}
              download="aafaq.apk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-green/10 hover:bg-brand-green/20 text-brand-green dark:text-emerald-400 dark:bg-emerald-500/10 dark:hover:bg-emerald-500/20 border border-brand-green/30 dark:border-emerald-500/30 text-xs font-bold transition-all shadow-xs group"
              title="Download Aafaq Android APK (Offline Mobile App from GitHub)"
            >
              <Smartphone className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">Download App</span>
              <span className="sm:hidden">App</span>
              <Download className="w-3 h-3 opacity-70 group-hover:translate-y-0.5 transition-transform" />
            </a>

            <div className="hidden md:flex items-center gap-1.5">
              <ThemeToggle />
            </div>

            <Link
              to="/profile"
              aria-label="My Profile & Settings"
              className={`relative p-1.5 rounded-full transition-all border ${
                location.pathname === '/profile' || location.pathname === '/settings'
                  ? 'border-brand-green bg-brand-green/10 text-brand-green dark:text-emerald-400'
                  : 'border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:border-brand-green/50'
              }`}
              title={profile.name ? `${profile.name} • Profile & Settings` : 'My Profile & Settings'}
            >
              {profile.avatarDataUrl ? (
                <img
                  src={profile.avatarDataUrl}
                  alt={profile.name || 'Profile'}
                  className="w-6 h-6 rounded-full object-cover"
                />
              ) : (
                <User className="w-4 h-4 m-0.5" />
              )}
              {!profile.completedWizard && (
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-brand-gold ring-2 ring-background-light dark:ring-background-dark" />
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark focus:outline-none"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-4 pt-3 pb-5 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-border-light dark:border-border-dark">
            <a
              href={typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? '/aafaq.apk' : APP_CONFIG.apkDownloadUrl}
              download="aafaq.apk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-brand-green text-white text-xs font-bold shadow-sm"
              title="Download Aafaq Android APK from GitHub"
            >
              <Smartphone className="w-4 h-4" />
              <span>Download App (APK)</span>
              <Download className="w-3.5 h-3.5" />
            </a>
            <ThemeToggle />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/5"
            >
              <Sparkles className="w-4 h-4 text-brand-green" />
              <span>Home</span>
            </Link>
            <Link
              to="/topics"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/5"
            >
              <Compass className="w-4 h-4 text-brand-green" />
              <span>Topics (16)</span>
            </Link>
            <Link
              to="/paths"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/5"
            >
              <Map className="w-4 h-4 text-blue-500" />
              <span>Paths (4)</span>
            </Link>
            <Link
              to="/quran"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/5"
            >
              <BookOpen className="w-4 h-4 text-amber-500" />
              <span>Quran Browser</span>
            </Link>
            <Link
              to="/bookmarks"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/5"
            >
              <Bookmark className="w-4 h-4 text-emerald-500" />
              <span>Bookmarks</span>
            </Link>
            <Link
              to="/ikhtilaf"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/5"
            >
              <Scale className="w-4 h-4 text-amber-500" />
              <span>Ikhtilafi Masail</span>
            </Link>
            <Link
              to="/roadmap"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/5"
            >
              <GraduationCap className="w-4 h-4 text-brand-green" />
              <span>Deen Roadmap</span>
            </Link>
            <Link
              to="/methodology"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/5"
            >
              <HelpCircle className="w-4 h-4 text-brand-gold" />
              <span>Methodology</span>
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/5"
            >
              <Info className="w-4 h-4 text-purple-500" />
              <span>About</span>
            </Link>
            <Link
              to="/settings"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/5"
            >
              <SettingsIcon className="w-4 h-4 text-gray-500" />
              <span>Settings</span>
            </Link>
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

      {/* Theme-Aware Explore Mega Menu (Full Header Width) */}
      <ExploreMegaMenu
        isOpen={megaMenuOpen}
        onClose={() => setMegaMenuOpen(false)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      />
    </header>
  );
};
