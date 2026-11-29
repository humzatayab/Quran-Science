import { SurahMeta } from '../types';

export interface ParseSuccess {
  valid: true;
  surah: number;
  ayahStart: number;
  ayahEnd?: number;
  surahMeta: SurahMeta;
  deepLink: string;
}

export interface ParseError {
  valid: false;
  error: string;
}

export type ParseResult = ParseSuccess | ParseError;

// Map Eastern Arabic-Indic and Urdu/Persian digits to Western ASCII digits (0-9)
const DIGIT_MAP: Record<string, string> = {
  '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
  '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4', '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
};

export function normalizeDigits(str: string): string {
  return str.replace(/[٠-٩۰-۹]/g, (ch) => DIGIT_MAP[ch] || ch);
}

function normalizeSurahName(name: string): string {
  return name
    .toLowerCase()
    .replace(/^al-|^an-|^ar-|^as-|^at-|^az-|^ash-|^adh-|^adh-/, '')
    .replace(/[^a-z0-9\u0600-\u06FF]/g, '')
    .trim();
}

/**
 * Parses user input for Quranic references like "12:56", "12 56", "12/56", "12.56",
 * "12:56-60", "yusuf 56", "surah yusuf ayah 56", "سورة يوسف 56", or bare "12".
 */
export function parseReference(input: string, surahs: SurahMeta[]): ParseResult {
  if (!input || !input.trim()) {
    return { valid: false, error: 'Please enter a reference, e.g. 12:56 or Yusuf 56' };
  }

  // 1. Normalize digits and convert to lowercase
  let raw = normalizeDigits(input.trim());

  // 2. Remove common prefixes (English, Urdu, Arabic)
  raw = raw
    .replace(/^(surah|sura|ayah|ayat|verse|سورة|سوره|آية|آیت)\s+/i, '')
    .replace(/\s+(ayah|ayat|verse|آية|آیت)\s+/i, ' ')
    .trim();

  // 3. Try pure numeric pattern: "12:56", "12 56", "12/56", "12.56", "12:56-60", "12"
  const numericMatch = raw.match(/^(\d{1,3})(?:[:\s/.-](\d{1,3})(?:-(\d{1,3}))?)?$/);

  if (numericMatch) {
    const surahNum = parseInt(numericMatch[1], 10);
    const ayahStartNum = numericMatch[2] ? parseInt(numericMatch[2], 10) : 1;
    const ayahEndNum = numericMatch[3] ? parseInt(numericMatch[3], 10) : undefined;

    return validateAndBuildResult(surahNum, ayahStartNum, ayahEndNum, surahs);
  }

  // 4. Try Surah Name + Ayah pattern: "yusuf 56", "al-baqarah:255", "kahf 1-10", "يوسف 56"
  const nameWithAyahMatch = raw.match(/^([a-zA-Z\s\u0600-\u06FF'-]+?)[:\s/.-]+(\d{1,3})(?:-(\d{1,3}))?$/);

  if (nameWithAyahMatch) {
    const rawName = nameWithAyahMatch[1].trim();
    const ayahStartNum = parseInt(nameWithAyahMatch[2], 10);
    const ayahEndNum = nameWithAyahMatch[3] ? parseInt(nameWithAyahMatch[3], 10) : undefined;

    const matchedSurah = findSurahByName(rawName, surahs);
    if (!matchedSurah) {
      return { valid: false, error: `Could not find Surah matching "${rawName}"` };
    }

    return validateAndBuildResult(matchedSurah.number, ayahStartNum, ayahEndNum, surahs);
  }

  // 5. Try pure Surah Name: "yusuf", "al-kahf", "يوسف"
  const matchedSurah = findSurahByName(raw, surahs);
  if (matchedSurah) {
    return validateAndBuildResult(matchedSurah.number, 1, undefined, surahs);
  }

  return {
    valid: false,
    error: `Invalid reference format "${input}". Try "12:56", "Yusuf 56", or "12".`,
  };
}

function findSurahByName(name: string, surahs: SurahMeta[]): SurahMeta | undefined {
  const norm = normalizeSurahName(name);
  if (!norm) return undefined;

  // Exact transliteration / English match
  let found = surahs.find((s) => {
    const normTrans = normalizeSurahName(s.nameTransliterated);
    const normEn = normalizeSurahName(s.nameEnglish);
    const normAr = s.nameArabic.replace(/[\u064B-\u0652\u0670]/g, '').trim();

    return normTrans === norm || normEn === norm || normAr === norm || normAr.includes(norm);
  });

  if (found) return found;

  // Substring match
  found = surahs.find((s) => {
    const normTrans = normalizeSurahName(s.nameTransliterated);
    const normEn = normalizeSurahName(s.nameEnglish);
    return normTrans.includes(norm) || norm.includes(normTrans) || normEn.includes(norm);
  });

  return found;
}

function validateAndBuildResult(
  surahNum: number,
  ayahStart: number,
  ayahEnd: number | undefined,
  surahs: SurahMeta[]
): ParseResult {
  if (surahNum < 1 || surahNum > 114) {
    return {
      valid: false,
      error: `Surah number must be between 1 and 114 (received ${surahNum}).`,
    };
  }

  const meta = surahs.find((s) => s.number === surahNum);
  if (!meta) {
    return { valid: false, error: `Surah ${surahNum} not found.` };
  }

  if (ayahStart < 1) {
    return {
      valid: false,
      error: `Ayah number must be 1 or greater (received ${ayahStart}).`,
    };
  }

  if (ayahStart > meta.totalAyat) {
    return {
      valid: false,
      error: `Surah ${meta.nameTransliterated} (${meta.nameEnglish}) only has ${meta.totalAyat} ayat (requested ${ayahStart}).`,
    };
  }

  if (ayahEnd !== undefined) {
    if (ayahEnd < ayahStart) {
      return {
        valid: false,
        error: `End ayah (${ayahEnd}) cannot be less than start ayah (${ayahStart}).`,
      };
    }
    if (ayahEnd > meta.totalAyat) {
      return {
        valid: false,
        error: `Surah ${meta.nameTransliterated} only has ${meta.totalAyat} ayat (end ayah ${ayahEnd} is out of bounds).`,
      };
    }
  }

  return {
    valid: true,
    surah: surahNum,
    ayahStart,
    ayahEnd,
    surahMeta: meta,
    deepLink: `/quran/${surahNum}/${ayahStart}`,
  };
}
