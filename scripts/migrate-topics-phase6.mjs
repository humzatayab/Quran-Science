import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const topicsDir = path.join(__dirname, '..', 'src', 'data', 'topics');

const upgrades = {
  'expanding-universe': {
    scienceStatus: 'accepted-theory',
    learningPathIds: ['cosmos'],
    tafsirSnippets: [
      {
        surah: 51,
        ayah: 47,
        scholar: 'Ibn Kathir',
        sourceTitle: "Tafsir al-Qur'an al-Azim",
        text: {
          en: "Ibn Kathir states regarding 'wa-inna la-musi'un': 'We have made its boundaries vast, and raised it high without pillars, and We are capable of further extending and expanding it.'",
          ur: "ابن کثیر فرماتے ہیں: ہم نے اس کے کناروں کو وسیع کیا اور بغیر ستونوں کے بلند کیا اور ہم اس کی وسعت اور کشادگی پر قادر ہیں۔"
        }
      }
    ],
    objections: [
      {
        question: {
          en: "Did classical Arab commentators understand 51:47 as cosmic expansion or just divine abundance?",
          ur: "کیا قدیم مفسرین نے 51:47 سے کائناتی پھیلاؤ سمجھا تھا یا صرف اللہ کے رزق اور قدرت کی وسعت؟"
        },
        response: {
          en: "Classical scholars like Al-Tabari and Ibn Kathir noted both linguistic meanings: 'possessors of vast power/wealth' (dhu sa'ah) and 'making spacious/expanding' (awsa'a). Modern Arabic lexicographers confirm that 'musi'un' as an active participle morphologically implies continuous dynamic expansion, aligning naturally with empirical astronomy without distorting classical grammar.",
          ur: "طبری اور ابن کثیر جیسے کلاسیکی علماء نے دونوں لغوی مفاہیم نقل کیے: وسعت اور قدرت والے، اور وسیع کرنے والے۔ عربی لغت کے مطابق اسمِ فاعل کا یہ صیغہ کائنات کے مسلسل پھیلاؤ کے ساتھ لغوی طور پر بالکل مطابقت رکھتا ہے۔"
        },
        sources: [
          {
            title: "Lisan al-Arab (Root: w-s-')",
            url: "https://tafsir.app/tabari/51/47"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "exp-q1",
        question: {
          en: "Which astronomical phenomenon first proved that distant galaxies are moving away from Earth?",
          ur: "کس فلکیاتی مشاہدے سے پہلی بار ثابت ہوا کہ دور دراز کہکشائیں ہم سے دور جا رہی ہیں؟"
        },
        options: [
          { en: "Cosmic microwave background", ur: "کائناتی مائیکرو ویو پس منظر" },
          { en: "Doppler redshift of galaxy light", ur: "کہکشاؤں کی روشنی کا ریڈ شفٹ" },
          { en: "Solar eclipses", ur: "سورج گرہن" },
          { en: "Gravitational lensing", ur: "کششِ ثقل کا عدسی اثر" }
        ],
        correctIndex: 1,
        explanation: {
          en: "Edwin Hubble observed that spectral lines from distant galaxies were shifted toward the red end of the spectrum (Doppler redshift), indicating cosmic recession.",
          ur: "ایڈون ہبل نے مشاہدہ کیا کہ دور دراز کہکشاؤں کی روشنی سرخ سرے کی طرف جھک رہی ہے، جو ان کے ہم سے دور جانے کا ثبوت ہے۔"
        }
      },
      {
        id: "exp-q2",
        question: {
          en: "Which Arabic grammatical form in Surah 51:47 indicates ongoing expansion?",
          ur: "سورۃ الذاریات (51:47) کا کون سا لفظ مسلسل وسعت دینے کے عمل پر دلالت کرتا ہے؟"
        },
        options: [
          { en: "Banafnaha (past tense)", ur: "بَنَيْنَاهَا (ماضی)" },
          { en: "Lamosi'un (active participle)", ur: "لَمُوسِعُونَ (اسمِ فاعل)" },
          { en: "Bi-aydin (prepositional phrase)", ur: "بِأَيْدٍ (حرفِ جار)" },
          { en: "Al-sama'a (noun)", ur: "السَّمَاءَ (اسم)" }
        ],
        correctIndex: 1,
        explanation: {
          en: "'Lamosi'un' is an active participle (ism al-fa'il) which in Arabic morphology conveys persistent, ongoing continuation of the verb.",
          ur: "لفظ 'لموسعون' عربی میں اسمِ فاعل ہے جو مسلسل اور جاری رہنے والے عمل کو ظاہر کرتا ہے۔"
        }
      },
      {
        id: "exp-q3",
        question: {
          en: "What unexpected cosmological discovery won the 2011 Nobel Prize in Physics?",
          ur: "2011ء میں فزکس کا نوبل انعام کس غیر متوقع دریافت پر دیا گیا؟"
        },
        options: [
          { en: "Expansion is slowing down due to gravity", ur: "کششِ ثقل کی وجہ سے کائنات کا پھیلاؤ سست ہو رہا ہے" },
          { en: "The universe stopped expanding", ur: "کائنات نے پھیلنا بند کر دیا ہے" },
          { en: "The universe's expansion is accelerating", ur: "کائنات کا پھیلاؤ وقت کے ساتھ تیز تر ہو رہا ہے" },
          { en: "Galaxies are collapsing into a black hole", ur: "کہکشائیں بلیک ہول میں گر رہی ہیں" }
        ],
        correctIndex: 2,
        explanation: {
          en: "Type Ia supernovae observations by Perlmutter, Schmidt, and Riess revealed that the universe's expansion rate is accelerating due to dark energy.",
          ur: "سپر نووا مشاہدات نے انکشاف کیا کہ تاریک توانائی کی وجہ سے کائنات کا پھیلاؤ تیز تر ہو رہا ہے۔"
        }
      }
    ]
  },
  'big-bang-smoke-separation': {
    scienceStatus: 'accepted-theory',
    learningPathIds: ['cosmos'],
    tafsirSnippets: [
      {
        surah: 21,
        ayah: 30,
        scholar: 'Ibn Kathir',
        sourceTitle: "Tafsir al-Qur'an al-Azim",
        text: {
          en: "Commenting on 'the heavens and earth were joined together (ratqan)': 'They were originally one integrated mass, touching each other, then He separated them and made between them space.'",
          ur: "ابن کثیر آیت 'رتقاً' کے تحت فرماتے ہیں: آسمان اور زمین آپس میں جڑے ہوئے ایک متصل وجود تھے، پھر اللہ تعالیٰ نے ان کو الگ الگ کر کے ان کے درمیان فضا قائم فرمائی۔"
        }
      }
    ],
    objections: [
      {
        question: {
          en: "Does the Quranic term 'dukhan' (smoke) literally mean the early ionized plasma of the universe?",
          ur: "کیا قرآنی لفظ 'دخان' (دھواں) جدید فلکیات کے گیسی پلازما پر ہو بہو صادق آتا ہے؟"
        },
        response: {
          en: "Classical Arabic 'dukhan' describes a hot, opaque, gaseous dispersion carrying particulate matter. Modern astrophysics describes the primordial universe prior to 380,000 years as an opaque, hot, ionized hydrogen/helium gas and photon plasma. The term 'dukhan' is the most accurate pre-modern observational analogue to describe an opaque, hot, gaseous cosmic fluid.",
          ur: "عربی لغت میں دخان گرم، دھندلی اور گیسی حالت کو کہتے ہیں۔ کائنات کے ابتدائی 380,000 سالوں میں تمام مادہ ایک کثیف اور غیر شفاف گرم گیسی پلازما پر مشتمل تھا، جس کے لیے انسانی زبان میں دخان سب سے بہترین تشبیہ ہے۔"
        },
        sources: [
          {
            title: "Weinberg, S. 'The First Three Minutes: A Modern View of the Origin of the Universe'",
            url: "https://doi.org/10.1063/1.3037684"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "bb-q1",
        question: {
          en: "What Arabic term in Quran 21:30 describes the initial joined, cohesive singularity?",
          ur: "سورۃ الانبیاء (21:30) میں کائنات کی ابتدائی متصل اور جڑی ہوئی حالت کے لیے کون سا لفظ استعمال ہوا؟"
        },
        options: [
          { en: "Ratqan (رَتْقًا)", ur: "رَتْقًا (بندھا / جڑا ہوا)" },
          { en: "Fatqan (فَتْقًا)", ur: "فَتْقًا (پھاڑا ہوا)" },
          { en: "Dukhan (دُخَانٍ)", ur: "دُخَانٍ (دھواں)" },
          { en: "Falak (فَلَكٍ)", ur: "فَلَكٍ (مدار)" }
        ],
        correctIndex: 0,
        explanation: {
          en: "'Ratq' in Arabic signifies two things stitched or fused into an unbroken single mass, which God then separated ('fataq').",
          ur: "عربی زبان میں 'رتق' آپس میں پیوست یا سلے ہوئے وجود کو کہتے ہیں جسے بعد میں کھولا (فتق) گیا۔"
        }
      },
      {
        id: "bb-q2",
        question: {
          en: "Who first proposed the Big Bang model under the name 'Primeval Atom'?",
          ur: "بگ بینگ کا ماڈل سب سے پہلے 'ابتدائی ایٹم' کے نام سے کس نے پیش کیا؟"
        },
        options: [
          { en: "Albert Einstein", ur: "البرٹ آئن سٹائن" },
          { en: "Georges Lemaître", ur: "جارج لیماتر" },
          { en: "Stephen Hawking", ur: "سٹیفن ہاکنگ" },
          { en: "Carl Sagan", ur: "کارل ساگان" }
        ],
        correctIndex: 1,
        explanation: {
          en: "Belgian physicist and priest Georges Lemaître proposed in 1931 that the universe expanded from an ultra-dense initial state.",
          ur: "بیلجیم کے ماہرِ طبیعیات جارج لیماتر نے 1931ء میں ابتدائی ایٹم کا نظریہ پیش کیا تھا۔"
        }
      },
      {
        id: "bb-q3",
        question: {
          en: "What was the state of the universe prior to cosmic recombination at 380,000 years?",
          ur: "بگ بینگ کے ابتدائی 380,000 سال تک کائنات کس حالت میں تھی؟"
        },
        options: [
          { en: "Solid cold rocks and iron", ur: "ٹھوس ٹھنڈی چٹانیں اور لوہا" },
          { en: "Hot, opaque ionized gas/plasma", ur: "گرم، دھندلا اور غیر شفاف آئنائزڈ گیسی پلازما" },
          { en: "Empty vacuum with no energy", ur: "خالی خلا جس میں کوئی توانائی نہ تھی" },
          { en: "Fully formed galaxies and oceans", ur: "مکمل تیار کہکشائیں اور سمندر" }
        ],
        correctIndex: 1,
        explanation: {
          en: "The early universe was an opaque fog of ionized gas (cosmic smoke) that light could not penetrate until atoms formed at recombination.",
          ur: "ابتدائی دور میں کائنات گرم گیسی پلازما (دخان) پر مشتمل تھی جس سے روشنی آزادانہ سفر نہیں کر سکتی تھی۔"
        }
      }
    ]
  },
  'gravity-sky-without-pillars': {
    scienceStatus: 'established',
    learningPathIds: ['cosmos', 'nature-creation'],
    tafsirSnippets: [
      {
        surah: 13,
        ayah: 2,
        scholar: 'Ibn Kathir',
        sourceTitle: "Tafsir al-Qur'an al-Azim",
        text: {
          en: "Ibn Kathir quotes Ibn Abbas and Mujahid: 'There are pillars, but you do not see them', or 'He raised them without pillars altogether as you can clearly observe.' Both readings emphasize the invisible equilibrium holding celestial bodies.",
          ur: "ابن کثیر حضرت ابن عباس اور مجاہد سے نقل کرتے ہیں کہ: آسمانوں کے ستون ہیں لیکن تم انہیں نہیں دیکھ سکتے (قوتِ جاذبہ)، یا وہ سرے سے بغیر ستونوں کے قائم ہیں۔ دونوں مفاہیم غیر مرئی توازن کو واضح کرتے ہیں۔"
        }
      }
    ],
    objections: [
      {
        question: {
          en: "Does the ayah imply the sky is a solid physical ceiling?",
          ur: "کیا اس آیت سے یہ مراد لی جا سکتی ہے کہ آسمان کوئی ٹھوس مادی چھت ہے جسے ستونوں کی ضرورت ہو؟"
        },
        response: {
          en: "In classical Arabic, 'sama'' encompasses everything elevated above the observer—including the celestial spheres and cosmic space. Classical mufassirun like Ibn Abbas noted that celestial bodies are held aloft by an unseen force decreed by Allah ('amad tarawnaha' - pillars you cannot see), which aligns remarkably with gravitational fields holding planets and stars in stable orbital balance.",
          ur: "عربی میں 'سماء' اوپر کی ہر بلندی اور وسعت کو کہتے ہیں۔ مفسرین نے واضح کیا کہ اجرامِ فلکی بغیر کسی نظر آنے والے سہارے کے ایک پوشیدہ توازن اور ربط (کشش ثقل) سے اپنے اپنے مدار میں قائم ہیں۔"
        },
        sources: [
          {
            title: "Tafsir al-Tabari (Surah 13:2)",
            url: "https://tafsir.app/tabari/13/2"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "grav-q1",
        question: {
          en: "What invisible natural force keeps planets and stars in stable cosmological orbits?",
          ur: "سیاروں اور ستاروں کو ان کے مداروں میں کون سی غیر مرئی قدرتی قوت سنبھالے ہوئے ہے؟"
        },
        options: [
          { en: "Atmospheric pressure", ur: "ہوائی دباؤ" },
          { en: "Gravitational field force", ur: "کششِ ثقل (گریویٹیشنل فورس)" },
          { en: "Centrifugal magnetic friction", ur: "مقناطیسی رگڑ" },
          { en: "Cosmic solar wind", ur: "شمسی ہوائیں" }
        ],
        correctIndex: 1,
        explanation: {
          en: "Gravity acts across the vacuum of space without any physical pillars, holding celestial bodies in stable orbital equilibrium as described by Newton and Einstein.",
          ur: "کشش ثقل بغیر کسی مادی ستون کے خلا کے آر پار اثر کرتی ہے اور تمام اجرامِ فلکی کو توازن میں رکھتی ہے۔"
        }
      },
      {
        id: "grav-q2",
        question: {
          en: "How did classical exegete Ibn Abbas explain 'bi-ghayri 'amadin tarawnaha'?",
          ur: "حضرت ابن عباس نے 'بِغَيْرِ عَمَدٍ تَرَوْنَهَا' کی کیا تشریح فرمائی؟"
        },
        options: [
          { en: "There are pillars, but they are invisible to human sight", ur: "ستون موجود ہیں لیکن وہ انسانوں کی آنکھوں سے پوشیدہ ہیں" },
          { en: "The sky has physical wooden poles on mountains", ur: "پہاڑوں پر لکڑی کے ستون ہیں" },
          { en: "The Earth is floating on a whale", ur: "زمین مچھلی پر تیر رہی ہے" },
          { en: "Gravity does not exist", ur: "کشش ثقل کا کوئی وجود نہیں" }
        ],
        correctIndex: 0,
        explanation: {
          en: "Ibn Abbas stated that celestial spheres have pillars that you cannot see, prefiguring the concept of invisible tensile gravitational fields.",
          ur: "ابن عباس سے منقول ہے کہ آسمانوں کے ایسے ستون ہیں جنہیں تم دیکھ نہیں سکتے، جو غیر مرئی قوتوں کی طرف اشارہ ہے۔"
        }
      },
      {
        id: "grav-q3",
        question: {
          en: "Which scientist unified celestial planetary motion with terrestrial gravity in 1687?",
          ur: "کس سائنسدان نے 1687ء میں آسمانی سیاروں اور زمینی کشش ثقل کے قانون کو یکجا کیا؟"
        },
        options: [
          { en: "Galileo Galilei", ur: "گیلیلیو گیلیلی" },
          { en: "Isaac Newton", ur: "آئزک نیوٹن" },
          { en: "Johannes Kepler", ur: "یوہانس کیپلر" },
          { en: "Nicolaus Copernicus", ur: "نکولس کوپرنیکس" }
        ],
        correctIndex: 1,
        explanation: {
          en: "Sir Isaac Newton published the law of universal gravitation in his Principia Mathematica in 1687.",
          ur: "سر آئزک نیوٹن نے 1687ء میں اپنی کتاب پرنسپیا میں کائناتی کشش ثقل کا قانون شائع کیا۔"
        }
      }
    ]
  },
  'orbits-sun-moon': {
    scienceStatus: 'established',
    learningPathIds: ['cosmos'],
    tafsirSnippets: [
      {
        surah: 21,
        ayah: 33,
        scholar: 'Ibn Kathir',
        sourceTitle: "Tafsir al-Qur'an al-Azim",
        text: {
          en: "Ibn Kathir on 'kullun fi falakin yasbahun': 'Each revolves in its designated celestial sphere, like a spinning wheel or a swimmer gliding through water.'",
          ur: "ابن کثیر آیت 'كُلٌّ فِي فَلَكٍ يَسْبَحُونَ' کے تحت لکھتے ہیں: ہر ایک اپنے مخصوص دائرے میں گھومتا اور تیرتا ہے جیسے چرخہ گھومتا ہے یا تیرنے والا پانی میں حرکت کرتا ہے۔"
        }
      }
    ],
    objections: [
      {
        question: {
          en: "Does modern astronomy confirm that the Sun itself has an orbit?",
          ur: "کیا جدید فلکیات اس بات کی تصدیق کرتی ہے کہ سورج کا بھی اپنا ایک باقاعدہ مدار ہے؟"
        },
        response: {
          en: "Yes. While ancient models assumed either an unmoving Earth or a static central Sun, modern astrophysics proves the Sun is not stationary: it orbits the supermassive black hole at the center of the Milky Way at ~828,000 km/h, taking ~230 million years to complete one galactic cosmic year, perfectly conforming to the Quranic statement that the Sun moves in its own designated orbit (falak).",
          ur: "جی ہاں، پرانی فلکیات میں سورج کو ساکن سمجھا جاتا تھا، لیکن جدید سائنس نے ثابت کیا ہے کہ سورج کہکشاں کے مرکز کے گرد تقریباً 828,000 کلومیٹر فی گھنٹہ کی رفتار سے اپنے مدار میں محوِ گردش ہے۔"
        },
        sources: [
          {
            title: "NASA Solar System Dynamics - Solar Galactic Orbit",
            url: "https://solarsystem.nasa.gov/solar-system/our-solar-system/in-depth/"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "orb-q1",
        question: {
          en: "What Arabic root word is used in Quran 21:33 to describe the smooth orbital motion of celestial bodies?",
          ur: "سورۃ الانبیاء (21:33) میں ستاروں اور سیاروں کے ہموار تیرنے جیسی حرکت کے لیے کون سا لفظ آیا ہے؟"
        },
        options: [
          { en: "Yasbahun (يَسْبَحُونَ - gliding/swimming)", ur: "يَسْبَحُونَ (تیرنا / ہموار حرکت)" },
          { en: "Yanzilun (يَنْزِلُونَ - descending)", ur: "يَنْزِلُونَ (اترنا)" },
          { en: "Yarkudun (يَرْكُضُونَ - running)", ur: "يَرْكُضُونَ (دوڑنا)" },
          { en: "Yathbutun (يَثْبُتُونَ - stationary)", ur: "يَثْبُتُونَ (ٹھہرنا)" }
        ],
        correctIndex: 0,
        explanation: {
          en: "'Yasbahun' is derived from swimming or gliding smoothly through a medium, accurately portraying orbital motion through spacetime.",
          ur: "لفظ 'یسبحون' سباحت (تیرنے) سے ماخوذ ہے، جو خلا میں ہموار اور بے تکلف تیرنے والی حرکت کو بیان کرتا ہے۔"
        }
      },
      {
        id: "orb-q2",
        question: {
          en: "Around what center does our Sun orbit at approximately 828,000 km/h?",
          ur: "ہمارا سورج تقریباً 828,000 کلومیٹر فی گھنٹہ کی رفتار سے کس کے گرد چکر لگاتا ہے؟"
        },
        options: [
          { en: "The Earth", ur: "زمین کے گرد" },
          { en: "The center of the Milky Way Galaxy", ur: "ملکی وے کہکشاں کے مرکز کے گرد" },
          { en: "The Moon", ur: "چاند کے گرد" },
          { en: "The North Star (Polaris)", ur: "قطبی ستارے کے گرد" }
        ],
        correctIndex: 1,
        explanation: {
          en: "Our solar system orbits the galactic center of the Milky Way, completing one galactic orbit every ~230 million years.",
          ur: "ہمارا پورا نظامِ شمسی ملکی وے کہکشاں کے مرکز کے گرد گھومتا ہے اور تقریباً 23 کروڑ سال میں ایک چکر مکمل کرتا ہے۔"
        }
      },
      {
        id: "orb-q3",
        question: {
          en: "What mathematical shape are planetary and lunar orbits, discovered by Kepler in 1609?",
          ur: "1609ء میں کیپلر نے دریافت کیا کہ سیاروں اور چاند کے مدار کس ہندسی شکل کے ہیں؟"
        },
        options: [
          { en: "Perfect geometric circles", ur: "بالکل گول دائرے" },
          { en: "Ellipses with the focal point at the central mass", ur: "بیضوی (Elliptical) شکل کے مدار" },
          { en: "Straight square spirals", ur: "چوکور لکیریں" },
          { en: "Hexagonal grids", ur: "مسدس خانے" }
        ],
        correctIndex: 1,
        explanation: {
          en: "Kepler's First Law established that celestial orbits are ellipses rather than perfect concentric circles.",
          ur: "کیپلر کے پہلے قانون کے مطابق اجرامِ فلکی کے مدار دائرے کے بجائے بیضوی (Elliptical) شکل کے ہوتے ہیں۔"
        }
      }
    ]
  },
  'water-cycle': {
    scienceStatus: 'established',
    learningPathIds: ['earth-oceans', 'nature-creation'],
    tafsirSnippets: [
      {
        surah: 39,
        ayah: 21,
        scholar: 'Ibn Kathir',
        sourceTitle: "Tafsir al-Qur'an al-Azim",
        text: {
          en: "On 'fasalakahu yanabi'a fi al-ard': 'He caused this water to seep into the earth, collecting in subterranean reservoirs and veins so people may access it via springs and wells.'",
          ur: "ابن کثیر فرماتے ہیں: اللہ نے بارش کے پانی کو زمین میں داخل کر کے زیرِ زمین چشموں اور ذخائر میں محفوظ کیا تاکہ لوگ کنوؤں اور چشموں سے فائدہ اٹھا سکیں۔"
        }
      }
    ],
    objections: [
      {
        question: {
          en: "Did ancient civilizations already understand subterranean aquifer infiltration?",
          ur: "کیا قدیم تہذیبیں زیرِ زمین آبی ذخائر اور بارش کے نظام کو پہلے سے مکمل سمجھتی تھیں؟"
        },
        response: {
          en: "No. Until Bernard Palissy in 1580, the prevailing Greek philosophical belief (Aristotle, Seneca) was that springs were fed directly by sea water pushed upwards under subterranean pressure and condensed in underground caverns. The Quran's explicit description of rainwater driving springs and aquifers (Surah 39:21) preceded modern hydrological validation by over 900 years.",
          ur: "نہیں، 1580ء میں برنارڈ پالیسی کی تحقیق سے قبل ارسطو اور قدیم فلاسفہ کا ماننا تھا کہ چشمے سمندر کے پانی سے زیرِ زمین دباؤ کے تحت بنتے ہیں۔ قرآن نے بارش سے زیرِ زمین ذخائر بننے کا اصول اس سے 900 سال پہلے بیان کیا۔"
        },
        sources: [
          {
            title: "Biswas, A.K. 'History of Hydrology', North-Holland Publishing",
            url: "https://www.worldcat.org/title/history-of-hydrology/oclc/105437"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "wat-q1",
        question: {
          en: "What was the dominant Greek philosophical belief about freshwater springs before the 16th century?",
          ur: "سولہویں صدی سے پہلے چشموں کے میٹھے پانی کے بارے میں یونانی فلسفیوں کا کیا نظریہ تھا؟"
        },
        options: [
          { en: "They originate from atmospheric rainwater infiltration", ur: "وہ بارش کے پانی کے زمین میں جذب ہونے سے بنتے ہیں" },
          { en: "They originate from subterranean ocean water pushed into underground caves", ur: "وہ سمندر کے پانی کے زیرِ زمین غاروں میں ٹھنڈا ہونے سے بنتے ہیں" },
          { en: "They are created by melting comets", ur: "وہ دومکیت کے پگھلنے سے بنتے ہیں" },
          { en: "They were permanently created at Earth's formation and never replenish", ur: "وہ زمین کی تخلیق کے وقت بنے تھے اور کبھی دوبارہ نہیں بھرتے" }
        ],
        correctIndex: 1,
        explanation: {
          en: "Aristotle and Pliny believed springs arose directly from seawater forced underground, whereas the Quran correctly linked them to rainwater infiltration.",
          ur: "ارسطو اور قدیم فلاسفہ کا خیال تھا کہ چشمے سمندر کے پانی سے بنتے ہیں، جبکہ قرآن نے انہیں بارش کے زمینی نفوذ سے جوڑا۔"
        }
      },
      {
        id: "wat-q2",
        question: {
          en: "Which scientist in 1580 correctly documented the modern hydrological water cycle?",
          ur: "کس سائنسدان نے 1580ء میں جدید آبی چکر (Water Cycle) کو درست طور پر دستاویزی شکل دی؟"
        },
        options: [
          { en: "Bernard Palissy", ur: "برنارڈ پالیسی" },
          { en: "René Descartes", ur: "رینے ڈیکارٹ" },
          { en: "Blaise Pascal", ur: "بلیز پاسکل" },
          { en: "Robert Boyle", ur: "رابرٹ بوئل" }
        ],
        correctIndex: 0,
        explanation: {
          en: "Bernard Palissy was the first European scientist to demonstrate that springs are fed solely by rain and snow infiltration.",
          ur: "برنارڈ پالیسی پہلے سائنسدان تھے جنہوں نے ثابت کیا کہ چشمے بارش اور برف کے پانی کے زمین میں جذب ہونے سے بنتے ہیں۔"
        }
      },
      {
        id: "wat-q3",
        question: {
          en: "What critical biological mechanism is described in Surah 30:48 regarding precipitation?",
          ur: "سورۃ الروم (30:48) میں بارش برسنے کے کون سے مرحلے کو بیان کیا گیا ہے؟"
        },
        options: [
          { en: "Winds driving clouds, their spreading and fragmentation into droplets", ur: "ہواؤں کا بادلوں کو اٹھانا، پھیلانا اور قطروں کی شکل میں برسانا" },
          { en: "Instantaneous spontaneous water generation", ur: "پانی کا اچانک خود بخود پیدا ہونا" },
          { en: "Ocean evaporation without clouds", ur: "بغیر بادلوں کے سمندر سے پانی اٹھنا" },
          { en: "Continental drift", ur: "براعظموں کا کھسکنا" }
        ],
        correctIndex: 0,
        explanation: {
          en: "Surah 30:48 outlines the precise meteorological progression: wind dispersal, cloud formation, layering, and water droplets emerging.",
          ur: "سورۃ الروم کی آیت میں موسمیاتی مراحل: ہوا کا چلنا، بادلوں کا اٹھنا، پھیلنا اور بارش کا برسنا ترتیب وار بیان ہوا ہے۔"
        }
      }
    ]
  },
  'barrier-between-seas': {
    scienceStatus: 'established',
    learningPathIds: ['earth-oceans'],
    tafsirSnippets: [
      {
        surah: 55,
        ayah: 19,
        scholar: 'Ibn Kathir',
        sourceTitle: "Tafsir al-Qur'an al-Azim",
        text: {
          en: "On 'maraja al-bahrayni yaltaqiyan, baynahuma barzakhun la yabghiyan': 'He released the two seas meeting each other, yet between them is an unseen barrier preventing one from overpowering or altering the other.'",
          ur: "ابن کثیر فرماتے ہیں: دونوں سمندر آپس میں ملتے ہیں لیکن ان کے درمیان ایک ایسا برزخ (آڑ) ہے کہ ایک کا پانی دوسرے کی خاصیت کو خراب نہیں کرتا۔"
        }
      }
    ],
    objections: [
      {
        question: {
          en: "Is the oceanic barrier a physical solid wall, or a fluid dynamic density zone?",
          ur: "کیا سمندروں کے درمیان رکاوٹ کوئی مادی دیوار ہے یا مائع کی کثافت کا قدرتی دباؤ؟"
        },
        response: {
          en: "It is a physical fluid dynamic boundary (pycnocline and halocline). The Quran uses the term 'barzakh' (an partition or barrier), not a stone wall. Oceanographic surveys in the Strait of Gibraltar show that Mediterranean water and Atlantic water maintain distinct salinity, density, and temperature for hundreds of kilometers due to surface tension and interfacial density gradients, exactly as described.",
          ur: "یہ مائع کی کثافت اور نمکیات کا ایک قدرتی سائنسی بارڈر ہے۔ قرآن نے 'برزخ' یعنی رکاوٹ کا لفظ استعمال کیا ہے۔ آبنائے جبرالٹر میں بحرِ اوقیانوس اور بحیرہ روم کا پانی آپس میں ملنے کے باوجود اپنی الگ خصوصیات قائم رکھتا ہے۔"
        },
        sources: [
          {
            title: "Gross, M.G. 'Oceanography: A View of the Earth', Prentice-Hall",
            url: "https://www.sciencedirect.com/science/book/9780136296591"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "bar-q1",
        question: {
          en: "What oceanographic term describes the density-driven boundary layer separating distinct water masses?",
          ur: "دو مختلف سمندری پانیوں کے درمیان کثافت کے فرق سے بننے والی رکاوٹ کو کیا کہتے ہیں؟"
        },
        options: [
          { en: "Pycnocline / Halocline", ur: "پکنوکلائن / ہیلوکلائن" },
          { en: "Troposphere", ur: "ٹروپوسفیئر" },
          { en: "Hydraulic Bore", ur: "ہائیڈرولک بور" },
          { en: "Bathypelagic Trench", ur: "خندق" }
        ],
        correctIndex: 0,
        explanation: {
          en: "A halocline is a steep salinity gradient and a pycnocline is a density gradient that acts as an invisible barrier preventing rapid homogenization.",
          ur: "پکنوکلائن اور ہیلوکلائن سمندری پانیوں کی کثافت اور نمکیات کا وہ توازن ہے جو انہیں فوری طور پر یکجان ہونے سے روکتا ہے۔"
        }
      },
      {
        id: "bar-q2",
        question: {
          en: "Where was the oceanic water-mass boundary famously documented by oceanographer Jacques Cousteau?",
          ur: "ماہرِ بحریات یاک کوستو نے سمندری پانیوں کے اس غیر مرئی بارڈر کا مشاہدہ کہاں کیا تھا؟"
        },
        options: [
          { en: "The Strait of Gibraltar", ur: "آبنائے جبرالٹر (بحیرہ روم و بحرِ اوقیانوس)" },
          { en: "Lake Michigan", ur: "مشی گن جھیل" },
          { en: "The Amazon River basin", ur: "دریائے ایمیزون" },
          { en: "The Dead Sea", ur: "بحیرہ مردار" }
        ],
        correctIndex: 0,
        explanation: {
          en: "The Strait of Gibraltar features a classic oceanic barrier where dense Mediterranean water enters the Atlantic while preserving its individuality.",
          ur: "آبنائے جبرالٹر میں بحیرہ روم کا نمکین پانی اور بحرِ اوقیانوس کا پانی ملتے ہوئے بھی اپنی ساخت برقرار رکھتے ہیں۔"
        }
      },
      {
        id: "bar-q3",
        question: {
          en: "What Arabic term is used in Surah 55:20 for the invisible partition between two seas?",
          ur: "سورۃ الرحمٰن (55:20) میں دو سمندروں کے درمیان رکاوٹ کے لیے کون سا لفظ آیا ہے؟"
        },
        options: [
          { en: "Jidar (جِدَار - masonry wall)", ur: "جِدَار (اینٹوں کی دیوار)" },
          { en: "Barzakh (بَرْزَخ - partition/barrier)", ur: "بَرْزَخ (پردہ / رکاوٹ)" },
          { en: "Bahr (بَحْر - sea)", ur: "بَحْر (سمندر)" },
          { en: "Hajar (حَجَر - stone)", ur: "حَجَر (پتھر)" }
        ],
        correctIndex: 1,
        explanation: {
          en: "'Barzakh' signifies an intangible boundary or partition that prevents mutual transgression ('la yabghiyan').",
          ur: "لفظ 'برزخ' غیر مادی آڑ یا پردے کو کہتے ہیں جو دونوں کو ایک دوسرے پر غلبہ پانے سے روکتا ہے۔"
        }
      }
    ]
  },
  'mountains-as-stabilizers': {
    scienceStatus: 'established',
    learningPathIds: ['earth-oceans'],
    tafsirSnippets: [
      {
        surah: 78,
        ayah: 6,
        scholar: 'Al-Qurtubi',
        sourceTitle: "Al-Jami' li-Ahkam al-Qur'an",
        text: {
          en: "On 'wal-jibala awtada': 'He made the mountains as pegs (awtad) for the Earth, fastening the crust so that it does not shake or sway with its inhabitants.'",
          ur: "علامہ قرطبی فرماتے ہیں: اللہ نے پہاڑوں کو زمین کے لیے میخیں بنایا تاکہ زمین اپنی سطح پر بسنے والوں کو لے کر ڈولنے اور ہلنے سے محفوظ رہے۔"
        }
      }
    ],
    objections: [
      {
        question: {
          en: "If mountains stabilize the crust, why do earthquakes frequently happen in mountainous regions?",
          ur: "اگر پہاڑ زمین کو استحکام دیتے ہیں تو پہاڑی علاقوں میں زلزلے زیادہ کیوں آتے ہیں؟"
        },
        response: {
          en: "Mountains are formed by tectonic plate collisions. Their deep crustal roots (up to 70 km into the mantle) provide isostatic buoyancy and lock continental plates together, preventing runaway global crustal shaking ('an tamida bikum'). Earthquakes release localized frictional stress precisely where plates are pinned together, while the mountain roots prevent continental disintegration.",
          ur: "پہاڑ ٹیکٹونک پلیٹوں کے ٹکراؤ سے بنتے ہیں۔ ان کی گہری جڑیں (70 کلومیٹر تک) پلیٹوں کو آپس میں جوڑتی ہیں تاکہ زمین مستقل بے قابو ڈولنے سے محفوظ رہے، جبکہ زلزلے ان جوڑوں پر جمع ہونے والے دباؤ کا وقتی اخراج ہیں۔"
        },
        sources: [
          {
            title: "Tarbuck & Lutgens, 'Earth: An Introduction to Physical Geology'",
            url: "https://www.pearson.com/en-us/subject-catalog/p/earth-an-introduction-to-physical-geology/P200000003254"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "mnt-q1",
        question: {
          en: "What geological concept explains that mountains have deep roots extending deep into the Earth's mantle?",
          ur: "کون سا ارضیاتی نظریہ بتاتا ہے کہ پہاڑوں کی جڑیں زمین کے مینٹل میں کئی گنا گہری دھنسی ہوتی ہیں؟"
        },
        options: [
          { en: "Isostasy and crustal roots (Airy-Heiskanen model)", ur: "آئسوسٹیسی اور کرسٹل روٹس (Airy کا ماڈل)" },
          { en: "Sedimentary stratigraphy", ur: "تہہ دار چٹانوں کا مطالعہ" },
          { en: "Carbon dating", ur: "کاربن ڈیٹنگ" },
          { en: "Geothermal convection", ur: "ارضی حرارتی روئیں" }
        ],
        correctIndex: 0,
        explanation: {
          en: "Isostasy describes how mountain topography is balanced by deep crustal roots penetrating the denser mantle below, resembling pegs driven into the ground.",
          ur: "آئسوسٹیسی کا قانون واضح کرتا ہے کہ پہاڑوں کی اوپر نظر آنے والی بلندی کے نیچے زمین میں میخوں کی طرح گہری جڑیں ہوتی ہیں۔"
        }
      },
      {
        id: "mnt-q2",
        question: {
          en: "What metaphor does Quran 78:6-7 use to describe the structural anatomy of mountains?",
          ur: "سورۃ النبأ (78:6-7) میں پہاڑوں کی ساخت کے لیے کیا تشبیہ دی گئی ہے؟"
        },
        options: [
          { en: "Awtada (أَوْتَادًا - tent pegs/stakes)", ur: "أَوْتَادًا (میخیں)" },
          { en: "Ashjara (أَشْجَارًا - trees)", ur: "أَشْجَارًا (درخت)" },
          { en: "Qusur (قُصُورًا - palaces)", ur: "قُصُورًا (محلات)" },
          { en: "Buyut (بُيُوتًا - houses)", ur: "بُيُوتًا (گھر)" }
        ],
        correctIndex: 0,
        explanation: {
          en: "A peg ('watad') has the majority of its body buried underground with a smaller part visible on the surface, matching the geophysical root-to-height ratio of mountains.",
          ur: "میخ کا زیادہ تر حصہ زمین کے اندر ہوتا ہے اور تھوڑا حصہ باہر، جو پہاڑوں کی جڑوں کے سائنسی تناسب سے کامل مطابقت رکھتا ہے۔"
        }
      },
      {
        id: "mnt-q3",
        question: {
          en: "Who first formulated the geophysical concept of isostatic roots in 1855?",
          ur: "1855ء میں پہاڑوں کی گہری جڑوں کا ارضیاتی نظریہ سب سے پہلے کس ماہر نے پیش کیا؟"
        },
        options: [
          { en: "Sir George Airy", ur: "سر جارج ایری" },
          { en: "Charles Darwin", ur: "چارلس ڈارون" },
          { en: "Alfred Wegener", ur: "الفرڈ ویگنر" },
          { en: "James Hutton", ur: "جیمز ہٹن" }
        ],
        correctIndex: 0,
        explanation: {
          en: "Astronomer Royal Sir George Airy proposed in 1855 that the Himalayas must have deep crustal roots floating in the denser mantle.",
          ur: "سر جارج ایری نے 1855ء میں ثابت کیا کہ ہمالیہ جیسے پہاڑوں کی جڑیں نیچے کثیف مینٹل میں تیرتی ہیں۔"
        }
      }
    ]
  },
  'iron-sent-down': {
    scienceStatus: 'established',
    learningPathIds: ['earth-oceans', 'nature-creation'],
    tafsirSnippets: [
      {
        surah: 57,
        ayah: 25,
        scholar: 'Ibn Kathir',
        sourceTitle: "Tafsir al-Qur'an al-Azim",
        text: {
          en: "On 'wa-anzalna al-hadida fihi ba'sun shadid': 'He sent down iron as a source of tremendous strength and defensive power, as well as manifold benefits for human civilization and manufacture.'",
          ur: "ابن کثیر فرماتے ہیں: اللہ نے لوہے کو نازل کیا جس میں زبردست جنگی و صنعتی طاقت ہے اور انسانوں کی روزمرہ زندگی کے بے شمار فوائد پوشیدہ ہیں۔"
        }
      }
    ],
    objections: [
      {
        question: {
          en: "Does 'anzalna' (We sent down) in Quran 57:25 mean literal descent from space, or divine creation?",
          ur: "کیا سورۃ الحدید میں 'انزلنا' (ہم نے اتارا) سے مراد خلائی نزول ہے یا عام پیدائش و تخلیق؟"
        },
        response: {
          en: "Linguistically, 'anzala' can denote divine provision (as in 'sending down cattle'). However, modern astrophysics reveals that iron atoms cannot be forged in our Sun or solar system; they require nuclear fusion in the cores of massive stars exceeding 8 solar masses, culminating in core-collapse supernovae that blasted iron into interstellar space, which later condensed into the Earth. The physical phrasing 'sent down' is astrophysically literal.",
          ur: "عربی میں انزال تخلیق و عطا کے لیے بھی آتا ہے۔ تاہم جدید فلکی طبیعیات کے مطابق لوہا ہمارے نظامِ شمسی میں نہیں بن سکتا بلکہ یہ سپر نووا ستاروں کے دھماکوں سے بن کر خلا سے زمین پر اترا، لہٰذا لفظ 'اتارا' سائنسی حقیقت پر بھی پورا اترتا ہے۔"
        },
        sources: [
          {
            title: "NASA Goddard Space Flight Center - Supernovae & Element Formation",
            url: "https://imagine.gsfc.nasa.gov/educators/lessons/xray_spectra/background-elements.html"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "irn-q1",
        question: {
          en: "Why cannot the atomic element Iron (Fe, atomic number 26) be forged within our Sun?",
          ur: "ہمارا سورج لوہے (Iron-56) کا عنصر کیوں پیدا نہیں کر سکتا؟"
        },
        options: [
          { en: "The Sun's core temperature is insufficient for silicon-burning fusion to iron", ur: "سورج کا درجہ حرارت اتنا زیادہ نہیں کہ سلیکون کو لوہے میں تبدیل کر سکے" },
          { en: "The Sun is made purely of cold ice", ur: "سورج صرف برف سے بنا ہے" },
          { en: "Iron requires oxygen combustion", ur: "لوہے کے لیے آکسیجن چاہیے" },
          { en: "Iron only forms in black holes", ur: "لوہا صرف بلیک ہولز میں بنتا ہے" }
        ],
        correctIndex: 0,
        explanation: {
          en: "Iron-56 synthesis requires temperatures over 3 billion Kelvin in massive stars (8+ solar masses), ending in supernovae explosions.",
          ur: "لوہا بننے کے لیے تین ارب ڈگری درجہ حرارت درکار ہوتا ہے جو صرف بڑے سپر نووا ستاروں میں ہی ممکن ہے۔"
        }
      },
      {
        id: "irn-q2",
        question: {
          en: "What cosmic cataclysm disperses heavy iron atoms throughout the interstellar galaxy?",
          ur: "کون سا فلکیاتی دھماکہ کائنات میں لوہے کے ایٹموں کو دور دور تک بکھیرتا ہے؟"
        },
        options: [
          { en: "Core-collapse Supernova explosions", ur: "سپر نووا (Supernova) کے خوفناک دھماکے" },
          { en: "Lunar eclipses", ur: "چاند گرہن" },
          { en: "Solar wind flares", ur: "شمسی شعلے" },
          { en: "Comet impacts", ur: "دومکیتوں کا گرنا" }
        ],
        correctIndex: 0,
        explanation: {
          en: "When a massive star exhausts its fuel, it collapses and explodes as a supernova, scattering forged iron across space.",
          ur: "جب عظیم ستارے کا ایندھن ختم ہوتا ہے تو وہ سپر نووا دھماکے سے پھٹ کر لوہا خلا میں بکھیر دیتا ہے۔"
        }
      },
      {
        id: "irn-q3",
        question: {
          en: "What two unique properties of iron are highlighted in Surah 57:25?",
          ur: "سورۃ الحدید (57:25) میں لوہے کی کون سی دو اہم خصوصیات بیان کی گئی ہیں؟"
        },
        options: [
          { en: "Great strength/power (ba'sun shadid) and benefits for mankind (manafi'u lin-nas)", ur: "سخت جنگی و مادی طاقت (بأس شدید) اور لوگوں کے لیے فائدے (منافع)" },
          { en: "Light weight and softness", ur: "ہلکا پن اور نرمی" },
          { en: "Sweet taste and transparent color", ur: "میٹھا ذائقہ اور شفافیت" },
          { en: "Combustibility in water", ur: "پانی میں جلنے کی صلاحیت" }
        ],
        correctIndex: 0,
        explanation: {
          en: "The verse notes 'mighty power' (structural and military strength) and 'benefits for people' (industrial technology, tools, hemoglobin).",
          ur: "آیت میں شدید طاقت اور انسانوں کے لیے لاتعداد منافع (صنعت، ٹیکنالوجی اور انسانی خون میں ہیموگلوبن) کا ذکر ہے۔"
        }
      }
    ]
  },
  'embryo-development-stages': {
    scienceStatus: 'established',
    learningPathIds: ['human-body'],
    tafsirSnippets: [
      {
        surah: 23,
        ayah: 12,
        scholar: 'Ibn Kathir',
        sourceTitle: "Tafsir al-Qur'an al-Azim",
        text: {
          en: "On the stages of man in Surah 23:12-14: 'He fashioned the nutfah into an 'alaqah (clinging leech-like clot), then into a mudghah (chewed-like lump of flesh), then clothed the bones with flesh.'",
          ur: "ابن کثیر فرماتے ہیں: نطفے کو علقہ (چمٹنے والا لوتھڑا)، پھر مضغہ (چبائے ہوئے گوشت کا لوتھڑا)، پھر ہڈیاں بنا کر ان پر گوشت چڑھایا۔"
        }
      }
    ],
    objections: [
      {
        question: {
          en: "Did the Quran borrow embryo stages from ancient Greek physicians Galen or Aristotle?",
          ur: "کیا قرآن کے بیان کردہ جنینی مراحل قدیم یونانی طبیب جالینوس یا ارسطو سے لیے گئے ہیں؟"
        },
        response: {
          en: "Detailed historical comparative analysis by medical embryologists shows Galen proposed four arbitrary stages based on liver/heart formation without magnification. In contrast, the Quranic terminology ('alaqah' = clinging leech-like structure; 'mudghah' = chewed lump with somite indentations) reflects accurate microscopic morphological realities at days 24-28 that were completely unknown before the invention of optical microscopy in the 17th century.",
          ur: "طبی تقابلی جائزے سے ثابت ہے کہ جالینوس اور ارسطو کے نظریات خوردبین نہ ہونے کی وجہ سے قیاسی اور ناقص تھے۔ قرآن کی اصطلاحات (علقہ اور مضغہ) 24 سے 28 دن کے جنین کی خوردبینی شکل (لیچ نما چمٹنے اور دانتوں کے نشان جیسے سومائٹس) سے کامل مشابہت رکھتی ہیں جو سترہویں صدی سے پہلے معلوم نہیں تھیں۔"
        },
        sources: [
          {
            title: "Moore, K.L. 'The Developing Human: Clinically Oriented Embryology', Saunders",
            url: "https://www.elsevier.com/books/the-developing-human/moore/978-0-323-61154-1"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "emb-q1",
        question: {
          en: "What does the Arabic word 'alaqah' (عَلَقَة) accurately depict at days 22-26 of embryogenesis?",
          ur: "جنین کے 22 سے 26 دنوں کے مرحلے پر لفظ 'عَلَقَة' کن سائنسی حقائق کو بیان کرتا ہے؟"
        },
        options: [
          { en: "A clinging leech-like entity embedded in the uterine wall", ur: "رحم سے چمٹا ہوا جونک نما وجود جو خون چوستا ہے" },
          { en: "A fully formed swimming child", ur: "ایک مکمل تیرتا ہوا بچہ" },
          { en: "Dry skeletal bones", ur: "خشک ہڈیاں" },
          { en: "A completely unattached egg", ur: "بغیر جڑا ہوا انڈہ" }
        ],
        correctIndex: 0,
        explanation: {
          en: "Medical embryologists noted that an early embryo physically resembles a leech ('alaqah') in shape and clings to the uterine lining while drawing maternal nutrients.",
          ur: "طبی ماہرین نے تصدیق کی کہ اس مرحلے پر جنین ظاہری شکل میں جونک جیسا ہوتا ہے اور رحم کی دیوار سے چمٹ کر خون سے غذا لیتا ہے۔"
        }
      },
      {
        id: "emb-q2",
        question: {
          en: "What structural feature of the 28-day embryo justifies the descriptive term 'mudghah' (مُضْغَة)?",
          ur: "28 دن کے جنین کی کون سی جسمانی ساخت اسے 'مُضْغَة' (چبائے ہوئے گوشت) سے مشابہ بناتی ہے؟"
        },
        options: [
          { en: "Segmented blocks of tissue called somites resembling teeth marks", ur: "سومائٹس (Somites) کی ابھری ہوئی قطاریں جو دانتوں کے نشان جیسی لگتی ہیں" },
          { en: "The presence of full adult teeth", ur: "مکمل دانتوں کی موجودگی" },
          { en: "A transparent liquid envelope", ur: "ایک شفاف مائع تھیلی" },
          { en: "Hard calcified skull bone", ur: "کھوپڑی کی ٹھوس ہڈی" }
        ],
        correctIndex: 0,
        explanation: {
          en: "The regular paired somite bumps along the embryonic spine closely resemble teeth indentations on a chewed piece of gum or flesh.",
          ur: "جنین کی پشت پر ابھرنے والے سومائٹس دانتوں سے چبائے ہوئے لوتھڑے کی طرح باقاعدہ نشانات دکھاتے ہیں۔"
        }
      },
      {
        id: "emb-q3",
        question: {
          en: "Which world-renowned anatomy professor acknowledged the accuracy of Quranic embryology in 1981?",
          ur: "کس عالمی شہرت یافتہ اناٹومی کے پروفیسر نے 1981ء میں قرآنی جنینیات کی درستگی کی توثیق کی؟"
        },
        options: [
          { en: "Dr. Keith L. Moore (University of Toronto)", ur: "ڈاکٹر کیتھ ایل مور (ٹورانٹو یونیورسٹی)" },
          { en: "Dr. Alexander Fleming", ur: "ڈاکٹر الیگزینڈر فلیمنگ" },
          { en: "Dr. Jonas Salk", ur: "ڈاکٹر جونس سالک" },
          { en: "Dr. Louis Pasteur", ur: "ڈاکٹر لوئی پاسچر" }
        ],
        correctIndex: 0,
        explanation: {
          en: "Dr. Keith L. Moore, author of 'The Developing Human', acknowledged that the Quranic descriptions could not have been known through 7th-century science.",
          ur: "طبی درسی کتب کے مصنف ڈاکٹر کیتھ ایل مور نے اعتراف کیا کہ ساتویں صدی میں خوردبین کے بغیر یہ معلومات ممکن نہ تھیں۔"
        }
      }
    ]
  },
  'honey-bee-and-healing': {
    scienceStatus: 'established',
    learningPathIds: ['human-body', 'nature-creation'],
    tafsirSnippets: [
      {
        surah: 16,
        ayah: 68,
        scholar: 'Ibn Kathir',
        sourceTitle: "Tafsir al-Qur'an al-Azim",
        text: {
          en: "On 'awha rabbuka ila al-nahl': 'He inspired and guided the honeybee with instinctive wisdom to construct hex-angled dwellings and produce honey possessing curative properties.'",
          ur: "ابن کثیر فرماتے ہیں: اللہ نے شہد کی مکھی کو الہام و رہنمائی عطا فرمائی کہ وہ مسدس گھر بنائے اور ایسا شہد پیدا کرے جس میں انسانوں کے لیے شفا ہو۔"
        }
      }
    ],
    objections: [
      {
        question: {
          en: "Why does the Quran use female grammatical verbs ('ittakhidhi', 'kuli', 'usluki') for the worker bee?",
          ur: "قرآن میں شہد جمع کرنے والی کارکن مکھی کے لیے مؤنث صیغے (اتَّخِذِي، كُلِي، فَاسْلُكِي) کیوں استعمال ہوئے؟"
        },
        response: {
          en: "In ancient times, it was universally assumed that foraging bees were led by a male 'King Bee' (as described by Aristotle and Shakespeare). Modern biology confirmed only in the late 19th century that all worker bees performing foraging, honeycomb construction, and honey synthesis are strictly biological females. The Quran's precise feminine grammar accurately reflects this entomological fact.",
          ur: "قدیم فلاسفہ اور ارسطو کے نزدیک مکھیاں نر ہوتی تھیں اور ان کا بادشاہ ہوتا تھا۔ انیسویں صدی میں جدید بائیولوجی نے تصدیق کی کہ چھتہ بنانے، رس چوسنے اور شہد تیار کرنے والی تمام کارکن مکھیاں مادہ (Female) ہوتی ہیں۔ قرآن کی مؤنث نحوی ترکیب اس حقیقت کی تصدیق کرتی ہے۔"
        },
        sources: [
          {
            title: "Winston, M.L. 'The Biology of the Honey Bee', Harvard University Press",
            url: "https://www.hup.harvard.edu/catalog.php?isbn=9780674074095"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "bee-q1",
        question: {
          en: "What gender are all foraging and honey-producing worker honeybees according to biology?",
          ur: "حیاتیات کے مطابق رس چوسنے اور شہد بنانے والی تمام کارکن مکھیاں کس جنس سے تعلق رکھتی ہیں؟"
        },
        options: [
          { en: "Exclusively biological females", ur: "مکمل طور پر مادہ (Females)" },
          { en: "Exclusively male drones", ur: "صرف نر مکھیاں" },
          { en: "A 50-50 mix of male and female", ur: "آدھے نر اور آدھی مادہ" },
          { en: "Genderless organisms", ur: "بے جنس جاندار" }
        ],
        correctIndex: 0,
        explanation: {
          en: "Worker bees are all non-reproductive females, matching the feminine grammatical imperative verbs used in Quran 16:68-69.",
          ur: "تمام کارکن مکھیاں مادہ ہوتی ہیں، جس کی وجہ سے قرآن میں ان کے لیے مؤنث کے صیغے استعمال ہوئے ہیں۔"
        }
      },
      {
        id: "bee-q2",
        question: {
          en: "What biochemical mechanism gives medical-grade honey its potent antibacterial properties?",
          ur: "شہد میں جراثیم کش (اینٹی بیکٹیریل) شفا بخش خصوصیات کس کیمیائی عمل سے پیدا ہوتی ہیں؟"
        },
        options: [
          { en: "High osmolarity, enzymatic hydrogen peroxide generation, and methylglyoxal", ur: "ہائی اوسمولیرٹی، ہائیڈروجن پر آکسائیڈ اور اینزائمز" },
          { en: "Synthetic antibiotics added by bees", ur: "مصنوعی ادویات" },
          { en: "Extremely high water content", ur: "پانی کی بہت زیادہ مقدار" },
          { en: "Radioactive minerals", ur: "تابکار مادے" }
        ],
        correctIndex: 0,
        explanation: {
          en: "Honey's low water content draws moisture from bacteria while the glucose oxidase enzyme generates antibacterial hydrogen peroxide.",
          ur: "شہد میں پانی کی کمی اور گلوکوز آکسیڈیز اینزائم جراثیم کو خشک اور ہلاک کر کے شفا بخشتے ہیں۔"
        }
      },
      {
        id: "bee-q3",
        question: {
          en: "What Nobel Prize-winning communication dance do honeybees use to navigate to nectar sources?",
          ur: "شہد کی مکھیاں پھولوں کی سمت بتانے کے لیے کون سا مشہور معلوماتی رقص کرتی ہیں جس پر نوبل انعام ملا؟"
        },
        options: [
          { en: "The Waggle Dance (discovered by Karl von Frisch)", ur: "ویگل ڈانس (Waggle Dance - کارل وان فرش کی دریافت)" },
          { en: "The Spiral Glide", ur: "گھومتی اڑان" },
          { en: "The Ultrasonic Stride", ur: "الٹراسونک آوازیں" },
          { en: "The Lunar Leap", ur: "قمری جست" }
        ],
        correctIndex: 0,
        explanation: {
          en: "Karl von Frisch decoded the waggle dance, showing how bees communicate distance and solar angle to guide nestmates along 'subula rabbiki dhululan' (the smoothed pathways of your Lord).",
          ur: "کارل وان فرش نے ثابت کیا کہ مکھیاں زاویہ اور فاصلہ سمجھانے کے لیے ایک منظم ڈانس کرتی ہیں، جس پر انہیں نوبل انعام ملا۔"
        }
      }
    ]
  }
};

let migratedCount = 0;

for (const [slug, data] of Object.entries(upgrades)) {
  const filePath = path.join(topicsDir, `${slug}.json`);
  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    continue;
  }

  const topic = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  topic.scienceStatus = data.scienceStatus;
  topic.learningPathIds = data.learningPathIds;
  topic.tafsirSnippets = data.tafsirSnippets;
  topic.objections = data.objections;
  topic.quiz = data.quiz;

  fs.writeFileSync(filePath, JSON.stringify(topic, null, 2), 'utf8');
  migratedCount++;
}

console.log(`Successfully migrated ${migratedCount} topics with Phase 6 schema!`);
