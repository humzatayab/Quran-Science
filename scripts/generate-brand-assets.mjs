import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

async function generateBrandAssets() {
  const master = 'public/Logo/Artboard 1.png'; // 2000x2000
  
  // 1. App logo
  await sharp(master).resize(512, 512).toFile('public/logo-app.png');
  console.log('✓ public/logo-app.png (512x512)');
  
  // 2. PWA icons
  await sharp(master).resize(192, 192).toFile('public/icons/icon-192.png');
  await sharp(master).resize(512, 512).toFile('public/icons/icon-512.png');
  console.log('✓ PWA icons: icon-192.png, icon-512.png');
  
  // 3. Maskable icon (with 10% safe area padding on dark green background)
  const innerSize = Math.round(512 * 0.8);
  const pad = Math.round((512 - innerSize) / 2);
  const resizedInner = await sharp(master).resize(innerSize, innerSize).toBuffer();
  await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 4,
      background: { r: 19, g: 43, b: 33, alpha: 1 }
    }
  })
  .composite([{ input: resizedInner, top: pad, left: pad }])
  .png()
  .toFile('public/icons/icon-maskable-512.png');
  console.log('✓ public/icons/icon-maskable-512.png');
  
  // 4. Apple touch icon & favicon.png
  await sharp(master).resize(180, 180).toFile('public/apple-touch-icon.png');
  await sharp(master).resize(64, 64).toFile('public/favicon.png');
  console.log('✓ public/apple-touch-icon.png and favicon.png');

  // 5. Optimized Web Variants
  // Vertical stacked: light mode (dark green) & dark mode (mint)
  await sharp('public/Logo/Artboard 1 copy 4.png').resize({ width: 620 }).png().toFile('public/logo-vertical-light.png');
  await sharp('public/Logo/Artboard 1 copy.png').resize({ width: 620 }).png().toFile('public/logo-vertical-dark.png');
  
  // Wordmarks: AAFAQ
  await sharp('public/Logo/Artboard 1 copy 5.png').resize({ width: 400 }).png().toFile('public/logo-wordmark-light.png');
  await sharp('public/Logo/Artboard 1 copy 2.png').resize({ width: 400 }).png().toFile('public/logo-wordmark-dark.png');

  // Arabic Calligraphy: آفاق
  await sharp('public/Logo/Artboard 1 copy 6.png').resize({ width: 360 }).png().toFile('public/logo-arabic-light.png');
  await sharp('public/Logo/Artboard 1 copy 3.png').resize({ width: 360 }).png().toFile('public/logo-arabic-dark.png');

  // 6. High-Impact OpenGraph Social Card (1200x630)
  const width = 1200;
  const height = 630;
  const logoSize = 280;
  const logoBuffer = await sharp(master).resize(logoSize, logoSize).toBuffer();
  
  const svgOverlay = Buffer.from(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="grad" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stop-color="#1B382B" stop-opacity="1" />
          <stop offset="100%" stop-color="#0B1812" stop-opacity="1" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad)" />
      <rect x="36" y="36" width="1128" height="558" rx="28" fill="none" stroke="#C9A95C" stroke-width="2" stroke-opacity="0.35" />
      
      <text x="600" y="445" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="bold" fill="#FFFFFF" text-anchor="middle" letter-spacing="1">
        Quran &amp; Science at a glance
      </text>
      <text x="600" y="495" font-family="system-ui, -apple-system, sans-serif" font-size="24" fill="#BCE2D8" text-anchor="middle">
        قرآن اور جدید سائنس کا مستند حوالہ جاتی پلیٹ فارم
      </text>
      <text x="600" y="545" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" fill="#C9A95C" text-anchor="middle" letter-spacing="2">
        100% OFFLINE-FIRST  •  VERIFIED SCRIPTURE  •  @AAFAQ.APP
      </text>
    </svg>
  `);
  
  await sharp(svgOverlay)
    .composite([
      { input: logoBuffer, top: 110, left: Math.round((width - logoSize) / 2) }
    ])
    .png()
    .toFile('public/og-image.png');
    
  console.log('✓ public/og-image.png (1200x630)');
  console.log('All brand assets generated successfully!');
}

generateBrandAssets().catch((err) => {
  console.error('Failed generating brand assets:', err);
  process.exit(1);
});
