import React, { useRef, useState, useEffect, useCallback } from 'react';
import { X, Download, Share2, Check } from 'lucide-react';
import {
  AspectRatio,
  CardTheme,
  TranslationLang,
  ShareCardAyah,
  renderAyahCardCanvas,
  downloadCanvasPNG,
  shareCanvasImage,
  loadCanvasImage,
} from '../lib/shareCard';

interface ShareCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  ayah: ShareCardAyah;
  topicTitle?: string;
  annotationTitle?: string;
}

export const ShareCardModal: React.FC<ShareCardModalProps> = ({
  isOpen,
  onClose,
  ayah,
  topicTitle,
  annotationTitle,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('square');
  const [cardTheme, setCardTheme] = useState<CardTheme>('dark');
  const [transLang, setTransLang] = useState<TranslationLang>('en');
  const [shared, setShared] = useState(false);
  const [isRendering, setIsRendering] = useState(false);
  const renderIdRef = useRef(0);

  // Preload both card logos when modal opens so theme switching is instant
  useEffect(() => {
    if (isOpen) {
      loadCanvasImage('/Logo/card-logo-dark-trimmed.png');
      loadCanvasImage('/Logo/card-logo-light-trimmed.png');
    }
  }, [isOpen]);

  const drawCard = useCallback(async () => {
    if (!canvasRef.current) return;
    const currentId = ++renderIdRef.current;
    // Only show "Rendering card..." if rendering takes >180ms (prevents flash on instant renders)
    const indicatorTimer = setTimeout(() => {
      if (renderIdRef.current === currentId) {
        setIsRendering(true);
      }
    }, 180);

    try {
      await renderAyahCardCanvas(canvasRef.current, {
        ayah,
        topicTitle,
        annotationTitle,
        theme: cardTheme,
        aspectRatio,
        transLang,
      });
    } finally {
      clearTimeout(indicatorTimer);
      if (renderIdRef.current === currentId) {
        setIsRendering(false);
      }
    }
  }, [ayah, topicTitle, annotationTitle, cardTheme, aspectRatio, transLang]);

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => {
        drawCard();
      }, 10);
      return () => clearTimeout(t);
    }
  }, [isOpen, drawCard]);

  if (!isOpen) return null;

  const filename = `Aafaq_Surah_${ayah.surah}_Ayah_${ayah.ayah}_${aspectRatio}.png`;

  const handleDownload = () => {
    if (!canvasRef.current) return;
    downloadCanvasPNG(canvasRef.current, filename);
  };

  const handleShare = async () => {
    if (!canvasRef.current) return;
    setShared(true);
    await shareCanvasImage(
      canvasRef.current,
      `Aafaq: Surah ${ayah.surah}:${ayah.ayah}`,
      `Quran ${ayah.surah}:${ayah.ayah} (${ayah.surahNameEnglish}) via Aafaq`,
      filename
    );
    setTimeout(() => setShared(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl max-h-[95vh] overflow-y-auto rounded-3xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark p-5 sm:p-6 space-y-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-border-light dark:border-border-dark">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-text-light dark:text-text-dark">
              Ayah Graphic Card
            </h3>
            <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
              Surah {ayah.surah}:{ayah.ayah} ({ayah.surahNameEnglish})
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Canvas Preview */}
        <div className="flex items-center justify-center p-2 rounded-2xl bg-black/5 dark:bg-black/40 border border-border-light dark:border-border-dark overflow-hidden min-h-[260px] relative">
          <canvas
            ref={canvasRef}
            className="max-h-[380px] w-auto h-auto rounded-xl shadow-md border border-black/10 dark:border-white/10"
            style={{
              aspectRatio: aspectRatio === 'square' ? '1 / 1' : '9 / 16',
            }}
          />
          {isRendering && (
            <div className="absolute inset-0 bg-black/30 backdrop-blur-xs flex items-center justify-center text-white text-xs font-semibold">
              Rendering card...
            </div>
          )}
        </div>

        {/* Customization Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {/* Aspect Ratio */}
          <div className="space-y-1.5">
            <span className="font-semibold text-text-mutedLight dark:text-text-mutedDark">Format</span>
            <div className="flex gap-1 p-1 bg-surfaceElevated-light dark:bg-surfaceElevated-dark rounded-xl border border-border-light dark:border-border-dark">
              <button
                onClick={() => setAspectRatio('square')}
                className={`flex-1 py-1.5 rounded-lg font-medium transition-all ${
                  aspectRatio === 'square'
                    ? 'bg-brand-green text-white shadow-xs'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                Square (1:1)
              </button>
              <button
                onClick={() => setAspectRatio('story')}
                className={`flex-1 py-1.5 rounded-lg font-medium transition-all ${
                  aspectRatio === 'story'
                    ? 'bg-brand-green text-white shadow-xs'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                Story (9:16)
              </button>
            </div>
          </div>

          {/* Theme */}
          <div className="space-y-1.5">
            <span className="font-semibold text-text-mutedLight dark:text-text-mutedDark">Theme</span>
            <div className="flex gap-1 p-1 bg-surfaceElevated-light dark:bg-surfaceElevated-dark rounded-xl border border-border-light dark:border-border-dark">
              <button
                onClick={() => setCardTheme('dark')}
                className={`flex-1 py-1.5 rounded-lg font-medium transition-all ${
                  cardTheme === 'dark'
                    ? 'bg-brand-green text-white shadow-xs'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                Dark
              </button>
              <button
                onClick={() => setCardTheme('light')}
                className={`flex-1 py-1.5 rounded-lg font-medium transition-all ${
                  cardTheme === 'light'
                    ? 'bg-brand-green text-white shadow-xs'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                Light
              </button>
              <button
                onClick={() => setCardTheme('sepia')}
                className={`flex-1 py-1.5 rounded-lg font-medium transition-all ${
                  cardTheme === 'sepia'
                    ? 'bg-brand-green text-white shadow-xs'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                Sepia
              </button>
            </div>
          </div>

          {/* Translation */}
          <div className="space-y-1.5">
            <span className="font-semibold text-text-mutedLight dark:text-text-mutedDark">Translation</span>
            <div className="flex gap-1 p-1 bg-surfaceElevated-light dark:bg-surfaceElevated-dark rounded-xl border border-border-light dark:border-border-dark">
              <button
                onClick={() => setTransLang('en')}
                className={`flex-1 py-1.5 rounded-lg font-medium transition-all ${
                  transLang === 'en'
                    ? 'bg-brand-green text-white shadow-xs'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setTransLang('ur')}
                className={`flex-1 py-1.5 rounded-lg font-medium transition-all ${
                  transLang === 'ur'
                    ? 'bg-brand-green text-white shadow-xs'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                اردو
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={handleDownload}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-brand-green text-white font-semibold text-xs sm:text-sm hover:bg-brand-greenHover transition-all shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Download PNG (Lossless)</span>
          </button>

          <button
            onClick={handleShare}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark font-semibold text-xs sm:text-sm hover:border-brand-green transition-all"
          >
            {shared ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4 text-brand-gold" />}
            <span className="hidden sm:inline">{shared ? 'Shared' : 'Share'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
