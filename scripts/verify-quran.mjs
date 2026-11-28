import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

const quranArabicPath = path.join(rootDir, 'src', 'data', 'quran', 'quran-arabic.json');
const quranEnPath = path.join(rootDir, 'src', 'data', 'quran', 'quran-en.json');
const quranUrPath = path.join(rootDir, 'src', 'data', 'quran', 'quran-ur.json');
const surahsPath = path.join(rootDir, 'src', 'data', 'quran', 'surahs.json');
const topicsIndexPath = path.join(rootDir, 'src', 'data', 'topics', 'index.json');
const topicsDir = path.join(rootDir, 'src', 'data', 'topics');
const hadithPath = path.join(rootDir, 'src', 'data', 'hadith', 'hadith-data.json');
const categoriesPath = path.join(rootDir, 'src', 'data', 'categories.json');

let errors = [];
let passedChecks = 0;

function assert(condition, message) {
  if (!condition) {
    errors.push(message);
    console.error(`❌ FAIL: ${message}`);
  } else {
    passedChecks++;
  }
}

console.log('================================================================');
console.log('       QURAN & SCIENCE SCRIPTURE & TOPIC VALIDATION SUITE        ');
console.log('================================================================\n');

// 1. Verify Quran Datasets
console.log('1. Checking Verified Quran Datasets...');
assert(fs.existsSync(quranArabicPath), 'quran-arabic.json exists');
assert(fs.existsSync(quranEnPath), 'quran-en.json exists');
assert(fs.existsSync(quranUrPath), 'quran-ur.json exists');
assert(fs.existsSync(surahsPath), 'surahs.json exists');

const quranArabic = JSON.parse(fs.readFileSync(quranArabicPath, 'utf8'));
const quranEn = JSON.parse(fs.readFileSync(quranEnPath, 'utf8'));
const quranUr = JSON.parse(fs.readFileSync(quranUrPath, 'utf8'));
const surahs = JSON.parse(fs.readFileSync(surahsPath, 'utf8'));

assert(Object.keys(quranArabic).length === 6236, `Arabic Quran has 6236 ayat (found ${Object.keys(quranArabic).length})`);
assert(Object.keys(quranEn).length === 6236, `English Quran has 6236 ayat (found ${Object.keys(quranEn).length})`);
assert(Object.keys(quranUr).length === 6236, `Urdu Quran has 6236 ayat (found ${Object.keys(quranUr).length})`);
assert(surahs.length === 114, `Surahs metadata contains 114 surahs (found ${surahs.length})`);

// 2. Verify Categories
console.log('\n2. Checking Scientific Categories...');
assert(fs.existsSync(categoriesPath), 'categories.json exists');
const categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
assert(categories.length >= 6, `Categories count >= 6 (found ${categories.length})`);
const validCategoryIds = new Set(categories.map(c => c.id));

// 3. Verify Hadith Dataset
console.log('\n3. Checking Authentic Hadith Dataset...');
assert(fs.existsSync(hadithPath), 'hadith-data.json exists');
const hadithList = JSON.parse(fs.readFileSync(hadithPath, 'utf8'));
hadithList.forEach((h, idx) => {
  assert(h.collection && h.collection.length > 0, `Hadith #${idx} has collection`);
  assert(h.hadithNumber, `Hadith #${idx} has hadith number`);
  assert(['Sahih', 'Hasan'].includes(h.grade), `Hadith #${idx} has Sahih or Hasan grade (found ${h.grade})`);
  assert(h.arabicText && h.arabicText.length > 0, `Hadith #${idx} has Arabic text`);
  assert(h.englishText && h.englishText.length > 0, `Hadith #${idx} has English text`);
});

// 4. Verify Topics & Referential Integrity
console.log('\n4. Checking Topics and Ayah References...');
assert(fs.existsSync(topicsIndexPath), 'topics/index.json exists');
const topicSlugs = JSON.parse(fs.readFileSync(topicsIndexPath, 'utf8'));
assert(topicSlugs.length >= 10, `At least 10 topics defined in index.json (found ${topicSlugs.length})`);

let totalAyatChecked = 0;
let totalDiscoveriesChecked = 0;

for (const slug of topicSlugs) {
  const topicFile = path.join(topicsDir, `${slug}.json`);
  assert(fs.existsSync(topicFile), `Topic file exists: ${slug}.json`);

  const topic = JSON.parse(fs.readFileSync(topicFile, 'utf8'));
  assert(topic.id === slug, `Topic id matches slug: ${topic.id}`);
  assert(validCategoryIds.has(topic.category), `Topic '${slug}' has valid category '${topic.category}'`);
  assert(topic.title?.en && topic.title?.ur && topic.title?.ar, `Topic '${slug}' has titles in EN, UR, and AR`);
  assert(topic.summary?.en && topic.summary?.ur, `Topic '${slug}' has summary in EN and UR`);
  assert(topic.scienceExplanation?.en && topic.scienceExplanation?.ur, `Topic '${slug}' has science explanation in EN and UR`);
  assert(['explicit', 'indicative', 'debated'].includes(topic.interpretationStrength), `Topic '${slug}' has valid interpretationStrength: ${topic.interpretationStrength}`);

  // Check discoveries
  assert(Array.isArray(topic.discovery) && topic.discovery.length > 0, `Topic '${slug}' has at least one scientific discovery`);
  for (const disc of topic.discovery) {
    totalDiscoveriesChecked++;
    assert(disc.scientist && disc.scientist.length > 0, `Topic '${slug}' discovery has scientist`);
    assert(disc.year, `Topic '${slug}' discovery has year`);
    assert(disc.sourceTitle && disc.sourceTitle.length > 0, `Topic '${slug}' discovery has sourceTitle citation`);
  }

  // Check Quran Ayat references against Tanzil dataset
  assert(Array.isArray(topic.ayat) && topic.ayat.length > 0, `Topic '${slug}' has at least one Quran ayah`);
  for (const ref of topic.ayat) {
    totalAyatChecked++;
    const key = `${ref.surah}:${ref.ayah}`;
    assert(ref.surah >= 1 && ref.surah <= 114, `Topic '${slug}' ayah ref ${key} has valid surah number (1-114)`);
    assert(quranArabic[key] !== undefined, `Topic '${slug}' ayah ref ${key} exists in verified Tanzil Arabic Quran`);
    assert(quranEn[key] !== undefined, `Topic '${slug}' ayah ref ${key} exists in Sahih International Quran`);
    assert(quranUr[key] !== undefined, `Topic '${slug}' ayah ref ${key} exists in Jalandhry Urdu Quran`);
    assert(ref.relevance?.en && ref.relevance?.ur, `Topic '${slug}' ayah ref ${key} has relevance explanation in EN and UR`);
  }

  // Check Hadith references
  if (Array.isArray(topic.hadith)) {
    for (const h of topic.hadith) {
      assert(h.collection, `Topic '${slug}' hadith has collection`);
      assert(h.hadithNumber, `Topic '${slug}' hadith has number`);
      assert(['Sahih', 'Hasan'].includes(h.grade), `Topic '${slug}' hadith has authentic grade (${h.grade})`);
      assert(h.relevance?.en && h.relevance?.ur, `Topic '${slug}' hadith has relevance in EN and UR`);
    }
  }

  // Check scholarly note if provided
  if (topic.scholarlyNote) {
    assert(topic.scholarlyNote.en && topic.scholarlyNote.ur, `Topic '${slug}' scholarlyNote has EN and UR`);
  }
}

console.log('\n================================================================');
console.log(`SUMMARY: ${passedChecks} checks passed. ${errors.length} errors found.`);
console.log(`Verified ${topicSlugs.length} topics across ${validCategoryIds.size} scientific categories.`);
console.log(`Verified ${totalAyatChecked} Quranic ayat against Tanzil.net database.`);
console.log(`Verified ${totalDiscoveriesChecked} scientific discoveries and peer citations.`);
console.log('================================================================\n');

if (errors.length > 0) {
  console.error(`Validation FAILED with ${errors.length} errors.`);
  process.exit(1);
} else {
  console.log('✅ ALL VALIDATION CHECKS PASSED SUCCESSFULLY!\n');
  process.exit(0);
}
