import surahsData from '../data/quran/surahs.json';
import hadithData from '../data/hadith/hadith-data.json';
import { getSurahAyatRaw, getSurah, getRawTopics } from './dataLoader';
import { getAllAnnotations } from './linkIndex';
import { normalizeArabic } from './arabicNormalize';
import { parseReference } from './parseReference';
import { SurahMeta, Topic, Annotation } from '../types';

const surahs = surahsData as SurahMeta[];

export interface AyahSearchResult {
  surah: number;
  ayah: number;
  arabic: string;
  translationEn: string;
  translationUr: string;
  surahNameEnglish: string;
  surahNameArabic: string;
  matchedIn: 'reference' | 'arabic' | 'english' | 'urdu';
}

export interface GlobalSearchResults {
  referenceMatch?: {
    surah: number;
    ayah: number;
    surahNameEnglish: string;
    surahNameArabic: string;
  };
  ayat: AyahSearchResult[];
  topics: Topic[];
  annotations: Annotation[];
}

// In-memory flattened Quran search item
interface FlatSearchAyah {
  surah: number;
  ayah: number;
  arabic: string;
  normAr: string;
  en: string;
  lowerEn: string;
  ur: string;
  lowerUr: string;
  surahNameEnglish: string;
  surahNameArabic: string;
}

let flatIndex: FlatSearchAyah[] | null = null;

function ensureIndexBuilt(): FlatSearchAyah[] {
  if (flatIndex) return flatIndex;

  const items: FlatSearchAyah[] = [];
  for (const s of surahs) {
    const ayat = getSurahAyatRaw(s.number);
    for (const a of ayat) {
      items.push({
        surah: s.number,
        ayah: a.ayah,
        arabic: a.ar,
        normAr: normalizeArabic(a.ar),
        en: a.en,
        lowerEn: a.en.toLowerCase(),
        ur: a.ur,
        lowerUr: a.ur.toLowerCase(),
        surahNameEnglish: s.nameEnglish,
        surahNameArabic: s.nameArabic,
      });
    }
  }

  flatIndex = items;
  return flatIndex;
}

/**
 * Searches the 6,236 Quranic ayat in memory across Arabic, English, and Urdu.
 */
export function searchQuran(query: string, limit = 50): AyahSearchResult[] {
  const clean = query.trim();
  if (!clean) return [];

  // 1. Direct Reference Check (e.g. "12:56", "yusuf 15")
  const parsed = parseReference(clean, surahs);
  const results: AyahSearchResult[] = [];

  if (parsed.valid) {
    const rawList = getSurahAyatRaw(parsed.surah);
    const start = parsed.ayahStart;
    const end = parsed.ayahEnd || parsed.ayahStart;

    for (let a = start; a <= end; a++) {
      const found = rawList.find((item) => item.ayah === a);
      if (found) {
        results.push({
          surah: parsed.surah,
          ayah: a,
          arabic: found.ar,
          translationEn: found.en,
          translationUr: found.ur,
          surahNameEnglish: parsed.surahMeta.nameEnglish,
          surahNameArabic: parsed.surahMeta.nameArabic,
          matchedIn: 'reference',
        });
      }
    }

    if (results.length > 0) {
      return results;
    }
  }

  // 2. Text Search Across Arabic, English, and Urdu
  const index = ensureIndexBuilt();
  const lowerQuery = clean.toLowerCase();
  const normArQuery = normalizeArabic(clean);
  const isArabicInput = /[\u0600-\u06FF]/.test(clean);

  for (const item of index) {
    if (results.length >= limit) break;

    // Check Arabic
    if (isArabicInput && normArQuery.length >= 2 && item.normAr.includes(normArQuery)) {
      results.push({
        surah: item.surah,
        ayah: item.ayah,
        arabic: item.arabic,
        translationEn: item.en,
        translationUr: item.ur,
        surahNameEnglish: item.surahNameEnglish,
        surahNameArabic: item.surahNameArabic,
        matchedIn: 'arabic',
      });
      continue;
    }

    // Check English
    if (item.lowerEn.includes(lowerQuery)) {
      results.push({
        surah: item.surah,
        ayah: item.ayah,
        arabic: item.arabic,
        translationEn: item.en,
        translationUr: item.ur,
        surahNameEnglish: item.surahNameEnglish,
        surahNameArabic: item.surahNameArabic,
        matchedIn: 'english',
      });
      continue;
    }

    // Check Urdu
    if (item.lowerUr.includes(lowerQuery)) {
      results.push({
        surah: item.surah,
        ayah: item.ayah,
        arabic: item.arabic,
        translationEn: item.en,
        translationUr: item.ur,
        surahNameEnglish: item.surahNameEnglish,
        surahNameArabic: item.surahNameArabic,
        matchedIn: 'urdu',
      });
    }
  }

  return results;
}

/**
 * Searches across Topics, Annotations, and Quran Ayat in a unified multi-entity search.
 */
export function searchGlobal(query: string, limit = 40): GlobalSearchResults {
  const clean = query.trim().toLowerCase();
  if (!clean) {
    return { ayat: [], topics: [], annotations: [] };
  }

  // 1. Direct Reference Check
  let referenceMatch: GlobalSearchResults['referenceMatch'] = undefined;
  const parsed = parseReference(query, surahs);
  if (parsed.valid) {
    referenceMatch = {
      surah: parsed.surah,
      ayah: parsed.ayahStart,
      surahNameEnglish: parsed.surahMeta.nameEnglish,
      surahNameArabic: parsed.surahMeta.nameArabic,
    };
  }

  // 2. Search Topics (accurate title, tag, category & ayahRef matching)
  const normText = (s: string) =>
    (s || '')
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/[يیى]/g, 'ی')
      .replace(/[كک]/g, 'ک')
      .replace(/[هہةۀ]/g, 'ه')
      .trim();

  const normClean = normText(query);
  const allTopics = getRawTopics();
  const matchedTopics = allTopics.filter((t) => {
    const titleEn = normText(t.title.en);
    const titleUr = normText(t.title.ur || '');
    const titleAr = normText(t.title.ar || '');
    const tags = normText((t.tags || []).join(' '));
    const category = normText(t.category || '');
    const refs = normText((t.ayat || []).map((a) => `${a.surah}:${a.ayah}`).join(' '));

    return (
      titleEn.includes(normClean) ||
      titleUr.includes(normClean) ||
      titleAr.includes(normClean) ||
      tags.includes(normClean) ||
      category.includes(normClean) ||
      refs.includes(normClean)
    );
  });

  // 3. Search Thematic Annotations
  const allAnnotations = getAllAnnotations();
  const matchedAnnotations = allAnnotations.filter((ann) => {
    const titleEn = (ann.title.en || '').toLowerCase();
    const titleUr = (ann.title.ur || '').toLowerCase();
    const titleAr = (ann.title.ar || '').toLowerCase();
    const descEn = (ann.summary?.en || '').toLowerCase();
    const type = ann.type.toLowerCase();

    return (
      titleEn.includes(clean) ||
      titleUr.includes(clean) ||
      titleAr.includes(clean) ||
      descEn.includes(clean) ||
      type === clean
    );
  });

  // 4. Search Ayat
  const matchedAyat = searchQuran(query, limit);

  return {
    referenceMatch,
    topics: matchedTopics.slice(0, 10),
    annotations: matchedAnnotations.slice(0, 15),
    ayat: matchedAyat,
  };
}
