import fs from 'fs';
import path from 'path';
import assert from 'assert';

import * as webNorm from '../../src/lib/arabicNormalize';
import * as mobNorm from '../src/lib/arabicNormalize';

import * as webUtils from '../../src/lib/arabicUtils';
import * as mobUtils from '../src/lib/arabicUtils';

import * as webParser from '../../src/lib/parseReference';
import * as mobParser from '../src/lib/parseReference';

import * as webLinkIndex from '../../src/lib/linkIndex';
import * as mobLinkIndex from '../src/lib/linkIndex';

import surahsData from '../../src/data/quran/surahs.json';
import { SurahMeta } from '../../src/types';

const surahs = surahsData as SurahMeta[];

console.log('================================================================');
console.log('       AAFAQ MOBILE - CROSS-PLATFORM LOGIC PARITY SUITE         ');
console.log('================================================================\n');

// 1. Arabic Normalization Parity
console.log('1. Testing Arabic Normalization Parity...');
const arabicFixtures = [
  'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
  'أَلَمْ تَرَ أَنَّ ٱللَّهَ يُزْجِى سَحَابًۭا ثُمَّ يُؤَلِّفُ بَيْنَهُۥ',
  'وَٱلسَّمَآءَ بَنَيْنَٰهَا بِأَيْيْدٍۢ وَإِنَّا لَمُوسِعُونَ',
  'خَلَقَ ٱلْإِنسَٰنَ مِنْ عَلَقٍ',
  'تَبَٰرَكَ ٱلَّذِى بِيَدِهِ ٱلْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَىْءٍۢ قَدِيرٌ',
  'مُّحَمَّدٌۭ رَّسُولُ ٱللَّهِ ۚ وَٱلَّذِينَ مَعَهُۥٓ أَشِدَّآءُ عَلَى ٱلْكُفَّارِ',
  'يَٰأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُتِبَ عَلَيْكُمُ ٱلصِّيَامُ',
  '   فِى هَٰذَا ٱلْقُرْءَانِ   ',
];

let normPassed = 0;
for (const sample of arabicFixtures) {
  const w = webNorm.normalizeArabic(sample);
  const m = mobNorm.normalizeArabic(sample);
  assert.strictEqual(m, w, `Mismatch on "${sample}"`);
  normPassed++;
}
console.log(`  ✅ All ${normPassed} Arabic normalization test fixtures match identically.`);

// 2. Arabic Utils Parity
console.log('\n2. Testing Arabic Utils & Verse End-Marker Parity...');
const numeralFixtures = [0, 1, 7, 12, 56, 114, 286, 6236];
let numPassed = 0;
for (const num of numeralFixtures) {
  const wNum = webUtils.toArabicNumerals(num);
  const mNum = mobUtils.toArabicNumerals(num);
  assert.strictEqual(mNum, wNum, `Numeral mismatch on ${num}`);

  const sampleAyah = 'ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
  const wEnd = webUtils.formatAyahWithEndMarker(sampleAyah, num);
  const mEnd = mobUtils.formatAyahWithEndMarker(sampleAyah, num);
  assert.strictEqual(mEnd, wEnd, `End marker mismatch on ${num}`);
  numPassed++;
}
console.log(`  ✅ All ${numPassed} numeral and verse end-marker fixtures match identically.`);

// 3. Universal Reference Parser Parity
console.log('\n3. Testing Universal Reference Parser Parity...');
const parseFixtures = [
  '12:56',
  '12 56',
  '12/56',
  '12.56',
  '12-56',
  '۱۲:۵۶',
  '١٢:٥٦',
  'yusuf 56',
  'Yusuf 56',
  'al-baqarah 255',
  'Baqarah 255',
  'سورة يوسف 56',
  'kahf 1-10',
  '18:1-10',
  '114:1',
  '1:1',
  '2:282',
  '115:1',    // Out of bounds surah
  '12:200',   // Out of bounds ayah
  'xyz 50',   // Unknown surah
  '',         // Empty
];

let parsePassed = 0;
for (const input of parseFixtures) {
  const w = webParser.parseReference(input, surahs);
  const m = mobParser.parseReference(input, surahs);

  assert.strictEqual(m.valid, w.valid, `Validity mismatch on "${input}"`);
  if (m.valid && w.valid) {
    assert.strictEqual(m.surah, w.surah, `Surah mismatch on "${input}"`);
    assert.strictEqual(m.ayahStart, w.ayahStart, `AyahStart mismatch on "${input}"`);
    assert.strictEqual(m.ayahEnd, w.ayahEnd, `AyahEnd mismatch on "${input}"`);
  }
  parsePassed++;
}
console.log(`  ✅ All ${parsePassed} reference parser test fixtures match identically.`);

// 4. Unified Link Index Parity
console.log('\n4. Testing Unified Link Index Parity...');
const webAllAnn = webLinkIndex.getAllAnnotations();
const mobAllAnn = mobLinkIndex.getAllAnnotations();

console.log(`  Web annotations count: ${webAllAnn.length}`);
console.log(`  Mobile annotations count: ${mobAllAnn.length}`);
assert.strictEqual(mobAllAnn.length, webAllAnn.length, 'Total annotations count mismatch');

const testAyat = [
  [12, 4],   // Prophet Yusuf dream
  [2, 255],  // Ayat al-Kursi
  [18, 9],   // Ashab al-Kahf
  [51, 47],  // Expanding universe (science)
  [24, 43],  // Cumulonimbus clouds (science)
  [32, 15],  // Sajdah
];

for (const [s, a] of testAyat) {
  const wAnn = webLinkIndex.getAyahAnnotations(s, a);
  const mAnn = mobLinkIndex.getAyahAnnotations(s, a);
  assert.strictEqual(mAnn.length, wAnn.length, `Annotation count mismatch on Ayah ${s}:${a}`);
  const wTypes = wAnn.map((x) => x.type).sort();
  const mTypes = mAnn.map((x) => x.type).sort();
  assert.deepStrictEqual(mTypes, wTypes, `Annotation types mismatch on Ayah ${s}:${a}`);
}
console.log(`  ✅ Verified Ayah-level annotation lookups match identically across platforms.`);

console.log('\n================================================================');
console.log('🎉 PARITY VERIFICATION PASSED: ZERO DISCREPANCIES DETECTED.');
console.log('================================================================');
