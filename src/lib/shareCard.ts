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

export interface ThemePalette {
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
    bgColor: '#0E1310',
    cardBg: '#151D18',
    borderColor: '#26342B',
    textColor: '#FFFFFF',
    mutedColor: '#9EABA2',
    brandGreen: '#2B7A66',
    brandGold: '#C9A95C',
  },
  light: {
    bgColor: '#F0EFE9',
    cardBg: '#FFFFFF',
    borderColor: '#E2E0D8',
    textColor: '#1A202C',
    mutedColor: '#718096',
    brandGreen: '#1F5C4D',
    brandGold: '#B8964B',
  },
  sepia: {
    bgColor: '#E8DFC8',
    cardBg: '#F5EEDC',
    borderColor: '#D8CCA8',
    textColor: '#3D3328',
    mutedColor: '#706050',
    brandGreen: '#215A4B',
    brandGold: '#A9833B',
  },
};

/**
 * Draws the official Instagram camera glyph on HTML5 Canvas using vector primitives.
 */
function drawInstagramLogo(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string
): void {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = size * 0.11;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Outer rounded square
  ctx.beginPath();
  ctx.roundRect(x - size / 2, y - size / 2, size, size, size * 0.28);
  ctx.stroke();

  // Lens circle
  ctx.beginPath();
  ctx.arc(x, y, size * 0.25, 0, Math.PI * 2);
  ctx.stroke();

  // Flash dot
  ctx.beginPath();
  ctx.arc(x + size * 0.26, y - size * 0.26, size * 0.065, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

const imageCache: Record<string, HTMLImageElement> = {};
const pendingImageLoads: Record<string, Promise<HTMLImageElement | null>> = {};

/**
 * Loads an image from a URL and caches it in memory for instant canvas re-renders.
 * Includes a 1500ms timeout so slow networks never stall card rendering.
 */
export function loadCanvasImage(src: string): Promise<HTMLImageElement | null> {
  if (typeof window === 'undefined' || typeof Image === 'undefined') {
    return Promise.resolve(null);
  }
  if (imageCache[src]) {
    return Promise.resolve(imageCache[src]);
  }
  if (src in pendingImageLoads) {
    return pendingImageLoads[src];
  }

  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    let settled = false;
    const finish = (result: HTMLImageElement | null) => {
      if (settled) return;
      settled = true;
      delete pendingImageLoads[src];
      resolve(result);
    };

    const timer = setTimeout(() => finish(null), 1500);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      clearTimeout(timer);
      imageCache[src] = img;
      finish(img);
    };
    img.onerror = () => {
      clearTimeout(timer);
      finish(null);
    };
    img.src = src;
  });

  pendingImageLoads[src] = promise;
  return promise;
}

/**
 * Measures the wrapped text height without rendering it onto canvas.
 */
export function measureWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  lineHeight: number
): number {
  if (!text || !text.trim()) return 0;
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return 0;

  let line = '';
  let linesCount = 0;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      linesCount++;
      line = words[n] + ' ';
    } else {
      line = testLine;
    }
  }
  linesCount++;
  return linesCount * lineHeight;
}

/**
 * Helper to wrap and paint text inside canvas context, returning the final bottom Y coordinate.
 */
export function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return y;

  let line = '';
  let currentY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[n] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
  return currentY + lineHeight;
}

/**
 * Scale tiers evaluated in sequence from largest/spacious down to compact.
 */
const SCALE_TIERS = [1.0, 0.92, 0.84, 0.76, 0.68, 0.60, 0.52, 0.45, 0.38];

interface LayoutPlan {
  scale: number;
  arabicFontSize: number;
  arabicLineHeight: number;
  arabicHeight: number;
  transFontSize: number;
  transLineHeight: number;
  enHeight: number;
  urHeight: number;
  headerHeight: number;
  badgeHeight: number;
  dividerHeight: number;
  footerHeight: number;
  totalContentHeight: number;
}

/**
 * Two-pass measurement: finds the optimal scale factor where the full content
 * fits comfortably within the height budget with zero overflow.
 */
function computeOptimalLayout(
  ctx: CanvasRenderingContext2D,
  arabicText: string,
  translationEn: string | undefined,
  translationUr: string | undefined,
  transLang: TranslationLang,
  maxContentWidth: number,
  maxAllowedHeight: number
): LayoutPlan {
  const drawEnglish = (transLang === 'en' || transLang === 'both') && !!translationEn;
  const drawUrdu = (transLang === 'ur' || transLang === 'both') && !!translationUr;

  for (let i = 0; i < SCALE_TIERS.length; i++) {
    const scale = SCALE_TIERS[i];
    const isLastTier = i === SCALE_TIERS.length - 1;

    const arabicFontSize = Math.round(44 * scale);
    const arabicLineHeight = Math.round(arabicFontSize * 1.82);

    const transFontSize = Math.round(26 * scale);
    const transLineHeight = Math.round(transFontSize * 1.8);

    const headerHeight = Math.round(80 * scale);
    const badgeHeight = Math.round(60 * scale);
    const dividerHeight = Math.round(34 * scale);
    const footerHeight = Math.round(50 * scale);

    // Measure Arabic height
    ctx.font = `normal ${arabicFontSize}px "UthmanicHafs", "KFGQPC Uthmanic Script HAFS", "Amiri", serif`;
    const arabicHeight = measureWrappedText(ctx, arabicText, maxContentWidth, arabicLineHeight);

    // Measure English translation height
    let enHeight = 0;
    if (drawEnglish && translationEn) {
      ctx.font = `italic ${transFontSize}px "Inter", sans-serif`;
      enHeight =
        measureWrappedText(ctx, `"${translationEn}"`, maxContentWidth - 30, transLineHeight) +
        Math.round(28 * scale); // + label
    }

    // Measure Urdu translation height
    let urHeight = 0;
    if (drawUrdu && translationUr) {
      const urFontSize = Math.round(transFontSize * 1.08);
      const urLineHeight = Math.round(urFontSize * 1.88);
      ctx.font = `normal ${urFontSize}px "Noto Sans Arabic", "Jameel Noori Nastaleeq", sans-serif`;
      urHeight =
        measureWrappedText(ctx, `"${translationUr}"`, maxContentWidth - 30, urLineHeight) +
        Math.round(32 * scale); // + label
    }

    const totalContentHeight =
      headerHeight +
      badgeHeight +
      arabicHeight +
      dividerHeight +
      enHeight +
      urHeight +
      footerHeight;

    if (totalContentHeight <= maxAllowedHeight || isLastTier) {
      return {
        scale,
        arabicFontSize,
        arabicLineHeight,
        arabicHeight,
        transFontSize,
        transLineHeight,
        enHeight,
        urHeight,
        headerHeight,
        badgeHeight,
        dividerHeight,
        footerHeight,
        totalContentHeight,
      };
    }
  }

  // Fallback
  return {
    scale: 0.5,
    arabicFontSize: 22,
    arabicLineHeight: 40,
    arabicHeight: 200,
    transFontSize: 14,
    transLineHeight: 26,
    enHeight: 100,
    urHeight: 100,
    headerHeight: 60,
    badgeHeight: 45,
    dividerHeight: 25,
    footerHeight: 40,
    totalContentHeight: 670,
  };
}

/**
 * Renders an Ayah Card onto the provided HTML5 Canvas with vertical centering,
 * adaptive box boundaries, and Instagram attribution watermark.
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

  // Wait briefly for local fonts (capped at 500ms so slow font fetches never block card rendering)
  if (typeof document !== 'undefined' && document.fonts) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise<void>((resolve) => setTimeout(resolve, 500)),
      ]);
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

  // 2. Measure & Plan Layout
  const arabicWithEndMarker = `${ayah.arabic} ۝`;
  const maxContentWidth = 860;

  // Height budget inside the card
  const maxAllowedHeight = aspectRatio === 'square' ? 760 : 1450;

  const plan = computeOptimalLayout(
    ctx,
    arabicWithEndMarker,
    ayah.translationEn,
    ayah.translationUr,
    transLang,
    maxContentWidth,
    maxAllowedHeight
  );

  // 3. Compute Card Container Dimensions & Position
  let cardWidth = 980;
  let cardHeight = 980;
  let cardX = (width - cardWidth) / 2;
  let cardY = (height - cardHeight) / 2;

  if (aspectRatio === 'story') {
    cardWidth = 960;
    // In Story mode, make the card box height adapt gracefully to the content
    // while maintaining elegant top and bottom margins (centered on the screen)
    const idealHeight = plan.totalContentHeight + 170;
    cardHeight = Math.min(1760, Math.max(1150, idealHeight));
    cardX = (width - cardWidth) / 2;
    cardY = (height - cardHeight) / 2;
  } else {
    // In Square mode (1:1), keep the card strictly 1:1 (980x980) centered in 1080x1080
    cardWidth = 980;
    cardHeight = 980;
    cardX = (width - cardWidth) / 2;
    cardY = (height - cardHeight) / 2;
  }

  // Draw Card Container Box
  ctx.fillStyle = palette.cardBg;
  ctx.strokeStyle = palette.borderColor;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardWidth, cardHeight, 36);
  ctx.fill();
  ctx.stroke();

  // Content start Y (strictly vertically centered inside the card box)
  const contentStartY = cardY + (cardHeight - plan.totalContentHeight) / 2;
  let currentY = contentStartY;

  // 4. Header: Official Brand Logo & Topic / Context Subtitle
  const logoSrc =
    theme === 'dark'
      ? '/Logo/card-logo-dark-trimmed.png'
      : '/Logo/card-logo-light-trimmed.png';
  const logoImg = await loadCanvasImage(logoSrc);

  const logoH = Math.max(30, Math.round(38 * plan.scale));
  // Trimmed card logo has aspect ratio 2161 / 367 = 5.89
  const logoW = Math.round(logoH * 5.89);

  if (logoImg) {
    const logoX = (width - logoW) / 2;
    ctx.drawImage(logoImg, logoX, currentY, logoW, logoH);
    currentY += logoH + 16;
  } else {
    // Fallback if image not yet loaded
    ctx.direction = 'ltr';
    ctx.textAlign = 'center';
    ctx.fillStyle = palette.brandGold;
    const brandFontSize = Math.max(22, Math.round(28 * plan.scale));
    ctx.font = `bold ${brandFontSize}px "Inter", sans-serif`;
    currentY += brandFontSize;
    ctx.fillText('AAFAQ  •  آفاق', width / 2, currentY);
    currentY += 14;
  }

  ctx.direction = 'ltr';
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.mutedColor;
  const subFontSize = Math.max(16, Math.round(20 * plan.scale));
  ctx.font = `500 ${subFontSize}px "Inter", sans-serif`;
  currentY += subFontSize;
  const subtitle =
    annotationTitle ||
    (topicTitle ? `Topic: ${topicTitle}` : 'Quran & Verified Knowledge');
  ctx.fillText(subtitle, width / 2, currentY);

  // 5. Surah : Ayah Pill Badge
  currentY += 32;
  const badgeWidth = Math.min(cardWidth - 100, Math.max(380, Math.round(440 * plan.scale)));
  const badgeHeight = Math.max(42, Math.round(50 * plan.scale));
  const badgeRadius = badgeHeight / 2;

  ctx.fillStyle = palette.brandGreen;
  ctx.beginPath();
  ctx.roundRect(width / 2 - badgeWidth / 2, currentY - badgeHeight / 2, badgeWidth, badgeHeight, badgeRadius);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  const badgeFontSize = Math.max(15, Math.round(19 * plan.scale));
  ctx.font = `bold ${badgeFontSize}px "Inter", monospace`;
  const surahLabel = `SURAH ${ayah.surah}:${ayah.ayah}  •  ${ayah.surahNameEnglish.toUpperCase()}`;
  ctx.fillText(surahLabel, width / 2, currentY + badgeFontSize * 0.35);

  currentY += badgeHeight / 2 + 36;

  // 6. Quranic Arabic Text
  ctx.direction = 'rtl';
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.textColor;
  ctx.font = `normal ${plan.arabicFontSize}px "UthmanicHafs", "KFGQPC Uthmanic Script HAFS", "Amiri", serif`;

  currentY += plan.arabicFontSize * 0.9;
  currentY = wrapCanvasText(
    ctx,
    arabicWithEndMarker,
    width / 2,
    currentY,
    maxContentWidth,
    plan.arabicLineHeight
  );

  // Decorative Divider
  currentY += 14;
  ctx.strokeStyle = palette.borderColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 130, currentY);
  ctx.lineTo(width / 2 + 130, currentY);
  ctx.stroke();
  currentY += 32;

  // 7. Translations Section
  const drawEnglish = (transLang === 'en' || transLang === 'both') && !!ayah.translationEn;
  const drawUrdu = (transLang === 'ur' || transLang === 'both') && !!ayah.translationUr;

  if (drawEnglish && ayah.translationEn) {
    ctx.direction = 'ltr';
    ctx.textAlign = 'center';
    ctx.fillStyle = palette.mutedColor;
    const labelSize = Math.max(12, Math.round(15 * plan.scale));
    ctx.font = `bold ${labelSize}px "Inter", sans-serif`;
    ctx.fillText('SAHIH INTERNATIONAL TRANSLATION', width / 2, currentY);
    currentY += labelSize + 16;

    ctx.fillStyle = palette.textColor;
    ctx.font = `italic ${plan.transFontSize}px "Inter", sans-serif`;
    currentY += plan.transFontSize * 0.8;
    currentY = wrapCanvasText(
      ctx,
      `"${ayah.translationEn}"`,
      width / 2,
      currentY,
      maxContentWidth - 30,
      plan.transLineHeight
    );
    currentY += 18;
  }

  if (drawUrdu && ayah.translationUr) {
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.fillStyle = palette.brandGreen;
    const labelSize = Math.max(14, Math.round(17 * plan.scale));
    ctx.font = `bold ${labelSize}px "Noto Sans Arabic", sans-serif`;
    ctx.fillText('اردو ترجمہ (فتح محمد جالندھری)', width / 2, currentY);
    currentY += labelSize + 18;

    ctx.fillStyle = palette.textColor;
    const urFontSize = Math.round(plan.transFontSize * 1.08);
    const urLineHeight = Math.round(urFontSize * 1.88);
    ctx.font = `normal ${urFontSize}px "Noto Sans Arabic", "Jameel Noori Nastaleeq", sans-serif`;
    currentY += urFontSize * 0.9;
    currentY = wrapCanvasText(
      ctx,
      `"${ayah.translationUr}"`,
      width / 2,
      currentY,
      maxContentWidth - 30,
      urLineHeight
    );
    currentY += 20;
  }

  // 8. Footer Watermark with Official Brand Logo & Instagram Handle
  // Placed at the bottom inside the card with generous breathing room
  const footerY = cardY + cardHeight - 38;

  ctx.save();
  ctx.direction = 'ltr';
  ctx.textAlign = 'center';

  const footerLogoH = 18;
  const footerLogoW = Math.round(footerLogoH * 5.89);
  const igPart = '@aafaq.app';
  const scripturePart = 'Verified Tanzil.net Scripture';

  const fontBase = '500 16px "Inter", sans-serif';
  const fontIg = 'bold 16px "Inter", sans-serif';

  ctx.font = fontBase;
  const dotWidth = ctx.measureText('   •   ').width;
  const scriptureWidth = ctx.measureText(scripturePart).width;

  ctx.font = fontIg;
  const igWidth = ctx.measureText(igPart).width;
  const igIconSize = 18;
  const igIconGap = 6;

  const brandItemWidth = logoImg ? footerLogoW : ctx.measureText('Aafaq (آفاق)').width;

  const totalFooterWidth =
    brandItemWidth + dotWidth + igIconSize + igIconGap + igWidth + dotWidth + scriptureWidth;

  let footX = (width - totalFooterWidth) / 2;

  // 1) Brand Logo Image in Footer (replaces plain text 'Aafaq (آفاق)')
  if (logoImg) {
    ctx.drawImage(logoImg, footX, footerY - footerLogoH + 3, footerLogoW, footerLogoH);
  } else {
    ctx.font = fontBase;
    ctx.fillStyle = palette.mutedColor;
    ctx.textAlign = 'left';
    ctx.fillText('Aafaq (آفاق)', footX, footerY);
  }
  footX += brandItemWidth;

  // Dot
  ctx.font = fontBase;
  ctx.fillStyle = palette.mutedColor;
  ctx.textAlign = 'left';
  ctx.fillText('   •   ', footX, footerY);
  footX += dotWidth;

  // 2) Instagram Camera Icon
  drawInstagramLogo(ctx, footX + igIconSize / 2, footerY - 5, igIconSize, palette.brandGold);
  footX += igIconSize + igIconGap;

  // 3) Instagram Username (@aafaq.app) in Brand Gold
  ctx.font = fontIg;
  ctx.fillStyle = palette.brandGold;
  ctx.fillText(igPart, footX, footerY);
  footX += igWidth;

  // Dot
  ctx.font = fontBase;
  ctx.fillStyle = palette.mutedColor;
  ctx.fillText('   •   ', footX, footerY);
  footX += dotWidth;

  // 4) Scripture note
  ctx.fillText(scripturePart, footX, footerY);

  ctx.restore();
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
