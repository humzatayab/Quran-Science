import fs from 'fs';
import path from 'path';

const outDir = path.resolve('src/data/annotations');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// 1. Sajdah (15 verified ayat from Tanzil consensus)
const sajdahEntries = [
  { surah: 7, ayah: 206, title: { en: "Sajdah in Al-A'raf", ur: "سجدہ تلاوت - الاعراف", ar: "سجدة الأعراف" } },
  { surah: 13, ayah: 15, title: { en: "Sajdah in Ar-Ra'd", ur: "سجدہ تلاوت - الرعد", ar: "سجدة الرعد" } },
  { surah: 16, ayah: 50, title: { en: "Sajdah in An-Nahl", ur: "سجدہ تلاوت - النحل", ar: "سجدة النحل" } },
  { surah: 17, ayah: 109, title: { en: "Sajdah in Al-Isra", ur: "سجدہ تلاوت - الاسراء", ar: "سجدة الإسراء" } },
  { surah: 19, ayah: 58, title: { en: "Sajdah in Maryam", ur: "سجدہ تلاوت - مریم", ar: "سجدة مريم" } },
  { surah: 22, ayah: 18, title: { en: "First Sajdah in Al-Hajj", ur: "پہلا سجدہ - الحج", ar: "سجدة الحج الأولى" } },
  { surah: 22, ayah: 77, title: { en: "Second Sajdah in Al-Hajj", ur: "دوسرا سجدہ - الحج", ar: "سجدة الحج الثانية" } },
  { surah: 25, ayah: 60, title: { en: "Sajdah in Al-Furqan", ur: "سجدہ تلاوت - الفرقان", ar: "سجدة الفرقان" } },
  { surah: 27, ayah: 26, title: { en: "Sajdah in An-Naml", ur: "سجدہ تلاوت - النمل", ar: "سجدة النمل" } },
  { surah: 32, ayah: 15, title: { en: "Sajdah in As-Sajdah", ur: "سجدہ تلاوت - السجدہ", ar: "سجدة السجدة" } },
  { surah: 38, ayah: 24, title: { en: "Sajdah in Sad", ur: "سجدہ تلاوت - ص", ar: "سجدة ص" } },
  { surah: 41, ayah: 38, title: { en: "Sajdah in Fussilat", ur: "سجدہ تلاوت - فصلت", ar: "سجدة فصلت" } },
  { surah: 53, ayah: 62, title: { en: "Sajdah in An-Najm", ur: "سجدہ تلاوت - النجم", ar: "سجدة النجم" } },
  { surah: 84, ayah: 21, title: { en: "Sajdah in Al-Inshiqaq", ur: "سجدہ تلاوت - الانشقاق", ar: "سجدة الانشقاق" } },
  { surah: 96, ayah: 19, title: { en: "Sajdah in Al-Alaq", ur: "سجدہ تلاوت - العلق", ar: "سجدة العلق" } },
].map((s, idx) => ({
  id: `sajdah-${s.surah}-${s.ayah}`,
  type: 'sajdah',
  surah: s.surah,
  ayahStart: s.ayah,
  ayahEnd: s.ayah,
  title: s.title,
  summary: {
    en: 'Obligatory or recommended prostration of recitation (Sajdah at-Tilawah) upon reciting or hearing this verse.',
    ur: 'اس آیت کی تلاوت کرنے یا سننے پر سجدۂ تلاوت مشروع ہے۔'
  },
  sourceTitle: 'Consensus of Quranic Mushafs (Tanzil Metadata)',
  sourceNote: 'Verified 15 Sajdah Tilawat points across classical Islamic scholarship.',
  verified: true
}));

// 2. Makki / Madani (Derived from verified Tanzil surahs.json)
const surahsData = JSON.parse(fs.readFileSync('src/data/quran/surahs.json', 'utf8'));
const makkiMadaniEntries = surahsData.map((s) => ({
  id: `revelation-${s.number}`,
  type: 'makki-madani',
  surah: s.number,
  ayahStart: 1,
  ayahEnd: s.totalAyat,
  title: {
    en: `${s.revelationType} Revelation`,
    ur: s.revelationType === 'Meccan' ? 'مکی سورۃ' : 'مدنی سورۃ',
    ar: s.revelationType === 'Meccan' ? 'سورة مكية' : 'سورة مدنية'
  },
  summary: {
    en: `Revealed in the ${s.revelationType} period prior to or following the Hijrah to Madinah.`,
    ur: `${s.revelationType === 'Meccan' ? 'ہجرت مدینہ سے قبل مکہ مکرمہ' : 'ہجرت مدینہ کے بعد مدینہ منورہ'} میں نازل ہوئی۔`
  },
  sourceTitle: 'Tanzil Quran Metadata Project',
  sourceNote: 'Surah chronology and classification verified against established Quranic sciences.',
  verified: true
}));

// 3. Prophets
const prophetEntries = [
  {
    id: 'prophet-adam',
    type: 'prophet',
    surah: 2,
    ayahStart: 30,
    ayahEnd: 39,
    title: { en: 'Adam (آدم)', ur: 'حضرت آدم علیہ السلام', ar: 'آدم عليه السلام' },
    summary: {
      en: 'Creation of Adam, the honor bestowed by Allah, the prostration of angels, and descent to Earth.',
      ur: 'حضرت آدم علیہ السلام کی تخلیق، فرشتوں کا سجدہ اور خلافت ارض کا تذکرہ۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Baqarah 2:30-39',
    verified: true
  },
  {
    id: 'prophet-nuh',
    type: 'prophet',
    surah: 71,
    ayahStart: 1,
    ayahEnd: 28,
    title: { en: 'Nuh (Noah / نوح)', ur: 'حضرت نوح علیہ السلام', ar: 'نوح عليه السلام' },
    summary: {
      en: 'Dawah of Prophet Nuh, steadfast patience through 950 years, and invocation to Allah.',
      ur: 'حضرت نوح علیہ السلام کی طویل دعوت اور قوم کے لیے استغفار۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Nuh 71:1-28',
    verified: true
  },
  {
    id: 'prophet-ibrahim',
    type: 'prophet',
    surah: 14,
    ayahStart: 35,
    ayahEnd: 41,
    title: { en: 'Ibrahim (Abraham / إبراهيم)', ur: 'حضرت ابراہیم علیہ السلام', ar: 'إبراهيم عليه السلام' },
    summary: {
      en: 'Prophet Ibrahim establishes his family in the uncultivated valley of Makkah and prays for safety and prayer.',
      ur: 'حضرت ابراہیم علیہ السلام کی وادی مکہ میں دعا اور نماز کی اقامت۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Ibrahim 14:35-41',
    verified: true
  },
  {
    id: 'prophet-yusuf',
    type: 'prophet',
    surah: 12,
    ayahStart: 4,
    ayahEnd: 101,
    title: { en: 'Yusuf (Joseph / يوسف)', ur: 'حضرت یوسف علیہ السلام', ar: 'يوسف عليه السلام' },
    summary: {
      en: 'The complete narrative of Prophet Yusuf: trials, steadfast patience, dream interpretation, and triumph.',
      ur: 'حضرت یوسف علیہ السلام کا مکمل اور احسن القصص قرآنی بیان۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Yusuf 12:4-101',
    verified: true
  },
  {
    id: 'prophet-musa',
    type: 'prophet',
    surah: 28,
    ayahStart: 3,
    ayahEnd: 44,
    title: { en: 'Musa (Moses / موسى)', ur: 'حضرت موسیٰ علیہ السلام', ar: 'موسى عليه السلام' },
    summary: {
      en: 'Birth of Musa, upbringing in Pharaoh palace, migration to Madyan, calling at Mount Tur, and confrontation with Pharaoh.',
      ur: 'حضرت موسیٰ علیہ السلام کی پیدائش، پرورش، ہجرتِ مدین اور دعوتِ حق۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Qasas 28:3-44',
    verified: true
  },
  {
    id: 'prophet-isa',
    type: 'prophet',
    surah: 19,
    ayahStart: 16,
    ayahEnd: 36,
    title: { en: 'Isa (Jesus / عيسى)', ur: 'حضرت عیسیٰ علیہ السلام', ar: 'عيسى عليه السلام' },
    summary: {
      en: 'The miraculous birth of Isa to Maryam and his speaking from the cradle in defense of his mother.',
      ur: 'حضرت عیسیٰ علیہ السلام کی معجزانہ پیدائش اور گہوارے میں تکلم۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Maryam 19:16-36',
    verified: true
  },
  {
    id: 'prophet-muhammad',
    type: 'prophet',
    surah: 33,
    ayahStart: 40,
    ayahEnd: 48,
    title: { en: 'Muhammad (محمد ﷺ)', ur: 'سیدنا محمد مصطفیٰ ﷺ', ar: 'محمد ﷺ' },
    summary: {
      en: 'The Seal of the Prophets (Khatam an-Nabiyyin) sent as a witness, bearer of glad tidings, warner, and illuminating lamp.',
      ur: 'خاتم النبیین اور سراجاً منیراً بنا کر بھیجے جانے کی بشارت۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Ahzab 33:40-48',
    verified: true
  },
  {
    id: 'prophet-dawud-sulayman',
    type: 'prophet',
    surah: 21,
    ayahStart: 78,
    ayahEnd: 82,
    title: { en: 'Dawud & Sulayman (داود وسليمان)', ur: 'حضرت داؤد و سلیمان علیہما السلام', ar: 'داود وسليمان عليهما السلام' },
    summary: {
      en: 'Wisdom in judgment, subjugation of the mountains and birds to Dawud, and wind and jinn to Sulayman.',
      ur: 'حضرت داؤد اور حضرت سلیمان علیہما السلام کی حکمت، عدل اور خصوصی معجزات۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Anbiya 21:78-82',
    verified: true
  },
  {
    id: 'prophet-yunus',
    type: 'prophet',
    surah: 21,
    ayahStart: 87,
    ayahEnd: 88,
    title: { en: 'Yunus (Jonah / يونس)', ur: 'حضرت یونس علیہ السلام', ar: 'يونس عليه السلام' },
    summary: {
      en: 'Prophet Yunus inside the whale darkness and his sincere repentance that saved him and believers.',
      ur: 'حضرت یونس علیہ السلام کی مچھلی کے پیٹ میں دعا اور نجات۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Anbiya 21:87-88',
    verified: true
  }
];

// 4. Events
const eventEntries = [
  {
    id: 'event-badr',
    type: 'event',
    surah: 8,
    ayahStart: 1,
    ayahEnd: 19,
    title: { en: 'Battle of Badr (غزوہ بدر)', ur: 'غزوہ بدر الکبریٰ', ar: 'غزوة بدر الكبرى' },
    summary: {
      en: 'The decisive Day of Criterion (Yawm al-Furqan) where angels descended to aid the believers in Ramadhan 2 AH.',
      ur: 'یوم الفرقان جس میں مسلمانوں کو پہلی عظیم ترین فتح نصیب ہوئی اور فرشتوں سے نصرت کی گئی۔'
    },
    sourceTitle: 'Ar-Raheeq Al-Makhtum & Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Anfal 8:1-19, historical documentation 2 AH.',
    verified: true
  },
  {
    id: 'event-uhud',
    type: 'event',
    surah: 3,
    ayahStart: 121,
    ayahEnd: 128,
    title: { en: 'Battle of Uhud (غزوہ احد)', ur: 'غزوہ احد', ar: 'غزوة أحد' },
    summary: {
      en: 'The strategic encounter at Mount Uhud, lessons in obedience to the Prophet, and divine reassurance for grief.',
      ur: 'غزوہ احد کے احوال اور رسول اللہ ﷺ کی اطاعت کے عظیم اسباق۔'
    },
    sourceTitle: 'Zad al-Maad & Tafsir Ibn Kathir',
    sourceNote: 'Surah Ali Imran 3:121-128, 3 AH.',
    verified: true
  },
  {
    id: 'event-khandaq',
    type: 'event',
    surah: 33,
    ayahStart: 9,
    ayahEnd: 27,
    title: { en: 'Battle of the Trench / Ahzab (غزوہ خندق)', ur: 'غزوہ خندق و احزاب', ar: 'غزوة الخندق والأحزاب' },
    summary: {
      en: 'The siege of Madinah by confederate clans in 5 AH, the ferocious cold wind sent by Allah, and divine victory.',
      ur: 'قریش اور قبائل کا مدینہ پر محاصرہ اور تیز آندھی کے ذریعے اللہ کی نصرت۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir & Al-Bidayah wan-Nihayah',
    sourceNote: 'Surah Al-Ahzab 33:9-27, 5 AH.',
    verified: true
  },
  {
    id: 'event-hudaybiyah',
    type: 'event',
    surah: 48,
    ayahStart: 1,
    ayahEnd: 18,
    title: { en: 'Treaty of Hudaybiyah (صلح حدیبیہ)', ur: 'صلح حدیبیہ اور بیعت رضوان', ar: 'صلح الحديبية وبيعة الرضوان' },
    summary: {
      en: 'The manifest victory (Fath Mubin), pledge of Ridwan beneath the tree, and peace pact paving the way to universal peace.',
      ur: 'فتح مبین، درخت کے نیچے بیعتِ رضوان اور دور رس امن معاہدہ۔'
    },
    sourceTitle: 'Sahih al-Bukhari 2731 & Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Fath 48:1-18, 6 AH.',
    verified: true
  },
  {
    id: 'event-tabuk',
    type: 'event',
    surah: 9,
    ayahStart: 38,
    ayahEnd: 42,
    title: { en: 'Expedition of Tabuk (غزوہ تبوک)', ur: 'غزوہ تبوک (جیش العسرۃ)', ar: 'غزوة تبوك' },
    summary: {
      en: 'The arduous campaign during scorching summer heat testing devotion and exposing hypocrites in 9 AH.',
      ur: 'شدید گرمی میں لشکرِ عسرت کی مہم اور سچے اہل ایمان کا امتحان۔'
    },
    sourceTitle: 'Sahih al-Bukhari 4418 & Tafsir Ibn Kathir',
    sourceNote: 'Surah At-Tawbah 9:38-42, 9 AH.',
    verified: true
  },
  {
    id: 'event-isra-miraj',
    type: 'event',
    surah: 17,
    ayahStart: 1,
    ayahEnd: 1,
    title: { en: 'Night Journey & Ascension (اسراء و معراج)', ur: 'واقعہ اسراء و معراج', ar: 'حادثة الإسراء والمعراج' },
    summary: {
      en: 'The miraculous night journey from Masjid al-Haram to Masjid al-Aqsa and ascension through heavens.',
      ur: 'مسجد حرام سے مسجد اقصی تک رات کا سفر اور آسمانوں کی طرف معراج۔'
    },
    sourceTitle: 'Sahih Muslim 162 & Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Isra 17:1.',
    verified: true
  },
  {
    id: 'event-elephant',
    type: 'event',
    surah: 105,
    ayahStart: 1,
    ayahEnd: 5,
    title: { en: 'Year of the Elephant (واقعہ فیل)', ur: 'واقعہ اصحاب الفیل', ar: 'أصحاب الفيل' },
    summary: {
      en: 'The destruction of Abraha army and war elephants marching to destroy the Kabah by flocks of birds.',
      ur: 'خانہ کعبہ کو گرانے آنے والے ابرہہ کے ہاتھیوں والے لشکر پر ابابیلوں کا عذاب۔'
    },
    sourceTitle: 'Sirat Ibn Hisham & Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Fil 105:1-5, circa 570 CE.',
    verified: true
  }
];

// 5. Duas
const duaEntries = [
  {
    id: 'dua-dunya-akhirah',
    type: 'dua',
    surah: 2,
    ayahStart: 201,
    ayahEnd: 201,
    title: { en: 'Dua for Good in This Life and Hereafter', ur: 'دنیا و آخرت کی بھلائی کی دعا', ar: 'دعاء ربنا آتنا في الدنيا حسنة' },
    summary: {
      en: '"Our Lord, give us in this world good and in the Hereafter good and protect us from the punishment of the Fire."',
      ur: 'اے ہمارے رب! ہمیں دنیا میں بھی بھلائی دے اور آخرت میں بھی بھلائی عطا فرما اور ہمیں آگ کے عذاب سے بچا۔'
    },
    sourceTitle: 'Sahih al-Bukhari 6389',
    sourceNote: 'Most frequently recited supplication of the Prophet ﷺ.',
    verified: true
  },
  {
    id: 'dua-patience-steadfastness',
    type: 'dua',
    surah: 2,
    ayahStart: 250,
    ayahEnd: 250,
    title: { en: 'Dua for Patience and Steadfastness', ur: 'صبر اور ثابت قدمی کی دعا', ar: 'دعاء الصبر والثبات' },
    summary: {
      en: '"Our Lord, pour upon us patience and plant firmly our feet and give us victory over the disbelieving people."',
      ur: 'اے ہمارے پروردگار! ہم پر صبر انڈیل دے، ہمارے قدم جمائے رکھ اور کافر قوم کے مقابلے میں ہماری مدد فرما۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Supplication of Talut and his devout soldiers facing Jalut.',
    verified: true
  },
  {
    id: 'dua-forgiveness-burden',
    type: 'dua',
    surah: 2,
    ayahStart: 286,
    ayahEnd: 286,
    title: { en: 'Supplication of Surah Al-Baqarah Conclusion', ur: 'سورۃ البقرہ کی اختتامی دعائیں', ar: 'دعاء خواتيم سورة البقرة' },
    summary: {
      en: '"Our Lord, do not impose blame upon us if we have forgotten or erred. Our Lord, and lay not upon us a burden like that which You laid upon those before us."',
      ur: 'اے ہمارے رب! اگر ہم سے بھول چوک ہو جائے تو ہماری پکڑ نہ فرما اور ہم پر وہ بوجھ نہ ڈال جو ہم سے پہلے لوگوں پر ڈالا تھا۔'
    },
    sourceTitle: 'Sahih Muslim 125',
    sourceNote: 'Allah responds "I have done so" to this Quranic prayer.',
    verified: true
  },
  {
    id: 'dua-steadfast-heart',
    type: 'dua',
    surah: 3,
    ayahStart: 8,
    ayahEnd: 8,
    title: { en: 'Dua for Heart Steadfastness upon Guidance', ur: 'دل کے ثبات اور ہدایت کی دعا', ar: 'دعاء الثبات على الهداية' },
    summary: {
      en: '"Our Lord, let not our hearts deviate after You have guided us and grant us from Yourself mercy. Indeed, You are the Bestower."',
      ur: 'اے ہمارے رب! ہدایت دینے کے بعد ہمارے دلوں کو ٹیڑھا نہ کر اور ہمیں اپنے پاس سے رحمت عطا فرما۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Supplication of those firmly grounded in knowledge.',
    verified: true
  },
  {
    id: 'dua-parents',
    type: 'dua',
    surah: 17,
    ayahStart: 24,
    ayahEnd: 24,
    title: { en: 'Dua for Parents (والدین کے لیے دعا)', ur: 'والدین کے لیے دعا', ar: 'دعاء الوالدين' },
    summary: {
      en: '"My Lord, have mercy upon them as they brought me up when I was small."',
      ur: 'اے میرے رب! ان دونوں پر رحم فرما جیسا کہ انہوں نے بچپن میں مجھے پالا۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Isra 17:24.',
    verified: true
  },
  {
    id: 'dua-knowledge',
    type: 'dua',
    surah: 20,
    ayahStart: 114,
    ayahEnd: 114,
    title: { en: 'Dua for Increase in Knowledge (علم میں اضافے کی دعا)', ur: 'علم میں اضافے کی دعا', ar: 'دعاء طلب زيادة العلم' },
    summary: {
      en: '"My Lord, increase me in knowledge."',
      ur: 'اے میرے رب! میرے علم میں اضافہ فرما۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'The only worldly increase Allah commanded the Prophet ﷺ to ask for.',
    verified: true
  },
  {
    id: 'dua-yunus-distress',
    type: 'dua',
    surah: 21,
    ayahStart: 87,
    ayahEnd: 87,
    title: { en: 'Dua of Prophet Yunus (Dua-e-Karb)', ur: 'حضرت یونس علیہ السلام کی دعا (دعائے کرب)', ar: 'دعاء ذي النون' },
    summary: {
      en: '"There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers."',
      ur: 'تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی ظالموں میں سے تھا۔'
    },
    sourceTitle: 'Jami at-Tirmidhi 3505 (Sahih)',
    sourceNote: 'No Muslim supplicates with this in any distress except Allah answers him.',
    verified: true
  },
  {
    id: 'dua-family-coolness',
    type: 'dua',
    surah: 25,
    ayahStart: 74,
    ayahEnd: 74,
    title: { en: 'Dua for Spouses and Offspring', ur: 'اہل خانہ اور اولاد کے لیے دعا', ar: 'دعاء الأزواج والذرية' },
    summary: {
      en: '"Our Lord, grant us from among our wives and offspring comfort to our eyes and make us an example for the righteous."',
      ur: 'اے ہمارے پروردگار! ہمیں ہماری بیویوں اور اولاد سے آنکھوں کی ٹھنڈک عطا فرما اور ہمیں پرہیزگاروں کا پیشوا بنا۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Attribute of the Servants of the Most Merciful (Ibadur Rahman).',
    verified: true
  },
  {
    id: 'dua-musa-ease',
    type: 'dua',
    surah: 20,
    ayahStart: 25,
    ayahEnd: 28,
    title: { en: 'Dua of Musa for Speech and Ease', ur: 'حضرت موسیٰ علیہ السلام کی شرح صدر کی دعا', ar: 'دعاء موسى لشرح الصدر' },
    summary: {
      en: '"My Lord, expand for me my breast and ease for me my task and untie the knot from my tongue that they may understand my speech."',
      ur: 'اے میرے رب! میرے لیے میرا سینہ کھول دے، میرا کام آسان فرما اور میری زبان کی گرہ کھول دے تاکہ وہ میری بات سمجھ سکیں۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Taha 20:25-28.',
    verified: true
  }
];

// 6. Laws & Ahkam
const lawEntries = [
  {
    id: 'law-fasting',
    type: 'law',
    surah: 2,
    ayahStart: 183,
    ayahEnd: 187,
    title: { en: 'Fasting in Ramadhan (صوم رمضان)', ur: 'ماہ رمضان کے روزوں کے احکام', ar: 'أحكام الصيام في رمضان' },
    summary: {
      en: 'Prescription of fasting during Ramadhan, exemptions for illness or travel, and boundaries of night and day.',
      ur: 'رمضان کے روزوں کی فرضیت، بیمار اور مسافر کی رخصت اور روزے کے بنیادی آداب و احکام۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir & Fiqh as-Sunnah',
    sourceNote: 'Surah Al-Baqarah 2:183-187.',
    verified: true
  },
  {
    id: 'law-riba',
    type: 'law',
    surah: 2,
    ayahStart: 275,
    ayahEnd: 279,
    title: { en: 'Absolute Prohibition of Riba / Usury', ur: 'حرمتِ سود کے احکام', ar: 'تحريم الربا' },
    summary: {
      en: 'Allah permits trade and forbids usury (Riba); declaration of war from Allah and His Messenger on unrepentant usury.',
      ur: 'تجارت کی حلت اور سود کی قطعی حرمت اور سود نہ چھوڑنے والوں کے خلاف اعلانِ جنگ۔'
    },
    sourceTitle: 'Tafsir Al-Tabari & Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Baqarah 2:275-279.',
    verified: true
  },
  {
    id: 'law-contracts-debt',
    type: 'law',
    surah: 2,
    ayahStart: 282,
    ayahEnd: 282,
    title: { en: 'Documentation of Debt and Contracts (Ayat ad-Dayn)', ur: 'قرض اور معاہدات کی دستاویز (آیت مدائنت)', ar: 'آية الدين' },
    summary: {
      en: 'The longest verse of the Quran regulating commercial contracts, written agreements, witness requirements, and integrity.',
      ur: 'قرآن مجید کی طویل ترین آیت جس میں قرض کی تحریر، گواہوں کے ضوابط اور تجارتی امانت داری بیان ہوئی ہے۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Baqarah 2:282.',
    verified: true
  },
  {
    id: 'law-inheritance',
    type: 'law',
    surah: 4,
    ayahStart: 11,
    ayahEnd: 12,
    title: { en: 'Laws of Estate Inheritance (علم الفرائض)', ur: 'تقسیمِ وراثت کے شرعی احکام', ar: 'أحكام المواريث والفرائض' },
    summary: {
      en: 'Divine shares mandated for children, parents, spouses, and siblings after debts and bequests.',
      ur: 'اولاد، والدین اور زوجین کے درمیان شرعی وراثت کے معین حصے اور احکام۔'
    },
    sourceTitle: 'Tafsir Al-Qurtubi',
    sourceNote: 'Surah An-Nisa 4:11-12.',
    verified: true
  },
  {
    id: 'law-dietary',
    type: 'law',
    surah: 5,
    ayahStart: 3,
    ayahEnd: 4,
    title: { en: 'Prohibited Meats and Halal Nutrition', ur: 'حلال و حرام کھانے کے احکام', ar: 'المحرمات من الأطعمة والحل' },
    summary: {
      en: 'Prohibition of carrion, blood, pork, and animals dedicated to other than Allah, and permissibility of clean wholesome food.',
      ur: 'مردار، بہتا ہوا خون، سور کا گوشت اور غیر اللہ کے نام پر ذبح جانوروں کی ممانعت۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Maidah 5:3-4.',
    verified: true
  },
  {
    id: 'law-zakat',
    type: 'law',
    surah: 9,
    ayahStart: 60,
    ayahEnd: 60,
    title: { en: 'Eight Categories of Zakat Recipients (مصارف زکوۃ)', ur: 'مصارفِ زکوٰۃ کی آٹھ اقسام', ar: 'مصارف الزكاة الثمانية' },
    summary: {
      en: 'The eight categories entitled to Zakat: the poor, the needy, collectors, hearts to be reconciled, freeing captives, debtors, in the cause of Allah, and travelers.',
      ur: 'زکوٰۃ کے حقدار آٹھ مصارف جنہیں اللہ نے خود معین فرمایا ہے۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir & Sahih Muslim',
    sourceNote: 'Surah At-Tawbah 9:60.',
    verified: true
  }
];

// 7. Virtues (Fada'il with Sahih/Hasan Hadith)
const virtueEntries = [
  {
    id: 'virtue-ayatul-kursi',
    type: 'virtue',
    surah: 2,
    ayahStart: 255,
    ayahEnd: 255,
    title: { en: 'Ayat al-Kursi (آیۃ الکرسی)', ur: 'آیۃ الکرسی کی عظمت و فضیلت', ar: 'فضل آية الكرسي' },
    summary: {
      en: 'The greatest single ayah in the Quran describing Allah living sovereignty, power, and preservation of the heavens and earth.',
      ur: 'قرآن مجید کی عظیم ترین آیت جو اللہ کی حیات، قیومیت اور وسعتِ کرسی بیان کرتی ہے۔'
    },
    sourceTitle: 'Sahih Muslim 810',
    sourceNote: 'Narrated by Ubayy ibn Ka\'b that the Prophet ﷺ confirmed this as the greatest verse in the Book of Allah.',
    verified: true,
    hadithRef: { collection: 'Sahih Muslim', number: 810, grade: 'Sahih' }
  },
  {
    id: 'virtue-baqarah-end',
    type: 'virtue',
    surah: 2,
    ayahStart: 285,
    ayahEnd: 286,
    title: { en: 'Last Two Verses of Surah Al-Baqarah', ur: 'سورۃ البقرہ کی آخری دو آیات کی فضیلت', ar: 'فضل خواتيم سورة البقرة' },
    summary: {
      en: 'Whoever recites the last two verses of Surah Al-Baqarah at night, they will suffice him against all harm.',
      ur: 'جو شخص رات کو سورۃ البقرہ کی آخری دو آیات پڑھ لے وہ اس کے لیے ہر شر سے کافی ہو جاتی ہیں۔'
    },
    sourceTitle: 'Sahih al-Bukhari 5009',
    sourceNote: 'Narrated Abu Mas\'ud al-Badri (Sahih al-Bukhari 5009, Sahih Muslim 807).',
    verified: true,
    hadithRef: { collection: 'Sahih al-Bukhari', number: 5009, grade: 'Sahih' }
  },
  {
    id: 'virtue-kahf-protection',
    type: 'virtue',
    surah: 18,
    ayahStart: 1,
    ayahEnd: 10,
    title: { en: 'First Ten Verses of Surah Al-Kahf', ur: 'سورۃ الکہف کی ابتدائی دس آیات', ar: 'فضل أوائل سورة الكهف' },
    summary: {
      en: 'Whoever memorizes ten verses from the beginning of Surah Al-Kahf will be protected from the trial of the Dajjal.',
      ur: 'جس نے سورۃ الکہف کی ابتدائی دس آیات یاد کیں وہ فتنہ دجال سے محفوظ رہے گا۔'
    },
    sourceTitle: 'Sahih Muslim 809',
    sourceNote: 'Narrated Abu al-Darda (Sahih Muslim 809).',
    verified: true,
    hadithRef: { collection: 'Sahih Muslim', number: 809, grade: 'Sahih' }
  },
  {
    id: 'virtue-mulk-intercession',
    type: 'virtue',
    surah: 67,
    ayahStart: 1,
    ayahEnd: 30,
    title: { en: 'Surah Al-Mulk: Intercession in Grave', ur: 'سورۃ الملک کی مغفرت و شفاعت', ar: 'فضل سورة الملك' },
    summary: {
      en: 'A surah of thirty verses interceded for a man until he was forgiven: Blessed is He in whose hand is dominion.',
      ur: 'قرآن مجید کی تیس آیات والی سورت جس نے اپنے پڑھنے والے کی شفاعت کی حتی کہ اسے بخش دیا گیا۔'
    },
    sourceTitle: 'Jami at-Tirmidhi 2891',
    sourceNote: 'Graded Hasan/Sahih by Imam at-Tirmidhi.',
    verified: true,
    hadithRef: { collection: 'Jami at-Tirmidhi', number: 2891, grade: 'Hasan' }
  },
  {
    id: 'virtue-ikhlas-onethird',
    type: 'virtue',
    surah: 112,
    ayahStart: 1,
    ayahEnd: 4,
    title: { en: 'Surah Al-Ikhlas: Equal to One-Third of Quran', ur: 'سورۃ الاخلاص کی ثلثِ قرآن کے برابر فضیلت', ar: 'فضل سورة الإخلاص' },
    summary: {
      en: 'The Prophet ﷺ stated that Surah Al-Ikhlas is equivalent in value and theological weight to one-third of the Quran.',
      ur: 'رسول اللہ ﷺ نے فرمایا کہ سورۃ الاخلاص ثلثِ قرآن (ایک تہائی قرآن) کے برابر ہے۔'
    },
    sourceTitle: 'Sahih al-Bukhari 5013',
    sourceNote: 'Narrated Abu Sa\'id al-Khudri (Sahih al-Bukhari 5013).',
    verified: true,
    hadithRef: { collection: 'Sahih al-Bukhari', number: 5013, grade: 'Sahih' }
  }
];

// 8. Stories
const storyEntries = [
  {
    id: 'story-ashab-kahf',
    type: 'story',
    surah: 18,
    ayahStart: 9,
    ayahEnd: 26,
    title: { en: 'People of the Cave (اصحاب کہف)', ur: 'اصحابِ کہف کا واقعہ', ar: 'قصة أصحاب الكهف' },
    summary: {
      en: 'The young believing youths who took refuge in a mountain cave to preserve their faith and slept for over 300 years.',
      ur: 'اپنے ایمان کو بچانے کے لیے غار میں پناہ لینے والے چند باوفا نوجوانوں کا معجزاتی قصہ۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Kahf 18:9-26.',
    verified: true
  },
  {
    id: 'story-musa-khidr',
    type: 'story',
    surah: 18,
    ayahStart: 60,
    ayahEnd: 82,
    title: { en: 'Musa and Al-Khidr (موسیٰ اور خضر علیہما السلام)', ur: 'حضرت موسیٰ اور حضرت خضر کا سفر', ar: 'قصة موسى والخضر' },
    summary: {
      en: 'The journey of Prophet Musa with Al-Khidr teaching the unseen wisdom and divine decree behind distressing outward events.',
      ur: 'حضرت موسیٰ اور حضرت خضر علیہما السلام کا سفر اور تکوینی حکمت کے گہرے اسباق۔'
    },
    sourceTitle: 'Sahih al-Bukhari 74 & Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Kahf 18:60-82.',
    verified: true
  },
  {
    id: 'story-dhul-qarnayn',
    type: 'story',
    surah: 18,
    ayahStart: 83,
    ayahEnd: 98,
    title: { en: 'Dhul-Qarnayn and the Barrier (ذوالقرنین)', ur: 'ذوالقرنین اور یاجوج ماجوج کی دیوار', ar: 'قصة ذي القرنين' },
    summary: {
      en: 'The righteous righteous ruler granted immense authority who traveled east, west, and built the iron rampart against Gog and Magog.',
      ur: 'عادل فرمانروا ذوالقرنین کی مہمات اور لوہے کی مضبوط دیوار کی تعمیر۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Kahf 18:83-98.',
    verified: true
  },
  {
    id: 'story-qarun',
    type: 'story',
    surah: 28,
    ayahStart: 76,
    ayahEnd: 82,
    title: { en: 'The Arrogance and Demise of Qarun (Korah)', ur: 'قارون کا انجام اور عبرت', ar: 'قصة قارون' },
    summary: {
      en: 'The immense wealth of Qarun, his arrogant refusal to share, and his swallowing by the earth as a warning to posterity.',
      ur: 'قارون کے بے پناہ خزانوں کا گھمنڈ اور زمین میں دھنسائے جانے کی عبرت۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Qasas 28:76-82.',
    verified: true
  },
  {
    id: 'story-luqman',
    type: 'story',
    surah: 31,
    ayahStart: 12,
    ayahEnd: 19,
    title: { en: 'Wise Advice of Luqman to His Son', ur: 'حضرت لقمان کی بیٹے کو نصیحتیں', ar: 'وصايا لقمان الحكيم' },
    summary: {
      en: 'Timeless guidance: gratitude to Allah, shunning shirk, establishing prayer, enjoining good, and humility in walking and speech.',
      ur: 'توحید، والدین کے ساتھ حسن سلوک، نماز، صبر اور عاجزی کی ابدی نصیحتیں۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Luqman 31:12-19.',
    verified: true
  }
];

// 9. Parables
const parableEntries = [
  {
    id: 'parable-spider-web',
    type: 'parable',
    surah: 29,
    ayahStart: 41,
    ayahEnd: 41,
    title: { en: "Parable of the Spider's Fragile House", ur: 'مکڑی کے کمزور گھر کی تمثیل', ar: 'مثل بيت العنكبوت' },
    summary: {
      en: 'The likeness of those who take protectors other than Allah is that of the spider who builds a house, yet the flimsiest of all houses is the house of the spider.',
      ur: 'اللہ کے سوا دوسروں کو کارساز بنانے والوں کی مثال مکڑی کی ہے جس نے گھر بنایا، اور سب سے کمزور گھر مکڑی کا ہی ہے۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Ankabut 29:41.',
    verified: true
  },
  {
    id: 'parable-two-gardens',
    type: 'parable',
    surah: 18,
    ayahStart: 32,
    ayahEnd: 44,
    title: { en: 'Parable of the Two Men and Their Gardens', ur: 'دو باغوں والے شخص کی تمثیل', ar: 'مثل صاحب الجنتين' },
    summary: {
      en: 'The wealthy garden owner boastful of worldly assets contrasted with his humble believer companion, followed by destruction of the fruit.',
      ur: 'اپنے باغات پر فخر کرنے والے امیر شخص اور توکل رکھنے والے مومن کا موازنہ۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Kahf 18:32-44.',
    verified: true
  },
  {
    id: 'parable-fly',
    type: 'parable',
    surah: 22,
    ayahStart: 73,
    ayahEnd: 73,
    title: { en: 'Parable of the Helplessness to Create a Fly', ur: 'ایک مکھی تخلیق نہ کر سکنے کی تمثیل', ar: 'مثل الذباب' },
    summary: {
      en: 'Those invoked besides Allah cannot create even a single fly even if they gathered together for it.',
      ur: 'جنہیں تم اللہ کے سوا پکارتے ہو وہ ایک مکھی بھی پیدا نہیں کر سکتے اگرچہ وہ سب اس پر اکٹھے ہو جائیں۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Hajj 22:73.',
    verified: true
  },
  {
    id: 'parable-light',
    type: 'parable',
    surah: 24,
    ayahStart: 35,
    ayahEnd: 35,
    title: { en: 'Parable of Divine Light (Ayat an-Nur)', ur: 'نورِ الٰہی کی تمثیل (آیت النور)', ar: 'مثل النور' },
    summary: {
      en: 'Allah is the Light of the heavens and the earth; the example of His light is like a niche within which is a lamp inside pearly glass.',
      ur: 'اللہ آسمانوں اور زمین کا نور ہے، اس کے نور کی مثال ایک طاق جیسی ہے جس میں چراغ ہے۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah An-Nur 24:35.',
    verified: true
  }
];

// 10. Akhirat
const akhiratEntries = [
  {
    id: 'akhirat-waqiah',
    type: 'akhirat',
    surah: 56,
    ayahStart: 1,
    ayahEnd: 56,
    title: { en: 'The Inevitable Event (Al-Waqiah)', ur: 'واقع ہونے والی قیامت کے احوال', ar: 'أهوال الواقعة وأصناف الخلق' },
    summary: {
      en: 'The shaking of the earth, crumbling of mountains, and sorting of mankind into the Foremost, Companions of the Right, and Companions of the Left.',
      ur: 'زمین کا لرزنا، پہاڑوں کا ریزہ ریزہ ہونا اور انسانوں کا تین گروہوں (سابقون، اصحاب الیمین، اصحاب الشمال) میں تقسیم ہونا۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Al-Waqiah 56:1-56.',
    verified: true
  },
  {
    id: 'akhirat-takwir',
    type: 'akhirat',
    surah: 81,
    ayahStart: 1,
    ayahEnd: 14,
    title: { en: 'The Cosmic Overthrowing (At-Takwir)', ur: 'سورج لپیٹے جانے اور ستاروں کے بکھرنے کا دن', ar: 'إذا الشمس كورت' },
    summary: {
      en: 'When the sun is folded up, stars lose luster, mountains set in motion, and every soul knows what it has brought forth.',
      ur: 'جب سورج لپیٹ دیا جائے گا، ستارے بے نور ہو جائیں گے اور ہر نفس اپنا عمل جان لے گا۔'
    },
    sourceTitle: 'Jami at-Tirmidhi 3333 (Hasan) & Tafsir Ibn Kathir',
    sourceNote: 'The Prophet ﷺ recommended reciting At-Takwir to visualize the Last Day.',
    verified: true
  },
  {
    id: 'akhirat-jannah-gardens',
    type: 'akhirat',
    surah: 55,
    ayahStart: 46,
    ayahEnd: 78,
    title: { en: 'The Two Sublime Gardens of Paradise (Ar-Rahman)', ur: 'اہلِ تقویٰ کے لیے جنت کے دو دو باغات', ar: 'جنات الرحمن للمتقين' },
    summary: {
      en: 'For whoever feared the standing before his Lord are two gardens with lush branches, flowing springs, reclining couches, and companions.',
      ur: 'جو اپنے رب کے سامنے کھڑے ہونے سے ڈرا اس کے لیے دو جنتیں ہیں جن میں چشمے اور پھل ہیں۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Ar-Rahman 55:46-78.',
    verified: true
  }
];

// 11. Nature Sign
const natureSignEntries = [
  {
    id: 'nature-night-day-cosmic',
    type: 'nature-sign',
    surah: 3,
    ayahStart: 190,
    ayahEnd: 191,
    title: { en: 'Alternation of Night & Day and Heavenly Creation', ur: 'آسمانوں اور زمین کی تخلیق اور رات دن کا اختلاف', ar: 'آيات أولي الألباب في الخلق' },
    summary: {
      en: 'In the creation of heavens and earth, and alternation of night and day, are signs for people of deep understanding who contemplate creation.',
      ur: 'آسمانوں اور زمین کی ساخت اور رات دن کے آنے جانے میں عقل والوں کے لیے نشانیاں ہیں۔'
    },
    sourceTitle: 'Sahih al-Bukhari 4569 & Tafsir Ibn Kathir',
    sourceNote: 'Surah Ali Imran 3:190-191. The Prophet ﷺ recited these verses when waking for Tahajjud.',
    verified: true
  },
  {
    id: 'nature-winds-clouds',
    type: 'nature-sign',
    surah: 30,
    ayahStart: 46,
    ayahEnd: 48,
    title: { en: 'Winds as Heralds of Rain and Life', ur: 'ہواؤں کا بادلوں کو اٹھانا اور بارش کی بشارت', ar: 'الرياح مبشرات' },
    summary: {
      en: 'Allah sends the winds to cause clouds to rise, spreading them in the sky as He wills and breaking them down to deliver life-giving rain.',
      ur: 'اللہ ہی ہواؤں کو بھیجتا ہے جو بادلوں کو اٹھاتی ہیں اور بارش برستی ہے۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Ar-Rum 30:46-48.',
    verified: true
  },
  {
    id: 'nature-languages-colors',
    type: 'nature-sign',
    surah: 30,
    ayahStart: 22,
    ayahEnd: 22,
    title: { en: 'Diversity of Human Languages and Colors', ur: 'انسانی زبانوں اور رنگوں کا تنوع', ar: 'اختلاف الألسنة والألوان' },
    summary: {
      en: 'Among His signs is the creation of the heavens and the earth and the diversity of your languages and your colors.',
      ur: 'اس کی نشانیوں میں سے آسمانوں اور زمین کی پیدائش اور تمہاری زبانوں اور رنگوں کا مختلف ہونا ہے۔'
    },
    sourceTitle: 'Tafsir Ibn Kathir',
    sourceNote: 'Surah Ar-Rum 30:22.',
    verified: true
  }
];

// Write individual files
const allFiles = {
  'makki-madani.json': makkiMadaniEntries,
  'sajdah.json': sajdahEntries,
  'prophet.json': prophetEntries,
  'event.json': eventEntries,
  'dua.json': duaEntries,
  'law.json': lawEntries,
  'virtue.json': virtueEntries,
  'story.json': storyEntries,
  'parable.json': parableEntries,
  'akhirat.json': akhiratEntries,
  'nature-sign.json': natureSignEntries,
};

let totalAnnotations = 0;
for (const [filename, data] of Object.entries(allFiles)) {
  fs.writeFileSync(path.join(outDir, filename), JSON.stringify(data, null, 2), 'utf8');
  totalAnnotations += data.length;
  console.log(`Wrote ${filename} (${data.length} entries)`);
}

// Write index.json
const indexData = {
  types: Object.keys(allFiles).map((k) => k.replace('.json', '')),
  totalEntries: totalAnnotations,
  files: Object.keys(allFiles),
};
fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(indexData, null, 2), 'utf8');
console.log(`Wrote index.json (Total ${totalAnnotations} entries across ${Object.keys(allFiles).length} types)`);
