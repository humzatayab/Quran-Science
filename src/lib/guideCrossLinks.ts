import crossLinksData from '../data/guide-cross-links.json';
import { getVisibleGuidesIndex } from './guideLoader';

export interface GuideCrossLink {
  slug: string;
  titleEn: string;
  titleUr: string;
  titleRomanUr: string;
  stepOrder: number;
}

interface CrossLinksMap {
  bySurah: Record<string, GuideCrossLink[]>;
  byAyah: Record<string, GuideCrossLink[]>;
  byIkhtilaf: Record<string, GuideCrossLink[]>;
  byTopic: Record<string, GuideCrossLink[]>;
  byDua: Record<string, GuideCrossLink[]>;
}

const data = crossLinksData as CrossLinksMap;

function filterVisible(items: GuideCrossLink[] | undefined): GuideCrossLink[] {
  if (!items || items.length === 0) return [];
  const visibleSlugs = new Set(getVisibleGuidesIndex().map((g) => g.slug));
  return items.filter((item) => visibleSlugs.has(item.slug));
}

export function getGuidesForSurah(surahNumber: number): GuideCrossLink[] {
  return filterVisible(data.bySurah[String(surahNumber)]);
}

export function getGuidesForAyah(surahNumber: number, ayahNumber: number): GuideCrossLink[] {
  return filterVisible(data.byAyah[`${surahNumber}:${ayahNumber}`]);
}

export function getGuidesForIkhtilaf(slug: string): GuideCrossLink[] {
  return filterVisible(data.byIkhtilaf[slug]);
}

export function getGuidesForTopic(slug: string): GuideCrossLink[] {
  return filterVisible(data.byTopic[slug]);
}

export function getGuidesForDua(slug: string): GuideCrossLink[] {
  return filterVisible(data.byDua[slug]);
}
