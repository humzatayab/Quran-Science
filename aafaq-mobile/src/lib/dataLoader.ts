import surahsData from '../data/quran/surahs.json';
import categoriesData from '../data/categories.json';
import hadithData from '../data/hadith/hadith-data.json';
import duasData from '../data/duas.json';
import { SURAH_REQUIRE_MAP, PerSurahAyah } from '../data/quran/surahMap';
import { ALL_TOPIC_SLUGS, TOPICS_MAP } from '../data/topics/topicsMap';
import { ALL_PATH_IDS, PATHS_MAP } from '../data/paths/pathsMap';

import {
  Topic,
  ResolvedTopic,
  ResolvedAyah,
  AyahData,
  SurahMeta,
  CategoryMeta,
  CategoryId,
  LearningPath,
  DuaItem,
} from '../types';

const surahsList = surahsData as SurahMeta[];
const categoriesList = categoriesData as CategoryMeta[];

// In-memory surah cache (loads 114 surahs on-demand, keeping memory low)
const surahCache = new Map<number, PerSurahAyah[]>();

/**
 * Load all ayat for a given Surah from its dedicated split JSON chunk.
 */
export function getSurahAyatRaw(surahNumber: number): PerSurahAyah[] {
  if (surahCache.has(surahNumber)) {
    return surahCache.get(surahNumber)!;
  }
  const loader = SURAH_REQUIRE_MAP[surahNumber];
  if (!loader) return [];
  const ayat = loader();
  surahCache.set(surahNumber, ayat);
  return ayat;
}

/**
 * Lookup a single Ayah from its per-surah dataset.
 */
export function getAyah(surah: number, ayah: number): AyahData | null {
  const list = getSurahAyatRaw(surah);
  const found = list.find((a) => a.ayah === ayah);
  if (!found) return null;

  return {
    surah,
    ayah,
    arabic: found.ar,
    translationEn: found.en,
    translationUr: found.ur,
  };
}

/**
 * Get Surah metadata by number (1 to 114)
 */
export function getSurah(surahNumber: number): SurahMeta | undefined {
  return surahsList.find((s) => s.number === surahNumber);
}

/**
 * Get all 114 Surahs metadata
 */
export function getSurahs(): SurahMeta[] {
  return surahsList;
}

/**
 * Get all ayat for a given Surah formatted as AyahData
 */
export function getSurahAyat(surahNumber: number): AyahData[] {
  const meta = getSurah(surahNumber);
  if (!meta) return [];

  const rawList = getSurahAyatRaw(surahNumber);
  return rawList.map((item) => ({
    surah: surahNumber,
    ayah: item.ayah,
    arabic: item.ar,
    translationEn: item.en,
    translationUr: item.ur,
  }));
}

/**
 * Hydrates a Topic with verified Quran text for every referenced Ayah.
 */
export function resolveTopic(topic: Topic): ResolvedTopic {
  const resolvedAyat: ResolvedAyah[] = (topic.ayat || []).map((ref) => {
    const ayahData = getAyah(ref.surah, ref.ayah);
    const surahMeta = getSurah(ref.surah);

    return {
      ...ref,
      arabic: ayahData?.arabic || '',
      translationEn: ayahData?.translationEn || '',
      translationUr: ayahData?.translationUr || '',
      surahNameArabic: surahMeta?.nameArabic || '',
      surahNameEnglish: surahMeta?.nameEnglish || `Surah ${ref.surah}`,
    };
  });

  return {
    ...topic,
    ayat: resolvedAyat,
  };
}

// In-memory cache for loaded topics
const loadedTopicsCache = new Map<string, Topic>();

export function getRawTopic(slug: string): Topic | undefined {
  if (loadedTopicsCache.has(slug)) {
    return loadedTopicsCache.get(slug)!;
  }
  const loader = TOPICS_MAP[slug];
  if (!loader) return undefined;
  const t = loader();
  loadedTopicsCache.set(slug, t);
  return t;
}

export function getRawTopics(): Topic[] {
  return ALL_TOPIC_SLUGS.map((slug) => getRawTopic(slug)!).filter(Boolean);
}

export function getAllTopics(): ResolvedTopic[] {
  return getRawTopics()
    .filter((t) => !t.draft)
    .map(resolveTopic);
}

export function getTopicBySlug(slug: string): ResolvedTopic | undefined {
  const raw = getRawTopic(slug);
  return raw ? resolveTopic(raw) : undefined;
}

export const getTopicById = getTopicBySlug;

export function getTopicsByCategory(categoryId: CategoryId): ResolvedTopic[] {
  return getRawTopics()
    .filter((t) => t.category === categoryId && !t.draft)
    .map(resolveTopic);
}

export function getTopicsForSurah(surahNumber: number): ResolvedTopic[] {
  return getRawTopics()
    .filter((t) => (t.ayat || []).some((a) => a.surah === surahNumber) && !t.draft)
    .map(resolveTopic);
}

export function getTopicsForAyah(surah: number, ayah: number): ResolvedTopic[] {
  return getRawTopics()
    .filter((t) => (t.ayat || []).some((a) => a.surah === surah && a.ayah === ayah) && !t.draft)
    .map(resolveTopic);
}

export function getCategories(): CategoryMeta[] {
  return categoriesList;
}

export function getCategory(id: CategoryId): CategoryMeta | undefined {
  return categoriesList.find((c) => c.id === id);
}

export function getHadithsForTopic(topicSlug: string) {
  return (hadithData as any[]).filter((h) => h.topicSlug === topicSlug);
}

// In-memory cache for learning paths
const loadedPathsCache = new Map<string, LearningPath>();

export function getLearningPath(idOrSlug: string): LearningPath | undefined {
  if (loadedPathsCache.has(idOrSlug)) {
    return loadedPathsCache.get(idOrSlug)!;
  }
  const loader = PATHS_MAP[idOrSlug];
  if (!loader) return undefined;
  const p = loader();
  loadedPathsCache.set(idOrSlug, p);
  return p;
}

export function getLearningPaths(): LearningPath[] {
  return ALL_PATH_IDS.map((id) => getLearningPath(id)!).filter(Boolean);
}

export function getTopicLearningPaths(topicId: string): LearningPath[] {
  return getLearningPaths().filter((p) => p.topicIds.includes(topicId));
}

const allDuasList = duasData as DuaItem[];

export function getAllDuas(): DuaItem[] {
  return allDuasList;
}

export function getDuaBySlug(slugOrId: string): DuaItem | undefined {
  return allDuasList.find((d) => d.slug === slugOrId || d.id === slugOrId);
}

export function getDuasByCategory(category: string): DuaItem[] {
  if (category === 'all') return allDuasList;
  return allDuasList.filter((d) => d.category === category);
}
