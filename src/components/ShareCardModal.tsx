import React, { useRef, useState, useEffect, useCallback } from 'react';
import { X, Download, Share2, Check, Sparkles } from 'lucide-react';
import { ResolvedAyah } from '../types';

interface ShareCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  ayah: ResolvedAyah;
  topicTitle?: string;
}

type AspectRatio = 'square' | 'story';
type CardTheme = 'light' | 'dark' | 'sepia';
type TranslationLang = 'en' | 'ur';

export const ShareCardModal: React.FC<ShareCardModalProps> = ({
  isOpen,
  onClose,
  ayah,
  topicTitle,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('square');
  const [cardTheme, setCardTheme] = useState<CardTheme>('dark');
  const [transLang, setTransLang] = useState<TranslationLang>('en');
  const [shared, setShared] = useState(false);

  // Helper function to wrap text inside canvas
  const wrapText = (
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number
  ): number => {
    const words = text.split(' ');
    let line = '';
    let currentY = y;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line.trim(), x, currentY);
        line = words[n] + ' ';
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line.trim(), x, currentY);
    return currentY + lineHeight;
  };

  const renderCard = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Wait for fonts to be ready
    if (document.fonts) {
      await document.fonts.ready;
    }

    const width = 1080;
    const height = aspectRatio === 'square' ? 1080 : 1920;
    canvas.width = width;
    canvas.height = height;

    // Theme palette
    let bgColor = '#121614';
    let cardBg = '#1A211D';
    let borderColor = '#2A3630';
    let textColor = '#FFFFFF';
    let mutedColor = '#A0AEC0';
    let brandGreen = '#2B7A66';
    let brandGold = '#C9A95C';

    if (cardTheme === 'light') {
      bgColor = '#F4F4F0';
      cardBg = '#FFFFFF';
      borderColor = '#E2E8F0';
      textColor = '#1A202C';
      mutedColor = '#718096';
      brandGreen = '#1F5C4D';
      brandGold = '#B8964B';
    } else if (cardTheme === 'sepia') {
      bgColor = '#EDE5D4';
      cardBg = '#F6F1E7';
      borderColor = '#DDD1BD';
      textColor = '#3D3328';
      mutedColor = '#706050';
      brandGreen = '#215A4B';
      brandGold = '#A9833B';
    }

    // 1. Draw outer background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);

    // 2. Draw card container with generous margin
    const margin = 50;
    const cardWidth = width - margin * 2;
    const cardHeight = height - margin * 2;

    ctx.fillStyle = cardBg;
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(margin, margin, cardWidth, cardHeight, 40);
    ctx.fill();
    ctx.stroke();

    // 3. Top Header: Aafaq Brand + Star Logo + Topic
    const contentStartY = aspectRatio === 'square' ? 140 : 280;

    // Header badge
    ctx.textAlign = 'center';
    ctx.fillStyle = brandGold;
    ctx.font = 'bold 30px "Inter", sans-serif';
    ctx.fillText('AAFAQ  •  آفاق', width / 2, contentStartY);

    ctx.fillStyle = mutedColor;
    ctx.font = '500 24px "Inter", sans-serif';
    ctx.fillText(
      topicTitle ? `Topic: ${topicTitle}` : 'Quran & Science Reference',
      width / 2,
      contentStartY + 45
    );

    // 4. Surah : Ayah badge
    const badgeY = contentStartY + 110;
    ctx.fillStyle = brandGreen;
    ctx.beginPath();
    ctx.roundRect(width / 2 - 200, badgeY - 32, 400, 54, 27);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 22px "Inter", monospace';
    ctx.fillText(
      `SURAH ${ayah.surah}:${ayah.ayah}  •  ${ayah.surahNameEnglish.toUpperCase()}`,
      width / 2,
      badgeY + 4
    );

    // 5. Arabic Ayah Text in Uthmanic font
    let currentY = badgeY + 110;
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.fillStyle = textColor;
    ctx.font = 'normal 46px "UthmanicHafs", "KFGQPC Uthmanic Script HAFS", "Amiri", serif';
    
    // Add end-marker symbol
    const arabicToDraw = `${ayah.arabic} ۝`;
    currentY = wrapText(ctx, arabicToDraw, width / 2, currentY, cardWidth - 120, 85);

    // Decorative divider line
    currentY += 20;
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 150, currentY);
    ctx.lineTo(width / 2 + 150, currentY);
    ctx.stroke();
    currentY += 45;

    // 6. Translation Text (EN or UR)
    ctx.direction = transLang === 'ur' ? 'rtl' : 'ltr';
    ctx.textAlign = 'center';

    if (transLang === 'en' && ayah.translationEn) {
      ctx.fillStyle = mutedColor;
      ctx.font = 'bold 20px "Inter", sans-serif';
      ctx.fillText('SAHIH INTERNATIONAL TRANSLATION', width / 2, currentY);
      currentY += 40;

      ctx.fillStyle = textColor;
      ctx.font = 'italic 30px "Inter", sans-serif';
      wrapText(ctx, `"${ayah.translationEn}"`, width / 2, currentY, cardWidth - 140, 50);
    } else if (ayah.translationUr) {
      ctx.fillStyle = brandGreen;
      ctx.font = 'bold 22px "Noto Sans Arabic", sans-serif';
      ctx.fillText('اردو ترجمہ (فتح محمد جالندھری)', width / 2, currentY);
      currentY += 45;

      ctx.fillStyle = textColor;
      ctx.font = 'normal 34px "Noto Sans Arabic", "Jameel Noori Nastaleeq", sans-serif';
      wrapText(ctx, `"${ayah.translationUr}"`, width / 2, currentY, cardWidth - 140, 75);
    }

    // 7. Footer Watermark
    ctx.direction = 'ltr';
    ctx.textAlign = 'center';
    const footerY = height - margin - 40;
    ctx.fillStyle = mutedColor;
    ctx.font = '500 20px "Inter", sans-serif';
    ctx.fillText('Aafaq (آفاق) • 100% Offline Reference • Tanzil.net Verified Text', width / 2, footerY);
  }, [ayah, topicTitle, aspectRatio, cardTheme, transLang]);

  useEffect(() => {
    if (isOpen) {
      renderCard();
    }
  }, [isOpen, renderCard]);

  if (!isOpen) return null;

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `aafaq-surah-${ayah.surah}-${ayah.ayah}-${aspectRatio}.png`;
    link.href = url;
    link.click();
  };

  const handleShare = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (navigator.share && navigator.canShare) {
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], `aafaq-${ayah.surah}-${ayah.ayah}.png`, {
          type: 'image/png',
        });
        if (navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              files: [file],
              title: `Surah ${ayah.surah}:${ayah.ayah} - Aafaq`,
              text: `Quran Ayah ${ayah.surah}:${ayah.ayah} (${ayah.surahNameEnglish}) - Aafaq (Quran & Science)`,
            });
            setShared(true);
            setTimeout(() => setShared(false), 2000);
            return;
          } catch (e) {
            console.log('Share canceled or failed', e);
          }
        }
        handleDownload();
      });
    } else {
      handleDownload();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl rounded-3xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-border-light dark:border-border-dark flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-green/10 text-brand-green flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-brand-gold" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-text-light dark:text-text-dark">
                Ayah Share Card Generator
              </h3>
              <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark">
                Generated 100% offline via local Canvas renderer
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-text-mutedLight hover:text-text-light hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Controls & Canvas Preview */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* Controls Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Format Picker */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark">
                Format
              </span>
              <div className="flex rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark p-1 border border-border-light dark:border-border-dark">
                <button
                  onClick={() => setAspectRatio('square')}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    aspectRatio === 'square'
                      ? 'bg-brand-green text-white shadow-xs'
                      : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                  }`}
                >
                  Square 1:1
                </button>
                <button
                  onClick={() => setAspectRatio('story')}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    aspectRatio === 'story'
                      ? 'bg-brand-green text-white shadow-xs'
                      : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                  }`}
                >
                  Story 9:16
                </button>
              </div>
            </div>

            {/* Theme Picker */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark">
                Theme
              </span>
              <div className="flex rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark p-1 border border-border-light dark:border-border-dark">
                {(['dark', 'light', 'sepia'] as CardTheme[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setCardTheme(t)}
                    className={`flex-1 py-1.5 text-xs font-semibold capitalize rounded-lg transition-all ${
                      cardTheme === t
                        ? 'bg-brand-green text-white shadow-xs'
                        : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Translation Language */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark">
                Translation
              </span>
              <div className="flex rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark p-1 border border-border-light dark:border-border-dark">
                <button
                  onClick={() => setTransLang('en')}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    transLang === 'en'
                      ? 'bg-brand-green text-white shadow-xs'
                      : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setTransLang('ur')}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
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

          {/* Canvas Live Preview Container */}
          <div className="flex items-center justify-center p-4 sm:p-6 bg-black/10 dark:bg-black/30 rounded-2xl border border-border-light dark:border-border-dark">
            <canvas
              ref={canvasRef}
              className={`max-w-full rounded-2xl shadow-xl transition-all ${
                aspectRatio === 'square'
                  ? 'max-h-[360px] sm:max-h-[420px]'
                  : 'max-h-[460px] sm:max-h-[520px]'
              }`}
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-border-light dark:border-border-dark bg-surfaceElevated-light/50 dark:bg-surfaceElevated-dark/50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-text-mutedLight dark:text-text-mutedDark font-medium">
            Saved in lossless HD PNG format (1080px wide)
          </span>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleDownload}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green text-xs font-semibold transition-all active:scale-95"
            >
              <Download className="w-4 h-4 text-brand-green" />
              <span>Download PNG</span>
            </button>

            <button
              onClick={handleShare}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl bg-brand-green text-white text-xs font-bold shadow-sm hover:bg-brand-green/90 transition-all active:scale-95"
            >
              {shared ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
              <span>{shared ? 'Shared!' : 'Share Image'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
