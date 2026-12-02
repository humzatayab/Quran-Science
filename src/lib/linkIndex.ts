import { Annotation, AnnotationType } from '../types';
import { getAllTopics, getTopicsForSurah, getTopicsForAyah } from './dataLoader';

// Direct static imports of all annotation datasets for 100% offline access
import makkiMadaniData from '../data/annotations/makki-madani.json';
import sajdahData from '../data/annotations/sajdah.json';
import prophetData from '../data/annotations/prophet.json';
import eventData from '../data/annotations/event.json';
import duaData from '../data/annotations/dua.json';
import lawData from '../data/annotations/law.json';
import virtueData from '../data/annotations/virtue.json';
import storyData from '../data/annotations/story.json';
import parableData from '../data/annotations/parable.json';
import akhiratData from '../data/annotations/akhirat.json';
import natureSignData from '../data/annotations/nature-sign.json';

// Static raw annotations collection
const staticAnnotations: Annotation[] = [
  ...(makkiMadaniData as Annotation[]),
  ...(sajdahData as Annotation[]),
  ...(prophetData as Annotation[]),
  ...(eventData as Annotation[]),
  ...(duaData as Annotation[]),
  ...(lawData as Annotation[]),
  ...(virtueData as Annotation[]),
  ...(storyData as Annotation[]),
  ...(parableData as Annotation[]),
  ...(akhiratData as Annotation[]),
  ...(natureSignData as Annotation[]),
];

// Badge metadata configuration (colors, labels, icons)
export interface AnnotationBadgeConfig {
  type: AnnotationType;
  label: { en: string; ur: string; ar: string };
  badgeClass: string;
  pillColor: string;
  iconName: string;
  description: { en: string; ur: string };
}

export const ANNOTATION_CONFIGS: Record<AnnotationType, AnnotationBadgeConfig> = {
  science: {
    type: 'science',
    label: { en: 'Science & Topics', ur: 'سائنسی و علمی مطالعہ', ar: 'علمي' },
    badgeClass: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
    pillColor: '#B8964B',
    iconName: 'Sparkles',
    description: {
      en: 'Science, real-life, marriage & family, Hadith, and study topics correlated with Quranic verses.',
      ur: 'سائنسی، معاشرتی، عائلی اور حدیثی موضوعات جن کا قرآن مجید کی آیات کے ساتھ تفصیلی جائزہ پیش کیا گیا ہے۔',
    },
  },
  prophet: {
    type: 'prophet',
    label: { en: 'Prophet', ur: 'انبیاء کرام', ar: 'نبي' },
    badgeClass: 'bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 border-indigo-500/30',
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
    badgeClass: 'bg-orange-500/15 text-orange-800 dark:text-orange-300 border-orange-500/30',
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
    badgeClass: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30',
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
    badgeClass: 'bg-purple-500/15 text-purple-800 dark:text-purple-300 border-purple-500/30',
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
    badgeClass: 'bg-teal-500/15 text-teal-800 dark:text-teal-300 border-teal-500/30',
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
    badgeClass: 'bg-rose-500/15 text-rose-800 dark:text-rose-300 border-rose-500/30',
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
    badgeClass: 'bg-blue-500/15 text-blue-800 dark:text-blue-300 border-blue-500/30',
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
    badgeClass: 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border-cyan-500/30',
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
    badgeClass: 'bg-red-500/15 text-red-800 dark:text-red-300 border-red-500/30',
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
    badgeClass: 'bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 border-emerald-600/30',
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
    badgeClass: 'bg-slate-500/15 text-slate-800 dark:text-slate-300 border-slate-500/30',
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
    for (const ref of topic.ayat) {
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

  const scienceAnnotations = buildScienceAnnotations();
  // Filter out any unverified items unless dev flag is set
  const isDev = typeof window !== 'undefined' && Boolean((window as unknown as { __AAFAQ_DEV__?: boolean }).__AAFAQ_DEV__);
  const all = [...staticAnnotations, ...scienceAnnotations].filter(
    (a) => a.verified || isDev
  );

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

/**
 * Returns all verified annotations across the entire Quran.
 */
export function getAllAnnotations(): Annotation[] {
  initUnifiedIndex();
  return cachedAllAnnotations || [];
}

/**
 * Returns all annotations associated with a specific Surah and Ayah.
 */
export function getAyahAnnotations(surah: number, ayah: number): Annotation[] {
  initUnifiedIndex();
  return cachedAyahMap?.get(`${surah}:${ayah}`) || [];
}

/**
 * Returns all annotations associated with a specific Surah.
 */
export function getSurahAnnotations(surah: number): Annotation[] {
  initUnifiedIndex();
  return cachedSurahMap?.get(surah) || [];
}

/**
 * Groups annotations for a given Surah by type (excluding 'makki-madani' which is shown as a card tag),
 * sorted by frequency so the most prominent badges appear first.
 */
export function getSurahBadges(
  surah: number
): Array<{ type: AnnotationType; count: number; items: Annotation[] }> {
  const annotations = getSurahAnnotations(surah);
  const groups: Partial<Record<AnnotationType, Annotation[]>> = {};

  for (const ann of annotations) {
    if (ann.type === 'makki-madani') continue; // Handled as header tag
    if (!groups[ann.type]) {
      groups[ann.type] = [];
    }
    groups[ann.type]!.push(ann);
  }

  const result: Array<{ type: AnnotationType; count: number; items: Annotation[] }> = [];
  for (const [type, items] of Object.entries(groups) as [AnnotationType, Annotation[]][]) {
    result.push({
      type,
      count: items.length,
      items,
    });
  }

  // Sort by count descending, with 'science' and 'prophet' prioritized
  return result.sort((a, b) => {
    if (a.type === 'science') return -1;
    if (b.type === 'science') return 1;
    return b.count - a.count;
  });
}

/**
 * Backward compatibility helpers preserving existing functionality
 */
export { getTopicsForSurah as getSurahTopics, getTopicsForAyah as getAyahTopics };
