import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Clean Arabic text: eliminate glyph collision artifacts (overlapping small meem U+06E2/U+06ED, white circle U+06DF/U+06E0, empty ayah marker U+06DD/۝)
function cleanArabic(text) {
  if (!text) return '';
  return text
    .replace(/[\u06DF\u06E0]/g, '')
    .replace(/[\u06E2\u06ED]/g, '')
    .replace(/[\u06DD۝]/g, '')
    .trim();
}

function safeWriteFileSync(filePath, content) {
  let retries = 5;
  while (retries > 0) {
    try {
      fs.writeFileSync(filePath, content, 'utf8');
      return;
    } catch (e) {
      retries--;
      if (retries === 0) throw e;
      const wait = 100 * (6 - retries);
      const start = Date.now();
      while (Date.now() - start < wait) {}
    }
  }
}

async function fetchSurahWithRetry(surahNum) {
  let retries = 3;
  while (retries > 0) {
    try {
      const url = `https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number=${surahNum}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return data.verses || [];
    } catch (e) {
      retries--;
      if (retries === 0) throw e;
      await new Promise(r => setTimeout(r, 500));
    }
  }
}

async function syncQuran() {
  console.log('--- Starting Quran.com API Data Sync (Uthmani Medina Mushaf) ---');
  const surahsPath = path.join(rootDir, 'src/data/quran/surahs.json');
  const surahs = JSON.parse(fs.readFileSync(surahsPath, 'utf8'));

  const fullArabicMap = {};
  let totalVerses = 0;

  for (const surah of surahs) {
    const verses = await fetchSurahWithRetry(surah.number);
    if (verses.length !== surah.totalAyat) {
      console.warn(`Surah ${surah.number} count mismatch: got ${verses.length}, expected ${surah.totalAyat}`);
    }

    // Update mobile chunk
    const mobileChunkPath = path.join(rootDir, 'aafaq-mobile/src/data/quran/surahs', `${surah.number}.json`);
    let mobileChunk = [];
    if (fs.existsSync(mobileChunkPath)) {
      mobileChunk = JSON.parse(fs.readFileSync(mobileChunkPath, 'utf8'));
    }

    verses.forEach((v, idx) => {
      const ayahNum = idx + 1;
      const key = `${surah.number}:${ayahNum}`;
      const cleanedText = cleanArabic(v.text_uthmani);
      fullArabicMap[key] = cleanedText;
      totalVerses++;

      if (mobileChunk[idx]) {
        mobileChunk[idx].ar = cleanedText;
      }
    });

    if (mobileChunk.length > 0) {
      safeWriteFileSync(mobileChunkPath, JSON.stringify(mobileChunk, null, 2));
    }

    if (surah.number % 10 === 0 || surah.number === 114) {
      console.log(`Synced ${surah.number} / 114 Surahs... (${totalVerses} ayat total)`);
    }
  }

  console.log(`\nTotal verses synced: ${totalVerses} (expected 6236)`);
  if (totalVerses !== 6236) {
    throw new Error(`Total verses count mismatch: ${totalVerses}`);
  }

  // Write full Arabic map for web
  const webArabicPath = path.join(rootDir, 'src/data/quran/quran-arabic.json');
  fs.writeFileSync(webArabicPath, JSON.stringify(fullArabicMap, null, 2), 'utf8');
  console.log(`Wrote verified dataset to: ${webArabicPath}`);

  // Test Surah 5:3
  console.log('\nVerification Check Surah 5:3:');
  console.log(fullArabicMap['5:3']);

  console.log('\n--- Quran.com Data Synchronization Complete ---');
}

syncQuran().catch((err) => {
  console.error('Sync failed:', err);
  process.exit(1);
});
