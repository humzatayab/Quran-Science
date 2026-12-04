import fs from 'fs';
import path from 'path';
import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');
const guidesDir = path.join(rootDir, 'src', 'data', 'guides');
const indexPath = path.join(guidesDir, 'index.json');

const GUIDE_TYPES = [
  'salah', 'janazah', 'nikah', 'purification', 'fasting', 'hajj-umrah', 'zakat', 'family-life', 'other',
];

async function main() {
  const rl = readline.createInterface({ input, output });
  try {
    console.log('Guide Types:', GUIDE_TYPES.map((t, i) => `[${i + 1}] ${t}`).join(', '));
    const tIdx = parseInt((await rl.question('Type (1-9) [default: 1]: ')).trim(), 10);
    const type = GUIDE_TYPES[tIdx - 1] || 'salah';
    const titleEn = (await rl.question('English Title: ')).trim() || 'TODO_VERIFY: Guide Title';
    const slug = titleEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `guide-${Date.now()}`;
    const targetFile = path.join(guidesDir, `${slug}.json`);
    if (fs.existsSync(targetFile)) {
      console.error(`Guide already exists: ${slug}.json`);
      process.exit(1);
    }

    const guide = {
      id: slug,
      slug,
      type,
      title: { en: titleEn, ur: 'TODO_VERIFY: اردو عنوان', ar: 'TODO_VERIFY: العنوان' },
      summary: { en: 'TODO_VERIFY: One-line summary.', ur: 'TODO_VERIFY: مختصر خلاصہ۔' },
      estimatedMinutes: 5,
      prerequisites: [],
      notes: { notAFatwa: true, learnFromTeacher: true },
      steps: [
        {
          id: `${slug}-step-1`,
          order: 1,
          title: { en: 'TODO_VERIFY: Step 1', ur: 'TODO_VERIFY: پہلا مرحلہ' },
          instruction: { en: 'TODO_VERIFY: Plain 1-4 sentence instruction.', ur: 'TODO_VERIFY: سادہ ہدایت۔' },
          status: 'sunnah',
          sourceNeeded: true,
          references: [],
        },
      ],
      commonMistakes: [],
      faq: [],
      recap: [],
      relatedGuideSlugs: [],
      reviewStatus: 'ai-drafted',
      allowPublicPreview: false,
      status: 'draft',
      todoVerify: ['Verify hadith references and scholar review before publishing'],
    };

    fs.mkdirSync(guidesDir, { recursive: true });
    fs.writeFileSync(targetFile, JSON.stringify(guide, null, 2), 'utf8');

    const index = fs.existsSync(indexPath) ? JSON.parse(fs.readFileSync(indexPath, 'utf8')) : [];
    index.push({
      id: slug,
      slug,
      type,
      title: guide.title,
      summary: guide.summary,
      estimatedMinutes: guide.estimatedMinutes,
      stepCount: guide.steps.length,
      stepTitlesEn: guide.steps.map((s) => s.title.en),
      stepTitlesUr: guide.steps.map((s) => s.title.ur),
      reviewStatus: guide.reviewStatus,
      allowPublicPreview: guide.allowPublicPreview,
      status: guide.status,
    });
    fs.writeFileSync(indexPath, JSON.stringify(index, null, 2), 'utf8');
    console.log(`✅ Created ${slug}.json and updated index.json (draft / ai-drafted).`);
  } finally {
    rl.close();
  }
}

main();
