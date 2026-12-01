import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const assetsDir = path.join(__dirname, '..', 'assets');
const sourceLogo = path.join(assetsDir, 'source', 'logo.png');

if (!fs.existsSync(sourceLogo)) {
  console.error(`❌ Source logo not found at: ${sourceLogo}`);
  console.error('Please place the master logo PNG at aafaq-mobile/assets/source/logo.png');
  process.exit(1);
}

const BRAND_BG = '#0C2319'; // Exact deep emerald background matching source/logo.png

async function generateAllIcons() {
  console.log('Generating mobile brand assets from source logo...');

  // 1. App Store / Standard Icon: 1024x1024 with unified brand background & zoomed emblem
  await sharp(sourceLogo)
    .resize(960, 960, { fit: 'contain', background: BRAND_BG })
    .extend({
      top: 32,
      bottom: 32,
      left: 32,
      right: 32,
      background: BRAND_BG,
    })
    .png()
    .toFile(path.join(assetsDir, 'icon.png'));
  console.log('  ✓ Generated assets/icon.png (1024x1024)');

  // 2. Android Adaptive Icon Background: 1024x1024 solid brand color
  await sharp({
    create: {
      width: 1024,
      height: 1024,
      channels: 4,
      background: BRAND_BG,
    },
  })
    .png()
    .toFile(path.join(assetsDir, 'android-icon-background.png'));
  console.log('  ✓ Generated assets/android-icon-background.png (1024x1024)');

  // 3. Android Adaptive Icon Foreground: 1024x1024 zoomed emblem on unified BRAND_BG
  const safeSize = 860;
  const pad = Math.floor((1024 - safeSize) / 2);
  await sharp(sourceLogo)
    .resize(safeSize, safeSize, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({
      top: pad,
      bottom: 1024 - safeSize - pad,
      left: pad,
      right: 1024 - safeSize - pad,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toFile(path.join(assetsDir, 'android-icon-foreground.png'));
  console.log('  ✓ Generated assets/android-icon-foreground.png (1024x1024, zoomed)');

  // 4. Android 13+ Themed / Monochrome Icon: 1024x1024 flat white silhouette
  await sharp(sourceLogo)
    .resize(safeSize, safeSize, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .threshold(128)
    .toColorspace('b-w')
    .extend({
      top: pad,
      bottom: 1024 - safeSize - pad,
      left: pad,
      right: 1024 - safeSize - pad,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toFile(path.join(assetsDir, 'android-icon-monochrome.png'));
  console.log('  ✓ Generated assets/android-icon-monochrome.png (1024x1024 monochrome)');

  // 5. Android Notification Small Icon: 96x96 white silhouette on transparent background
  await sharp(sourceLogo)
    .resize(80, 80, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({
      top: 8,
      bottom: 8,
      left: 8,
      right: 8,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toFile(path.join(assetsDir, 'notification-icon.png'));
  console.log('  ✓ Generated assets/notification-icon.png (96x96)');

  // 6. Splash Screen: 1284x2778 centered logo with brand background
  const splashLogoSize = 480;
  const splashWidth = 1284;
  const splashHeight = 2778;
  const splashPadX = Math.floor((splashWidth - splashLogoSize) / 2);
  const splashPadY = Math.floor((splashHeight - splashLogoSize) / 2);

  await sharp(sourceLogo)
    .resize(splashLogoSize, splashLogoSize, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({
      top: splashPadY,
      bottom: splashHeight - splashLogoSize - splashPadY,
      left: splashPadX,
      right: splashWidth - splashLogoSize - splashPadX,
      background: BRAND_BG,
    })
    .png()
    .toFile(path.join(assetsDir, 'splash.png'));
  console.log('  ✓ Generated assets/splash.png (1284x2778 centered on brand background)');

  // 7. Favicon: 48x48
  await sharp(sourceLogo)
    .resize(48, 48, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(assetsDir, 'favicon.png'));
  console.log('  ✓ Generated assets/favicon.png (48x48)');

  console.log('✅ All mobile app icon and splash assets generated successfully.');
}

generateAllIcons().catch((err) => {
  console.error('❌ Failed to generate icons:', err);
  process.exit(1);
});
