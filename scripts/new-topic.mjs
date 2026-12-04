import fs from 'fs';
import path from 'path';
import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

const quranArabicPath = path.join(rootDir, 'src', 'data', 'quran', 'quran-arabic.json');
const topicsIndexPath = path.join(rootDir, 'src', 'data', 'topics', 'index.json');
const topicsDir = path.join(rootDir, 'src', 'data', 'topics');
const categoriesPath = path.join(rootDir, 'src', 'data', 'categories.json');

const quranArabic = JSON.parse(fs.readFileSync(quranArabicPath, 'utf8'));
const categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
const validCategoryIds = categories.map((c) => c.id);

console.log('================================================================');
console.log('       AAFAQ (آفاق) - INTERACTIVE TOPIC GENERATOR CLI            ');
console.log('================================================================\n');

async function main() {
  const args = process.argv.slice(2);
  let slugArg = '';
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--slug' && args[i + 1]) {
      slugArg = args[i + 1];
    }
  }

  const rl = readline.createInterface({ input, output });

  try {
    let slug = slugArg;
    if (!slug) {
      slug = await rl.question('Enter topic slug (e.g. plate-tectonics): ');
      slug = slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
    }

    if (!slug) {
      console.error('❌ Error: Slug is required.');
      process.exit(1);
    }

    const targetFile = path.join(topicsDir, `${slug}.json`);
    if (fs.existsSync(targetFile)) {
      console.error(`❌ Error: Topic file already exists: ${slug}.json`);
      process.exit(1);
    }

    console.log(`\nConfiguring topic: ${slug}`);

    // Topic Type (asked first)
    const TOPIC_TYPES = [
      'science-signs',
      'health-sunnah',
      'history-archaeology',
      'math-time',
      'family-fiqh',
      'akhlaq-real-life',
      'hadith-studies',
      'ilm-learning',
    ];
    console.log('\nTopic Types:');
    TOPIC_TYPES.forEach((tp, idx) => console.log(`  [${idx + 1}] ${tp}`));
    const typeChoice = parseInt((await rl.question('Topic Type (1-8) [default: 1]: ')).trim(), 10);
    const topicType = TOPIC_TYPES[typeChoice - 1] || 'science-signs';

    // Category
    console.log(`\nAvailable categories: ${validCategoryIds.join(', ')}`);
    let category = await rl.question('Category [default: earth-science]: ');
    category = category.trim() || 'earth-science';
    if (!validCategoryIds.includes(category)) {
      console.warn(`Category '${category}' not in default list, defaulting to 'earth-science'`);
      category = 'earth-science';
    }

    // Titles
    const titleEn = (await rl.question('Title in English: ')).trim() || 'TODO_VERIFY: English Title';
    const titleUr = (await rl.question('Title in Urdu: ')).trim() || 'TODO_VERIFY: اردو عنوان';
    const titleAr = (await rl.question('Title in Arabic: ')).trim() || 'TODO_VERIFY: العنوان العربي';

    // Science Status (only for science-signs)
    let scienceStatus;
    if (topicType === 'science-signs') {
      console.log('Science Status: [1] established, [2] accepted-theory, [3] active-research');
      const statusChoice = (await rl.question('Choice (1-3) [default: 1]: ')).trim();
      scienceStatus = statusChoice === '2' ? 'accepted-theory' : statusChoice === '3' ? 'active-research' : 'established';
    }

    // Interpretation Strength
    console.log('Correlation / Interpretation Strength: [1] explicit, [2] indicative, [3] debated');
    const strengthChoice = (await rl.question('Choice (1-3) [default: 2]: ')).trim();
    const interpretationStrength = strengthChoice === '1' ? 'explicit' : strengthChoice === '3' ? 'debated' : 'indicative';

    // Quran Ayat input & validation
    console.log('\nEnter Quran Ayat references (comma separated, e.g. 78:6-7 or 21:31 or 16:15):');
    const ayatInput = (await rl.question('Ayat (surah:ayah) [default: 78:6, 78:7]: ')).trim() || '78:6, 78:7';
    const rawRefs = ayatInput.split(',').map((s) => s.trim()).filter(Boolean);

    const validatedAyat = [];
    for (const ref of rawRefs) {
      const [sStr, aStr] = ref.split(':');
      const s = parseInt(sStr, 10);
      const a = parseInt(aStr, 10);
      const key = `${s}:${a}`;

      if (!quranArabic[key]) {
        console.error(`❌ Validation Failed: Ayah ${key} does not exist in verified Tanzil Quran dataset!`);
        process.exit(1);
      }

      console.log(`✓ Verified Ayah ${key}: ${quranArabic[key].slice(0, 40)}...`);
      validatedAyat.push({
        surah: s,
        ayah: a,
        relevance: {
          en: `Correlation regarding theological and natural design in Surah ${s}:${a}.`,
          ur: `سورۃ ${s} آیت ${a} میں فطری نظام اور حکمتِ الٰہی کی نشاندہی۔`,
        },
      });
    }

    const SECTION_TITLES_BY_TYPE = {
      'health-sunnah': {
        explanation: { en: 'What Research Says & Practical Guidance', ur: 'تحقیق کیا کہتی ہے اور عملی رہنمائی', ar: 'ما تقوله الأبحاث والتوجيه العملي' },
        discovery: { en: 'Cited Studies & Public Health Milestones', ur: 'مستند طبی تحقیقات', ar: 'الدراسات الطبية الموثقة' },
        scholarlyNote: { en: 'Scholarly & Medical Perspective', ur: 'شرعی و طبی نقطۂ نظر', ar: 'المنظور الشرعي والطبي' },
        objections: { en: 'Common Questions & Misconceptions', ur: 'عام سوالات اور غلط فہمیاں', ar: 'أسئلة شائعة ومفاهيم خاطئة' },
        citations: { en: 'Cited Medical & Public Health Sources', ur: 'طبی حوالہ جات', ar: 'المراجع الطبية' },
      },
      'history-archaeology': {
        explanation: { en: 'Historical Context & Archaeological Record', ur: 'تاریخی پس منظر اور آثارِ قدیمہ', ar: 'السياق التاريخي والآثار' },
        discovery: { en: 'Historical Sources & Excavations', ur: 'تاریخی مآخذ اور کھدائیاں', ar: 'المصادر التاريخية والحفريات' },
        scholarlyNote: { en: 'Historians & Classical Exegetes', ur: 'مؤرخین اور مفسرین کی آراء', ar: 'آراء المؤرخين والمفسرين' },
        objections: { en: 'Common Questions & Historical Clarifications', ur: 'عام سوالات اور تاریخی وضاحت', ar: 'أسئلة وتوضيحات تاريخية' },
        citations: { en: 'Historical & Archaeological Sources', ur: 'تاریخی حوالہ جات', ar: 'المصادر التاريخية' },
      },
      'math-time': {
        explanation: { en: 'How It Works (Worked Examples)', ur: 'یہ نظام کیسے کام کرتا ہے (مثالوں کے ساتھ)', ar: 'كيف يعمل (مع أمثلة تطبيقية)' },
        discovery: { en: 'Mathematical & Astronomical References', ur: 'ریاضیاتی اور فلکیاتی حوالہ جات', ar: 'المراجع الرياضية والفلكية' },
        scholarlyNote: { en: 'Classical Scholarly Context (Not a Fatwa)', ur: 'فقہی و علمی پس منظر (فتویٰ نہیں)', ar: 'السياق العلمي (ليس فتوى)' },
        objections: { en: 'Common Questions & Calculation Clarifications', ur: 'عام سوالات اور حسابی وضاحت', ar: 'أسئلة شائعة وتوضيحات حسابية' },
        citations: { en: 'Mathematical & Historical Sources', ur: 'حسابی و تاریخی حوالہ جات', ar: 'المراجع الحسابية والتاريخية' },
      },
      'family-fiqh': {
        explanation: { en: 'What the Texts Say & Practical Adab', ur: 'نصوصِ شرعیہ اور عملی آداب', ar: 'ما ورد في النصوص والآداب العملية' },
        scholarlyNote: { en: 'Recorded Scholarly Positions (By School)', ur: 'مذاہبِ اربعہ اور فقہی آراء', ar: 'الآراء الفقهية المدوّنة' },
        objections: { en: 'Common Misconceptions', ur: 'عام غلط فہمیاں', ar: 'مفاهيم خاطئة شائعة' },
      },
      'akhlaq-real-life': {
        explanation: { en: 'The Prophetic Example & Practical Steps', ur: 'اسوۂ نبوی ﷺ اور عملی اقدامات', ar: 'الهدي النبوي والخطوات العملية' },
        scholarlyNote: { en: 'Scholarly Guidance & Spiritual Wisdom', ur: 'علماء کی رہنمائی اور حکمت', ar: 'توجيه العلماء والحكمة' },
        objections: { en: 'Common Questions & When It Is Hard', ur: 'عام سوالات اور عملی مشکلات', ar: 'أسئلة شائعة وعند الصعوبة' },
      },
      'hadith-studies': {
        explanation: { en: 'What This Hadith & Science of Hadith Is', ur: 'حدیث اور علومِ حدیث کا تعارف', ar: 'شرح الحديث وعلومه' },
        discovery: { en: 'How Grading Works & Worked Examples', ur: 'سند اور صحتِ حدیث کا معیار', ar: 'منهج التصحيح والتخريج' },
        scholarlyNote: { en: 'Muhaddithin Commentary', ur: 'محدثین کرام کی شروحات', ar: 'شروح المحدثين' },
        objections: { en: 'Common Misunderstandings', ur: 'عام غلط فہمیاں', ar: 'مفاهيم خاطئة شائعة' },
      },
      'ilm-learning': {
        explanation: { en: 'Quran, Hadith & Method of Learning', ur: 'قرآن، حدیث اور حصولِ علم کا منہج', ar: 'القرآن والحديث ومنهج التعلم' },
        discovery: { en: 'Scholars on the Method of Learning', ur: 'اسلاف اور علماء کے تعلیمی اصول', ar: 'منهج العلماء في طلب العلم' },
        scholarlyNote: { en: 'Scholarly Guidance on Adab & Study', ur: 'آدابِ علم پر علمی رہنمائی', ar: 'التوجيه العلمي في آداب التعلم' },
        objections: { en: 'Common Questions & Practical Study Plan', ur: 'عام سوالات اور عملی تعلیمی منصوبہ', ar: 'أسئلة شائعة وخطة عملية' },
      },
    };

    // Assemble valid topic structure (scaffolded as draft: true with TODO_VERIFY)
    const newTopic = {
      id: slug,
      slug: slug,
      topicType,
      category,
      ...(scienceStatus ? { scienceStatus } : {}),
      interpretationStrength,
      ...(SECTION_TITLES_BY_TYPE[topicType] ? { sectionTitles: SECTION_TITLES_BY_TYPE[topicType] } : {}),
      ...(topicType === 'health-sunnah' ? { medicalDisclaimer: true } : {}),
      draft: true,
      title: {
        en: titleEn,
        ur: titleUr,
        ar: titleAr,
      },
      summary: {
        en: `TODO_VERIFY: 2-3 plain sentences summarizing ${titleEn.toLowerCase()}.`,
        ur: `TODO_VERIFY: ${titleUr} کا 2 سے 3 سادہ جملوں میں خلاصہ۔`,
      },
      scienceExplanation: {
        en: `TODO_VERIFY: Write ${topicType} explanation without over-claiming ("proves").`,
        ur: `TODO_VERIFY: ${titleUr} کی مستند اور سادہ اردو وضاحت۔`,
      },
      discovery: [],
      ayat: validatedAyat,
      hadith: [
        {
          collection: 'Sahih Bukhari',
          bookNumber: 59,
          hadithNumber: 3199,
          grade: 'Sahih',
          relevance: {
            en: 'Prophetic tradition reflecting on divine creation and cosmic balance.',
            ur: 'تخلیقِ ارض و سماوات اور میزانِ الٰہی پر بصیرت افروز نبوی ارشاد۔',
          },
        },
      ],
      tafsirSnippets: [
        {
          surah: validatedAyat[0].surah,
          ayah: validatedAyat[0].ayah,
          scholar: 'Ibn Kathir',
          text: {
            en: 'Classical exegetes noted the stabilizing role of geological anchors in terrestrial habitability.',
            ur: 'ائمہ تفسیر نے زمین کے توازن اور قیام میں پہاڑوں کے لنگر انداز کردار کی وضاحت فرمائی۔',
          },
          sourceTitle: 'Tafsir al-Qur\'an al-\'Azim',
        },
      ],
      objections: [
        {
          question: {
            en: 'Do mountains eliminate all seismic activity or tectonic movement?',
            ur: 'کیا پہاڑ تمام زلزلے یا زمین کی حرکت کو مکمل طور پر روک دیتے ہیں؟',
          },
          response: {
            en: 'No, mountains result from tectonic convergence; their deep crustal roots provide isostatic balance (equilibrium) to the continental crust rather than preventing localized faulting.',
            ur: 'نہیں، پہاڑ ٹیکٹونک تصادم کے نتیجے میں وجود میں آتے ہیں اور ان کی گہری جڑیں براعظمی پرت کو توازن (Isostatic Equilibrium) مہیا کرتی ہیں۔',
          },
        },
      ],
      quiz: [
        {
          id: `${slug}-q1`,
          question: {
            en: `What is the primary scientific mechanism associated with ${titleEn.toLowerCase()}?`,
            ur: `${titleUr} سے وابستہ بنیادی سائنسی اصول کیا ہے؟`,
          },
          options: [
            { en: 'Isostatic equilibrium and crustal stabilization', ur: 'زمین کے قشر کا توازن اور استحکام' },
            { en: 'Atmospheric pressure variations', ur: 'فضائی دباؤ کی تبدیلیاں' },
            { en: 'Oceanic tides caused solely by lunar gravity', ur: 'صرف چاند کی کشش سے بننے والے مدوجزر' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Deep lithospheric roots provide gravitational and buoyant equilibrium to mountain ranges.',
            ur: 'پہاڑوں کی گہری جڑیں براعظمی کرسٹ کو کششِ ثقل اور اچھال کا توازن مہیا کرتی ہیں۔',
          },
        },
        {
          id: `${slug}-q2`,
          question: {
            en: 'How does classical Quranic tafsir approach descriptive cosmological verses?',
            ur: 'کلاسیکی قرآنی تفسیر میں کائناتی و آفاقی آیات کو کس انداز میں سمجھا جاتا ہے؟',
          },
          options: [
            { en: 'As divine signs (ayat) evoking contemplation and gratitude', ur: 'غور و فکر اور شکر گزاری کی دعوت دینے والی الٰہی نشانیاں' },
            { en: 'As dense algebraic calculation formulas', ur: 'پیچیدہ الجبرا کے حسابی فارمولے' },
            { en: 'As mythological metaphors without physical reality', ur: 'حقیقت سے دور علامتی قصے' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'The Quran directs humanity to observe real empirical wonders as indications of the Creator.',
            ur: 'قرآن کریم انسان کو حقیقت پر مبنی مظاہرِ قدرت میں غور کرنے اور خالق کی پہچان کا درس دیتا ہے۔',
          },
        },
        {
          id: `${slug}-q3`,
          question: {
            en: 'Why is distinction between explicit and indicative correlations important in research?',
            ur: 'تحقیق میں قطعی اور اشارتاً تعبیر کے درمیان فرق کیوں ناگزیر ہے؟',
          },
          options: [
            { en: 'To maintain academic integrity and prevent overclaiming', ur: 'علمی دیانت داری برقرار رکھنے اور بلا جواز دعووں سے بچنے کے لیے' },
            { en: 'To disregard scientific discoveries entirely', ur: 'سائنسی دریافتوں کو مکمل طور پر نظر انداز کرنے کے لیے' },
            { en: 'It is merely a stylistic preference without methodological impact', ur: 'اس کا کوئی سنجیدہ منہجی اثر نہیں' },
          ],
          correctIndex: 0,
          explanation: {
            en: 'Distinguishing linguistic possibilities preserves the sanctity of scripture and respects scientific rigor.',
            ur: 'تعبیرات کے درجات کا خیال رکھنے سے قرآن کی حرمت اور سائنسی تحقیق کا وقار دونوں قائم رہتے ہیں۔',
          },
        },
      ],
      scholarlyNote: {
        en: 'Contemporary scholars emphasize that poetic and descriptive Quranic phrases should be understood in their linguistic nuance rather than forced into scientific concordism.',
        ur: 'معاصر اہلِ علم اس بات پر زور دیتے ہیں کہ قرآنی تعبیرات کو زبان و لغت کے قرائن کے ساتھ سمجھا جائے اور بلا تکلف سائنسی مطابقت پیدا نہ کی جائے۔',
      },
      tags: [category, 'geology', 'quran-and-science'],
      relatedTopicIds: ['mountains-as-stabilizers'],
    };

    // Save topic file
    fs.writeFileSync(targetFile, JSON.stringify(newTopic, null, 2) + '\n', 'utf8');
    console.log(`\n✓ Topic JSON created: src/data/topics/${slug}.json`);

    // Update index.json
    const topicsIndex = JSON.parse(fs.readFileSync(topicsIndexPath, 'utf8'));
    if (!topicsIndex.includes(slug)) {
      topicsIndex.push(slug);
      fs.writeFileSync(topicsIndexPath, JSON.stringify(topicsIndex, null, 2) + '\n', 'utf8');
      console.log(`✓ Updated src/data/topics/index.json (Total topics: ${topicsIndex.length})`);
    }

    console.log('\nRunning validation suite...\n');
    rl.close();

    // Import and execute verification directly
    const { execSync } = await import('child_process');
    execSync('node scripts/verify-quran.mjs', { stdio: 'inherit' });

    console.log(`\n🎉 Successfully created and validated new topic: ${slug}`);
  } catch (err) {
    console.error('Error creating topic:', err);
    rl.close();
    process.exit(1);
  }
}

main();
