import { Annotation, AnnotationType } from '../types';
import { getAllTopics } from './dataLoader';
import { ANNOTATIONS_MAP, ANNOTATION_FILES } from '../data/annotations/annotationsMap';

// Badge metadata configuration (colors, labels, icons) matching DESIGN.md
export interface AnnotationBadgeConfig {
  type: AnnotationType;
  label: { en: string; ur: string; ar: string };
  pillColor: string;
  iconName: string;
  description: { en: string; ur: string };
}

export const ANNOTATION_CONFIGS: Record<AnnotationType, AnnotationBadgeConfig> = {
  science: {
    type: 'science',
    label: { en: 'Science', ur: 'سائنسی مطالعہ', ar: 'علمي' },
    pillColor: '#B8964B',
    iconName: 'Sparkles',
    description: {
      en: 'Empirical science topics correlated with Quranic descriptions.',
      ur: 'تجرباتی سائنسی مظاہر جن کا قرآن مجید کی آیات کے ساتھ تقابلی جائزہ پیش کیا گیا ہے۔',
    },
  },
  prophet: {
    type: 'prophet',
    label: { en: 'Prophet', ur: 'انبیاء کرام', ar: 'نبي' },
    pillColor: '#6366F1',
    iconName: 'UserCheck',
    description: {
      en: 'Mention, mission, or supplication of a prophet sent by Allah.',
      ur: 'قرآن مجید میں مذکور انبیاء و رسل کا مبارک تذکرہ، بعثت یا دعائیں۔',
    },
  },
  event: {
    type: 'event',
    label: { en: 'Event', ur: 'تاریخی واقعہ', ar: 'حدث تاريخي' },
    pillColor: '#F97316',
    iconName: 'Calendar',
    description: {
      en: 'Key historical milestone in Seerah (Badr, Uhud, Khandaq, Hudaybiyah, etc.).',
      ur: 'سیرت النبی ﷺ اور اسلامی تاریخ کا اہم سنگ میل یا تاریخی واقعہ۔',
    },
  },
  dua: {
    type: 'dua',
    label: { en: 'Dua', ur: 'قرآنی دعا', ar: 'دعاء' },
    pillColor: '#10B981',
    iconName: 'HeartHandshake',
    description: {
      en: 'Supplication taught by Allah or uttered by prophets and righteous believers.',
      ur: 'قرآن مجید میں مذکور مسنون اور پیغمبرانہ دعائیں۔',
    },
  },
  sajdah: {
    type: 'sajdah',
    label: { en: 'Sajdah', ur: 'سجدۂ تلاوت', ar: 'سجدة تلاوة' },
    pillColor: '#8B5CF6',
    iconName: 'Compass',
    description: {
      en: 'One of the 15 verified places where prostration of recitation is prescribed.',
      ur: 'قرآن مجید کے وہ 15 مقامات جہاں سجدۂ تلاوت مشروع ہے۔',
    },
  },
  law: {
    type: 'law',
    label: { en: 'Law', ur: 'شرعی حکم', ar: 'حكم شرعي' },
    pillColor: '#14B8A6',
    iconName: 'Scale',
    description: {
      en: 'Legal ordinances, contracts, inheritance, dietary, or moral jurisprudence.',
      ur: 'شرعی احکام، حلال و حرام، معاہدات، وراثت اور عبادات کے ضوابط۔',
    },
  },
  virtue: {
    type: 'virtue',
    label: { en: 'Virtue', ur: 'فضیلت', ar: 'فضل' },
    pillColor: '#F43F5E',
    iconName: 'Award',
    description: {
      en: 'Verified hadith virtue confirming special merit for reciting this Surah or Ayah.',
      ur: 'صحیح احادیث سے ثابت شدہ سورۃ یا آیت کی خصوصی فضیلت و برکات۔',
    },
  },
  story: {
    type: 'story',
    label: { en: 'Story', ur: 'قرآنی قصہ', ar: 'قصة' },
    pillColor: '#3B82F6',
    iconName: 'BookMarked',
    description: {
      en: 'Quranic narrative offering timeless wisdom and spiritual lessons.',
      ur: 'قرآن مجید کے عبرت آموز اور سبق آموز ایمان افروز قصے۔',
    },
  },
  parable: {
    type: 'parable',
    label: { en: 'Parable', ur: 'تمثیل', ar: 'مثل' },
    pillColor: '#06B6D4',
    iconName: 'Quote',
    description: {
      en: 'Proverbial comparison or allegory illustrating truth (Amthal al-Quran).',
      ur: 'حقائق کو واضح کرنے کے لیے قرآنی ضرب الامثال اور تشبیہات۔',
    },
  },
  akhirat: {
    type: 'akhirat',
    label: { en: 'Hereafter', ur: 'آخرت و قیامت', ar: 'اليوم الآخر' },
    pillColor: '#EF4444',
    iconName: 'Flame',
    description: {
      en: 'Portrayal of the Last Day, Resurrection, Paradise, or the Hellfire.',
      ur: 'قیامت کے ہولناک مناظر، حساب کتاب اور جنت و جہنم کے احوال۔',
    },
  },
  'nature-sign': {
    type: 'nature-sign',
    label: { en: 'Nature Sign', ur: 'آیاتِ قدرت', ar: 'آية كونية' },
    pillColor: '#059669',
    iconName: 'Sun',
    description: {
      en: 'Cosmic signs of divine power in skies, rain, alternating day and night.',
      ur: 'آفاق و انفس میں اللہ رب العزت کی قدرت و حکمت کی روشن نشانیاں۔',
    },
  },
  'makki-madani': {
    type: 'makki-madani',
    label: { en: 'Revelation', ur: 'مقامِ نزول', ar: 'مكان النزول' },
    pillColor: '#64748B',
    iconName: 'MapPin',
    description: {
      en: 'Classification of the Surah as revealed in Makkah or Madinah.',
      ur: 'سورۃ کا مکی یا مدنی دور میں نازل ہونے کا بیان۔',
    },
  },
};

/**
 * Builds dynamic Science annotations from the loaded scientific topics
 */
function buildScienceAnnotations(): Annotation[] {
  const topics = getAllTopics();
  const scienceEntries: Annotation[] = [];

  for (const topic of topics) {
    for (const ref of topic.ayat || []) {
      scienceEntries.push({
        id: `science-${topic.id}-${ref.surah}-${ref.ayah}`,
        type: 'science',
        surah: ref.surah,
        ayahStart: ref.ayah,
        ayahEnd: ref.ayah,
        title: {
          en: topic.title.en,
          ur: topic.title.ur,
          ar: topic.title.ar,
        },
        summary: {
          en: topic.summary.en,
          ur: topic.summary.ur,
        },
        sourceTitle: 'Peer-Reviewed Scientific Literature & Scripture Correlation',
        sourceNote: topic.slug,
        verified: true,
      });
    }
  }

  return scienceEntries;
}

// In-memory unified index caches
let cachedAllAnnotations: Annotation[] | null = null;
let cachedAyahMap: Map<string, Annotation[]> | null = null;
let cachedSurahMap: Map<number, Annotation[]> | null = null;

function initUnifiedIndex(): void {
  if (cachedAllAnnotations) return;

  const staticAnnotations: Annotation[] = [];
  for (const f of ANNOTATION_FILES) {
    const key = f.replace('.json', '');
    const loader = ANNOTATIONS_MAP[key];
    if (loader) {
      staticAnnotations.push(...loader());
    }
  }

  const scienceAnnotations = buildScienceAnnotations();
  const all = [...staticAnnotations, ...scienceAnnotations].filter((a) => a.verified);

  cachedAllAnnotations = all;

  const ayahMap = new Map<string, Annotation[]>();
  const surahMap = new Map<number, Annotation[]>();

  for (const ann of all) {
    // Add to Surah map
    const existingSurah = surahMap.get(ann.surah) || [];
    existingSurah.push(ann);
    surahMap.set(ann.surah, existingSurah);

    // Add to individual Ayah map across its range
    const start = ann.ayahStart;
    const end = ann.ayahEnd || ann.ayahStart;
    for (let a = start; a <= end; a++) {
      const key = `${ann.surah}:${a}`;
      const existingAyah = ayahMap.get(key) || [];
      existingAyah.push(ann);
      ayahMap.set(key, existingAyah);
    }
  }

  cachedAyahMap = ayahMap;
  cachedSurahMap = surahMap;
}

export function getAllAnnotations(): Annotation[] {
  initUnifiedIndex();
  return cachedAllAnnotations || [];
}

export function getSurahAnnotations(surahNumber: number): Annotation[] {
  initUnifiedIndex();
  return cachedSurahMap?.get(surahNumber) || [];
}

export const getAnnotationsForSurah = getSurahAnnotations;

export function getAyahAnnotations(surah: number, ayah: number): Annotation[] {
  initUnifiedIndex();
  return cachedAyahMap?.get(`${surah}:${ayah}`) || [];
}

export const getAnnotationsForAyah = getAyahAnnotations;

export function getSurahDistinctAnnotationTypes(surahNumber: number): AnnotationType[] {
  const annotations = getSurahAnnotations(surahNumber);
  const typesSet = new Set<AnnotationType>();
  for (const ann of annotations) {
    typesSet.add(ann.type);
  }
  return Array.from(typesSet);
}

export function getSurahBadges(surahNumber: number) {
  const annotations = getSurahAnnotations(surahNumber);
  const distinctTypes = getSurahDistinctAnnotationTypes(surahNumber);
  return {
    surahNumber,
    types: distinctTypes,
    totalAnnotations: annotations.length,
    annotations,
  };
}

export function getSurahProphetNames(surahNumber: number): string[] {
  const annotations = getAnnotationsForSurah(surahNumber);
  const prophets = new Set<string>();
  for (const ann of annotations) {
    if (ann.type === 'prophet' && ann.title.en) {
      prophets.add(ann.title.en);
    }
  }
  return Array.from(prophets);
}
