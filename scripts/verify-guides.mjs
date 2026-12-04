import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');

const guidesDir = path.join(rootDir, 'src', 'data', 'guides');
const guidesIndexPath = path.join(guidesDir, 'index.json');
const quranArabicPath = path.join(rootDir, 'src', 'data', 'quran', 'quran-arabic.json');
const hadithPath = path.join(rootDir, 'src', 'data', 'hadith', 'hadith-data.json');
const duasPath = path.join(rootDir, 'src', 'data', 'duas.json');

const quranArabic = JSON.parse(fs.readFileSync(quranArabicPath, 'utf8'));
const hadithList = JSON.parse(fs.readFileSync(hadithPath, 'utf8'));
const duasList = JSON.parse(fs.readFileSync(duasPath, 'utf8'));

const VALID_TYPES = new Set([
  'salah', 'janazah', 'nikah', 'purification', 'fasting', 'hajj-umrah', 'zakat', 'family-life', 'other',
]);
const VALID_STATUSES = new Set([
  'pillar', 'obligatory', 'sunnah', 'recommended', 'adab', 'classification-differs',
]);
const VALID_REVIEWS = new Set(['ai-drafted', 'internally-checked', 'scholar-reviewed']);
const PROVES_REGEX = /\b(proves?|proved|proven)\b/i;

let errors = [];
let passed = 0;

function assert(cond, msg) {
  if (!cond) {
    errors.push(msg);
    console.error(`❌ FAIL: ${msg}`);
  } else {
    passed++;
  }
}

function findHadith(collection, number) {
  const c = String(collection || '').trim().toLowerCase();
  const n = String(number ?? '').trim();
  return hadithList.find(
    (h) => h.collection.trim().toLowerCase() === c && String(h.hadithNumber).trim() === n
  );
}

function checkNoProves(obj, ctx) {
  if (typeof obj === 'string') {
    assert(!PROVES_REGEX.test(obj), `"proves/proved/proven" wording forbidden in ${ctx}`);
  } else if (Array.isArray(obj)) {
    obj.forEach((v, i) => checkNoProves(v, `${ctx}[${i}]`));
  } else if (obj && typeof obj === 'object') {
    Object.entries(obj).forEach(([k, v]) => checkNoProves(v, `${ctx}.${k}`));
  }
}

function countTodos(obj) {
  let count = 0;
  if (typeof obj === 'string') {
    if (obj.includes('TODO')) count++;
  } else if (Array.isArray(obj)) {
    obj.forEach((v) => { count += countTodos(v); });
  } else if (obj && typeof obj === 'object') {
    Object.values(obj).forEach((v) => { count += countTodos(v); });
  }
  return count;
}

console.log('================================================================');
console.log('           AAFAQ (آفاق) - SUNNAT GUIDE VERIFICATION             ');
console.log('================================================================\n');

assert(fs.existsSync(guidesIndexPath), 'src/data/guides/index.json exists');
const indexEntries = fs.existsSync(guidesIndexPath)
  ? JSON.parse(fs.readFileSync(guidesIndexPath, 'utf8'))
  : [];

const allSlugs = new Set(indexEntries.map((e) => e.slug));
const tableRows = [];

for (const entry of indexEntries) {
  const filePath = path.join(guidesDir, `${entry.slug}.json`);
  assert(fs.existsSync(filePath), `Guide file exists: ${entry.slug}.json`);
  if (!fs.existsSync(filePath)) continue;

  const g = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  assert(g.id === entry.slug && g.slug === entry.slug, `Guide '${entry.slug}' id/slug match`);
  assert(VALID_TYPES.has(g.type), `Guide '${entry.slug}' has valid type '${g.type}'`);
  assert(VALID_REVIEWS.has(g.reviewStatus), `Guide '${entry.slug}' has valid reviewStatus '${g.reviewStatus}'`);
  assert(g.notes?.notAFatwa === true, `Guide '${entry.slug}' has notes.notAFatwa = true`);
  assert(g.notes?.learnFromTeacher === true, `Guide '${entry.slug}' has notes.learnFromTeacher = true`);
  assert(g.title?.en && g.title?.ur && g.title?.ar, `Guide '${entry.slug}' has EN/UR/AR titles`);
  assert(g.summary?.en && g.summary?.ur, `Guide '${entry.slug}' has EN/UR summaries`);

  (g.prerequisites || []).forEach((pre) => {
    assert(allSlugs.has(pre), `Guide '${entry.slug}' prerequisite '${pre}' exists in index.json`);
  });

  checkNoProves(g, `guide.${entry.slug}`);

  let refCount = 0;
  let hadithRefCount = 0;
  let diffCount = 0;
  let sourceNeededCount = 0;

  assert(Array.isArray(g.steps) && g.steps.length > 0, `Guide '${entry.slug}' has steps`);

  for (const step of g.steps || []) {
    assert(VALID_STATUSES.has(step.status), `Step '${entry.slug}#${step.id}' has valid status '${step.status}'`);
    assert(step.instruction?.en && step.instruction?.ur, `Step '${entry.slug}#${step.id}' has EN/UR instruction`);
    if (step.sourceNeeded) sourceNeededCount++;

    const refs = Array.isArray(step.references) ? step.references : [];
    assert(
      refs.length > 0 || step.sourceNeeded === true,
      `Step '${entry.slug}#${step.id}' has at least one reference or sourceNeeded=true`
    );

    for (const r of refs) {
      refCount++;
      assert(r.whyCited?.en && r.whyCited?.ur, `Reference in '${entry.slug}#${step.id}' has whyCited`);
      if (r.type === 'quran' && r.quranRef) {
        const end = r.quranRef.ayahEnd ?? r.quranRef.ayahStart;
        for (let a = r.quranRef.ayahStart; a <= end; a++) {
          assert(!!quranArabic[`${r.quranRef.surah}:${a}`], `Quran ${r.quranRef.surah}:${a} exists in Tanzil dataset`);
        }
      } else if (r.type === 'hadith' && r.hadithRef) {
        hadithRefCount++;
        const h = findHadith(r.hadithRef.collection, r.hadithRef.number);
        assert(!!h, `Hadith ${r.hadithRef.collection} #${r.hadithRef.number} exists in dataset`);
        if (h) {
          assert(['Sahih', 'Hasan'].includes(h.grade), `Hadith ${h.collection} #${h.hadithNumber} is Sahih/Hasan`);
          const col = h.collection.toLowerCase();
          if (!col.includes('bukhari') && !col.includes('muslim')) {
            assert(!!h.gradedBy, `External hadith ${h.collection} #${h.hadithNumber} has gradedBy`);
          }
        }
      }
    }

    if (step.recitation) {
      const rec = step.recitation;
      if (rec.kind === 'quran' && rec.quranRef) {
        const end = rec.quranRef.ayahEnd ?? rec.quranRef.ayahStart;
        for (let a = rec.quranRef.ayahStart; a <= end; a++) {
          assert(!!quranArabic[`${rec.quranRef.surah}:${a}`], `Recitation Quran ${rec.quranRef.surah}:${a} exists`);
        }
      } else if (rec.kind === 'dua-ref' && rec.masnoonDuaId) {
        const foundDua = duasList.some((d) => d.id === rec.masnoonDuaId || d.slug === rec.masnoonDuaId);
        assert(foundDua, `Masnoon Dua '${rec.masnoonDuaId}' exists in src/data/duas.json`);
      } else if (rec.kind === 'hadith-excerpt' && rec.sourceRef && rec.excerpt) {
        const h = findHadith(rec.sourceRef.collection, rec.sourceRef.number);
        assert(!!h, `Excerpt source ${rec.sourceRef.collection} #${rec.sourceRef.number} exists in dataset`);
        if (h?.arabicText) {
          const words = h.arabicText.trim().split(/\s+/).filter(Boolean);
          const { startWord, endWord } = rec.excerpt;
          assert(startWord >= 1 && endWord >= startWord && endWord <= words.length, `Excerpt range ${startWord}..${endWord} valid`);
          const sub = words.slice(startWord - 1, endWord).join(' ');
          assert(sub.length > 0 && h.arabicText.includes(sub), `Excerpt is an exact word substring of ${h.collection} #${h.hadithNumber}`);
        }
      }
    }

    for (const d of step.differences || []) {
      diffCount++;
      assert(!!(d.source?.work || d.source?.scholar), `Difference in '${entry.slug}#${step.id}' has named source`);
    }
  }

  const todoCount = countTodos(g) + (Array.isArray(g.todoVerify) ? g.todoVerify.length : 0);
  if (g.status === 'published') {
    assert(sourceNeededCount === 0, `Published guide '${entry.slug}' has 0 sourceNeeded steps`);
    assert(todoCount === 0, `Published guide '${entry.slug}' has 0 TODO items`);
    assert(
      g.reviewStatus === 'scholar-reviewed' || g.allowPublicPreview === true,
      `Published guide '${entry.slug}' satisfies R11 reviewStatus gating`
    );
  }

  tableRows.push({
    guide: entry.slug,
    steps: (g.steps || []).length,
    refs: refCount,
    hadith: hadithRefCount,
    diffs: diffCount,
    sourceNeeded: sourceNeededCount,
    todos: todoCount,
    status: `${g.status} (${g.reviewStatus})`,
  });
}

console.log('Guide Verification Table:');
if (tableRows.length === 0) {
  console.log('  (no guides in index.json yet)');
} else {
  console.table(tableRows);
}

console.log(`\nPASSED: ${passed}, ERRORS: ${errors.length}`);
if (errors.length > 0) {
  process.exit(1);
}
console.log('✅ ALL SUNNAT GUIDE CHECKS PASSED!');
