import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const mobileDir = path.join(__dirname, '..');
const dataDir = path.join(mobileDir, 'src', 'data');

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

function checkNoTodo(obj, context) {
  if (typeof obj === 'string') {
    assert(!obj.includes('TODO'), `Placeholder "TODO" detected in ${context}: "${obj.slice(0, 50)}"`);
  } else if (Array.isArray(obj)) {
    obj.forEach((item, idx) => checkNoTodo(item, `${context}[${idx}]`));
  } else if (obj && typeof obj === 'object') {
    Object.keys(obj).forEach((key) => checkNoTodo(obj[key], `${context}.${key}`));
  }
}

console.log('================================================================');
console.log('       AAFAQ MOBILE - DATA INTEGRITY VERIFICATION SUITE         ');
console.log('================================================================\n');

// 1. Verify Surahs & Split Quran Chunks
console.log('1. Checking Surahs & 114 Split Quranic Chunks...');
const surahsPath = path.join(dataDir, 'quran', 'surahs.json');
assert(fs.existsSync(surahsPath), 'quran/surahs.json exists');
const surahs = JSON.parse(fs.readFileSync(surahsPath, 'utf8'));
assert(surahs.length === 114, `Found 114 Surahs metadata (found ${surahs.length})`);

const surahsDir = path.join(dataDir, 'quran', 'surahs');
assert(fs.existsSync(surahsDir), 'quran/surahs directory exists');

let totalAyatCount = 0;
const surahAyatMap = new Map();

for (const s of surahs) {
  surahAyatMap.set(s.number, s.totalAyat);
  const chunkPath = path.join(surahsDir, `${s.number}.json`);
  assert(fs.existsSync(chunkPath), `Surah ${s.number} split JSON chunk exists`);
  const ayat = JSON.parse(fs.readFileSync(chunkPath, 'utf8'));
  assert(ayat.length === s.totalAyat, `Surah ${s.number} (${s.nameEnglish}) has ${s.totalAyat} ayat (found ${ayat.length})`);
  totalAyatCount += ayat.length;

  for (const a of ayat) {
    assert(a.ar && a.ar.trim().length > 0, `Surah ${s.number}:${a.ayah} has non-empty Arabic text`);
    assert(a.en && a.en.trim().length > 0, `Surah ${s.number}:${a.ayah} has non-empty English text`);
    assert(a.ur && a.ur.trim().length > 0, `Surah ${s.number}:${a.ayah} has non-empty Urdu text`);
  }
}

assert(totalAyatCount === 6236, `Total verified Quran ayat equals exactly 6,236 (found ${totalAyatCount})`);

// 2. Verify Categories
console.log('\n2. Checking Scientific & Knowledge Categories...');
const categoriesPath = path.join(dataDir, 'categories.json');
assert(fs.existsSync(categoriesPath), 'categories.json exists');
const categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
assert(categories.length >= 11, `Categories count >= 11 (found ${categories.length})`);
const validCategoryIds = new Set(categories.map((c) => c.id));

// 3. Verify Hadith Dataset
console.log('\n3. Checking Authentic Hadith Dataset...');
const hadithPath = path.join(dataDir, 'hadith', 'hadith-data.json');
assert(fs.existsSync(hadithPath), 'hadith-data.json exists');
const hadithList = JSON.parse(fs.readFileSync(hadithPath, 'utf8'));
assert(hadithList.length >= 10, `Hadith list has >= 10 records (found ${hadithList.length})`);

hadithList.forEach((h, idx) => {
  assert(h.collection && h.collection.length > 0, `Hadith #${idx} has collection`);
  assert(h.hadithNumber, `Hadith #${idx} has hadith number`);
  assert(['Sahih', 'Hasan'].includes(h.grade), `Hadith #${idx} has Sahih or Hasan grade (found ${h.grade})`);
  assert(h.arabicText && h.arabicText.length > 0, `Hadith #${idx} has Arabic text`);
  assert(h.englishText && h.englishText.length > 0, `Hadith #${idx} has English text`);
});

// 4. Verify Learning Paths
console.log('\n4. Checking Curated Learning Paths...');
const pathsIndexPath = path.join(dataDir, 'paths', 'index.json');
assert(fs.existsSync(pathsIndexPath), 'paths/index.json exists');
const pathIds = JSON.parse(fs.readFileSync(pathsIndexPath, 'utf8'));
assert(pathIds.length >= 7, `At least 7 learning paths defined (found ${pathIds.length})`);
const validPathIds = new Set(pathIds);

for (const pid of pathIds) {
  const pPath = path.join(dataDir, 'paths', `${pid}.json`);
  assert(fs.existsSync(pPath), `Learning path file exists for '${pid}'`);
  const pathData = JSON.parse(fs.readFileSync(pPath, 'utf8'));
  assert(pathData.id === pid, `Path id matches filename for '${pid}'`);
  assert(pathData.title?.en && pathData.title?.ur, `Path '${pid}' has title in EN and UR`);
  assert(pathData.description?.en && pathData.description?.ur, `Path '${pid}' has description in EN and UR`);
  assert(Array.isArray(pathData.topicIds) && pathData.topicIds.length > 0, `Path '${pid}' has non-empty topicIds`);
}

// 5. Verify Topics and Advanced Schemas
console.log('\n5. Checking Topics and Advanced Schema Requirements...');
const topicsIndexPath = path.join(dataDir, 'topics', 'index.json');
assert(fs.existsSync(topicsIndexPath), 'topics/index.json exists');
const topicSlugs = JSON.parse(fs.readFileSync(topicsIndexPath, 'utf8'));
assert(topicSlugs.length >= 28, `Topic catalog has >= 28 topics (found ${topicSlugs.length})`);

const validEvidenceTypes = new Set(['scientific', 'historical', 'archaeological', 'mathematical', 'public-health']);

for (const slug of topicSlugs) {
  const tPath = path.join(dataDir, 'topics', `${slug}.json`);
  assert(fs.existsSync(tPath), `Topic file exists for '${slug}'`);
  const topic = JSON.parse(fs.readFileSync(tPath, 'utf8'));

  // If not draft, strictly enforce no TODO placeholders
  if (!topic.draft) {
    checkNoTodo(topic, `Topic '${slug}'`);
  }

  assert(topic.id === slug, `Topic '${slug}' id matches slug`);
  assert(validCategoryIds.has(topic.category), `Topic '${slug}' category '${topic.category}' is valid`);

  if (topic.evidenceType) {
    assert(validEvidenceTypes.has(topic.evidenceType), `Topic '${slug}' evidenceType '${topic.evidenceType}' is valid`);
  }

  assert(topic.title?.en && topic.title?.ur && topic.title?.ar, `Topic '${slug}' has title in EN, UR, AR`);
  assert(topic.summary?.en && topic.summary?.ur, `Topic '${slug}' has summary in EN and UR`);
  assert(topic.scienceExplanation?.en && topic.scienceExplanation?.ur, `Topic '${slug}' has scienceExplanation in EN and UR`);

  // Peer Citations
  assert(Array.isArray(topic.discovery) && topic.discovery.length >= 1, `Topic '${slug}' has at least 1 discovery citation`);
  for (const d of topic.discovery || []) {
    assert(d.scientist, `Topic '${slug}' discovery has scientist`);
    assert(d.sourceTitle, `Topic '${slug}' discovery has sourceTitle`);
  }

  // Scripture references: must have at least 1 ayah OR at least 1 hadith
  const hasAyat = Array.isArray(topic.ayat) && topic.ayat.length > 0;
  const hasHadith = Array.isArray(topic.hadith) && topic.hadith.length > 0;
  assert(hasAyat || hasHadith, `Topic '${slug}' has at least one Quran ayah or authentic Hadith`);

  if (hasAyat) {
    for (const a of topic.ayat) {
      assert(a.surah >= 1 && a.surah <= 114, `Topic '${slug}' ayah surah ${a.surah} is valid (1-114)`);
      const maxA = surahAyatMap.get(a.surah);
      assert(a.ayah >= 1 && a.ayah <= maxA, `Topic '${slug}' ayah ${a.surah}:${a.ayah} exists in verified Quran`);
      assert(a.relevance?.en && a.relevance?.ur, `Topic '${slug}' ayah ${a.surah}:${a.ayah} has relevance in EN and UR`);
    }
  }

  // Objections
  if (Array.isArray(topic.objections)) {
    for (const obj of topic.objections) {
      assert(obj.question?.en && obj.question?.ur, `Topic '${slug}' objection has question in EN and UR`);
      assert(obj.response?.en && obj.response?.ur, `Topic '${slug}' objection has response in EN and UR`);
    }
  }

  // Quiz
  assert(Array.isArray(topic.quiz) && topic.quiz.length >= 3, `Topic '${slug}' has at least 3 quiz questions`);
  for (const q of topic.quiz || []) {
    assert(q.question?.en && q.question?.ur, `Topic '${slug}' quiz has question in EN and UR`);
    assert(Array.isArray(q.options) && q.options.length >= 3, `Topic '${slug}' quiz has >= 3 options`);
    assert(q.correctIndex >= 0 && q.correctIndex < q.options.length, `Topic '${slug}' quiz correctIndex within bounds`);
    assert(q.explanation?.en && q.explanation?.ur, `Topic '${slug}' quiz has explanation in EN and UR`);
  }

  // Learning Path IDs
  if (Array.isArray(topic.learningPathIds)) {
    for (const lpId of topic.learningPathIds) {
      assert(validPathIds.has(lpId), `Topic '${slug}' learningPathId '${lpId}' is defined`);
    }
  }
}

// 6. Verify Thematic Annotations
console.log('\n6. Checking Thematic Annotations...');
const annIndexPath = path.join(dataDir, 'annotations', 'index.json');
assert(fs.existsSync(annIndexPath), 'annotations/index.json exists');
const annIndex = JSON.parse(fs.readFileSync(annIndexPath, 'utf8'));

let totalAnnCount = 0;
for (const f of annIndex.files) {
  const fPath = path.join(dataDir, 'annotations', f);
  assert(fs.existsSync(fPath), `Annotation file exists: ${f}`);
  const items = JSON.parse(fs.readFileSync(fPath, 'utf8'));
  totalAnnCount += items.length;

  for (const it of items) {
    assert(it.surah >= 1 && it.surah <= 114, `Annotation '${it.id}' surah is valid`);
    const maxA = surahAyatMap.get(it.surah);
    assert(it.ayahStart >= 1 && it.ayahStart <= maxA, `Annotation '${it.id}' ayahStart within bounds`);
    if (it.ayahEnd) {
      assert(it.ayahEnd >= it.ayahStart && it.ayahEnd <= maxA, `Annotation '${it.id}' ayahEnd within bounds`);
    }
    assert(it.title?.en && it.title?.ur, `Annotation '${it.id}' has title in EN and UR`);
  }
}

console.log('\n================================================================');
console.log(`SUMMARY: ${passedChecks} checks passed. ${errors.length} errors found.`);
console.log(`Verified 114 split Surah chunks (${totalAyatCount} ayat).`);
console.log(`Verified ${topicSlugs.length} topics across ${categories.length} categories.`);
console.log(`Verified ${pathIds.length} curated learning paths.`);
console.log(`Verified ${totalAnnCount} thematic annotations.`);
console.log('================================================================\n');

if (errors.length > 0) {
  console.error(`❌ FAILED with ${errors.length} errors.`);
  process.exit(1);
} else {
  console.log('✅ ALL MOBILE DATA INTEGRITY CHECKS PASSED SUCCESSFULLY!');
  process.exit(0);
}
