import React, { useState, useEffect } from 'react';
import { Download, Sparkles, Check } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const InstallPrompt: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if already in standalone display mode
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
  };

  if (isInstalled) {
    return (
      <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 font-medium">
        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>Application is installed and running in offline standalone mode.</span>
      </div>
    );
  }

  if (!deferredPrompt) {
    return (
      <div className="flex items-center justify-between p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-border-light dark:border-border-dark text-xs text-text-mutedLight dark:text-text-mutedDark">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-brand-green" />
          <span>Progressive Web App (PWA) enabled. Add to Home Screen via your browser menu.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between p-4 rounded-2xl bg-brand-green/10 dark:bg-brand-green/20 border border-brand-green/30 text-xs sm:text-sm text-text-light dark:text-text-dark">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-brand-green text-white flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <span className="font-bold">Install Offline App</span>
          <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
            Access all knowledge topics and 6,236 ayat offline from your home screen.
          </p>
        </div>
      </div>

      <button
        onClick={handleInstallClick}
        className="px-4 py-2 rounded-xl bg-brand-green hover:bg-brand-greenHover text-white text-xs font-bold transition-all shadow-sm shrink-0"
      >
        Install Now
      </button>
    </div>
  );
};
