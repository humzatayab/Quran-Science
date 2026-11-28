import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');
const outputPath = path.join(rootDir, 'public', 'og-image.png');

const svgCard = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Background Gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#143D33" />
      <stop offset="50%" stop-color="#1F5C4D" />
      <stop offset="100%" stop-color="#122E26" />
    </linearGradient>

    <!-- Gold Accent Gradient -->
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#E5C778" />
      <stop offset="50%" stop-color="#B8964B" />
      <stop offset="100%" stop-color="#9A7832" />
    </linearGradient>

    <!-- Subtle Glow Filter -->
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="6" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Background Base -->
  <rect width="1200" height="630" fill="url(#bgGrad)" />

  <!-- Outer Elegant Frame -->
  <rect x="30" y="30" width="1140" height="570" rx="24" fill="none" stroke="#B8964B" stroke-width="2" stroke-opacity="0.35" />
  <rect x="42" y="42" width="1116" height="546" rx="16" fill="none" stroke="#E5C778" stroke-width="1" stroke-opacity="0.15" />

  <!-- Corner Geometric Motifs -->
  <path d="M 60 90 L 90 60" stroke="#B8964B" stroke-width="2" stroke-opacity="0.6" />
  <circle cx="75" cy="75" r="3" fill="#E5C778" />

  <path d="M 1140 90 L 1110 60" stroke="#B8964B" stroke-width="2" stroke-opacity="0.6" />
  <circle cx="1125" cy="75" r="3" fill="#E5C778" />

  <path d="M 60 540 L 90 570" stroke="#B8964B" stroke-width="2" stroke-opacity="0.6" />
  <circle cx="75" cy="555" r="3" fill="#E5C778" />

  <path d="M 1140 540 L 1110 570" stroke="#B8964B" stroke-width="2" stroke-opacity="0.6" />
  <circle cx="1125" cy="555" r="3" fill="#E5C778" />

  <!-- Center Logo Emblem: Horizon Arc & 8-point Guiding Star -->
  <g transform="translate(600, 190)">
    <!-- Horizon curved arcs -->
    <path d="M -160 50 Q 0 -15 160 50" fill="none" stroke="url(#goldGrad)" stroke-width="4.5" stroke-linecap="round" />
    <path d="M -110 68 Q 0 18 110 68" fill="none" stroke="#B8964B" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.5" />

    <!-- Radiant Rays -->
    <line x1="0" y1="-85" x2="0" y2="-120" stroke="#E5C778" stroke-width="2" stroke-opacity="0.4" stroke-dasharray="2 4" />
    <line x1="-70" y1="-50" x2="-100" y2="-75" stroke="#E5C778" stroke-width="2" stroke-opacity="0.3" stroke-dasharray="2 4" />
    <line x1="70" y1="-50" x2="100" y2="-75" stroke="#E5C778" stroke-width="2" stroke-opacity="0.3" stroke-dasharray="2 4" />

    <!-- 8-Point Guiding Star -->
    <g transform="translate(0, -60)" filter="url(#glow)">
      <!-- Cardinal Diamond -->
      <polygon points="0,-48 12,-12 48,0 12,12 0,48 -12,12 -48,0 -12,-12" fill="url(#goldGrad)" />
      <!-- Diagonal Diamond -->
      <polygon points="0,-32 8,-8 32,0 8,8 0,32 -8,8 -32,0 -8,-8" fill="#FFF2CE" transform="rotate(45)" opacity="0.9" />
      <!-- Center Star Core -->
      <circle cx="0" cy="0" r="5" fill="#FFFFFF" />
    </g>
  </g>

  <!-- Typography Block -->
  <!-- Brand Main Title: Aafaq (آفاق) -->
  <text x="600" y="340" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="76" font-weight="900" fill="#FFFFFF" letter-spacing="2">
    AAFAQ <tspan fill="#E5C778" font-family="'Noto Sans Arabic', 'Amiri', serif" font-weight="bold">آفاق</tspan>
  </text>

  <!-- Primary Tagline -->
  <text x="600" y="405" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="600" fill="#E2E8F0" letter-spacing="0.5">
    Quran and Science at a glance
  </text>

  <!-- Urdu Secondary Tagline -->
  <text x="600" y="455" text-anchor="middle" font-family="'Noto Sans Arabic', system-ui, sans-serif" font-size="28" font-weight="500" fill="#E5C778" direction="rtl">
    قرآن اور جدید سائنس ایک نظر میں — مستند و تصدیق شدہ علمی مرجع
  </text>

  <!-- Decorative Separator Line -->
  <line x1="450" y1="485" x2="750" y2="485" stroke="#B8964B" stroke-width="1.5" stroke-opacity="0.4" />

  <!-- Badges / Value Pillars -->
  <g transform="translate(600, 535)">
    <!-- Left Pill: 100% Offline-First -->
    <g transform="translate(-320, 0)">
      <rect x="-105" y="-18" width="210" height="36" rx="18" fill="#143D33" stroke="#B8964B" stroke-width="1" stroke-opacity="0.4" />
      <text x="0" y="6" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#FFFFFF" letter-spacing="0.5">
        ⚡ 100% OFFLINE-FIRST
      </text>
    </g>

    <!-- Center Pill: Tanzil.net Verified -->
    <g transform="translate(0, 0)">
      <rect x="-140" y="-18" width="280" height="36" rx="18" fill="#143D33" stroke="#B8964B" stroke-width="1" stroke-opacity="0.4" />
      <text x="0" y="6" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#E5C778" letter-spacing="0.5">
        ✦ TANZIL UTHMANI SCRIPT
      </text>
    </g>

    <!-- Right Pill: Authentic Hadith -->
    <g transform="translate(320, 0)">
      <rect x="-115" y="-18" width="230" height="36" rx="18" fill="#143D33" stroke="#B8964B" stroke-width="1" stroke-opacity="0.4" />
      <text x="0" y="6" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#FFFFFF" letter-spacing="0.5">
        ✓ SAHIH / HASAN HADITH
      </text>
    </g>
  </g>
</svg>
`;

async function generateOgImage() {
  console.log('Generating high-resolution 1200x630 OG image for Aafaq...');
  const svgBuffer = Buffer.from(svgCard);

  await sharp(svgBuffer)
    .resize(1200, 630)
    .png({ quality: 95, compressionLevel: 9 })
    .toFile(outputPath);

  const stats = fs.statSync(outputPath);
  console.log(`✓ public/og-image.png successfully created (${Math.round(stats.size / 1024)} KB)`);
}

generateOgImage().catch((err) => {
  console.error('Failed to generate OG image:', err);
  process.exit(1);
});
