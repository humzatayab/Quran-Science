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
const pathsIndexPath = path.join(rootDir, 'src', 'data', 'paths', 'index.json');
const pathsDir = path.join(rootDir, 'src', 'data', 'paths');
const annotationsDir = path.join(rootDir, 'src', 'data', 'annotations');
const annotationsIndexPath = path.join(annotationsDir, 'index.json');
const searchKeywordsPath = path.join(rootDir, 'src', 'data', 'search-keywords.json');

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
console.log('       AAFAQ (آفاق) - SCRIPTURE & SCIENTIFIC VALIDATION SUITE     ');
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
const validCategoryIds = new Set(categories.map((c) => c.id));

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

// 4. Verify Learning Paths
console.log('\n4. Checking Curated Learning Paths...');
assert(fs.existsSync(pathsIndexPath), 'paths/index.json exists');
const pathIds = JSON.parse(fs.readFileSync(pathsIndexPath, 'utf8'));
assert(pathIds.length >= 4, `At least 4 learning paths defined (found ${pathIds.length})`);
const validPathIds = new Set(pathIds);

// 5. Verify Topics & Referential Integrity
console.log('\n5. Checking Topics and Advanced Schema Requirements...');
assert(fs.existsSync(topicsIndexPath), 'topics/index.json exists');
const topicSlugs = JSON.parse(fs.readFileSync(topicsIndexPath, 'utf8'));
assert(topicSlugs.length >= 10, `At least 10 topics defined in index.json (found ${topicSlugs.length})`);
const validTopicIds = new Set(topicSlugs);

// Check that all learning paths reference existing topics
for (const pId of pathIds) {
  const pFile = path.join(pathsDir, `${pId}.json`);
  assert(fs.existsSync(pFile), `Learning path file exists: ${pId}.json`);
  const pathData = JSON.parse(fs.readFileSync(pFile, 'utf8'));
  assert(pathData.title?.en && pathData.title?.ur, `Path '${pId}' has titles in EN and UR`);
  assert(Array.isArray(pathData.topicIds) && pathData.topicIds.length > 0, `Path '${pId}' has topicIds`);
  for (const tId of pathData.topicIds) {
    assert(validTopicIds.has(tId), `Path '${pId}' references existing topicId '${tId}'`);
  }
}

let totalAyatChecked = 0;
let totalDiscoveriesChecked = 0;
let totalQuizQuestionsChecked = 0;

for (const slug of topicSlugs) {
  const topicFile = path.join(topicsDir, `${slug}.json`);
  assert(fs.existsSync(topicFile), `Topic file exists: ${slug}.json`);

  const topic = JSON.parse(fs.readFileSync(topicFile, 'utf8'));
  assert(topic.id === slug, `Topic id matches slug: ${topic.id}`);
  assert(validCategoryIds.has(topic.category), `Topic '${slug}' has valid category '${topic.category}'`);
  assert(topic.title?.en && topic.title?.ur && topic.title?.ar, `Topic '${slug}' has titles in EN, UR, and AR`);
  assert(topic.summary?.en && topic.summary?.ur, `Topic '${slug}' has summary in EN and UR`);
  assert(topic.scienceExplanation?.en && topic.scienceExplanation?.ur, `Topic '${slug}' has science explanation in EN and UR`);
  const validTopicTypes = [
    'science-signs',
    'health-sunnah',
    'history-archaeology',
    'math-time',
    'family-fiqh',
    'akhlaq-real-life',
    'hadith-studies',
    'ilm-learning',
    'other',
  ];
  if (topic.topicType !== undefined) {
    assert(
      validTopicTypes.includes(topic.topicType),
      `Topic '${slug}' has valid topicType (found '${topic.topicType}')`
    );
  }
  const isScienceType = !topic.topicType || topic.topicType === 'science-signs';
  if (isScienceType || topic.scienceStatus !== undefined) {
    assert(
      ['established', 'accepted-theory', 'active-research'].includes(topic.scienceStatus),
      `Topic '${slug}' has valid scienceStatus (found '${topic.scienceStatus}')`
    );
  }
  assert(
    ['explicit', 'indicative', 'debated'].includes(topic.interpretationStrength),
    `Topic '${slug}' has valid interpretationStrength: ${topic.interpretationStrength}`
  );

  // Check no TODO placeholders in non-draft topics
  if (!topic.draft) {
    checkNoTodo(topic, `topic.${slug}`);
  }

  // Check discoveries (required for science-signs; optional for non-science topics)
  const discoveries = Array.isArray(topic.discovery) ? topic.discovery : [];
  if (isScienceType) {
    assert(discoveries.length > 0, `Topic '${slug}' has at least one scientific discovery`);
  }
  for (const disc of discoveries) {
    totalDiscoveriesChecked++;
    assert(disc.scientist && disc.scientist.length > 0, `Topic '${slug}' discovery has scientist`);
    assert(disc.year, `Topic '${slug}' discovery has year`);
    assert(disc.sourceTitle && disc.sourceTitle.length > 0, `Topic '${slug}' discovery has sourceTitle citation`);
  }

  // Check scripture references: must have at least one ayah or one hadith
  const hasAyat = Array.isArray(topic.ayat) && topic.ayat.length > 0;
  const hasHadith = Array.isArray(topic.hadith) && topic.hadith.length > 0;
  assert(
    hasAyat || hasHadith,
    `Topic '${slug}' must have at least one Quran ayah or one Hadith reference`
  );

  // Check Quran Ayat references against Tanzil dataset (if present)
  if (hasAyat) {
    for (const ref of topic.ayat) {
      totalAyatChecked++;
      const key = `${ref.surah}:${ref.ayah}`;
      assert(ref.surah >= 1 && ref.surah <= 114, `Topic '${slug}' ayah ref ${key} has valid surah number (1-114)`);
      assert(quranArabic[key] !== undefined, `Topic '${slug}' ayah ref ${key} exists in verified Tanzil Arabic Quran`);
      assert(quranEn[key] !== undefined, `Topic '${slug}' ayah ref ${key} exists in Sahih International Quran`);
      assert(quranUr[key] !== undefined, `Topic '${slug}' ayah ref ${key} exists in Jalandhry Urdu Quran`);
      assert(ref.relevance?.en && ref.relevance?.ur, `Topic '${slug}' ayah ref ${key} has relevance explanation in EN and UR`);
    }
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

  // Validate optional evidenceType
  const validEvidenceTypes = ['scientific', 'historical', 'archaeological', 'mathematical', 'public-health'];
  if (topic.evidenceType) {
    assert(
      validEvidenceTypes.includes(topic.evidenceType),
      `Topic '${slug}' has valid evidenceType (found '${topic.evidenceType}')`
    );
  }

  // Enforce medical disclaimer for health-lifestyle category
  if (topic.category === 'health-lifestyle') {
    assert(
      topic.medicalDisclaimer === true,
      `Topic '${slug}' in category 'health-lifestyle' must have medicalDisclaimer: true`
    );
  }

  // Check Tafsir Snippets
  if (Array.isArray(topic.tafsirSnippets)) {
    for (const ts of topic.tafsirSnippets) {
      const key = `${ts.surah}:${ts.ayah}`;
      assert(quranArabic[key] !== undefined, `Topic '${slug}' tafsirSnippet references valid ayah ${key}`);
      assert(ts.scholar && ts.scholar.length > 0, `Topic '${slug}' tafsirSnippet has scholar`);
      assert(ts.text?.en && ts.text?.ur, `Topic '${slug}' tafsirSnippet has text in EN and UR`);
    }
  }

  // Check Objections
  if (Array.isArray(topic.objections)) {
    for (const obj of topic.objections) {
      assert(obj.question?.en && obj.question?.ur, `Topic '${slug}' objection has question in EN and UR`);
      assert(obj.response?.en && obj.response?.ur, `Topic '${slug}' objection has response in EN and UR`);
    }
  }

  // Check Quiz Questions
  assert(Array.isArray(topic.quiz) && topic.quiz.length >= 3, `Topic '${slug}' has at least 3 quiz questions (found ${topic.quiz?.length || 0})`);
  if (Array.isArray(topic.quiz)) {
    for (const q of topic.quiz) {
      totalQuizQuestionsChecked++;
      assert(q.question?.en && q.question?.ur, `Topic '${slug}' quiz has question in EN and UR`);
      assert(Array.isArray(q.options) && q.options.length >= 3, `Topic '${slug}' quiz question has at least 3 options`);
      assert(
        q.correctIndex >= 0 && q.correctIndex < q.options.length,
        `Topic '${slug}' quiz question correctIndex (${q.correctIndex}) is within options bounds (0-${q.options.length - 1})`
      );
      assert(q.explanation?.en && q.explanation?.ur, `Topic '${slug}' quiz question has explanation in EN and UR`);
    }
  }

  // Check Learning Path IDs
  if (Array.isArray(topic.learningPathIds)) {
    for (const lpId of topic.learningPathIds) {
      assert(validPathIds.has(lpId), `Topic '${slug}' learningPathId '${lpId}' exists in paths/index.json`);
    }
  }

  // Check scholarly note if provided
  if (topic.scholarlyNote) {
    assert(topic.scholarlyNote.en && topic.scholarlyNote.ur, `Topic '${slug}' scholarlyNote has EN and UR`);
  }
}

// 6. Verify Categorical Annotations
console.log('\n6. Checking Categorical Annotations...');
assert(fs.existsSync(annotationsIndexPath), 'annotations/index.json exists');
const annotationsIndex = JSON.parse(fs.readFileSync(annotationsIndexPath, 'utf8'));
assert(Array.isArray(annotationsIndex.files) && annotationsIndex.files.length >= 10, 'annotations/index.json has >= 10 files');

const surahAyatMap = new Map(surahs.map((s) => [s.number, s.totalAyat]));
let totalAnnotationsChecked = 0;
const annotationCountsByType = {};

for (const file of annotationsIndex.files) {
  const filePath = path.join(annotationsDir, file);
  assert(fs.existsSync(filePath), `Annotation file exists: ${file}`);
  const items = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  assert(Array.isArray(items), `${file} contains JSON array`);

  const type = file.replace('.json', '');
  annotationCountsByType[type] = items.length;

  for (const item of items) {
    totalAnnotationsChecked++;
    assert(item.id && typeof item.id === 'string', `Annotation has id in ${file}`);
    assert(item.type === type, `Annotation type matches file in ${file} (found '${item.type}')`);
    assert(item.surah >= 1 && item.surah <= 114, `Annotation '${item.id}' has valid surah (1-114)`);

    const maxAyat = surahAyatMap.get(item.surah);
    assert(
      item.ayahStart >= 1 && item.ayahStart <= maxAyat,
      `Annotation '${item.id}' ayahStart (${item.ayahStart}) is within bounds of Surah ${item.surah} (1-${maxAyat})`
    );

    if (item.ayahEnd !== undefined) {
      assert(
        item.ayahEnd >= item.ayahStart && item.ayahEnd <= maxAyat,
        `Annotation '${item.id}' ayahEnd (${item.ayahEnd}) is valid for Surah ${item.surah}`
      );
    }

    assert(item.title?.en && item.title?.ur, `Annotation '${item.id}' has titles in EN and UR`);
    assert(typeof item.sourceTitle === 'string' && item.sourceTitle.length > 0, `Annotation '${item.id}' has sourceTitle`);
    assert(typeof item.verified === 'boolean', `Annotation '${item.id}' has boolean verified flag`);

    if (item.hadithRef) {
      assert(item.hadithRef.collection, `Annotation '${item.id}' hadithRef has collection`);
      assert(item.hadithRef.number, `Annotation '${item.id}' hadithRef has number`);
      assert(['Sahih', 'Hasan'].includes(item.hadithRef.grade), `Annotation '${item.id}' hadithRef has authentic grade`);
    }
  }
}

// 7. Verify Search Keywords
console.log('\n7. Checking Popular Search Keywords...');
assert(fs.existsSync(searchKeywordsPath), 'search-keywords.json exists');
const searchKeywords = JSON.parse(fs.readFileSync(searchKeywordsPath, 'utf8'));
assert(Array.isArray(searchKeywords) && searchKeywords.length >= 8, 'search-keywords.json has >= 8 keywords');
for (const kw of searchKeywords) {
  assert(kw.id && kw.query, `Search keyword has id and query`);
  assert(kw.label?.en && kw.label?.ur && kw.label?.ar, `Keyword '${kw.id}' has labels in EN, UR, and AR`);
}

console.log('\n================================================================');
console.log(`SUMMARY: ${passedChecks} checks passed. ${errors.length} errors found.`);
console.log(`Verified ${topicSlugs.length} topics across ${validCategoryIds.size} scientific categories.`);
console.log(`Verified ${pathIds.length} curated learning paths.`);
console.log(`Verified ${totalAyatChecked} Quranic ayat against Tanzil.net database.`);
console.log(`Verified ${totalDiscoveriesChecked} scientific discoveries and peer citations.`);
console.log(`Verified ${totalQuizQuestionsChecked} educational quiz questions.`);
console.log(`Verified ${totalAnnotationsChecked} thematic annotations across ${Object.keys(annotationCountsByType).length} categories:`);
for (const [t, c] of Object.entries(annotationCountsByType)) {
  console.log(`   - ${t}: ${c} entries`);
}
console.log(`Verified ${searchKeywords.length} multilingual search keyword shortcuts.`);
console.log('================================================================\n');

if (errors.length > 0) {
  console.error(`Validation FAILED with ${errors.length} errors.`);
  process.exit(1);
} else {
  console.log('✅ ALL VALIDATION CHECKS PASSED SUCCESSFULLY!\n');
  process.exit(0);
}
