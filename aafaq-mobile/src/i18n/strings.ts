export type LanguageCode = 'en' | 'ur' | 'ar';

export interface UIStrings {
  appName: string;
  tagline: string;
  // Tabs
  tabHome: string;
  tabTopics: string;
  tabQuran: string;
  tabExplore: string;
  tabMore: string;

  // Common Actions
  readTopic: string;
  readStudy: string;
  goToAyah: string;
  readInContext: string;
  share: string;
  copyText: string;
  bookmark: string;
  bookmarked: string;
  search: string;
  searchPlaceholder: string;
  searchQuranPlaceholder: string;
  clear: string;
  retry: string;
  back: string;
  cancel: string;
  done: string;
  save: string;
  resetDefaults: string;

  // Scripture & Cards
  surah: string;
  ayah: string;
  ayat: string;
  hadith: string;
  hadiths: string;
  makki: string;
  madani: string;
  versesCount: string;
  verifiedTanzil: string;

  // Filters & Tiers
  allDomains: string;
  allTiers: string;
  explicit: string;
  indicative: string;
  debated: string;
  established: string;
  acceptedTheory: string;
  activeResearch: string;

  // Topic Details
  scientificExplanation: string;
  discoveryTimeline: string;
  scriptureReferences: string;
  authenticHadith: string;
  objectionsTitle: string;
  tafsirNotes: string;
  takeQuiz: string;
  relatedTopics: string;
  peerCitations: string;
  healthDisclaimerText: string;
  reportError: string;

  // Quran Browser
  allSurahs: string;
  badgeGuide: string;
  quickJumpTitle: string;
  quickJumpPlaceholder: string;

  // Explore
  prophets: string;
  stories: string;
  events: string;
  duas: string;
  sajdahs: string;
  laws: string;
  virtues: string;

  // More & Settings
  learningPaths: string;
  bookmarksTitle: string;
  notesTitle: string;
  collectionsTitle: string;
  methodologyTitle: string;
  aboutTitle: string;
  settingsTitle: string;
  themeTitle: string;
  languageTitle: string;
  urduFontTitle: string;
  arabicFontSize: string;
  translationFontSize: string;
  translationsVisibility: string;
  hapticFeedback: string;
  dailyReminder: string;
  worksOffline: string;
  appVersion: string;
}

export const STRINGS: Record<LanguageCode, UIStrings> = {
  en: {
    appName: 'Aafaq',
    tagline: 'Quran & Verified Knowledge',
    tabHome: 'Home',
    tabTopics: 'Topics',
    tabQuran: 'Quran',
    tabExplore: 'Explore',
    tabMore: 'More',

    readTopic: 'Read topic',
    readStudy: 'Read topic',
    goToAyah: 'Go to ayah',
    readInContext: 'Read in context',
    share: 'Share',
    copyText: 'Copy text',
    bookmark: 'Bookmark',
    bookmarked: 'Bookmarked',
    search: 'Search',
    searchPlaceholder: 'Search topics, scientific keywords...',
    searchQuranPlaceholder: 'Search ayat, translations, surahs...',
    clear: 'Clear',
    retry: 'Retry',
    back: 'Back',
    cancel: 'Cancel',
    done: 'Done',
    save: 'Save',
    resetDefaults: 'Reset Defaults',

    surah: 'Surah',
    ayah: 'Ayah',
    ayat: 'Ayat',
    hadith: 'Hadith',
    hadiths: 'Hadiths',
    makki: 'Makki',
    madani: 'Madani',
    versesCount: 'Verses',
    verifiedTanzil: 'Verified Tanzil.net Scripture',

    allDomains: 'All Domains',
    allTiers: 'All Tiers',
    explicit: 'Explicit',
    indicative: 'Indicative',
    debated: 'Debated',
    established: 'Established Fact',
    acceptedTheory: 'Accepted Theory',
    activeResearch: 'Active Research',

    scientificExplanation: 'Scientific Explanation & Mechanisms',
    discoveryTimeline: 'Empirical Discoveries & Milestones',
    scriptureReferences: 'Scripture Related to This Topic',
    authenticHadith: 'Authentic Hadiths',
    objectionsTitle: 'Scholarly Objections & Counter-Arguments',
    tafsirNotes: 'Exegesis & Scholarly Reflections',
    takeQuiz: 'Take Educational Quiz',
    relatedTopics: 'Related Research Topics',
    peerCitations: 'Peer-Reviewed Academic Citations',
    healthDisclaimerText: 'Educational information only. This is not medical advice. Consult a qualified doctor for any health decision.',
    reportError: 'Report an error',

    allSurahs: 'All 114 Surahs',
    badgeGuide: 'Badge Legend & Classification Guide',
    quickJumpTitle: 'Quick Scripture Jump',
    quickJumpPlaceholder: 'e.g. 12:56, 12 56, Yusuf 56, 12:56-60',

    prophets: 'Prophets',
    stories: 'Stories',
    events: 'Events',
    duas: 'Duas',
    sajdahs: 'Sajdahs',
    laws: 'Laws',
    virtues: 'Virtues',

    learningPaths: 'Curated Learning Paths',
    bookmarksTitle: 'Saved Bookmarks',
    notesTitle: 'Personal Study Notes',
    collectionsTitle: 'Collections',
    methodologyTitle: 'Editorial Methodology',
    aboutTitle: 'About Aafaq',
    settingsTitle: 'Preferences & Display Settings',
    themeTitle: 'Appearance Theme',
    languageTitle: 'App Language',
    urduFontTitle: 'Urdu Calligraphy Style',
    arabicFontSize: 'Quranic Arabic Script Size',
    translationFontSize: 'Translation Text Size',
    translationsVisibility: 'Display Translations',
    hapticFeedback: 'Haptic Feedback',
    dailyReminder: 'Daily Ayah Reminder',
    worksOffline: '100% Offline • Zero Analytics • Zero Ads',
    appVersion: 'Version 1.0.0 (Build 1)',
  },

  ur: {
    appName: 'آفاق',
    tagline: 'قرآن اور مصدقہ علم ایک نظر میں',
    tabHome: 'ہوم',
    tabTopics: 'موضوعات',
    tabQuran: 'قرآن',
    tabExplore: 'دریافت',
    tabMore: 'مزید',

    readTopic: 'موضوع کا مطالعہ',
    readStudy: 'موضوع کا مطالعہ',
    goToAyah: 'آیت پر جائیں',
    readInContext: 'سیاق و سباق میں دیکھیں',
    share: 'شیئر کریں',
    copyText: 'متن کاپی کریں',
    bookmark: 'بک مارک',
    bookmarked: 'محفوظ شدہ',
    search: 'تلاش',
    searchPlaceholder: 'موضوعات، سائنسی و تحقیقی الفاظ تلاش کریں...',
    searchQuranPlaceholder: 'آیات، تراجم، سورتیں تلاش کریں...',
    clear: 'صاف کریں',
    retry: 'دوبارہ کوشش کریں',
    back: 'واپس',
    cancel: 'منسوخ',
    done: 'مکمل',
    save: 'محفوظ کریں',
    resetDefaults: 'طے شدہ ترتیبات',

    surah: 'سورۃ',
    ayah: 'آیت',
    ayat: 'آیات',
    hadith: 'حدیث',
    hadiths: 'احادیث',
    makki: 'مکی',
    madani: 'مدنی',
    versesCount: 'آیات',
    verifiedTanzil: 'مصدقہ تنزیل نیٹ متنِ قرآن',

    allDomains: 'تمام شعبہ جات',
    allTiers: 'تمام استدلال',
    explicit: 'صریح (قطعی دلالت)',
    indicative: 'اشارہ و تدبر',
    debated: 'مختلف فیہ',
    established: 'مسلّمہ سائنسی حقیقت',
    acceptedTheory: 'مقبول سائنسی نظریہ',
    activeResearch: 'زیرِ تحقیق میدان',

    scientificExplanation: 'سائنسی تشریح و پس منظر',
    discoveryTimeline: 'سائنسی دریافتیں اور اہم سنگ میل',
    scriptureReferences: 'اس موضوع سے متعلق آیاتِ مبارکہ',
    authenticHadith: 'متعلقہ صحیح احادیث',
    objectionsTitle: 'اعتراضات اور مدلل علمی جوابات',
    tafsirNotes: 'تفسیر و علمی نکات',
    takeQuiz: 'علمی کوئز حل کریں',
    relatedTopics: 'متعلقہ علمی موضوعات',
    peerCitations: 'مستند علمی اور تعلیمی حوالہ جات',
    healthDisclaimerText: 'یہ معلومات صرف تعلیمی مقصد کے لیے ہیں۔ یہ کوئی طبی مشورہ نہیں ہے۔ صحت سے متعلق کسی بھی فیصلے کے لیے مستند ڈاکٹر سے رجوع کریں۔',
    reportError: 'غلطی کی نشاندہی کریں',

    allSurahs: 'تمام 114 سورتیں',
    badgeGuide: 'علامات و بیجز کی راہنمائی',
    quickJumpTitle: 'آیت تک فوری رسائی',
    quickJumpPlaceholder: 'مثلاً: 12:56، ۱۲:۵۶، یوسف 56، 12:56-60',

    prophets: 'انبیاء کرام',
    stories: 'قرآنی قصص',
    events: 'تاریخی واقعات',
    duas: 'قرآنی دعائیں',
    sajdahs: 'سجدۂ تلاوت',
    laws: 'شرعی احکام',
    virtues: 'فضائل',

    learningPaths: 'منتخب علمی راستے (Learning Paths)',
    bookmarksTitle: 'محفوظ شدہ آیات و موضوعات',
    notesTitle: 'ذاتی تحقیقی نوٹس',
    collectionsTitle: 'مجموعات',
    methodologyTitle: 'علمی و تحقیقی طریقہ کار',
    aboutTitle: 'آفاق کے بارے میں',
    settingsTitle: 'ترجیحات اور ڈسپلے ترتیبات',
    themeTitle: 'تھیم (رنگ)',
    languageTitle: 'ایپ کی زبان',
    urduFontTitle: 'اردو خطاطی کا انداز',
    arabicFontSize: 'عربی قرآنی خط کا سائز',
    translationFontSize: 'ترجمہ کا سائز',
    translationsVisibility: 'تراجم دکھائیں',
    hapticFeedback: 'ہیمپٹک وائبریشن',
    dailyReminder: 'روزانہ آیت کی یاددہانی',
    worksOffline: '100% آف لائن • بغیر اشتہارات • بغیر ٹریکنگ',
    appVersion: 'ورژن 1.0.0 (بلڈ 1)',
  },

  ar: {
    appName: 'آفاق',
    tagline: 'القرآن والمعرفة الموثقة في ومضة',
    tabHome: 'الرئيسية',
    tabTopics: 'المواضيع',
    tabQuran: 'القرآن',
    tabExplore: 'استكشاف',
    tabMore: 'المزيد',

    readTopic: 'قراءة الموضوع',
    readStudy: 'قراءة الموضوع',
    goToAyah: 'انتقال إلى الآية',
    readInContext: 'قراءة في السياق',
    share: 'مشاركة',
    copyText: 'نسخ النص',
    bookmark: 'إشارة مرجعية',
    bookmarked: 'محفوظ',
    search: 'بحث',
    searchPlaceholder: 'ابحث في المواضيع والكلمات العلمية...',
    searchQuranPlaceholder: 'ابحث في الآيات، السور، التفاسير...',
    clear: 'مسح',
    retry: 'إعادة المحاولة',
    back: 'رجوع',
    cancel: 'إلغاء',
    done: 'تم',
    save: 'حفظ',
    resetDefaults: 'استعادة الافتراضيات',

    surah: 'سورة',
    ayah: 'آية',
    ayat: 'آيات',
    hadith: 'حديث',
    hadiths: 'أحاديث',
    makki: 'مكية',
    madani: 'مدنية',
    versesCount: 'آيات',
    verifiedTanzil: 'نص قرآني موثق من تنزيل نت',

    allDomains: 'جميع المجالات',
    allTiers: 'جميع المستويات',
    explicit: 'دلالة صريحة',
    indicative: 'إشارة وتدبر',
    debated: 'محل اجتهاد',
    established: 'حقيقة علمية ثابتة',
    acceptedTheory: 'نظرية مقبولة',
    activeResearch: 'بحث علمي نشط',

    scientificExplanation: 'التفسير العلمي والآليات',
    discoveryTimeline: 'المعالم والاكتشافات العلمية',
    scriptureReferences: 'الآيات المتعلقة بهذا الموضوع',
    authenticHadith: 'الأحاديث النبوية الصحيحة',
    objectionsTitle: 'الشبهات والردود العلمية',
    tafsirNotes: 'لطائف التفسير وأقوال العلماء',
    takeQuiz: 'حل الاختبار التعليمي',
    relatedTopics: 'مواضيع علمية ذات صلة',
    peerCitations: 'المراجع الأكاديمية المحكمة',
    healthDisclaimerText: 'معلومات تعليمية فقط. هذه ليست نصيحة طبية. استشر طبيباً مؤهلاً لأي قرار صحي.',
    reportError: 'إبلاغ عن خطأ',

    allSurahs: 'جميع سور القرآن (114 سورة)',
    badgeGuide: 'دليل التصنيفات والشارات',
    quickJumpTitle: 'انتقال سريع للآية',
    quickJumpPlaceholder: 'مثال: 12:56، يوسف 56، 12:56-60',

    prophets: 'الأنبياء',
    stories: 'القصص',
    events: 'الأحداث',
    duas: 'الأدعية',
    sajdahs: 'السجدات',
    laws: 'الأحكام',
    virtues: 'الفضائل',

    learningPaths: 'مسارات التعلم المنهجية',
    bookmarksTitle: 'الإشارات المرجعية',
    notesTitle: 'الملاحظات الشخصية',
    collectionsTitle: 'المجموعات',
    methodologyTitle: 'المنهجية العلمية والتحريرية',
    aboutTitle: 'عن تطبيق آفاق',
    settingsTitle: 'التفضيلات وإعدادات العرض',
    themeTitle: 'المظهر والسمة',
    languageTitle: 'لغة التطبيق',
    urduFontTitle: 'نمط الخط الأردي',
    arabicFontSize: 'حجم الخط القرآني',
    translationFontSize: 'حجم خط الترجمة',
    translationsVisibility: 'عرض الترجمات',
    hapticFeedback: 'الاهتزاز التفاعلي',
    dailyReminder: 'تذكير الآية اليومية',
    worksOffline: 'يعمل 100% بدون إنترنت • بدون إعلانات • بدون تتبع',
    appVersion: 'الإصدار 1.0.0 (بناء 1)',
  },
};
