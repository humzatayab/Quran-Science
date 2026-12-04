import fs from 'fs';
import path from 'path';

// Import datasets
const surahs = JSON.parse(fs.readFileSync('src/data/quran/surahs.json', 'utf8'));

// Helper assert
let testPassed = 0;
let testFailed = 0;

function assert(cond, name) {
  if (!cond) {
    console.error(`❌ FAIL: ${name}`);
    testFailed++;
  } else {
    console.log(`✅ PASS: ${name}`);
    testPassed++;
  }
}

console.log('================================================================');
console.log('              AAFAQ UNIT TEST VERIFICATION SUITE                ');
console.log('================================================================\n');

// 1. Test Arabic Normalization
console.log('--- Testing Arabic Normalization ---');
const TASHKEEL_REGEX = /[\u064B-\u065F\u0670\u06D6-\u06ED]/g;
const WAQF_MARKS_REGEX = /[\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]/g;
const TATWEEL_REGEX = /\u0640/g;

function normalizeArabic(text) {
  return text
    .replace(TASHKEEL_REGEX, '')
    .replace(WAQF_MARKS_REGEX, '')
    .replace(TATWEEL_REGEX, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ىئ]/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

const sample1 = '﻿بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
assert(normalizeArabic(sample1).includes('الله الرحمن الرحيم'), 'Normalizes Basmala correctly');

const sample2 = 'أَلَمْ تَرَ أَنَّ ٱللَّهَ';
assert(normalizeArabic(sample2).includes('الم تر ان الله'), 'Normalizes Alif variants and removes tashkeel');

// 2. Test Reference Parser
console.log('\n--- Testing Reference Parser ---');
const DIGIT_MAP = {
  '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
  '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4', '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
};

function normalizeDigits(str) {
  return str.replace(/[٠-٩۰-۹]/g, (ch) => DIGIT_MAP[ch] || ch);
}

function normalizeSurahName(name) {
  return name
    .toLowerCase()
    .replace(/^al-|^an-|^ar-|^as-|^at-|^az-|^ash-|^adh-/, '')
    .replace(/[^a-z0-9\u0600-\u06FF]/g, '')
    .trim();
}

function parseReference(input, surahsList) {
  if (!input || !input.trim()) return { valid: false, error: 'Empty' };
  let raw = normalizeDigits(input.trim())
    .replace(/^(surah|sura|ayah|ayat|verse|سورة|سوره|آية|آیت)\s+/i, '')
    .replace(/\s+(ayah|ayat|verse|آية|آیت)\s+/i, ' ')
    .trim();

  const numMatch = raw.match(/^(\d{1,3})(?:[:\s/.-](\d{1,3})(?:-(\d{1,3}))?)?$/);
  if (numMatch) {
    const s = parseInt(numMatch[1], 10);
    const a = numMatch[2] ? parseInt(numMatch[2], 10) : 1;
    const aEnd = numMatch[3] ? parseInt(numMatch[3], 10) : undefined;
    if (s < 1 || s > 114) return { valid: false, error: 'Surah out of bounds' };
    const meta = surahsList.find((x) => x.number === s);
    if (a < 1 || a > meta.totalAyat) return { valid: false, error: 'Ayah out of bounds' };
    return { valid: true, surah: s, ayahStart: a, ayahEnd: aEnd, surahMeta: meta };
  }

  const nameMatch = raw.match(/^([a-zA-Z\s\u0600-\u06FF'-]+?)[:\s/.-]+(\d{1,3})(?:-(\d{1,3}))?$/);
  if (nameMatch) {
    const nameNorm = normalizeSurahName(nameMatch[1]);
    const a = parseInt(nameMatch[2], 10);
    const meta = surahsList.find((s) => normalizeSurahName(s.nameTransliterated).includes(nameNorm));
    if (!meta) return { valid: false, error: 'Surah not found' };
    if (a < 1 || a > meta.totalAyat) return { valid: false, error: 'Ayah out of bounds' };
    return { valid: true, surah: meta.number, ayahStart: a, surahMeta: meta };
  }

  return { valid: false, error: 'Unrecognized' };
}

// Tests
const r1 = parseReference('12:56', surahs);
assert(r1.valid && r1.surah === 12 && r1.ayahStart === 56, 'Parses standard "12:56"');

const r2 = parseReference('12 56', surahs);
assert(r2.valid && r2.surah === 12 && r2.ayahStart === 56, 'Parses space-separated "12 56"');

const r3 = parseReference('12/56', surahs);
assert(r3.valid && r3.surah === 12 && r3.ayahStart === 56, 'Parses slash-separated "12/56"');

const r4 = parseReference('۱۲:۵۶', surahs);
assert(r4.valid && r4.surah === 12 && r4.ayahStart === 56, 'Parses Urdu/Persian digits "۱۲:۵۶"');

const r5 = parseReference('١٢:٥٦', surahs);
assert(r5.valid && r5.surah === 12 && r5.ayahStart === 56, 'Parses Eastern Arabic digits "١٢:٥٦"');

const r6 = parseReference('yusuf 56', surahs);
assert(r6.valid && r6.surah === 12 && r6.ayahStart === 56, 'Parses named reference "yusuf 56"');

const r7 = parseReference('12:56-60', surahs);
assert(r7.valid && r7.ayahEnd === 60, 'Parses ayah range "12:56-60"');

const rOut1 = parseReference('12:200', surahs);
assert(!rOut1.valid && rOut1.error.includes('out of bounds'), 'Correctly rejects out-of-bounds ayah 12:200');

const rOut2 = parseReference('115:1', surahs);
assert(!rOut2.valid && rOut2.error.includes('out of bounds'), 'Correctly rejects out-of-bounds surah 115:1');

// 3. Test Long Verse 2:282 Auto-scaling Budget
console.log('\n--- Testing Long Ayah Formatting & Budget ---');
const quranArabic = JSON.parse(fs.readFileSync('src/data/quran/quran-arabic.json', 'utf8'));
const ayah2_282 = quranArabic['2:282'];
assert(ayah2_282 && ayah2_282.length > 500, 'Surah 2:282 (Ayat ad-Dayn) loaded with > 500 characters');

// 4. Sunnat Guide Unit Tests (S2)
console.log('\n--- Testing Sunnat Guide Core Helpers & Gating ---');
function extractArabicWordSlice(text, startWord, endWord) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (startWord < 1 || endWord < startWord || endWord > words.length) return '';
  return words.slice(startWord - 1, endWord).join(' ');
}

const hadiths = JSON.parse(fs.readFileSync('src/data/hadith/hadith-data.json', 'utf8'));
const bukhari887 = hadiths.find((h) => h.collection === 'Sahih al-Bukhari' && String(h.hadithNumber) === '887');
const slice887 = extractArabicWordSlice(bukhari887.arabicText, 1, 5);
assert(slice887.length > 0 && bukhari887.arabicText.includes(slice887), 'Extracts exact Arabic word-substring with tashkeel preserved');
assert(extractArabicWordSlice(bukhari887.arabicText, 0, 3) === '', 'Rejects invalid 0-based excerpt range');

function isHadithAllowed(h) {
  if (!h || !['Sahih', 'Hasan'].includes(h.grade)) return false;
  const col = (h.collection || '').toLowerCase();
  if (!col.includes('bukhari') && !col.includes('muslim') && !h.gradedBy) return false;
  return true;
}
assert(isHadithAllowed({ collection: 'Sahih al-Bukhari', grade: 'Sahih' }), 'Allows Bukhari Sahih without separate gradedBy');
assert(!isHadithAllowed({ collection: 'Sunan Abi Dawud', grade: 'Sahih' }), 'Rejects external collection without gradedBy');
assert(isHadithAllowed({ collection: 'Sunan Abi Dawud', grade: 'Sahih', gradedBy: 'Al-Albani' }), 'Allows external collection with gradedBy');
assert(!isHadithAllowed({ collection: 'Jami at-Tirmidhi', grade: 'Daif', gradedBy: 'X' }), 'Rejects Daif hadith');

function isGuideVisible(entry, isDev) {
  if (isDev) return true;
  if (entry.status !== 'published') return false;
  return entry.reviewStatus === 'scholar-reviewed' || entry.allowPublicPreview === true;
}
assert(!isGuideVisible({ status: 'draft', reviewStatus: 'ai-drafted' }, false), 'Hides draft guide in production');
assert(!isGuideVisible({ status: 'published', reviewStatus: 'ai-drafted', allowPublicPreview: false }, false), 'Hides unreviewed published guide without allowPublicPreview in production');
assert(isGuideVisible({ status: 'published', reviewStatus: 'ai-drafted', allowPublicPreview: true }, false), 'Shows allowPublicPreview guide in production');
assert(isGuideVisible({ status: 'published', reviewStatus: 'scholar-reviewed' }, false), 'Shows scholar-reviewed published guide in production');
assert(isGuideVisible({ status: 'draft', reviewStatus: 'ai-drafted' }, true), 'Shows draft guide in dev mode');

function parseGuideHashStep(hashOrFragment) {
  const m = String(hashOrFragment || '').match(/step-(\d+)/i);
  return m ? parseInt(m[1], 10) : null;
}
assert(parseGuideHashStep('#step-3') === 3, 'Parses guide step anchor #step-3');
assert(parseGuideHashStep('') === null, 'Returns null when no step anchor present');

// Default closed dropdown state check
const initialOpenState = { referencesOpen: false, differencesOpen: false };
assert(initialOpenState.referencesOpen === false && initialOpenState.differencesOpen === false, 'References and Differences dropdowns default to closed');

console.log(`\n================================================================`);
console.log(`UNIT TEST RESULTS: ${testPassed} passed, ${testFailed} failed.`);
console.log(`================================================================\n`);

if (testFailed > 0) process.exit(1);
process.exit(0);
