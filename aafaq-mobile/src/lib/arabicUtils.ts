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
 * Formats Quranic ayah text with the traditional ornate end-of-ayah marker ۝
 * matching the exact presentation of Quran.com and King Fahd Complex Mushafs.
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

  // Canonical Quranic End of Ayah marker (U+06DD) followed by Arabic-Indic digits
  // Automatically combines into the circled verse number emblem in Uthmanic Hafs
  return `${clean} \u06DD${toArabicNumerals(ayahNumber)}`;
};
