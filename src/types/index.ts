export type CategoryId =
  | 'physics'
  | 'astronomy'
  | 'biology'
  | 'earth-science'
  | 'medicine'
  | 'oceanography'
  | 'history'
  | 'environment'
  | 'health-lifestyle'
  | 'math-time'
  | 'technology'
  | 'real-life'
  | 'marriage-family'
  | 'hadith-studies'
  | 'study-ilm';

export type EvidenceType =
  | 'scientific'
  | 'historical'
  | 'archaeological'
  | 'mathematical'
  | 'public-health';

export type InterpretationStrength = 'explicit' | 'indicative' | 'debated';

export type ScienceStatus = 'established' | 'accepted-theory' | 'active-research';

export type TopicType =
  | 'science-signs'
  | 'health-sunnah'
  | 'history-archaeology'
  | 'math-time'
  | 'family-fiqh'
  | 'akhlaq-real-life'
  | 'hadith-studies'
  | 'ilm-learning'
  | 'other';

export interface TopicSectionTitles {
  explanation?: LocalizedString;
  explanationUr?: LocalizedString;
  discovery?: LocalizedString;
  scholarlyNote?: LocalizedString;
  objections?: LocalizedString;
  citations?: LocalizedString;
}

export type HadithGrade = 'Sahih' | 'Hasan' | 'Daif';

export type UrduFontFamily = 'jameel' | 'noto-nastaliq' | 'clean';

export interface LocalizedString {
  en: string;
  ur: string;
  ar?: string;
  [lang: string]: string | undefined;
}

export interface ObjectionItem {
  question: LocalizedString;
  response: LocalizedString;
  sources?: Array<{
    title: string;
    url?: string;
  }>;
}

export interface TafsirSnippet {
  surah: number;
  ayah: number;
  scholar: string;
  text: LocalizedString;
  sourceTitle: string;
}

export interface ReviewerInfo {
  name: string;
  credential: string;
  date: string;
}

export interface QuizQuestion {
  id: string;
  question: LocalizedString;
  options: Array<LocalizedString | string>;
  correctIndex: number;
  explanation: LocalizedString;
}

export type LearningStepType = 'quran' | 'dua' | 'topic' | 'ikhtilaf';

export interface LearningPathStep {
  id: string;
  type: LearningStepType;
  ref: string;
  phase: {
    en: string;
    ur: string;
    romanUr?: string;
  };
  title: {
    en: string;
    ur: string;
    romanUr?: string;
  };
  guidance: {
    en: string;
    ur: string;
    romanUr?: string;
  };
}

export interface LearningPath {
  id: string;
  slug: string;
  title: LocalizedString;
  description: LocalizedString;
  icon: string;
  topicIds: string[];
  steps?: LearningPathStep[];
}

export interface DiscoveryItem {
  scientist: string;
  year: number | string;
  institution?: string;
  description: {
    en: string;
    ur: string;
  };
  sourceTitle: string;
  sourceUrl?: string;
}

export interface TopicAyahRef {
  surah: number;
  ayah: number;
  relevance: {
    en: string;
    ur: string;
  };
  tafsirNote?: {
    en: string;
    ur: string;
  };
}

export interface ResolvedAyah extends TopicAyahRef {
  arabic: string;
  translationEn: string;
  translationUr: string;
  surahNameArabic: string;
  surahNameEnglish: string;
}

export interface TopicHadithRef {
  collection: string; // e.g. "Sahih al-Bukhari", "Sahih Muslim"
  bookNumber?: number | string;
  hadithNumber: number | string;
  grade: HadithGrade;
  gradedBy?: string;
  arabicText?: string;
  englishText?: string;
  urduText?: string;
  romanUrduText?: string;
  relevance: {
    en: string;
    ur: string;
    romanUr?: string;
  };
}

export interface UrduExplainer {
  easyUrdu: string;
  romanUrdu: string;
  english: string;
}

export interface Topic {
  id: string;
  slug: string;
  category: CategoryId;
  title: {
    en: string;
    ur: string;
    ar: string;
  };
  summary: {
    en: string;
    ur: string;
  };
  scienceExplanation: {
    en: string;
    ur: string;
  };
  discovery: DiscoveryItem[];
  ayat: TopicAyahRef[];
  hadith: TopicHadithRef[];
  scholarlyNote?: {
    en: string;
    ur: string;
  };
  interpretationStrength: InterpretationStrength;
  scienceStatus?: ScienceStatus;
  topicType?: TopicType;
  sectionTitles?: TopicSectionTitles;
  objections: ObjectionItem[];
  tafsirSnippets?: TafsirSnippet[];
  reviewedBy?: ReviewerInfo;
  quiz: QuizQuestion[];
  learningPathIds?: string[];
  tags: string[];
  relatedTopicIds: string[];
  urduExplainer?: UrduExplainer;
  medicalDisclaimer?: boolean;
  evidenceType?: EvidenceType;
  confidenceNotes?: {
    en: string;
    ur: string;
  };
  draft?: boolean;
}

export interface ResolvedTopic extends Omit<Topic, 'ayat'> {
  ayat: ResolvedAyah[];
}

export interface CategoryMeta {
  id: CategoryId;
  slug: string;
  title: {
    en: string;
    ur: string;
    ar: string;
  };
  description: {
    en: string;
    ur: string;
  };
  iconName: string;
  color: string;
}

export interface AyahData {
  surah: number;
  ayah: number;
  arabic: string;
  translationEn: string;
  translationUr: string;
}

export interface SurahMeta {
  number: number;
  nameArabic: string;
  nameTransliterated: string;
  nameEnglish: string;
  totalAyat: number;
  revelationType: string;
}

export type ThemeMode = 'light' | 'dark' | 'sepia' | 'midnight' | 'rosewood' | 'desert';
export type AppLanguage = 'en' | 'ur' | 'ar';
export type ArabicFontFamily = 'uthmanic' | 'indopak' | 'amiri';

export type AnnotationType =
  | 'makki-madani'
  | 'story'
  | 'prophet'
  | 'event'
  | 'dua'
  | 'sajdah'
  | 'law'
  | 'parable'
  | 'virtue'
  | 'akhirat'
  | 'nature-sign'
  | 'science';

export interface Annotation {
  id: string;
  type: AnnotationType;
  surah: number;
  ayahStart: number;
  ayahEnd: number;
  title: LocalizedString;
  summary?: LocalizedString;
  sourceTitle: string;
  sourceNote?: string;
  verified: boolean;
  hadithRef?: {
    collection: string;
    number: number | string;
    grade: string;
  };
}

export interface AppSettings {
  theme: ThemeMode;
  headerThemes?: ThemeMode[];
  language: AppLanguage;
  arabicFontSize: number;      // e.g. 24 to 44 px
  translationFontSize: number; // e.g. 14 to 24 px
  urduFont: UrduFontFamily;    // 'clean' | 'noto-nastaliq' | 'jameel'
  arabicFont: ArabicFontFamily; // 'uthmanic' (quran.com) | 'indopak' | 'amiri'
  showTranslations: boolean;
  showUrdu: boolean;
  showEnglish: boolean;
  fridayModeEnabled?: boolean;
}

export interface DuaItem {
  id: string;
  slug: string;
  category: 'daily' | 'travel' | 'forgiveness' | 'protection' | 'healing' | 'quranic' | 'spiritual';
  title: {
    en: string;
    ur: string;
    romanUr: string;
  };
  arabic: string;
  transliteration: string;
  translation: {
    en: string;
    ur: string;
    romanUr: string;
  };
  source: {
    type: 'quran' | 'hadith' | 'both';
    reference: string;
    surah?: number;
    ayah?: number;
    collection?: string;
    hadithNumber?: string;
    grade?: string;
    context: {
      en: string;
      ur: string;
      romanUr: string;
    };
  };
  hikmat: {
    purpose: {
      en: string;
      ur: string;
      romanUr: string;
    };
    benefits: Array<{
      en: string;
      ur: string;
      romanUr: string;
    }>;
    timing: {
      en: string;
      ur: string;
      romanUr: string;
    };
  };
}

// ================= SUNNAT GUIDE TYPES =================
export type GuideType =
  | 'salah'
  | 'janazah'
  | 'nikah'
  | 'purification'
  | 'fasting'
  | 'hajj-umrah'
  | 'zakat'
  | 'family-life'
  | 'other';

export type GuideStepStatus =
  | 'pillar'
  | 'obligatory'
  | 'sunnah'
  | 'recommended'
  | 'adab'
  | 'classification-differs';

export type GuideReviewStatus = 'ai-drafted' | 'internally-checked' | 'scholar-reviewed';

export type GuideSchool = 'hanafi' | 'maliki' | 'shafii' | 'hanbali' | 'ahl-e-hadith' | 'other';

export interface GuideQuranRef {
  surah: number;
  ayahStart: number;
  ayahEnd?: number;
}

export interface GuideHadithLocator {
  collection: string;
  number: number | string;
}

export interface GuideRecitation {
  kind: 'quran' | 'hadith-excerpt' | 'dua-ref';
  quranRef?: GuideQuranRef;
  sourceRef?: GuideHadithLocator;
  excerpt?: {
    startWord: number;
    endWord: number;
  };
  masnoonDuaId?: string;
  repeat?: string;
  volume?: 'aloud' | 'silent' | 'not-specified';
  meaning?: {
    en: string;
    ur: string;
    romanUr?: string;
  };
}

export interface GuideReference {
  type: 'quran' | 'hadith';
  quranRef?: GuideQuranRef;
  hadithRef?: GuideHadithLocator;
  whyCited: {
    en: string;
    ur: string;
    romanUr?: string;
  };
}

export interface GuideScholarSource {
  scholar: string;
  work: string;
  locator?: string;
  note?: string;
}

export interface GuideDifference {
  school: GuideSchool;
  position: {
    en: string;
    ur: string;
    romanUr?: string;
  };
  evidenceUsed?: {
    en: string;
    ur: string;
  };
  source: {
    scholar?: string;
    work: string;
  };
}

export interface GuideStep {
  id: string;
  order: number;
  title: {
    en: string;
    ur: string;
    ar?: string;
    romanUr?: string;
  };
  instruction: {
    en: string;
    ur: string;
    romanUr?: string;
  };
  status: GuideStepStatus;
  sourceNeeded?: boolean;
  recitation?: GuideRecitation;
  references: GuideReference[];
  scholarSources?: GuideScholarSource[];
  differences?: GuideDifference[];
  relatedLinks?: Array<{
    type: 'ikhtilaf' | 'topic' | 'dua';
    slug: string;
    titleEn: string;
    titleUr: string;
    titleRomanUr: string;
  }>;
}

export interface SunnatGuide {
  id: string;
  slug: string;
  type: GuideType;
  title: {
    en: string;
    ur: string;
    ar: string;
    romanUr?: string;
  };
  summary: {
    en: string;
    ur: string;
    romanUr?: string;
  };
  estimatedMinutes: number;
  prerequisites?: string[];
  notes: {
    notAFatwa: true;
    learnFromTeacher: true;
    followLocalLaw?: boolean;
  };
  conductYourself?: {
    title: { en: string; ur: string; romanUr?: string };
    requirements: Array<{ en: string; ur: string; romanUr?: string }>;
    recommendations?: Array<{ en: string; ur: string; romanUr?: string }>;
    localLawNote?: { en: string; ur: string; romanUr?: string };
  };
  steps: GuideStep[];
  commonMistakes?: Array<{ en: string; ur: string; romanUr?: string }>;
  faq?: Array<{ question: { en: string; ur: string }; answer: { en: string; ur: string } }>;
  recap?: Array<{ en: string; ur: string; romanUr?: string }>;
  relatedGuideSlugs?: string[];
  reviewStatus: GuideReviewStatus;
  allowPublicPreview?: boolean;
  status: 'draft' | 'published';
  todoVerify: string[];
}

export interface GuideIndexEntry {
  id: string;
  slug: string;
  type: GuideType;
  title: {
    en: string;
    ur: string;
    ar: string;
    romanUr?: string;
  };
  summary: {
    en: string;
    ur: string;
    romanUr?: string;
  };
  estimatedMinutes: number;
  stepCount: number;
  stepTitlesEn?: string[];
  stepTitlesUr?: string[];
  reviewStatus: GuideReviewStatus;
  allowPublicPreview?: boolean;
  status: 'draft' | 'published';
}

export interface ResolvedGuideRecitation extends GuideRecitation {
  arabicText: string;
  hydratedEn?: string;
  hydratedUr?: string;
  duaSlug?: string;
  duaReference?: string;
}

export interface ResolvedGuideStep extends Omit<GuideStep, 'recitation'> {
  recitation?: ResolvedGuideRecitation;
  resolvedAyat: ResolvedAyah[];
  resolvedHadiths: TopicHadithRef[];
}

export interface ResolvedSunnatGuide extends Omit<SunnatGuide, 'steps'> {
  steps: ResolvedGuideStep[];
}
