import Fuse from 'fuse.js';
import { getAllTopics } from './dataLoader';
import { ResolvedTopic } from '../types';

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
        titleAr: `سورة ${ayah.surahNameArabic} (${ayah.surah}:${ayah.ayah})`,
        category: topic.category,
        summaryEn: ayah.relevance.en,
        summaryUr: ayah.relevance.ur,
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

export function getSearchIndex(): Fuse<SearchDocument> {
  if (!fuseInstance) {
    const docs = buildSearchDocuments();
    fuseInstance = new Fuse(docs, {
      threshold: 0.35,
      ignoreLocation: true,
      minMatchCharLength: 2,
      keys: [
        { name: 'titleEn', weight: 3 },
        { name: 'titleUr', weight: 3 },
        { name: 'titleAr', weight: 3 },
        { name: 'ayahRef', weight: 3 },
        { name: 'ayatRefs', weight: 2.5 },
        { name: 'tags', weight: 2 },
        { name: 'scientists', weight: 2 },
        { name: 'category', weight: 1.5 },
        { name: 'summaryEn', weight: 1.5 },
        { name: 'summaryUr', weight: 1.5 },
        { name: 'translationEn', weight: 1.2 },
        { name: 'translationUr', weight: 1.2 },
        { name: 'arabicText', weight: 1 },
      ],
    });
  }
  return fuseInstance;
}

export function searchOffline(query: string, filterType?: 'all' | 'topic' | 'ayah'): SearchResultItem[] {
  const clean = query.trim();
  if (!clean) return [];

  const fuse = getSearchIndex();
  const results = fuse.search(clean);

  return results
    .filter((r) => filterType === 'all' || !filterType || r.item.type === filterType)
    .map((r) => {
      const it = r.item;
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
    });
}
