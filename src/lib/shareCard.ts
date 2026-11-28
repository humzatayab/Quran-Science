export type AspectRatio = 'square' | 'story';
export type CardTheme = 'light' | 'dark' | 'sepia';
export type TranslationLang = 'en' | 'ur' | 'both';

export interface ShareCardAyah {
  surah: number;
  ayah: number;
  arabic: string;
  translationEn?: string;
  translationUr?: string;
  surahNameEnglish: string;
  surahNameArabic?: string;
}

export interface ShareCardOptions {
  ayah: ShareCardAyah;
  topicTitle?: string;
  annotationTitle?: string;
  theme?: CardTheme;
  aspectRatio?: AspectRatio;
  transLang?: TranslationLang;
}

interface ThemePalette {
  bgColor: string;
  cardBg: string;
  borderColor: string;
  textColor: string;
  mutedColor: string;
  brandGreen: string;
  brandGold: string;
}

export const THEME_PALETTES: Record<CardTheme, ThemePalette> = {
  dark: {
    bgColor: '#121614',
    cardBg: '#1A211D',
    borderColor: '#2A3630',
    textColor: '#FFFFFF',
    mutedColor: '#A0AEC0',
    brandGreen: '#2B7A66',
    brandGold: '#C9A95C',
  },
  light: {
    bgColor: '#F4F4F0',
    cardBg: '#FFFFFF',
    borderColor: '#E2E8F0',
    textColor: '#1A202C',
    mutedColor: '#718096',
    brandGreen: '#1F5C4D',
    brandGold: '#B8964B',
  },
  sepia: {
    bgColor: '#EDE5D4',
    cardBg: '#F6F1E7',
    borderColor: '#DDD1BD',
    textColor: '#3D3328',
    mutedColor: '#706050',
    brandGreen: '#215A4B',
    brandGold: '#A9833B',
  },
};

/**
 * Helper to wrap text inside canvas context and return rendered height
 */
export function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  dryRun = false
): number {
  const words = text.split(/\s+/);
  let line = '';
  let currentY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0) {
      if (!dryRun) ctx.fillText(line.trim(), x, currentY);
      line = words[n] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (!dryRun) ctx.fillText(line.trim(), x, currentY);
  return currentY + lineHeight;
}

/**
 * Calculates optimal font size for Quranic Arabic so even exceptionally long verses
 * like Surah Al-Baqarah 2:282 fit within the allocated height without clipping.
 */
function calculateOptimalArabicFontSize(
  ctx: CanvasRenderingContext2D,
  arabicText: string,
  maxWidth: number,
  availableHeight: number
): { fontSize: number; lineHeight: number } {
  // Test from large down to compact
  const sizes = [46, 40, 36, 32, 28, 25, 22, 19];

  for (const size of sizes) {
    const lineHeight = Math.round(size * 1.85);
    ctx.font = `normal ${size}px "UthmanicHafs", "KFGQPC Uthmanic Script HAFS", "Amiri", serif`;
    const heightUsed = wrapCanvasText(ctx, arabicText, 0, 0, maxWidth, lineHeight, true);

    if (heightUsed <= availableHeight || size === sizes[sizes.length - 1]) {
      return { fontSize: size, lineHeight };
    }
  }

  return { fontSize: 24, lineHeight: 45 };
}

/**
 * Renders an Ayah Card onto the provided HTML5 Canvas.
 */
export async function renderAyahCardCanvas(
  canvas: HTMLCanvasElement,
  options: ShareCardOptions
): Promise<void> {
  const {
    ayah,
    topicTitle,
    annotationTitle,
    theme = 'dark',
    aspectRatio = 'square',
    transLang = 'en',
  } = options;

  // Wait for all local fonts to be ready
  if (typeof document !== 'undefined' && document.fonts) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue even if font ready throws in test environments
    }
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = 1080;
  const height = aspectRatio === 'square' ? 1080 : 1920;
  canvas.width = width;
  canvas.height = height;

  const palette = THEME_PALETTES[theme] || THEME_PALETTES.dark;

  // 1. Draw outer background
  ctx.fillStyle = palette.bgColor;
  ctx.fillRect(0, 0, width, height);

  // 2. Draw card container with generous margin and rounded corners
  const margin = 48;
  const cardWidth = width - margin * 2;
  const cardHeight = height - margin * 2;

  ctx.fillStyle = palette.cardBg;
  ctx.strokeStyle = palette.borderColor;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(margin, margin, cardWidth, cardHeight, 36);
  ctx.fill();
  ctx.stroke();

  // 3. Top Header: Aafaq Brand + Subtitle / Context
  const contentStartY = aspectRatio === 'square' ? 120 : 240;

  ctx.direction = 'ltr';
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.brandGold;
  ctx.font = 'bold 30px "Inter", sans-serif';
  ctx.fillText('AAFAQ  •  آفاق', width / 2, contentStartY);

  ctx.fillStyle = palette.mutedColor;
  ctx.font = '500 22px "Inter", sans-serif';
  const subtitle =
    annotationTitle ||
    (topicTitle ? `Topic: ${topicTitle}` : 'Quran & Verified Knowledge');
  ctx.fillText(subtitle, width / 2, contentStartY + 42);

  // 4. Surah : Ayah Pill Badge
  const badgeY = contentStartY + 104;
  const badgeWidth = 440;
  const badgeHeight = 52;
  ctx.fillStyle = palette.brandGreen;
  ctx.beginPath();
  ctx.roundRect(width / 2 - badgeWidth / 2, badgeY - 32, badgeWidth, badgeHeight, 26);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 20px "Inter", monospace';
  const surahLabel = `SURAH ${ayah.surah}:${ayah.ayah}  •  ${ayah.surahNameEnglish.toUpperCase()}`;
  ctx.fillText(surahLabel, width / 2, badgeY + 4);

  // 5. Quranic Arabic Text (Auto-scaling for long ayat like 2:282)
  const arabicStartY = badgeY + 85;
  const maxContentWidth = cardWidth - 110;
  // Calculate vertical space budget for Arabic
  const maxArabicHeight = aspectRatio === 'square' ? 380 : 800;

  const arabicWithEndMarker = `${ayah.arabic} ۝`;
  const { fontSize: arabicFontSize, lineHeight: arabicLineHeight } =
    calculateOptimalArabicFontSize(ctx, arabicWithEndMarker, maxContentWidth, maxArabicHeight);

  ctx.direction = 'rtl';
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.textColor;
  ctx.font = `normal ${arabicFontSize}px "UthmanicHafs", "KFGQPC Uthmanic Script HAFS", "Amiri", serif`;

  let currentY = arabicStartY + arabicFontSize;
  currentY = wrapCanvasText(
    ctx,
    arabicWithEndMarker,
    width / 2,
    currentY,
    maxContentWidth,
    arabicLineHeight
  );

  // Decorative divider
  currentY += 20;
  ctx.strokeStyle = palette.borderColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 140, currentY);
  ctx.lineTo(width / 2 + 140, currentY);
  ctx.stroke();
  currentY += 38;

  // 6. Translation Section
  const drawEnglish = (transLang === 'en' || transLang === 'both') && !!ayah.translationEn;
  const drawUrdu = (transLang === 'ur' || transLang === 'both') && !!ayah.translationUr;

  if (drawEnglish) {
    ctx.direction = 'ltr';
    ctx.textAlign = 'center';
    ctx.fillStyle = palette.mutedColor;
    ctx.font = 'bold 18px "Inter", sans-serif';
    ctx.fillText('SAHIH INTERNATIONAL TRANSLATION', width / 2, currentY);
    currentY += 34;

    ctx.fillStyle = palette.textColor;
    const enFontSize = arabicFontSize <= 25 ? 20 : 26;
    ctx.font = `italic ${enFontSize}px "Inter", sans-serif`;
    currentY = wrapCanvasText(
      ctx,
      `"${ayah.translationEn}"`,
      width / 2,
      currentY,
      maxContentWidth - 30,
      Math.round(enFontSize * 1.5)
    );
    currentY += 24;
  }

  if (drawUrdu) {
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.fillStyle = palette.brandGreen;
    ctx.font = 'bold 20px "Noto Sans Arabic", sans-serif';
    ctx.fillText('اردو ترجمہ (فتح محمد جالندھری)', width / 2, currentY);
    currentY += 38;

    ctx.fillStyle = palette.textColor;
    const urFontSize = arabicFontSize <= 25 ? 24 : 30;
    ctx.font = `normal ${urFontSize}px "Noto Sans Arabic", "Jameel Noori Nastaleeq", sans-serif`;
    currentY = wrapCanvasText(
      ctx,
      `"${ayah.translationUr}"`,
      width / 2,
      currentY,
      maxContentWidth - 30,
      Math.round(urFontSize * 1.9)
    );
  }

  // 7. Footer Watermark
  ctx.direction = 'ltr';
  ctx.textAlign = 'center';
  const footerY = height - margin - 35;
  ctx.fillStyle = palette.mutedColor;
  ctx.font = '500 18px "Inter", sans-serif';
  ctx.fillText('Aafaq (آفاق) • 100% Offline Reference • Verified Tanzil.net Scripture', width / 2, footerY);
}

/**
 * Downloads the canvas as a lossless PNG image.
 */
export function downloadCanvasPNG(canvas: HTMLCanvasElement, filename: string): void {
  const link = document.createElement('a');
  link.download = filename.endsWith('.png') ? filename : `${filename}.png`;
  link.href = canvas.toDataURL('image/png', 1.0);
  link.click();
}

/**
 * Triggers native Web Share API with the generated card image blob if supported,
 * otherwise falls back to lossless PNG download.
 */
export async function shareCanvasImage(
  canvas: HTMLCanvasElement,
  title: string,
  text: string,
  fallbackFilename: string
): Promise<boolean> {
  return new Promise((resolve) => {
    canvas.toBlob(async (blob) => {
      if (!blob) {
        downloadCanvasPNG(canvas, fallbackFilename);
        resolve(false);
        return;
      }

      const file = new File([blob], fallbackFilename, { type: 'image/png' });

      if (
        typeof navigator !== 'undefined' &&
        navigator.canShare &&
        navigator.canShare({ files: [file] })
      ) {
        try {
          await navigator.share({
            title,
            text,
            files: [file],
          });
          resolve(true);
          return;
        } catch (err) {
          if ((err as Error).name !== 'AbortError') {
            console.warn('Web Share failed, downloading fallback', err);
            downloadCanvasPNG(canvas, fallbackFilename);
          }
          resolve(false);
          return;
        }
      }

      // Fallback to download
      downloadCanvasPNG(canvas, fallbackFilename);
      resolve(false);
    }, 'image/png', 1.0);
  });
}
