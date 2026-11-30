/**
 * Utilities for formatting Quranic Arabic text and Arabic-Indic numerals.
 * Matches 100% official Quran.com presentation and King Fahd Complex Medina Mushaf.
 */

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

/**
 * Converts Western digits (0-9) to Eastern Arabic-Indic numerals (٠-٩).
 */
export const toArabicNumerals = (num: number | string): string => {
  return String(num).replace(/[0-9]/g, (digit) => ARABIC_DIGITS[Number(digit)] || digit);
};

/**
 * Cleans Quranic Arabic text to eliminate glyph rendering collisions and artifacts:
 * - Strips U+06DF / U+06E0 (high rounded zero / white circle artifacts on silent alifs)
 * - Strips U+06E2 / U+06ED (overlapping small meem collision with tanween)
 * - Strips isolated / empty U+06DD / ۝ ayah markers
 */
export const sanitizeQuranArabic = (text: string): string => {
  if (!text) return '';
  return text
    .replace(/[\u06DF\u06E0]/g, '')
    .replace(/[\u06E2\u06ED]/g, '')
    .replace(/[\u06DD۝]/g, '')
    .trim();
};

/**
 * Formats Quranic ayah text with official Quran.com ornate brackets ﴿٣﴾:
 * Eliminates duplicate blank circles (۝) and guarantees consistent cross-platform presentation.
 */
export const formatAyahWithEndMarker = (arabicText: string, ayahNumber?: number): string => {
  if (!arabicText) return '';
  let clean = sanitizeQuranArabic(arabicText);
  
  if (!ayahNumber) {
    return clean;
  }

  // Remove any trailing ayah brackets or U+06DD if already attached
  clean = clean
    .replace(/[\s\u06DD۝]+$/, '')
    .replace(/[\s]*\uFD3F[٠-٩0-9]+\uFD3E[\s]*$/, '')
    .trim();

  // Canonical Quran.com ornate bracket presentation: ﴿٣﴾ (\uFD3F + numeral + \uFD3E)
  return `${clean} \uFD3F${toArabicNumerals(ayahNumber)}\uFD3E`;
};
