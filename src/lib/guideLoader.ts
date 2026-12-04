import guidesIndexData from '../data/guides/index.json';
import hadithData from '../data/hadith/hadith-data.json';
import duasData from '../data/duas.json';
import { getAyah, getSurah } from './dataLoader';
import {
  GuideIndexEntry,
  GuideQuranRef,
  GuideStep,
  ResolvedAyah,
  ResolvedGuideRecitation,
  ResolvedGuideStep,
  ResolvedSunnatGuide,
  SunnatGuide,
  TopicHadithRef,
} from '../types';

const guideLoaders = import.meta.glob('../data/guides/*.json');

interface RawHadithRecord {
  collection: string;
  bookNumber?: number | string;
  hadithNumber: number | string;
  grade: 'Sahih' | 'Hasan' | 'Daif';
  gradedBy?: string;
  arabicText?: string;
  englishText?: string;
  urduText?: string;
  romanUrduText?: string;
}

interface RawDuaRecord {
  id: string;
  slug: string;
  arabic: string;
  translation: { en: string; ur: string; romanUr?: string };
  source: { collection: string; reference: string };
}

const hadithRecords = hadithData as RawHadithRecord[];
const duaRecords = duasData as RawDuaRecord[];

/**
 * Pure helper: extracts 1-based inclusive word slice from an Arabic text while preserving tashkeel.
 */
export function extractArabicWordSlice(
  text: string,
  startWord: number,
  endWord: number
): string {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (startWord < 1 || endWord < startWord || endWord > words.length) {
    return '';
  }
  return words.slice(startWord - 1, endWord).join(' ');
}

/**
 * Visibility gating per R11 & Default Decision #7:
 * - In dev builds (`import.meta.env.DEV`), all guides are visible for review.
 * - In production builds, only `status === 'published'` AND (`reviewStatus === 'scholar-reviewed'` OR `allowPublicPreview === true`) are visible.
 */
export function isGuideVisible(
  entry: Pick<GuideIndexEntry, 'status' | 'reviewStatus' | 'allowPublicPreview'>,
  isDev: boolean = import.meta.env?.DEV ?? false
): boolean {
  if (isDev) return true;
  if (entry.status !== 'published') return false;
  return entry.reviewStatus === 'scholar-reviewed' || entry.allowPublicPreview === true;
}

export function getVisibleGuidesIndex(): GuideIndexEntry[] {
  const all = guidesIndexData as GuideIndexEntry[];
  return all.filter((g) => isGuideVisible(g));
}

export function getPublishedGuidesCount(): number {
  const all = guidesIndexData as GuideIndexEntry[];
  return all.filter((g) => isGuideVisible(g, false)).length;
}

export function lookupDatasetHadith(
  collection: string,
  number: number | string
): RawHadithRecord | undefined {
  const colNorm = collection.trim().toLowerCase();
  const numStr = String(number).trim();
  return hadithRecords.find(
    (h) =>
      h.collection.trim().toLowerCase() === colNorm &&
      String(h.hadithNumber).trim() === numStr
  );
}

function resolveQuranRange(
  ref: GuideQuranRef,
  whyEn: string,
  whyUr: string
): ResolvedAyah[] {
  const end = ref.ayahEnd ?? ref.ayahStart;
  const out: ResolvedAyah[] = [];
  const surahMeta = getSurah(ref.surah);
  for (let a = ref.ayahStart; a <= end; a++) {
    const ayahData = getAyah(ref.surah, a);
    if (ayahData) {
      out.push({
        surah: ref.surah,
        ayah: a,
        relevance: { en: whyEn, ur: whyUr },
        arabic: ayahData.arabic,
        translationEn: ayahData.translationEn,
        translationUr: ayahData.translationUr,
        surahNameArabic: surahMeta?.nameArabic || '',
        surahNameEnglish: surahMeta?.nameEnglish || `Surah ${ref.surah}`,
      });
    }
  }
  return out;
}

function resolveStep(step: GuideStep): ResolvedGuideStep {
  const resolvedAyat: ResolvedAyah[] = [];
  const resolvedHadiths: TopicHadithRef[] = [];

  for (const ref of step.references || []) {
    if (ref.type === 'quran' && ref.quranRef) {
      resolvedAyat.push(
        ...resolveQuranRange(ref.quranRef, ref.whyCited.en, ref.whyCited.ur)
      );
    } else if (ref.type === 'hadith' && ref.hadithRef) {
      const found = lookupDatasetHadith(ref.hadithRef.collection, ref.hadithRef.number);
      if (found) {
        resolvedHadiths.push({
          collection: found.collection,
          bookNumber: found.bookNumber,
          hadithNumber: found.hadithNumber,
          grade: found.grade,
          gradedBy: found.gradedBy,
          arabicText: found.arabicText,
          englishText: found.englishText,
          urduText: found.urduText,
          romanUrduText: found.romanUrduText,
          relevance: ref.whyCited,
        });
      }
    }
  }

  let resolvedRecitation: ResolvedGuideRecitation | undefined;
  if (step.recitation) {
    const r = step.recitation;
    if (r.kind === 'quran' && r.quranRef) {
      const verses = resolveQuranRange(r.quranRef, '', '');
      resolvedRecitation = {
        ...r,
        arabicText: verses.map((v) => v.arabic).join(' '),
        hydratedEn: verses.map((v) => v.translationEn).join(' '),
        hydratedUr: verses.map((v) => v.translationUr).join(' '),
      };
    } else if (r.kind === 'hadith-excerpt' && r.sourceRef && r.excerpt) {
      const h = lookupDatasetHadith(r.sourceRef.collection, r.sourceRef.number);
      const arabicSlice = h?.arabicText
        ? extractArabicWordSlice(h.arabicText, r.excerpt.startWord, r.excerpt.endWord)
        : '';
      resolvedRecitation = {
        ...r,
        arabicText: arabicSlice,
        hydratedEn: r.meaning?.en || h?.englishText || '',
        hydratedUr: r.meaning?.ur || h?.urduText || '',
      };
    } else if (r.kind === 'dua-ref' && r.masnoonDuaId) {
      const dua = duaRecords.find(
        (d) => d.id === r.masnoonDuaId || d.slug === r.masnoonDuaId
      );
      if (dua) {
        resolvedRecitation = {
          ...r,
          arabicText: dua.arabic,
          hydratedEn: dua.translation.en,
          hydratedUr: dua.translation.ur,
          duaSlug: dua.slug,
          duaReference: dua.source.reference,
        };
      }
    }
  }

  return {
    ...step,
    recitation: resolvedRecitation,
    resolvedAyat,
    resolvedHadiths,
  };
}

export async function loadGuideBySlug(
  slug: string
): Promise<ResolvedSunnatGuide | null> {
  const key = `../data/guides/${slug}.json`;
  const loader = guideLoaders[key];
  if (!loader) return null;

  const mod = (await loader()) as { default?: SunnatGuide } | SunnatGuide;
  const raw = ('default' in mod && mod.default ? mod.default : mod) as SunnatGuide;
  if (!isGuideVisible(raw)) return null;

  return {
    ...raw,
    steps: (raw.steps || [])
      .slice()
      .sort((a, b) => a.order - b.order)
      .map(resolveStep),
  };
}
