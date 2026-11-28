import React, { useState } from 'react';
import { ChevronDown, BookOpen, Copy, Check, Sparkles, Languages } from 'lucide-react';

export interface UrduExplainerData {
  easyUrdu: string;
  romanUrdu: string;
  english: string;
}

interface UrduExplanationDropdownProps {
  explainer?: UrduExplainerData;
  topicSlug?: string;
  className?: string;
}

// Built-in verified comprehensive explainer registry for all topics
export const TOPIC_EXPLAINERS: Record<string, UrduExplainerData> = {
  'gravity-sky-without-pillars': {
    romanUrdu:
      'Sada alfaaz me: Is scientific baat ka matlab yeh hai ke hamari kainaat me zameen aur aasman ke darmiyan koi eent ya lohe ke zahiri sutoon (pillars) nahi hain. Isaac Newton aur Albert Einstein ki tehqeeqat se saabit hua ke gravity (kashish-e-saqil) aur khala ka kham (spacetime curvature) wo ghaibana quwwat hai jo tamam sitaron aur sayyaron ko apnay apnay madar (orbit) me thehraaye rakhti hai aur unhe zameen par be-lagam girne se rokti hai.',
    easyUrdu:
      'سادہ فہم تشریح: عام اور آسان الفاظ میں اس کا مطلب یہ ہے کہ کائنات میں سیاروں، چاند اور ستاروں کو تھامنے کے لیے کسی سیمنٹ یا پتھر کے مادی ستون کی ضرورت نہیں ہے۔ اللہ تعالیٰ نے کششِ ثقل (گریویٹی) کا ایسا غیر مرئی (آنکھوں سے اوجھل) نظام بنایا ہے جو تمام سیاروں کو اپنے اپنے مدار میں متوازن رکھتا ہے تاکہ وہ آپس میں ٹکرا نہ جائیں۔',
    english:
      'In plain terms: Celestial bodies such as planets, stars, and galaxies do not require physical or mechanical pillars to stay suspended. Universal gravitation (formulated by Newton) and spacetime curvature (Einstein) act as invisible cosmic forces that hold celestial bodies in stable equilibrium, preventing chaotic collisions.',
  },
  'expanding-universe': {
    romanUrdu:
      'Sada alfaaz me: Edwin Hubble aur modern telescopes ne daryaft kiya ke hamari kainaat static (ek jagah thehri hui) nahi hai, balkay har lamha chaaron taraf phail rahi hai. Galaxies ek doosre se door ja rahi hain. Quran ne Surah Az-Zariyat (51:47) me "wa inna la-musi\'un" (aur beshak hum isay phaila rahe hain) keh kar isi cosmic expansion ki taraf ishara farmaya hai.',
    easyUrdu:
      'سادہ فہم تشریح: کائنات کا مسلسل پھیلاؤ۔ آسان الفاظ میں سائنس نے ثابت کیا ہے کہ کہکشائیں ساکن نہیں ہیں بلکہ ایک غبارے کی طرح ہر سمت پھیل رہی ہیں۔ قرآن مجید میں فرمایا گیا کہ ہم کائنات کو وسعت دینے والے ہیں، جو اس عظیم فلکیاتی پھیلاؤ کی بالکل درست اور حیران کن تصویر پیش کرتا ہے۔',
    english:
      'In plain terms: Modern astrophysics proved through Hubble\'s Law and cosmic redshift that the fabric of space is dynamically expanding in all directions. The Quranic phrase in Surah 51:47 ("We are continuously expanding it") mirrors this metric expansion of cosmic space.',
  },
  'big-bang-smoke-separation': {
    romanUrdu:
      'Sada alfaaz me: Big Bang theory kehti hai ke shuru me saari kainaat ek hi point par munjamid (ratq) thi, phir ek zabardast dhamaka/expansion hua aur wo alag ho gaye (fataq). Is ke baad kainaat par dhuen (smoke/plasma gas) ka dour aaya. Quran Surah Al-Anbiya (21:30) aur Fussilat (41:11) me theek isi ibtidayi dhuen (dukhan) aur alahadgi ka zikr farmata hai.',
    easyUrdu:
      'سادہ فہم تشریح: بگ بینگ اور کائنات کا آغاز۔ آسان الفاظ میں سائنس بتاتی ہے کہ اربوں سال پہلے زمین اور تمام آسمانی اجرام آپس میں ملے ہوئے تھے، پھر وہ جدا ہوئے اور کائنات ایک گرم گیسی دھوئیں (پلازما) کے دور سے گزری۔ قرآن نے ان دونوں مراحل کو "رتوق و فتق" اور "دخان" کے نام سے بیان فرمایا ہے۔',
    english:
      'In plain terms: The universe began as an ultra-dense singularity that violently expanded, passing through an early opaque, hot primordial gaseous state (cosmic plasma smoke) before stars and galaxies condensed. This corresponds directly with Quranic references to ratq (joined), fataq (separated), and dukhan (smoke).',
  },
  'water-cycle': {
    romanUrdu:
      'Sada alfaaz me: Hydrological cycle ka matlab hai pani ka chakkar. Suraj ki garmi se samundar ka pani bhaap (evaporation) ban kar upar jata hai, hawayen baadlon ko aapas me milati hain (condensation), phir barish hoti hai jo zameen ke andar jazb ho kar meethay pani ke chashmay aur aquifers banati hai.',
    easyUrdu:
      'سادہ فہم تشریح: بارش اور پانی کا قدرتی نظام۔ آسان الفاظ میں سمندر کا نمکین پانی سورج کی تپش سے بھاپ بن کر اوپر اڑتا ہے، ہوائیں بادلوں کو باردار کر کے ایک دوسرے سے ملاتی ہیں اور بارش برستی ہے۔ یہ بارش زمین کے قدرتی چشموں اور زیرِ زمین میٹھے پانی کے ذخائر کو تازہ رکھتی ہے۔',
    english:
      'In plain terms: The hydrological water cycle describes solar evaporation from oceans, wind-driven cloud condensation, and subsequent precipitation that replenishes groundwater reservoirs and aquifers without losing global water balance.',
  },
  'mountains-as-stabilizers': {
    romanUrdu:
      'Sada alfaaz me: Geologists ne daryaft kiya ke pahar sirf zameen ke upar nahi hain, balkay unki bohot gehri jarein (crustal roots) zameen ke andar dhasin hui hain (isostasy). Pahar tectonic plates ko thartharane aur be-qaboo dolnay se roknay me aham kirdar ada karte hain, bilkul jaise kheme ki mekh (pegs) kheme ko qayam rakhti hai.',
    easyUrdu:
      'سادہ فہم تشریح: پہاڑ زمین کے میخوں کی طرح۔ آسان الفاظ میں جیولوجی نے ثابت کیا ہے کہ جیسے خیمے کی میخ زمین میں گڑی ہوتی ہے، ویسے ہی پہاڑوں کی گہری جڑیں زمین کے اندر تک پھیلی ہوئی ہیں۔ یہ جڑیں زمین کی بیرونی پلیٹوں کے توازن (Isostasy) کو سنبھالتی ہیں تاکہ زمین پر ہلچل کم ہو۔',
    english:
      'In plain terms: Modern geology demonstrates through Airy isostasy that mountains possess deep subterranean roots plunging into the Earth\'s mantle, acting as stabilizing anchors that reduce crustal instability along tectonic plate boundaries.',
  },
  'iron-sent-down': {
    romanUrdu:
      'Sada alfaaz me: Lohe (Iron - Fe) ke atomic number 26 ko banane ke liye itni shadeed garmi aur energy chahiye hoti hai jo hamare suraj me bhi nahi hai. Loha sirf bade sitaron ke supernovas ke phatne par hi banta hai aur wahan se meteorites ki soorat me zameen par utara gaya. Quran Surah Al-Hadid (57:25) me "wa anzalna al-hadid" (aur humne loha utara) ka lafz farmata hai.',
    easyUrdu:
      'سادہ فہم تشریح: لوہا آسمان سے اتارا گیا۔ آسان الفاظ میں لوہے کے ایٹم زمین پر خود بخود نہیں بنے، بلکہ وہ نظامِ شمسی سے باہر کے عظیم ستاروں کے دھماکوں (Supernova) میں تیار ہوئے اور شہابیوں کے ذریعے خلا سے زمین پر اتارے گئے۔ قرآن کا لفظ "انزلنا" (ہم نے اتارا) اس فلکیاتی حقیقت کی نشاندہی کرتا ہے۔',
    english:
      'In plain terms: Iron nucleosynthesis requires billions of degrees Kelvin only available in supernova explosions of massive stars. Earth\'s crust received its heavy iron deposits through extraterrestrial meteoritic bombardment, fitting the precise Quranic term "We sent down iron".',
  },
  'honey-bee-and-healing': {
    romanUrdu:
      'Sada alfaaz me: Shahad ki makkhiyo ke baare me daryaft hua ke khorak talaash karne aur chatta banane wali makkhiyan maadah (female worker bees) hoti hain. Quran ne 1400 saal pehle unke liye feminine Arabic grammar (Ittakhidhi, Kuli, Usluki) istemal farmaya. Saath hi shahad me hydrogen peroxide aur flavonoids ki wajah se qudrati healing aur antibacterial taaqat hoti hai.',
    easyUrdu:
      'سادہ فہم تشریح: شہد کی مکھی اور شفا۔ آسان الفاظ میں حیاتیات نے ثابت کیا کہ چھتہ بنانے اور رس چوسنے والی مکھیاں مادہ (کارکن) ہوتی ہیں، اور قرآن نے چودہ سو سال پہلے مادہ کے لیے مخصوص صیغے استعمال کیے۔ نیز قدرتی شہد میں جراثیم کش اور زخم بھرنے کی طبی شفا موجود ہے۔',
    english:
      'In plain terms: Entomology confirms that only female worker bees construct hives and forage for nectar (reflected in the feminine Arabic verbs in Surah 16:68-69). Biochemically, natural honey contains enzyme-generated hydrogen peroxide offering broad-spectrum antibacterial healing.',
  },
  'embryo-development-stages': {
    romanUrdu:
      'Sada alfaaz me: Insaan ki paidaish maa ke pet me tadreejan (stages me) hoti hai. Nutfah (fertilized drop), fir Alaqah (leech-like clinging clot), fir Mudghah (chewed-like lump of flesh), fir haddiyan banna aur un par gosht charhana. Canadian embryologist Dr. Keith Moore ne mana ke 7th century me microscope ke bina yeh sequential stages bayan karna na-mumkin tha.',
    easyUrdu:
      'سادہ فہم تشریح: انسانی جنین کے مراحل۔ آسان الفاظ میں نطفہ سے شروع ہو کر، پھر خون کا لوتھڑا جو رحم کی دیوار سے چونک کی طرح چپکتا ہے (علقہ)، پھر چبائے ہوئے گوشت کا لوتھڑا (مضغہ)، اور پھر ہڈیاں اور گوشت کا چڑھنا۔ جدید میڈیکل ایمبریولوجی نے خوردبین سے بالکل انہی مراحل کی تصدیق کی ہے۔',
    english:
      'In plain terms: Human developmental embryology passes through precise morphological stages: nutfah (zygotic fluid), alaqah (clinging blastocyst/embryo resembling a leech), mudghah (somite-stage resembling chewed tissue), and skeletal ossification clothed in muscle tissue.',
  },
  'barrier-between-seas': {
    romanUrdu:
      'Sada alfaaz me: Oceanographers ne daryaft kiya ke jahan do mukhtalif samundar (jaise Mediterranean aur Atlantic) aapas me milte hain, wahan surface tension, density aur salinity (namak) ke farq ki wajah se ek ghaibana parda (halocline/pycnocline barrier) ban jata hai jo dono samundaron ke pani ko foran ghulne se rokta hai.',
    easyUrdu:
      'سادہ فہم تشریح: دو سمندروں کے درمیان حدِ فاصل۔ آسان الفاظ میں جب دو سمندر آپس میں ملتے ہیں تو کثافت، نمکیات اور درجہ حرارت کے فرق کی وجہ سے ان کے درمیان ایک قدرتی رکاوٹ بن جاتی ہے جس کی وجہ سے دونوں کا پانی الگ نظر آتا ہے اور اپنی خصوصیات برقرار رکھتا ہے۔',
    english:
      'In plain terms: Modern physical oceanography identifies water masses with differing salinity, temperature, and density that meet without instantaneous homogenization. A distinct pycnocline barrier maintains oceanic boundary properties between adjacent seas.',
  },
  'orbits-sun-moon': {
    romanUrdu:
      'Sada alfaaz me: Purane zamane me log sochte the ke suraj ek jagah thehra hua hai aur zameen ghoomti hai. Lekin modern astronomy ne saabit kiya ke suraj bhi 828,000 km/hr ki raftaar se Milky Way galaxy ke center ke gird apne makhsoos madar (orbit) me teir (swim/yasbahun) raha hai. Suraj aur chaand dono apne apne madar me gardish me hain.',
    easyUrdu:
      'سادہ فہم تشریح: سورج اور چاند اپنے مدار میں تیرتے ہیں۔ آسان الفاظ میں سائنس نے ثابت کیا ہے کہ سورج ساکن نہیں ہے بلکہ وہ ہماری کہکشاں (ملکی وے) کے گرد لاکھوں کلومیٹر فی گھنٹہ کی رفتار سے اپنے مدار میں سفر کر رہا ہے۔ قرآن نے دونوں کے لیے "کل فی فلک یسبحون" کا کائناتی اصول بیان فرمایا۔',
    english:
      'In plain terms: Once thought to be stationary, modern astrophysics proves that the Sun orbits the galactic center of the Milky Way at roughly 220-250 km/s in a designated stellar path, swim-floating (yasbahun) in cosmic space alongside the Moon.',
  },
  'deep-ocean-internal-waves': {
    romanUrdu:
      'Sada alfaaz me: Samundar ke 200 meter se neeche roshni khatam hona shuru hoti hai aur 1000 meter ke neeche mukammal tareeki (complete pitch darkness) hoti hai. Saath hi oceanographers ne daryaft kiya ke samundar ke andar bhi gehri lehein (internal waves) chalti hain jo oopar ki sath par nazar nahi aati.',
    easyUrdu:
      'سادہ فہم تشریح: گہرے سمندر کی اندرونی لہریں اور تاریکی۔ آسان الفاظ میں بحری تحقیق نے دریافت کیا کہ گہرے سمندر میں سطح کے علاوہ نیچے کی تہوں میں بھی طاقتور اندرونی لہریں چلتی ہیں، اور ایک ہزار میٹر نیچے اتنی گھپ تاریکی ہوتی ہے کہ اگر انسان اپنا ہاتھ بھی نکالے تو اسے نہیں دیکھ سکتا۔',
    english:
      'In plain terms: Ocean optics and deep-sea physical oceanography confirm complete aphotic darkness below 1,000 meters and the existence of internal pycnocline waves undulating deep underwater beneath the surface swells, matching Surah 24:40.',
  },
  'skin-pain-receptors': {
    romanUrdu:
      'Sada alfaaz me: Doctoron ne daryaft kiya ke insaan ke jism me dard mehsos karne wale aalaat (nociceptors / pain nerve endings) jild (skin) ke andar hote hain. Agar teesre darjay ka shadeed jalna (deep burn) ho jaye to nerve endings jal jati hain aur dard ka ehsas khatam ho jata hai. Quran Surah An-Nisa (4:56) me farmata hai ke jild ke jalne par nayi jild badal di jayegi taake dard ka maza chakhte rahein.',
    easyUrdu:
      'سادہ فہم تشریح: جلد میں درد کے حساس خلیات۔ آسان الفاظ میں میڈیکل سائنس نے ثابت کیا ہے کہ درد کو محسوس کرنے والی باریک اعصابی نسیں جلد کی اوپری اور درمیانی تہوں میں ہوتی ہیں۔ اگر جلد پوری طرح جل جائے تو درد کا احساس ختم ہو جاتا ہے، اسی لیے قرآن نے جلد کی تبدیلی کا تذکرہ فرمایا ہے۔',
    english:
      'In plain terms: Neurophysiology demonstrates that pain is registered by cutaneous nociceptors located in the skin. Full-thickness third-degree burns incinerate these nerve endings causing analgesia until new dermal layers are present, matching the physiological mechanism in Surah 4:56.',
  },
  'prefrontal-cortex-lying': {
    romanUrdu:
      'Sada alfaaz me: Dimagh ke samne wale hissay (forehead ke peechay prefrontal cortex) ko scientific taur par jhoot bolne, faisla karne aur ghalat mansoobay banane ka markaz maana jata hai. Quran Surah Al-Alaq (96:15-16) me peshani (forelock) ko "jhooti, khata-kar peshani" (nasiyatin kaadhibatin khati\'ah) keh kar dimagh ke isi hissay ki taraf ishara karta hai.',
    easyUrdu:
      'سادہ فہم تشریح: پیشانی کا دماغی حصہ اور جھوٹ۔ آسان الفاظ میں جدید نیورو سائنس نے ایم آر آئی اسکین سے ثابت کیا ہے کہ انسان کے دماغ کی پیشانی کے پیچھے والا حصہ (Prefrontal Cortex) ارادی فیصلوں، سچ یا جھوٹ بولنے اور اخلاقی منصوبہ بندی کا اصل کنٹرول سنٹر ہے۔',
    english:
      'In plain terms: Modern cognitive neuroscience demonstrates via fMRI neuroimaging that the prefrontal cortex—situated directly behind the forelock/forehead—governs executive decision-making, deceit/lying, and moral intent (Surah 96:15-16).',
  },
  'protected-atmosphere-ceiling': {
    romanUrdu:
      'Sada alfaaz me: Zameen ki fiza (atmosphere) aur ozone layer ek qudrati chhat ki tarah zameen par rehne walon ki hifazat karte hain. Suraj ki qaatil ultraviolet shoayein (UV radiation) aur kainaat se aane wale lakho baroodi pathar (meteors) fiza me hi jal kar raakh ho jate hain. Zameen ka magnetic field (Van Allen belt) qaatil solar storms ko rokay rakhta hai.',
    easyUrdu:
      'سادہ فہم تشریح: آسمان ایک محفوظ چھت۔ آسان الفاظ میں زمین کا کرہ فضائی اور مقناطیسی غلاف ہماری دنیا کے لیے ڈھال کا کام کرتے ہیں۔ یہ سورج کی خطرناک شعاعوں اور خلا سے گرنے والے شہابِ ثاقب کو زمین پر گرنے سے پہلے ہی جلا کر ختم کر دیتے ہیں۔',
    english:
      'In plain terms: Geophysics and atmospheric science prove that Earth\'s stratospheric ozone layer and magnetosphere (Van Allen radiation belts) act as a protective celestial canopy shielding terrestrial life from lethal cosmic rays, UV radiation, and meteoritic bombardment.',
  },
  'pairs-in-all-creation': {
    romanUrdu:
      'Sada alfaaz me: Science ne daryaft kiya ke har cheez jodon (pairs / duality) ki soorat me banayi gayi hai: drakhto me male aur female aaza, animals me nar aur maada, aur atomic level par positive (proton) aur negative (electron) charges, aur physics me matter aur antimatter (jaisa Paul Dirac ne daryaft kiya).',
    easyUrdu:
      'سادہ فہم تشریح: ہر شے میں جوڑوں کا نظام۔ آسان الفاظ میں سائنس نے ثابت کیا کہ صرف انسان اور جانور ہی نہیں بلکہ پودے، برقی چارجز (مثبت و منفی) اور ایٹم کے بنیادی ذرات (میٹر اور اینٹی میٹر) بھی جوڑوں کی شکل میں ایک دوسرے کے ساتھ توازن قائم رکھتے ہیں۔',
    english:
      'In plain terms: Modern biology and quantum electrodynamics reveal universal complementarity and pairing: from botanical sexual dimorphism to positive-negative electrical polarity and the fundamental matter-antimatter symmetry discovered by Paul Dirac.',
  },
  'aquatic-origin-of-life': {
    romanUrdu:
      'Sada alfaaz me: Cytology aur biochemistry ne saabit kiya ke har zinda cheez ka buniyaadi juzv (component) pani hai. Protoplasm aur cytoplasm me 70% se 85% tak pani hota hai. Kainaat me paani ke bina DNA replication, protein synthesis ya zindagi ka wujood mumkin hi nahi hai. Quran farmata hai: "Hum ne har zinda cheez ko paani se banaya".',
    easyUrdu:
      'سادہ فہم تشریح: تمام جانداروں کی پانی سے تخلیق۔ آسان الفاظ میں بائیو کیمسٹری نے ثابت کیا ہے کہ کائنات میں زندگی کا آغاز پانی سے ہوا اور ہر زندہ خلیے (Cell) کے مائع یعنی پروٹوپلازم کا 80 فیصد حصہ پانی پر مشتمل ہے۔ پانی کے بغیر کوئی بھی جاندار زندہ نہیں رہ سکتا۔',
    english:
      'In plain terms: Cellular biology and evolutionary biochemistry establish that life originated in primordial aquatic solutions and that 70%–85% of all living protoplasm and cytoplasm consists of water—the indispensable solvent for metabolic synthesis and nucleic acid replication.',
  },
};

export const UrduExplanationDropdown: React.FC<UrduExplanationDropdownProps> = ({
  explainer,
  topicSlug,
  className = '',
}) => {
  // Always closed by default as strictly requested by user
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'roman' | 'urdu' | 'english'>('roman');
  const [copied, setCopied] = useState(false);

  // Resolve content from prop or built-in registry
  const data: UrduExplainerData =
    explainer ||
    (topicSlug && TOPIC_EXPLAINERS[topicSlug]) || {
      romanUrdu:
        'Sada alfaaz me: Is scientific nukte ko aasan zaban me samjhaya gaya hai taake mushkil ilmi alfaaz ke baghair aam qari asani se samajh sakay.',
      easyUrdu:
        'سادہ فہم تشریح: عام فہم اور آسان اردو الفاظ میں اس سائنسی پس منظر کا خلاصہ تاکہ مشکل اصطلاحات کے بغیر ہر قاری اسے باآسانی سمجھ سکے۔',
      english:
        'In plain terms: An accessible conceptual breakdown clarifying the academic Urdu scientific summary into everyday language.',
    };

  const handleCopy = () => {
    let textToCopy = data.romanUrdu;
    if (activeTab === 'urdu') textToCopy = data.easyUrdu;
    if (activeTab === 'english') textToCopy = data.english;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
        isOpen
          ? 'border-brand-green/30 dark:border-emerald-500/30 bg-surfaceElevated-light dark:bg-surfaceElevated-dark shadow-sm'
          : 'border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green/30'
      } ${className}`}
    >
      {/* Toggle Accordion Header - ALWAYS CLOSED BY DEFAULT */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Languages className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-urdu text-sm sm:text-base font-bold text-brand-green dark:text-emerald-400" dir="rtl">
                آسان فہم تشریح و وضاحت
              </span>
              <span className="text-xs font-sans font-semibold text-text-light dark:text-text-dark">
                (Easy Explanation / Roman Urdu)
              </span>
            </div>
            <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark truncate">
              Roman Urdu • آسان اردو • English
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5 text-text-mutedLight dark:text-text-mutedDark hidden md:inline-block">
            {isOpen ? 'بند کریں (Close)' : 'کھولیں (View Details)'}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-text-mutedLight dark:text-text-mutedDark transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-brand-green dark:text-emerald-400' : ''
            }`}
          />
        </div>
      </button>

      {/* Expandable Body */}
      {isOpen && (
        <div className="px-4 sm:px-5 pb-5 pt-1 space-y-4 border-t border-border-light dark:border-border-dark animate-in fade-in-50 duration-150">
          {/* 3 Tab Switcher Buttons as requested */}
          <div className="flex items-center justify-between gap-2 flex-wrap pt-2">
            <div className="inline-flex p-1 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark gap-1">
              {/* Tab 1: Roman Urdu */}
              <button
                type="button"
                onClick={() => setActiveTab('roman')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  activeTab === 'roman'
                    ? 'bg-brand-green text-white shadow-xs font-bold'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark'
                }`}
              >
                <span>🇵🇰</span>
                <span>Roman Urdu</span>
              </button>

              {/* Tab 2: Easy Urdu */}
              <button
                type="button"
                onClick={() => setActiveTab('urdu')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  activeTab === 'urdu'
                    ? 'bg-brand-green text-white shadow-xs font-bold'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark'
                }`}
              >
                <span className="font-urdu text-sm" dir="rtl">
                  آسان اردو
                </span>
              </button>

              {/* Tab 3: English */}
              <button
                type="button"
                onClick={() => setActiveTab('english')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  activeTab === 'english'
                    ? 'bg-brand-green text-white shadow-xs font-bold'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark'
                }`}
              >
                <span>🇬🇧</span>
                <span>English</span>
              </button>
            </div>

            {/* Quick Copy Button */}
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark transition-colors"
              title="Copy explanation text"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-500 font-semibold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Active Explanation Content Card */}
          <div className="p-4 sm:p-5 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark space-y-2">
            {activeTab === 'roman' && (
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-brand-green dark:text-emerald-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Aasan Roman Urdu me Samjhiye:</span>
                </div>
                <p className="text-xs sm:text-sm text-text-light dark:text-text-dark leading-relaxed font-sans select-text">
                  {data.romanUrdu}
                </p>
              </div>
            )}

            {activeTab === 'urdu' && (
              <div className="space-y-1.5" dir="rtl">
                <div className="flex items-center gap-1.5 text-xs font-bold text-brand-green dark:text-emerald-400">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span className="font-urdu text-sm">سادہ اور آسان اردو فہم:</span>
                </div>
                <p className="font-urdu text-sm sm:text-base text-text-light dark:text-text-dark font-medium leading-[2.8] select-text">
                  {data.easyUrdu}
                </p>
              </div>
            )}

            {activeTab === 'english' && (
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-brand-green dark:text-emerald-400">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Plain English Conceptual Breakdown:</span>
                </div>
                <p className="text-xs sm:text-sm text-text-light dark:text-text-dark leading-relaxed font-sans select-text">
                  {data.english}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
