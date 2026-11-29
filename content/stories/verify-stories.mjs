import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storiesPath = path.join(__dirname, 'stories.json');
const surahsPath = path.join(__dirname, '../../src/data/quran/surahs.json');
const quranArabicPath = path.join(__dirname, '../../src/data/quran/quran-arabic.json');

console.log('================================================================');
console.log('       AAFAQ STORIES VALIDATION & VERIFICATION SUITE           ');
console.log('================================================================\n');

if (!fs.existsSync(storiesPath)) {
  console.error('❌ ERROR: stories.json does not exist at:', storiesPath);
  process.exit(1);
}

let storiesData;
try {
  const raw = fs.readFileSync(storiesPath, 'utf8');
  storiesData = JSON.parse(raw);
  console.log('✅ PASS: Valid JSON syntax.');
} catch (err) {
  console.error('❌ ERROR: Failed to parse stories.json:', err.message);
  process.exit(1);
}

if (!fs.existsSync(surahsPath)) {
  console.error('❌ ERROR: surahs.json not found at:', surahsPath);
  process.exit(1);
}

const surahs = JSON.parse(fs.readFileSync(surahsPath, 'utf8'));
const surahMap = new Map();
surahs.forEach((s) => surahMap.set(s.number, s));

let errors = [];
let warnings = [];
const tableRows = [];

if (!storiesData.version) {
  errors.push('Missing top-level "version" property in stories.json');
}

if (!Array.isArray(storiesData.stories)) {
  console.error('❌ ERROR: "stories" must be an array.');
  process.exit(1);
}

console.log(`Checking ${storiesData.stories.length} story/stories...\n`);

// Helper to count words (excluding [pause] tokens)
export function countWords(str) {
  if (!str) return 0;
  const cleaned = str.replace(/\[pause\]/gi, ' ').trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

// Regex to detect long runs of Arabic with diacritics/tashkeel
const ARABIC_TASHKEEL_REGEX = /[\u064B-\u065F\u0670\u06D6-\u06ED]/;
const ALLOWED_ARABIC_PHRASES = [
  'عليه السلام',
  'علیہ السلام',
  'صلى الله عليه وسلم',
  'صلی اللہ علیہ وسلم',
  'رضي الله عنه',
  'رضی اللہ عنہ',
  'رحمه الله',
  'رحمہ اللہ',
  'سبحانه وتعالى',
  'سبحانہ و تعالی',
  'عز وجل'
];

storiesData.stories.forEach((story, idx) => {
  const prefix = `[Story ${idx + 1}: ${story.id || story.slug || 'unnamed'}]`;

  // Required top-level fields
  if (!story.id) errors.push(`${prefix} Missing 'id'`);
  if (!story.slug) errors.push(`${prefix} Missing 'slug'`);
  if (!story.title?.ur || !story.title?.en) errors.push(`${prefix} Missing title.ur or title.en`);
  if (!story.summary?.ur || !story.summary?.en) errors.push(`${prefix} Missing summary.ur or summary.en`);
  if (!story.figure?.ur || !story.figure?.en) errors.push(`${prefix} Missing figure.ur or figure.en`);
  if (!Array.isArray(story.mainSurahs) || story.mainSurahs.length === 0) {
    errors.push(`${prefix} mainSurahs must be a non-empty array of surah numbers`);
  }
  if (!story.openingLine) errors.push(`${prefix} Missing openingLine`);
  if (!Array.isArray(story.lessons) || story.lessons.length < 3) {
    errors.push(`${prefix} Must have at least 3-5 lessons in lessons array`);
  }

  // Chapters / Segments check
  if (!Array.isArray(story.segments) || story.segments.length < 10) {
    errors.push(`${prefix} Must have at least 10 segments/chapters (found ${story.segments?.length || 0})`);
  }

  let calculatedWordCount = 0;
  let ayahMomentsCount = 0;

  (story.segments || []).forEach((seg, sIdx) => {
    const sPrefix = `${prefix} [Chapter ${sIdx + 1} (${seg.id})]`;

    if (!seg.id) errors.push(`${sPrefix} Missing segment id`);
    if (!seg.title?.ur && !seg.title?.roman && !seg.title?.en) errors.push(`${sPrefix} Missing chapter title`);
    if (!['narration', 'ayah-moment', 'reflection'].includes(seg.kind)) {
      errors.push(`${sPrefix} Invalid kind '${seg.kind}'`);
    }

    if (!seg.text || seg.text.trim().length === 0) {
      errors.push(`${sPrefix} Empty text`);
    }

    const actualWords = countWords(seg.text);
    calculatedWordCount += actualWords;

    if (seg.wordCount !== undefined && seg.wordCount !== actualWords) {
      errors.push(`${sPrefix} Stored wordCount (${seg.wordCount}) does not match calculated words (${actualWords})`);
    }

    if (!Array.isArray(seg.basis) || seg.basis.length === 0) {
      errors.push(`${sPrefix} Missing or empty basis array`);
    } else {
      const validBasis = ['quran', 'hadith', 'tafsir', 'context'];
      seg.basis.forEach((b) => {
        if (!validBasis.includes(b)) errors.push(`${sPrefix} Invalid basis tag '${b}'`);
      });
    }

    // Ayah moment validation
    if (seg.kind === 'ayah-moment') {
      ayahMomentsCount++;
      if (!seg.ayah || typeof seg.ayah.surah !== 'number') {
        errors.push(`${sPrefix} kind 'ayah-moment' must specify valid {surah, ayahStart, ayahEnd}`);
      } else {
        const { surah, ayahStart, ayahEnd } = seg.ayah;
        const sInfo = surahMap.get(surah);
        if (!sInfo) {
          errors.push(`${sPrefix} Referenced surah ${surah} does not exist (1-114)`);
        } else {
          if (ayahStart < 1 || ayahStart > sInfo.totalAyat) {
            errors.push(`${sPrefix} ayahStart ${ayahStart} is out of bounds for Surah ${surah} (total: ${sInfo.totalAyat})`);
          }
          if (ayahEnd < ayahStart || ayahEnd > sInfo.totalAyat) {
            errors.push(`${sPrefix} ayahEnd ${ayahEnd} is invalid for Surah ${surah} (total: ${sInfo.totalAyat})`);
          }
        }
      }
    }

    // Check for raw Arabic text runs inside narration
    if (seg.text) {
      const words = seg.text.split(/\s+/);
      let arabicStreak = 0;
      for (const w of words) {
        const hasTashkeel = ARABIC_TASHKEEL_REGEX.test(w);
        // Is it part of standard allowed salutations?
        const isAllowed = ALLOWED_ARABIC_PHRASES.some((phrase) => phrase.includes(w));
        if (hasTashkeel && !isAllowed) {
          arabicStreak++;
          if (arabicStreak >= 4) {
            warnings.push(`${sPrefix} Potential typed Arabic scripture found near '${w}'. Use ayah-moment instead.`);
            break;
          }
        } else {
          arabicStreak = 0;
        }
      }
    }
  });

  // Story wordCount and estimatedMinutes checks
  if (calculatedWordCount < 3000) {
    errors.push(`${prefix} Total word count is ${calculatedWordCount}, which is under the 3,000 words threshold.`);
  }

  const expectedMinutes = Math.round(calculatedWordCount / 130);
  if (story.wordCount !== undefined && story.wordCount !== calculatedWordCount) {
    errors.push(`${prefix} Story wordCount (${story.wordCount}) does not match sum of segments (${calculatedWordCount})`);
  }
  if (story.estimatedMinutes !== undefined && story.estimatedMinutes !== expectedMinutes) {
    errors.push(`${prefix} Story estimatedMinutes (${story.estimatedMinutes}) does not match round(words / 130) (${expectedMinutes})`);
  }

  // Ayah references array verification
  const ayahRefs = story.ayahReferences || [];
  ayahRefs.forEach((ref, rIdx) => {
    const sInfo = surahMap.get(ref.surah);
    if (!sInfo) {
      errors.push(`${prefix} ayahReferences[${rIdx}] has invalid surah ${ref.surah}`);
    } else {
      if (ref.ayahStart < 1 || ref.ayahEnd > sInfo.totalAyat || ref.ayahStart > ref.ayahEnd) {
        errors.push(`${prefix} ayahReferences[${rIdx}] (${ref.surah}:${ref.ayahStart}-${ref.ayahEnd}) is out of bounds for Surah ${ref.surah} (1-${sInfo.totalAyat})`);
      }
    }
  });

  // Check TODO_VERIFY
  const todoCount = (story.todoVerify || []).length +
    (story.hadithReferences || []).filter(h => h.collection === 'TODO_VERIFY' || h.number === 'TODO_VERIFY' || h.grade === 'TODO_VERIFY').length;

  tableRows.push({
    Story: story.slug || story.id,
    Chapters: story.segments?.length || 0,
    Words: calculatedWordCount,
    Minutes: `${expectedMinutes} min`,
    'Ayah Refs': ayahRefs.length + ayahMomentsCount,
    TODO_VERIFY: todoCount,
    Status: errors.some(e => e.startsWith(prefix)) ? '❌ FAILED' : '✅ PASSED'
  });
});

console.table(tableRows);

if (warnings.length > 0) {
  console.log('\n⚠️ WARNINGS:');
  warnings.forEach(w => console.warn('  ' + w));
}

if (errors.length > 0) {
  console.log('\n❌ VERIFICATION FAILED WITH ERRORS:');
  errors.forEach(e => console.error('  ' + e));
  process.exit(1);
} else {
  console.log('\n✨ ALL VERIFICATIONS PASSED SUCCESSFULLY!');
  process.exit(0);
}
