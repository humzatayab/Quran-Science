/**
 * Normalizes Quranic Arabic text for fast, fuzzy, diacritic-insensitive search.
 * Strips tashkeel (harakat), unifies varied forms of Alif, Yaa, and Taa Marbuta,
 * and eliminates Quranic pause marks and tatweel.
 */

// Range of Arabic Tashkeel / Harakat and Diacritics
const TASHKEEL_REGEX = /[\u064B-\u065F\u0670\u06D6-\u06ED]/g;

// Quranic Stop / Waqf Marks
const WAQF_MARKS_REGEX = /[\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]/g;

// Tatweel / Kashida
const TATWEEL_REGEX = /\u0640/g;

export function normalizeArabic(text: string): string {
  if (!text) return '';

  return (
    text
      // Strip tashkeel / vowels
      .replace(TASHKEEL_REGEX, '')
      // Strip waqf marks
      .replace(WAQF_MARKS_REGEX, '')
      // Strip tatweel
      .replace(TATWEEL_REGEX, '')
      // Unify Alif variants: أ, إ, آ, ٱ -> ا
      .replace(/[أإآٱ]/g, 'ا')
      // Unify Yaa variants: ى, ئ -> ي
      .replace(/[ىئ]/g, 'ي')
      // Unify Taa Marbuta: ة -> ه
      .replace(/ة/g, 'ه')
      // Unify Waaw with Hamza: ؤ -> و
      .replace(/ؤ/g, 'و')
      // Collapse multiple whitespaces
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase()
  );
}

/**
 * Normalizes general search queries (English, Urdu, or Arabic) for uniform matching.
 */
export function normalizeSearchTerm(term: string): string {
  if (!term) return '';
  // Check if contains Arabic/Urdu script
  if (/[\u0600-\u06FF]/.test(term)) {
    return normalizeArabic(term);
  }
  return term.toLowerCase().trim();
}
