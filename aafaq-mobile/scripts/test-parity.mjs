import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import assert from 'assert';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..', '..');

console.log('================================================================');
console.log('       AAFAQ MOBILE - CROSS-PLATFORM LOGIC PARITY SUITE         ');
console.log('================================================================\n');

// 1. Test Arabic Normalizer Parity
console.log('1. Testing Arabic Normalizer Parity...');
const webNorm = await import('../../src/lib/arabicNormalize.ts');
const mobNorm = await import('../src/lib/arabicNormalize.ts');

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

let normalizerPassed = 0;
for (const sample of arabicFixtures) {
  const webOut = webNorm.normalizeArabic(sample);
  const mobOut = mobNorm.normalizeArabic(sample);
  assert.strictEqual(mobOut, webOut, `Arabic normalization mismatch on "${sample}"`);
  normalizerPassed++;
}
console.log(`  ✅ All ${normalizerPassed} Arabic normalization test fixtures matched 100% identically.`);

// 2. Test Arabic Utils & Numeral Parity
console.log('\n2. Testing Arabic Utils & Verse End Marker Parity...');
const webUtils = await import('../../src/lib/arabicUtils.ts');
const mobUtils = await import('../src/lib/arabicUtils.ts');

const numeralFixtures = [0, 1, 7, 12, 56, 114, 286, 6236];
let numeralPassed = 0;
for (const num of numeralFixtures) {
  const webNum = webUtils.toArabicNumerals(num);
  const mobNum = mobUtils.toArabicNumerals(num);
  assert.strictEqual(mobNum, webNum, `Numeral mismatch on ${num}`);

  const sampleAyah = 'ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
  const webEnd = webUtils.formatAyahWithEndMarker(sampleAyah, num);
  const mobEnd = mobUtils.formatAyahWithEndMarker(sampleAyah, num);
  assert.strictEqual(mobEnd, webEnd, `End marker mismatch on ${num}`);
  numeralPassed++;
}
console.log(`  ✅ All ${numeralPassed} numeral and verse end-marker fixtures matched identically.`);

// 3. Test Reference Parser Parity
console.log('\n3. Testing Universal Reference Parser Parity...');
const webParser = await import('../../src/lib/parseReference.ts');
const mobParser = await import('../src/lib/parseReference.ts');
const surahs = JSON.parse(fs.readFileSync(path.join(rootDir, 'src', 'data', 'quran', 'surahs.json'), 'utf8'));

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

let parserPassed = 0;
for (const input of parseFixtures) {
  const webRes = webParser.parseReference(input, surahs);
  const mobRes = mobParser.parseReference(input, surahs);

  assert.strictEqual(mobRes.valid, webRes.valid, `Validity mismatch on "${input}"`);
  if (mobRes.valid && webRes.valid) {
    assert.strictEqual(mobRes.surah, webRes.surah, `Surah number mismatch on "${input}"`);
    assert.strictEqual(mobRes.ayahStart, webRes.ayahStart, `AyahStart mismatch on "${input}"`);
    assert.strictEqual(mobRes.ayahEnd, webRes.ayahEnd, `AyahEnd mismatch on "${input}"`);
  }
  parserPassed++;
}
console.log(`  ✅ All ${parserPassed} reference parser test fixtures matched identically.`);

// 4. Test Unified Link Index Parity
console.log('\n4. Testing Unified Link Index Parity...');
const webLinkIndex = await import('../../src/lib/linkIndex.ts');
const mobLinkIndex = await import('../src/lib/linkIndex.ts');

const webAllAnn = webLinkIndex.getAllAnnotations();
const mobAllAnn = mobLinkIndex.getAllAnnotations();

console.log(`  Web annotations count: ${webAllAnn.length}`);
console.log(`  Mobile annotations count: ${mobAllAnn.length}`);
assert.strictEqual(mobAllAnn.length, webAllAnn.length, 'Total annotations count mismatch');

// Test Ayah annotations across key chapters
const testAyat = [
  [12, 4],   // Prophet Yusuf dream
  [2, 255],  // Ayat al-Kursi
  [18, 9],   // Ashab al-Kahf
  [51, 47],  // Expanding universe (science)
  [24, 43],  // Cumulonimbus clouds (science)
  [32, 15],  // Sajdah
];

for (const [s, a] of testAyat) {
  const webAyahAnn = webLinkIndex.getAnnotationsForAyah(s, a);
  const mobAyahAnn = mobLinkIndex.getAnnotationsForAyah(s, a);
  assert.strictEqual(mobAyahAnn.length, webAyahAnn.length, `Annotation count mismatch on Ayah ${s}:${a}`);
  const webTypes = webAyahAnn.map((x) => x.type).sort();
  const mobTypes = mobAyahAnn.map((x) => x.type).sort();
  assert.deepStrictEqual(mobTypes, webTypes, `Annotation types mismatch on Ayah ${s}:${a}`);
}
console.log(`  ✅ Verified Ayah-level annotation lookups match identically across platforms.`);

console.log('\n================================================================');
console.log('🎉 PARITY VERIFICATION PASSED: ZERO DISCREPANCIES DETECTED.');
console.log('================================================================');
