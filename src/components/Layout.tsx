import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Header } from './Header';
import { BottomNav } from './BottomNav';
import { useSettings } from '../hooks/useSettings';
import { BookOpen, ShieldCheck } from 'lucide-react';

export const Layout: React.FC = () => {
  const { language } = useSettings();
  const isRtl = language === 'ur' || language === 'ar';

  return (
    <div
      className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark transition-colors duration-200"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-12">
        <Outlet />
      </main>

      <footer className="border-t border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark py-8 px-4 sm:px-6 lg:px-8 text-xs text-text-mutedLight dark:text-text-mutedDark hidden lg:block">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-brand-green dark:text-emerald-400" />
            <span className="font-semibold text-text-light dark:text-text-dark">
              Quran &amp; Science Reference
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
              Verified Tanzil.net &amp; Authentic Hadith
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/methodology" className="hover:underline">
              Methodology &amp; Standards
            </Link>
            <Link to="/about" className="hover:underline">
              About
            </Link>
            <Link to="/settings" className="hover:underline">
              Settings
            </Link>
          </div>

          <div className="flex items-center gap-1 text-[11px]">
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
