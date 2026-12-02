import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const sharp = require('../aafaq-mobile/node_modules/sharp');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const imagesDir = path.join(__dirname, '..', 'public', 'images');

const RULES = {
  shortcuts: { maxWidth: 256, quality: 85 },
  banners: { maxWidth: 1440, quality: 85 },
  categories: { maxWidth: 960, quality: 85 },
  characters: { maxWidth: 640, quality: 85 },
  duas: { maxWidth: 960, quality: 85 },
  ikhtilaf: { maxWidth: 960, quality: 85 },
  topics: { maxWidth: 960, quality: 85 },
};

async function run() {
  let beforeBytes = 0;
  let afterBytes = 0;
  let count = 0;

  for (const [folder, rule] of Object.entries(RULES)) {
    const dir = path.join(imagesDir, folder);
    if (!fs.existsSync(dir)) continue;

    const files = fs.readdirSync(dir).filter((f) => f.toLowerCase().endsWith('.png'));
    for (const file of files) {
      const filePath = path.join(dir, file);
      const origBuf = fs.readFileSync(filePath);
      beforeBytes += origBuf.length;

      const outBuf = await sharp(origBuf)
        .resize({ width: rule.maxWidth, withoutEnlargement: true })
        .png({
          palette: true,
          quality: rule.quality,
          compressionLevel: 9,
          effort: 8,
        })
        .toBuffer();

      if (outBuf.length < origBuf.length) {
        fs.writeFileSync(filePath, outBuf);
        afterBytes += outBuf.length;
      } else {
        afterBytes += origBuf.length;
      }
      count++;
    }
  }

  console.log(
    `✅ Optimized ${count} web PNGs: ${(beforeBytes / 1024 / 1024).toFixed(2)} MB → ${(
      afterBytes /
      1024 /
      1024
    ).toFixed(2)} MB (${Math.round((1 - afterBytes / beforeBytes) * 100)}% reduction)`
  );
}

run().catch((err) => {
  console.error('❌ Image optimization failed:', err);
  process.exit(1);
});
