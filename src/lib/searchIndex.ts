import Fuse from 'fuse.js';
import { getAllTopics } from './dataLoader';
import { getVisibleGuidesIndex } from './guideLoader';
import { GuideIndexEntry, ResolvedTopic } from '../types';

export interface SearchResultItem {
  type: 'topic' | 'ayah';
  id: string;
  topicSlug: string;
  titleEn: string;
  titleUr: string;
  titleAr: string;
  category: string;
  snippetEn: string;
  snippetUr: string;
  ayahRef?: string;
  arabicText?: string;
  strength?: string;
  topic: ResolvedTopic;
}

interface SearchDocument {
  type: 'topic' | 'ayah';
  id: string;
  topicSlug: string;
  titleEn: string;
  titleUr: string;
  titleAr: string;
  category: string;
  summaryEn: string;
  summaryUr: string;
  romanUrdu: string;
  hadithText: string;
  tags: string;
  scientists: string;
  ayatRefs: string;
  arabicText: string;
  translationEn: string;
  translationUr: string;
  relevanceEn: string;
  relevanceUr: string;
  ayahRef: string;
  strength: string;
  topic: ResolvedTopic;
}

let fuseInstance: Fuse<SearchDocument> | null = null;

function buildSearchDocuments(): SearchDocument[] {
  const topics = getAllTopics();
  const docs: SearchDocument[] = [];

  for (const topic of topics) {
    // 1. Topic Document
    docs.push({
      type: 'topic',
      id: `topic-${topic.slug}`,
      topicSlug: topic.slug,
      titleEn: topic.title.en,
      titleUr: topic.title.ur,
      titleAr: topic.title.ar,
      category: topic.category,
      summaryEn: topic.summary.en,
      summaryUr: topic.summary.ur,
      romanUrdu: topic.urduExplainer?.romanUrdu || '',
      hadithText: topic.hadith
        .map((h) => `${h.collection} ${h.hadithNumber} ${h.englishText} ${h.urduText}`)
        .join(' '),
      tags: topic.tags.join(' '),
      scientists: topic.discovery.map((d) => `${d.scientist} ${d.year} ${d.sourceTitle}`).join(' '),
      ayatRefs: topic.ayat.map((a) => `${a.surah}:${a.ayah}`).join(' '),
      arabicText: '',
      translationEn: '',
      translationUr: '',
      relevanceEn: topic.ayat.map((a) => a.relevance.en).join(' '),
      relevanceUr: topic.ayat.map((a) => a.relevance.ur).join(' '),
      ayahRef: '',
      strength: topic.interpretationStrength,
      topic,
    });

    // 2. Ayah Documents linked to this topic
    for (const ayah of topic.ayat) {
      docs.push({
        type: 'ayah',
        id: `ayah-${topic.slug}-${ayah.surah}-${ayah.ayah}`,
        topicSlug: topic.slug,
        titleEn: `Surah ${ayah.surah}:${ayah.ayah} (${ayah.surahNameEnglish})`,
        titleUr: `سورۃ ${ayah.surah}:${ayah.ayah} (${ayah.surahNameArabic})`,
        titleAr: `${ayah.surahNameArabic} (${ayah.surah}:${ayah.ayah})`,
        category: topic.category,
        summaryEn: ayah.relevance.en,
        summaryUr: ayah.relevance.ur,
        romanUrdu: '',
        hadithText: '',
        tags: topic.tags.join(' '),
        scientists: '',
        ayatRefs: `${ayah.surah}:${ayah.ayah}`,
        arabicText: ayah.arabic,
        translationEn: ayah.translationEn,
        translationUr: ayah.translationUr,
        relevanceEn: ayah.relevance.en,
        relevanceUr: ayah.relevance.ur,
        ayahRef: `${ayah.surah}:${ayah.ayah}`,
        strength: topic.interpretationStrength,
        topic,
      });
    }
  }

  return docs;
}

export function normalizeForSearch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '') // strip Arabic/Urdu harakat
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[يیى]/g, 'ی')
    .replace(/[كک]/g, 'ک')
    .replace(/[هہةۀ]/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}

let cachedDocs: SearchDocument[] | null = null;

function getDocs(): SearchDocument[] {
  if (!cachedDocs) {
    cachedDocs = buildSearchDocuments();
  }
  return cachedDocs;
}

export function getSearchIndex(): Fuse<SearchDocument> {
  if (!fuseInstance) {
    const docs = getDocs();
    fuseInstance = new Fuse(docs, {
      threshold: 0.15,
      ignoreLocation: true,
      minMatchCharLength: 4,
      keys: [
        { name: 'titleEn', weight: 3 },
        { name: 'tags', weight: 2 },
        { name: 'scientists', weight: 1.5 },
      ],
    });
  }
  return fuseInstance;
}

function toResultItem(it: SearchDocument): SearchResultItem {
  return {
    type: it.type,
    id: it.id,
    topicSlug: it.topicSlug,
    titleEn: it.titleEn,
    titleUr: it.titleUr,
    titleAr: it.titleAr,
    category: it.category,
    snippetEn: it.type === 'ayah' ? it.translationEn : it.summaryEn,
    snippetUr: it.type === 'ayah' ? it.translationUr : it.summaryUr,
    ayahRef: it.ayahRef,
    arabicText: it.arabicText,
    strength: it.strength,
    topic: it.topic,
  };
}

export function searchOffline(query: string, filterType?: 'all' | 'topic' | 'ayah'): SearchResultItem[] {
  const clean = query.trim();
  if (!clean) return [];

  const normQuery = normalizeForSearch(clean);
  if (!normQuery) return [];

  const tokens = normQuery.split(' ').filter((t) => t.length >= 2);
  const docs = getDocs().filter((d) => filterType === 'all' || !filterType || d.type === filterType);

  // 1. Accurate title, tag, category, scientist & ayahRef matching (no fuzzy false positives)
  const scored: { doc: SearchDocument; score: number }[] = [];

  for (const doc of docs) {
    const titleEn = normalizeForSearch(doc.titleEn);
    const titleUr = normalizeForSearch(doc.titleUr);
    const titleAr = normalizeForSearch(doc.titleAr);
    const ayahRef = normalizeForSearch(doc.ayahRef);
    const ayatRefs = normalizeForSearch(doc.ayatRefs);
    const tags = normalizeForSearch(doc.tags);
    const category = normalizeForSearch(doc.category);
    const scientists = normalizeForSearch(doc.scientists);

    const combinedTitles = `${titleEn} ${titleUr} ${titleAr}`;
    const combinedAll = `${combinedTitles} ${ayahRef} ${ayatRefs} ${tags} ${category} ${scientists}`;

    let score = 0;

    if (ayahRef === normQuery || ayatRefs.split(' ').includes(normQuery)) {
      score = 110;
    } else if (titleEn.includes(normQuery) || titleUr.includes(normQuery) || titleAr.includes(normQuery)) {
      score = 100;
      if (titleEn.startsWith(normQuery) || titleUr.startsWith(normQuery) || titleAr.startsWith(normQuery)) {
        score += 10;
      }
    } else if (tokens.length > 1 && tokens.every((t) => combinedTitles.includes(t))) {
      score = 85;
    } else if (tags.includes(normQuery) || category.includes(normQuery) || scientists.includes(normQuery)) {
      score = 70;
    } else if (tokens.length > 0 && tokens.every((t) => combinedAll.includes(t))) {
      score = 60;
    }

    if (score > 0) {
      scored.push({ doc, score });
    }
  }

  if (scored.length > 0) {
    scored.sort((a, b) => b.score - a.score);
    return scored.map((s) => toResultItem(s.doc));
  }

  // 2. Strict typo fallback ONLY for Latin queries >= 4 chars (never for Urdu/Arabic scripts)
  const hasArabicOrUrdu = /[\u0600-\u06FF]/.test(clean);
  if (!hasArabicOrUrdu && normQuery.length >= 4) {
    const fuse = getSearchIndex();
    const results = fuse.search(clean);
    return results
      .filter((r) => filterType === 'all' || !filterType || r.item.type === filterType)
      .map((r) => toResultItem(r.item));
  }

  return [];
}

/**
 * Search visible Sunnat Guides by title, summary, or step titles.
 */
export function searchGuides(query: string): GuideIndexEntry[] {
  const clean = query.trim().toLowerCase();
  if (!clean) return [];
  const guides = getVisibleGuidesIndex();
  const direct = guides.filter((g) => {
    const hay = [
      g.title.en,
      g.title.ur,
      g.title.romanUr || '',
      g.title.ar,
      g.summary.en,
      g.summary.ur,
      g.summary.romanUr || '',
      ...(g.stepTitlesEn || []),
      ...(g.stepTitlesUr || []),
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(clean);
  });
  if (direct.length > 0) return direct;

  const fuse = new Fuse(guides, {
    keys: ['title.en', 'title.ur', 'title.romanUr', 'summary.en', 'summary.romanUr', 'stepTitlesEn'],
    threshold: 0.35,
  });
  return fuse.search(clean).map((r) => r.item);
}
