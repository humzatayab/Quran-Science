import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import wawoff2 from 'wawoff2';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..', '..');

const fontsDir = path.join(rootDir, 'public', 'fonts');
const outDir = path.join(__dirname, '..', 'assets', 'fonts');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const files = fs.readdirSync(fontsDir).filter((f) => f.endsWith('.woff2'));

console.log(`Decompressing ${files.length} WOFF2 fonts to native TTF format...`);

for (const file of files) {
  const inPath = path.join(fontsDir, file);
  const baseName = file.replace('.woff2', '');
  const outPath = path.join(outDir, `${baseName}.ttf`);
  const buf = fs.readFileSync(inPath);
  const ttf = await wawoff2.decompress(buf);
  fs.writeFileSync(outPath, ttf);
  console.log(`  ✓ ${file} -> ${baseName}.ttf (${(ttf.length / 1024).toFixed(1)} KB)`);
}

console.log('✅ All fonts successfully converted to TTF.');
