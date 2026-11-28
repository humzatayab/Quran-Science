import { SurahMeta, Annotation, AyahData } from '../types';
import { getSurahs } from './dataLoader';
import { getAllAnnotations } from './linkIndex';
import { normalizeArabic, normalizeSearchTerm } from './arabicNormalize';
import { parseReference, ParseSuccess } from './parseReference';

import quranArabicData from '../data/quran/quran-arabic.json';
import quranEnData from '../data/quran/quran-en.json';
import quranUrData from '../data/quran/quran-ur.json';

const quranArabic = quranArabicData as Record<string, string>;
const quranEn = quranEnData as Record<string, string>;
const quranUr = quranUrData as Record<string, string>;

export interface SearchAyahResult extends AyahData {
  surahMeta: SurahMeta;
  matchField: 'arabic' | 'english' | 'urdu';
}

export interface QuranSearchResults {
  query: string;
  quickJump?: ParseSuccess;
  matchingSurahs: SurahMeta[];
  matchingAnnotations: Annotation[];
  matchingAyat: SearchAyahResult[];
  totalMatches: number;
}

// In-memory normalized index built lazily once
interface IndexedAyah {
  surah: number;
  ayah: number;
  arabic: string;
  normalizedArabic: string;
  en: string;
  lowerEn: string;
  ur: string;
  surahMeta: SurahMeta;
}

let ayahIndex: IndexedAyah[] | null = null;

function buildAyahIndex(): IndexedAyah[] {
  if (ayahIndex) return ayahIndex;

  const surahs = getSurahs();
  const list: IndexedAyah[] = [];

  for (const s of surahs) {
    for (let a = 1; a <= s.totalAyat; a++) {
      const key = `${s.number}:${a}`;
      const ar = quranArabic[key] || '';
      const en = quranEn[key] || '';
      const ur = quranUr[key] || '';

      list.push({
        surah: s.number,
        ayah: a,
        arabic: ar,
        normalizedArabic: normalizeArabic(ar),
        en,
        lowerEn: en.toLowerCase(),
        ur,
        surahMeta: s,
      });
    }
  }

  ayahIndex = list;
  return list;
}

/**
 * Searches the verified Quran database offline across Arabic, translations, surahs, and annotations.
 */
export function searchQuran(query: string, limitAyat = 60): QuranSearchResults {
  const trimmed = query.trim();
  const surahs = getSurahs();

  if (!trimmed) {
    return {
      query,
      matchingSurahs: [],
      matchingAnnotations: [],
      matchingAyat: [],
      totalMatches: 0,
    };
  }

  // 1. Check if user typed a direct scripture reference (e.g. "12:56", "Yusuf 56", "۱۲:۵۶")
  const parsed = parseReference(trimmed, surahs);
  const quickJump: ParseSuccess | undefined = parsed.valid ? parsed : undefined;

  // 2. Search Surahs (by number, transliterated name, English meaning, Arabic name)
  const normQuery = normalizeSearchTerm(trimmed);
  const isArabicQuery = /[\u0600-\u06FF]/.test(trimmed);

  const matchingSurahs = surahs.filter((s) => {
    if (s.number.toString() === trimmed) return true;
    if (s.nameEnglish.toLowerCase().includes(normQuery)) return true;
    if (s.nameTransliterated.toLowerCase().includes(normQuery)) return true;
    if (normalizeArabic(s.nameArabic).includes(normQuery)) return true;
    return false;
  });

  // 3. Search Annotations (Prophets, Events, Duas, Stories, Virtues, Laws, etc.)
  const allAnnotations = getAllAnnotations();
  const matchingAnnotations = allAnnotations.filter((ann) => {
    if (ann.title.en.toLowerCase().includes(normQuery)) return true;
    if (ann.title.ur.includes(normQuery)) return true;
    if (ann.title.ar && normalizeArabic(ann.title.ar).includes(normQuery)) return true;
    if (ann.summary?.en?.toLowerCase().includes(normQuery)) return true;
    if (ann.summary?.ur && ann.summary.ur.includes(normQuery)) return true;
    return false;
  });

  // 4. Search Ayat across Arabic, English, and Urdu
  const index = buildAyahIndex();
  const matchingAyat: SearchAyahResult[] = [];

  for (const item of index) {
    if (matchingAyat.length >= limitAyat) break;

    if (isArabicQuery) {
      if (item.normalizedArabic.includes(normQuery)) {
        matchingAyat.push({
          surah: item.surah,
          ayah: item.ayah,
          arabic: item.arabic,
          translationEn: item.en,
          translationUr: item.ur,
          surahMeta: item.surahMeta,
          matchField: 'arabic',
        });
        continue;
      }
      if (item.ur.includes(normQuery)) {
        matchingAyat.push({
          surah: item.surah,
          ayah: item.ayah,
          arabic: item.arabic,
          translationEn: item.en,
          translationUr: item.ur,
          surahMeta: item.surahMeta,
          matchField: 'urdu',
        });
        continue;
      }
    } else {
      if (item.lowerEn.includes(normQuery)) {
        matchingAyat.push({
          surah: item.surah,
          ayah: item.ayah,
          arabic: item.arabic,
          translationEn: item.en,
          translationUr: item.ur,
          surahMeta: item.surahMeta,
          matchField: 'english',
        });
        continue;
      }
      // Also match transliterated surah name within ayah context
      if (item.surahMeta.nameTransliterated.toLowerCase() === normQuery) {
        matchingAyat.push({
          surah: item.surah,
          ayah: item.ayah,
          arabic: item.arabic,
          translationEn: item.en,
          translationUr: item.ur,
          surahMeta: item.surahMeta,
          matchField: 'english',
        });
      }
    }
  }

  const totalMatches =
    (quickJump ? 1 : 0) +
    matchingSurahs.length +
    matchingAnnotations.length +
    matchingAyat.length;

  return {
    query: trimmed,
    quickJump,
    matchingSurahs,
    matchingAnnotations,
    matchingAyat,
    totalMatches,
  };
}
