import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, BookOpen, Bookmark, Settings } from 'lucide-react';
import { useSettings } from '../hooks/useSettings';

export const BottomNav: React.FC = () => {
  const location = useLocation();
  const { language } = useSettings();

  const items = [
    { to: '/', label: 'Home', labelUr: 'صفحۂ اول', labelAr: 'الرئيسية', icon: <Home className="w-5 h-5" /> },
    { to: '/topics', label: 'Topics', labelUr: 'موضوعات', labelAr: 'المواضيع', icon: <Compass className="w-5 h-5" /> },
    { to: '/quran', label: 'Quran', labelUr: 'قرآن', labelAr: 'القرآن', icon: <BookOpen className="w-5 h-5" /> },
    { to: '/bookmarks', label: 'Saved', labelUr: 'محفوظ', labelAr: 'المحفوظات', icon: <Bookmark className="w-5 h-5" /> },
    { to: '/settings', label: 'Settings', labelUr: 'ترتیبات', labelAr: 'الإعدادات', icon: <Settings className="w-5 h-5" /> },
  ];

  const getLabel = (item: (typeof items)[0]) => {
    if (language === 'ur') return item.labelUr;
    if (language === 'ar') return item.labelAr;
    return item.label;
  };

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-md border-t border-border-light dark:border-border-dark py-1.5 px-3 shadow-lg"
      aria-label="Mobile Navigation"
    >
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center justify-center py-1 px-2 min-w-[56px] rounded-lg transition-colors ${
                active
                  ? 'text-brand-green dark:text-emerald-400 font-bold'
                  : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark'
              }`}
            >
              <div className={`${active ? 'scale-110' : ''} transition-transform`}>
                {item.icon}
              </div>
              <span className="text-[10px] mt-1 tracking-tight truncate max-w-[64px]">
                {getLabel(item)}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
