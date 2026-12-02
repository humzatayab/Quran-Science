import React, { useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { BottomNav } from './BottomNav';
import { useSettings } from '../hooks/useSettings';
import { ShieldCheck, Instagram } from 'lucide-react';
import { APP_CONFIG } from '../config';

export const Layout: React.FC = () => {
  const { language } = useSettings();
  const isRtl = language === 'ur' || language === 'ar';
  const navigate = useNavigate();
  const location = useLocation();

  // Global Ctrl+K / Cmd+K Search Shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Trigger on Ctrl+K (Windows/Linux) or Cmd+K (Mac)
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        if (location.pathname !== '/search') {
          navigate('/search');
        } else {
          // If already on /search, select and focus the search bar
          const input = document.getElementById('search-page-input') as HTMLInputElement | null;
          if (input) {
            input.focus();
            input.select();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate, location.pathname]);

  return (
    <div
      className="min-h-screen flex flex-col overflow-x-hidden bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark transition-colors duration-200"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-8">
        <Outlet />
      </main>

      <footer className="border-t border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark py-8 px-4 sm:px-6 lg:px-8 text-xs text-text-mutedLight dark:text-text-mutedDark pb-28 lg:pb-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 flex-wrap justify-center md:justify-start">
            <div className="flex items-center shrink-0">
              <img src="/Logo/logo-light-trimmed.png" alt="Aafaq Logo" className="hidden dark:block h-6 w-auto object-contain" />
              <img src="/Logo/logo-dark-trimmed.png" alt="Aafaq Logo" className="block dark:hidden h-6 w-auto object-contain" />
            </div>
            <span className="font-semibold text-text-light dark:text-text-dark">
              Aafaq (آفاق) • Quran &amp; Science
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
              Verified Tanzil.net &amp; Authentic Hadith
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
            <Link to="/methodology" className="hover:underline">
              Methodology &amp; Standards
            </Link>
            <Link to="/about" className="hover:underline">
              About
            </Link>
            <Link to="/settings" className="hover:underline">
              Settings
            </Link>
            <a
              href={APP_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Aafaq on Instagram (@aafaq.app)"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark hover:border-[#E1306C] hover:text-[#E1306C] text-text-light dark:text-text-dark transition-all font-semibold group shadow-xs"
              title="Instagram @aafaq.app"
            >
              <Instagram className="w-4 h-4 text-[#E1306C] group-hover:scale-110 transition-transform" />
              <span>@aafaq.app</span>
            </a>
          </div>

          <div className="flex items-center gap-1 text-[11px] justify-center">
            <span>100% Offline-First</span>
            <span>•</span>
            <span>No CDNs</span>
            <span>•</span>
            <span>Zero Tracking</span>
          </div>
        </div>
      </footer>

      <BottomNav />
    </div>
  );
};
