/**
 * Utilities for formatting Quranic Arabic text and Arabic-Indic numerals.
 */

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

/**
 * Converts Western digits (0-9) to Eastern Arabic-Indic numerals (٠-٩).
 */
export const toArabicNumerals = (num: number | string): string => {
  return String(num).replace(/[0-9]/g, (digit) => ARABIC_DIGITS[Number(digit)] || digit);
};

/**
 * Formats Quranic ayah text with the traditional ornate end-of-ayah marker ﴿...﴾
 * matching the exact presentation of King Fahd Complex Mushafs and Quran.com.
 */
export const formatAyahWithEndMarker = (arabicText: string, ayahNumber?: number): string => {
  if (!arabicText) return '';
  const clean = arabicText.trim();
  
  if (!ayahNumber) {
    return clean;
  }

  // If text already includes an end-of-ayah marker or ornate bracket, return as is
  if (clean.includes('۝') || clean.includes('﴿') || clean.includes('﴾')) {
    return clean;
  }

  // Standard Quranic ornate brackets ﴿...﴾ with Eastern Arabic digits
  return `${clean} ﴿${toArabicNumerals(ayahNumber)}﴾`;
};
