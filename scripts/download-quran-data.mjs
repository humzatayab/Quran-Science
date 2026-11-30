import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const quranDir = path.join(__dirname, '..', 'src', 'data', 'quran');

if (!fs.existsSync(quranDir)) {
  fs.mkdirSync(quranDir, { recursive: true });
}

async function fetchJson(url) {
  console.log(`Fetching: ${url}`);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.statusText}`);
  const json = await res.json();
  return json.data;
}

async function main() {
  console.log('Downloading verified Tanzil Quran dataset...');

  // 1. Fetch Arabic (Tanzil Uthmani)
  const arabicData = await fetchJson('https://api.alquran.cloud/v1/quran/quran-uthmani');
  
  // 2. Fetch English (Sahih International)
  const englishData = await fetchJson('https://api.alquran.cloud/v1/quran/en.sahih');

  // 3. Fetch Urdu (Jalandhry)
  const urduData = await fetchJson('https://api.alquran.cloud/v1/quran/ur.jalandhry');

  const arabicMap = {};
  const englishMap = {};
  const urduMap = {};
  const surahsMeta = [];

  for (let sIdx = 0; sIdx < arabicData.surahs.length; sIdx++) {
    const sAr = arabicData.surahs[sIdx];
    const sEn = englishData.surahs[sIdx];
    const sUr = urduData.surahs[sIdx];

    surahsMeta.push({
      number: sAr.number,
      nameArabic: sAr.name,
      nameTransliterated: sAr.englishName,
      nameEnglish: sAr.englishNameTranslation,
      totalAyat: sAr.ayahs.length,
      revelationType: sAr.revelationType, // "Meccan" or "Medinan"
    });

    for (let aIdx = 0; aIdx < sAr.ayahs.length; aIdx++) {
      const ayahNum = sAr.ayahs[aIdx].numberInSurah;
      const key = `${sAr.number}:${ayahNum}`;

      let arText = sAr.ayahs[aIdx].text;
      if (sAr.number === 1 && ayahNum === 1) {
        arText = arText.replace(/^\uFEFF/, '').trim();
      } else if (sAr.number !== 1 && sAr.number !== 9 && ayahNum === 1) {
        // Strip prepended Bismillah from Ayah 1 as it is the Surah Header
        arText = arText
          .replace(/^[\uFEFF]?بِّ?سْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ\s*/, '')
          .trim();
      }

      arabicMap[key] = arText;
      englishMap[key] = sEn.ayahs[aIdx].text;
      urduMap[key] = sUr.ayahs[aIdx].text;
    }
  }

  fs.writeFileSync(path.join(quranDir, 'quran-arabic.json'), JSON.stringify(arabicMap, null, 2));
  fs.writeFileSync(path.join(quranDir, 'quran-en.json'), JSON.stringify(englishMap, null, 2));
  fs.writeFileSync(path.join(quranDir, 'quran-ur.json'), JSON.stringify(urduMap, null, 2));
  fs.writeFileSync(path.join(quranDir, 'surahs.json'), JSON.stringify(surahsMeta, null, 2));

  console.log(`Successfully generated verified Quran dataset! Total ayat: ${Object.keys(arabicMap).length}`);
}

main().catch(err => {
  console.error('Download error:', err);
  process.exit(1);
});
