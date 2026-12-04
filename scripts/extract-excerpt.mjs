import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');
const hadithPath = path.join(rootDir, 'src', 'data', 'hadith', 'hadith-data.json');

const args = process.argv.slice(2);
let collection = '';
let number = '';
let startWord = 1;
let endWord = 0;

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--collection' && args[i + 1]) collection = args[++i];
  else if (args[i] === '--number' && args[i + 1]) number = args[++i];
  else if (args[i] === '--start' && args[i + 1]) startWord = parseInt(args[++i], 10);
  else if (args[i] === '--end' && args[i + 1]) endWord = parseInt(args[++i], 10);
}

if (!collection || !number || !endWord) {
  console.error('Usage: node scripts/extract-excerpt.mjs --collection "Sahih al-Bukhari" --number 887 --start 1 --end 6');
  process.exit(1);
}

const hadiths = JSON.parse(fs.readFileSync(hadithPath, 'utf8'));
const found = hadiths.find(
  (h) =>
    h.collection.trim().toLowerCase() === collection.trim().toLowerCase() &&
    String(h.hadithNumber).trim() === String(number).trim()
);

if (!found) {
  console.error(`Hadith not found: ${collection} #${number}`);
  process.exit(1);
}

const words = (found.arabicText || '').trim().split(/\s+/).filter(Boolean);
if (startWord < 1 || endWord < startWord || endWord > words.length) {
  console.error(`Invalid word range ${startWord}..${endWord} (total words: ${words.length})`);
  process.exit(1);
}

const excerpt = words.slice(startWord - 1, endWord).join(' ');
console.log(excerpt);
