import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Compass } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="max-w-md mx-auto py-16 text-center space-y-4 animate-in fade-in">
      <div className="text-6xl font-black text-brand-green/30">404</div>
      <h1 className="text-2xl font-bold text-text-light dark:text-text-dark">
        Page Not Found
      </h1>
      <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark">
        The requested page or scientific record could not be found.
      </p>
      <div className="pt-4 flex items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold shadow-sm"
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </Link>
        <Link
          to="/topics"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border-light dark:border-border-dark text-text-light dark:text-text-dark text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5"
        >
          <Compass className="w-4 h-4" />
          <span>Topics</span>
        </Link>
      </div>
    </div>
  );
};
