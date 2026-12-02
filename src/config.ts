/**
 * Aafaq (آفاق) - Application Configuration & Identity
 * Inspired by Quran 41:53:
 * "سَنُرِيهِمْ ءَايَٰتِنَا فِى ٱلْءَافَاقِ وَفِىٓ أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ ٱلْحَقُّ"
 * "We will show them Our signs in the horizons and within themselves until it becomes clear to them that it is the truth."
 */

export const APP_CONFIG = {
  name: 'Aafaq',
  nameArabic: 'آفاق',
  tagline: {
    en: 'Quran and Science at a glance',
    ur: 'قرآن اور سائنس ایک نظر میں',
    ar: 'القرآن والعلم في آفاق المعرفة',
  },
  inspirationAyah: {
    surah: 41,
    ayah: 53,
    surahNameEn: 'Fussilat',
    surahNameAr: 'فصلت',
  },
  reportErrorEmail: 'feedback@aafaq-app.org',
  feedbackEmail: 'feedback@aafaq-app.org',
  instagramUrl: 'https://www.instagram.com/aafaq.app/',
  instagramHandle: '@aafaq.app',
  version: '3.1.0',
  license: 'MIT',
  githubUrl: 'https://github.com/humzatayab/Quran-Science',
  apkDownloadUrl: 'https://github.com/humzatayab/Quran-Science/releases/download/v3.1.0/aafaq.apk',
  apkReleaseUrl: 'https://github.com/humzatayab/Quran-Science/releases/tag/v3.1.0',
};

/**
 * Primary deployment domain URL (used for SEO canonical and Open Graph meta tags).
 * Update this single constant once your production domain is configured on Vercel:
 * e.g., 'https://aafaq.vercel.app' or 'https://aafaq-app.org'
 */
export const SITE_URL = 'https://aafaq.vercel.app';

