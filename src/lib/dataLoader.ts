import quranArabicData from '../data/quran/quran-arabic.json';
import quranEnData from '../data/quran/quran-en.json';
import quranUrData from '../data/quran/quran-ur.json';
import surahsData from '../data/quran/surahs.json';
import categoriesData from '../data/categories.json';
import hadithData from '../data/hadith/hadith-data.json';

// Import individual topic files
import gravityTopic from '../data/topics/gravity-sky-without-pillars.json';
import expandingUniverseTopic from '../data/topics/expanding-universe.json';
import bigBangTopic from '../data/topics/big-bang-smoke-separation.json';
import waterCycleTopic from '../data/topics/water-cycle.json';
import mountainsTopic from '../data/topics/mountains-as-stabilizers.json';
import embryoTopic from '../data/topics/embryo-development-stages.json';
import ironTopic from '../data/topics/iron-sent-down.json';
import barrierTopic from '../data/topics/barrier-between-seas.json';
import orbitsTopic from '../data/topics/orbits-sun-moon.json';
import honeyBeeTopic from '../data/topics/honey-bee-and-healing.json';

// Import learning paths
import cosmosPath from '../data/paths/cosmos.json';
import humanBodyPath from '../data/paths/human-body.json';
import earthOceansPath from '../data/paths/earth-oceans.json';
import natureCreationPath from '../data/paths/nature-creation.json';

import {
  Topic,
  ResolvedTopic,
  ResolvedAyah,
  AyahData,
  SurahMeta,
  CategoryMeta,
  CategoryId,
  LearningPath,
} from '../types';

const learningPathsList: LearningPath[] = [
  cosmosPath as LearningPath,
  humanBodyPath as LearningPath,
  earthOceansPath as LearningPath,
  natureCreationPath as LearningPath,
];

const rawTopicsList: Topic[] = [
  gravityTopic as Topic,
  expandingUniverseTopic as Topic,
  bigBangTopic as Topic,
  waterCycleTopic as Topic,
  mountainsTopic as Topic,
  embryoTopic as Topic,
  ironTopic as Topic,
  barrierTopic as Topic,
  orbitsTopic as Topic,
  honeyBeeTopic as Topic,
];

const quranArabic = quranArabicData as Record<string, string>;
const quranEn = quranEnData as Record<string, string>;
const quranUr = quranUrData as Record<string, string>;
const surahsList = surahsData as SurahMeta[];
const categoriesList = categoriesData as CategoryMeta[];

/**
 * Lookup a single Ayah from the verified datasets.
 */
export function getAyah(surah: number, ayah: number): AyahData | null {
  const key = `${surah}:${ayah}`;
  const arabic = quranArabic[key];
  const translationEn = quranEn[key];
  const translationUr = quranUr[key];

  if (!arabic) return null;

  return {
    surah,
    ayah,
    arabic,
    translationEn: translationEn || '',
    translationUr: translationUr || '',
  };
}

/**
 * Get Surah metadata by number (1 to 114)
 */
export function getSurah(surahNumber: number): SurahMeta | undefined {
  return surahsList.find((s) => s.number === surahNumber);
}

/**
 * Get all 114 Surahs
 */
export function getSurahs(): SurahMeta[] {
  return surahsList;
}

/**
 * Get all ayat for a given Surah
 */
export function getSurahAyat(surahNumber: number): AyahData[] {
  const meta = getSurah(surahNumber);
  if (!meta) return [];

  const results: AyahData[] = [];
  for (let a = 1; a <= meta.totalAyat; a++) {
    const data = getAyah(surahNumber, a);
    if (data) results.push(data);
  }
  return results;
}

/**
 * Hydrates a Topic with verified Quran text for every referenced Ayah.
 * This guarantees no Quran text is hardcoded or typed from memory.
 */
export function resolveTopic(topic: Topic): ResolvedTopic {
  const resolvedAyat: ResolvedAyah[] = topic.ayat.map((ref) => {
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

/**
 * Get all topics fully hydrated with verified scripture texts
 */
export function getAllTopics(): ResolvedTopic[] {
  return rawTopicsList.map(resolveTopic);
}

/**
 * Get raw topics list (for validation scripts)
 */
export function getRawTopics(): Topic[] {
  return rawTopicsList;
}

/**
 * Get a specific topic by slug
 */
export function getTopicBySlug(slug: string): ResolvedTopic | undefined {
  const found = rawTopicsList.find((t) => t.slug === slug || t.id === slug);
  return found ? resolveTopic(found) : undefined;
}

export const getTopicById = getTopicBySlug;

/**
 * Get topics by category
 */
export function getTopicsByCategory(categoryId: CategoryId): ResolvedTopic[] {
  return rawTopicsList
    .filter((t) => t.category === categoryId)
    .map(resolveTopic);
}

/**
 * Get all topics that reference a specific Surah
 */
export function getTopicsForSurah(surahNumber: number): ResolvedTopic[] {
  return rawTopicsList
    .filter((t) => t.ayat.some((a) => a.surah === surahNumber))
    .map(resolveTopic);
}

/**
 * Get all topics that reference a specific Ayah
 */
export function getTopicsForAyah(surah: number, ayah: number): ResolvedTopic[] {
  return rawTopicsList
    .filter((t) => t.ayat.some((a) => a.surah === surah && a.ayah === ayah))
    .map(resolveTopic);
}

/**
 * Get categories metadata
 */
export function getCategories(): CategoryMeta[] {
  return categoriesList;
}

/**
 * Get category by ID
 */
export function getCategory(id: CategoryId): CategoryMeta | undefined {
  return categoriesList.find((c) => c.id === id);
}

/**
 * Get hadiths associated with a topic
 */
export function getHadithsForTopic(topicSlug: string) {
  return hadithData.filter((h) => h.topicSlug === topicSlug);
}

/**
 * Get all available learning paths
 */
export function getLearningPaths(): LearningPath[] {
  return learningPathsList;
}

/**
 * Get a learning path by ID or slug
 */
export function getLearningPath(idOrSlug: string): LearningPath | undefined {
  return learningPathsList.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
}

/**
 * Get all learning paths that include a specific topic ID
 */
export function getTopicLearningPaths(topicId: string): LearningPath[] {
  return learningPathsList.filter((p) => p.topicIds.includes(topicId));
}
