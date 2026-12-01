import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Map,
  Compass,
  BookOpen,
  Sparkles,
  HeartHandshake,
  Scale,
  Target,
  Eye,
  ArrowRight,
  Globe,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { useSettings } from '../hooks/useSettings';

interface RoadmapStage {
  step: number;
  route: string;
  ctaLabelEn: string;
  ctaLabelRomanUr: string;
  titleEn: string;
  titleRomanUr: string;
  titleUr: string;
  badgeEn: string;
  badgeRomanUr: string;
  descEn: string;
  descRomanUr: string;
  descUr: string;
  tipsEn: string[];
  tipsRomanUr: string[];
  icon: React.ReactNode;
  accentBg: string;
}

const ROADMAP_STAGES: RoadmapStage[] = [
  {
    step: 1,
    route: '/quran',
    ctaLabelEn: 'Open Quran Browser',
    ctaLabelRomanUr: 'Quran Browser Kholein',
    titleEn: 'Stage 1: Build Your Foundation with the Noble Quran',
    titleRomanUr: 'Marhala 1: Quran-e-Majeed Se Buniyad Mazboot Karein',
    titleUr: 'مرحلہ 1: قرآنِ مجید سے اپنی بنیاد مضبوط کریں',
    badgeEn: 'Start Here • Daily Habit',
    badgeRomanUr: 'Yahan Se Shuru Karein',
    descEn:
      'Every journey in Deen begins with the Book of Allah. Open the Quran Browser to read verified Uthmani script alongside English and Urdu translations, explore Surah Annotations, and bookmark verses that touch your heart.',
    descRomanUr:
      'Deen sikhne ka sab se pehla qadam Allah ki Kitaab hai. Quran Browser mein rozana kam az kam 10 aayaat tarjumay (Urdu / English) ke sath parhein. Kisi bhi lafz ya aayat number (jaise 41:53) par seedha jane ke liye Search (Ctrl+K) use karein aur pasandeeda aayaat Bookmarks mein save karein.',
    descUr:
      'دین سیکھنے کا پہلا قدم اللہ کی کتاب ہے۔ قرآن براؤزر میں روزانہ چند آیات ترجمے کے ساتھ پڑھیں اور اہم آیات کو بک مارکس میں محفوظ کریں۔',
    tipsEn: [
      'Read 5–10 Ayat daily with meaning in your preferred language',
      'Use Ctrl+K / Search to jump directly to any Surah:Ayah',
      'Save key verses into custom Bookmark folders',
    ],
    tipsRomanUr: [
      'Rozana 5 se 10 aayaat tarjumay ke sath ghaur se parhein',
      'Search (Ctrl+K) se kisi bhi mauzu ya aayat number par foran jayein',
      'Aham aayaat ko Bookmarks folders mein mehfooz karein',
    ],
    icon: <BookOpen className="w-5 h-5" />,
    accentBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  },
  {
    step: 2,
    route: '/topics',
    ctaLabelEn: 'Explore 28 Science Topics',
    ctaLabelRomanUr: '28 Science Topics Dekhein',
    titleEn: 'Stage 2: Connect Revelation & Empirical Science',
    titleRomanUr: 'Marhala 2: Quran aur Jadeed Science Ka Ta’alluq Samjhein',
    titleUr: 'مرحلہ 2: قرآن اور جدید سائنس کا تعلق سمجھیں',
    badgeEn: 'Yaqeen & Reflection',
    badgeRomanUr: 'Iman mein Pukhtagi',
    descEn:
      'Discover how the Quran invites humanity to reflect on the cosmos, oceans, mountains, and human embryogenesis. Each of our 28 topics pairs verified Quranic Ayat and Sahih Hadith with peer-reviewed science, audio narration, and a self-test quiz.',
    descRomanUr:
      'Jab aap Quran ke buniyadi paigham se waqif ho jayein, to hamare 28 Quran & Science topics parhein (Cosmology, Embryology, Samundar, Pahaad waghera). Har topic mein aayat, sahih hadees, audio summary aur aakhir mein Quiz maujood hai taakay aap ka yaqeen aur ilm dono pukhta hon.',
    descUr:
      'قرآن کے بنیادی پیغام کے بعد 28 سائنسی موضوعات کا مطالعہ کریں جن میں قرآنی آیات، صحیح احادیث، آڈیو اور کوئز شامل ہیں۔',
    tipsEn: [
      'Start with "The Expanding Universe" or "Embryo Development"',
      'Listen to the built-in Audio Narration while reading',
      'Take the short Quiz at the end of each topic',
    ],
    tipsRomanUr: [
      '"The Expanding Universe" ya "Embryo Development" se aaghaz karein',
      'Har topic ke andar Audio Narration sun kar aasani se samjhein',
      'Aakhir mein Quiz de kar apni samajh check karein',
    ],
    icon: <Sparkles className="w-5 h-5" />,
    accentBg: 'bg-blue-500/15 text-blue-600 dark:text-blue-400',
  },
  {
    step: 3,
    route: '/paths',
    ctaLabelEn: 'Follow Learning Paths',
    ctaLabelRomanUr: 'Learning Paths Follow Karein',
    titleEn: 'Stage 3: Follow Guided Curricula (Learning Paths)',
    titleRomanUr: 'Marhala 3: Tarteeb-War Learning Paths Mukammal Karein',
    titleUr: 'مرحلہ 3: ترتیب وار لرننگ پاتھس مکمل کریں',
    badgeEn: 'Structured Study',
    badgeRomanUr: 'Step-by-Step Course',
    descEn:
      'Instead of reading randomly, follow our 7 curated Learning Paths. Each path groups related topics into a structured step-by-step curriculum and tracks your completion progress offline.',
    descRomanUr:
      'Bikhre hue topics parhne ke bajaye hamare 7 Learning Paths ko follow karein. Har path ek chhote course ki tarah hai jo aap ko marhala-war (step-by-step) Cosmos, Human Body aur Earth Sciences ki sair karata hai aur aap ki progress save rakhta hai.',
    descUr:
      'بے ترتیب مطالعے کے بجائے ہمارے 7 منظم لرننگ پاتھس کو فالو کریں جو آپ کی پیش رفت کو محفوظ رکھتے ہیں۔',
    tipsEn: [
      'Pick 1 Learning Path at a time and finish all its modules',
      'Track your offline progress percentage automatically',
    ],
    tipsRomanUr: [
      'Ek waqt mein ek Learning Path chunein aur usay mukammal karein',
      'Apni reading progress automatically track hoti dekhein',
    ],
    icon: <Map className="w-5 h-5" />,
    accentBg: 'bg-purple-500/15 text-purple-600 dark:text-purple-400',
  },
  {
    step: 4,
    route: '/duas',
    ctaLabelEn: 'Practice 54 Masnoon Duas',
    ctaLabelRomanUr: '54 Masnoon Duas Parhein',
    titleEn: 'Stage 4: Bring Deen into Daily Life with Masnoon Duas',
    titleRomanUr: 'Marhala 4: Masnoon Duaon Se Rozmarra Zindagi Sanwarein',
    titleUr: 'مرحلہ 4: مسنون دعاؤں سے روزمرہ زندگی سنواریں',
    badgeEn: 'Practical Sunnah',
    badgeRomanUr: 'Amali Zindagi',
    descEn:
      'Knowledge becomes light when practiced daily. Explore 54 authentic Quranic and Prophetic Duas for morning, evening, travel, anxiety, and gratitude—complete with Arabic, Roman Urdu, and Hadith citations.',
    descRomanUr:
      'Ilm tabhi faida deta hai jab amal mein aaye. Hamare 54 Authentic Duas section se subah-shaam, safar, pareshani aur shukar ki masnoon duaen Arabic, Roman Urdu aur Sahih Hadith ke hawale ke sath yaad karein aur rozana parhein.',
    descUr:
      'علم تبھی نفع بخش ہوتا ہے جب عمل میں آئے۔ 54 مستند قرآنی و مسنون دعاؤں کو روزمرہ زندگی کا حصہ بنائیں۔',
    tipsEn: [
      'Memorize 1 new Masnoon Dua every week with its meaning',
      'Bookmark daily morning & evening supplications for quick access',
    ],
    tipsRomanUr: [
      'Har hafte kam az kam 1 nayi Masnoon Dua maani ke sath yaad karein',
      'Subah o shaam ki duaon ko Bookmarks mein pin kar lein',
    ],
    icon: <HeartHandshake className="w-5 h-5" />,
    accentBg: 'bg-teal-500/15 text-teal-600 dark:text-teal-400',
  },
  {
    step: 5,
    route: '/ikhtilaf',
    ctaLabelEn: 'Study Ikhtilafi Masail',
    ctaLabelRomanUr: 'Ikhtilafi Masail Samjhein',
    titleEn: 'Stage 5: Understand Juristic Differences with Wisdom & Adab',
    titleRomanUr: 'Marhala 5: Ikhtilafi Masail Ko Dalail aur Adab Se Samjhein',
    titleUr: 'مرحلہ 5: اختلافی مسائل کو دلائل اور ادب کے ساتھ سمجھیں',
    badgeEn: 'Advanced & Unity',
    badgeRomanUr: 'Tehqeeq aur Ittihad',
    descEn:
      'Once your foundation in Quran and Sunnah is strong, explore our 12 Ikhtilafi Masail studies (Rafa-ul-Yadain, Ameen, Witr, Taraweeh, etc.). Each topic presents both sides fairly in 5 steps, verified YouTube lectures, Sahih Hadith references, and the scholarly etiquette of unity.',
    descRomanUr:
      'Jab aap ki Quran o Sunnat par buniyad mazboot ho jaye, to hamare Ikhtilafi Masail section mein jayein. Yahan 12 aham masail (Rafa-ul-Yadain, Ameen, Fatiha, Taraweeh, Witr waghera) ko 5 aasan steps mein samjhaya gaya hai: dono taraf ke dalail, video clips, Sahih Hadith ke numbers aur firqawariyat se bachne ka adab.',
    descUr:
      'بنیاد مضبوط ہونے کے بعد 12 اختلافی مسائل کا 5 مراحل میں متوازن مطالعہ کریں اور اتحادِ امت کے آداب سیکھیں۔',
    tipsEn: [
      'Read all 5 steps patiently before forming an opinion',
      'Follow the strongest Sahih Hadith while respecting other valid schools',
    ],
    tipsRomanUr: [
      'Kisi bhi maslay ke 5on steps pooray parhein',
      'Sahih Hadith par amal karein aur doosre masalik ka ehtiram barqarar rakhein',
    ],
    icon: <Scale className="w-5 h-5" />,
    accentBg: 'bg-amber-500/15 text-amber-800 dark:text-amber-300',
  },
];

export const Roadmap: React.FC = () => {
  const { language } = useSettings();
  const [langMode, setLangMode] = useState<'roman' | 'en' | 'ur'>(
    language === 'ur' ? 'ur' : 'roman'
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8 pb-14">
      {/* Full-Width Hero Banner */}
      <PageHeroBanner
        imageSrc="/images/banners/roadmap-banner.png"
        badge={
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-400/30">
            <GraduationCap className="w-3 h-3" />
            <span>Deen Learning Roadmap, Mission &amp; Vision</span>
          </span>
        }
        title={
          langMode === 'ur' ? (
            <span className="font-urdu leading-relaxed" dir="rtl">
              دین سیکھنے کا مکمل روڈ میپ، ہمارا مشن اور وژن
            </span>
          ) : langMode === 'roman' ? (
            'Deen Sikhne Ka Mukammal Roadmap'
          ) : (
            'How to Learn Deen on Aafaq'
          )
        }
        subtitle={
          langMode === 'ur' ? (
            <span className="font-urdu block text-right leading-loose" dir="rtl">
              آغاز کہاں سے کریں اور مرحلہ وار کیسے آگے بڑھیں؟ 5 مراحل کا مکمل روڈ میپ۔
            </span>
          ) : langMode === 'roman' ? (
            'Shuru kahan se karein aur tarteeb se aagay kaise barhein? Quran, Science, Learning Paths, Duas aur Ikhtilafi Masail ka 5-stage safar.'
          ) : (
            'Follow our 5-stage roadmap from the Noble Quran to Science & Faith, Learning Paths, Masnoon Duas, and balanced Fiqh.'
          )
        }
      >
        {/* Language Switcher Pill */}
        <div className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-1 rounded-full border border-white/15 bg-black/40 backdrop-blur-md p-1">
          <span className="hidden sm:flex pl-2 pr-1 text-white/70 items-center">
            <Globe className="w-3.5 h-3.5" />
          </span>
          <button
            type="button"
            onClick={() => setLangMode('roman')}
            className={`flex-1 sm:flex-none h-7 px-2.5 sm:px-3 rounded-full text-[11px] font-bold flex items-center justify-center whitespace-nowrap transition-all ${
              langMode === 'roman'
                ? 'bg-brand-green text-white shadow-sm'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`}
          >
            Roman Urdu
          </button>
          <button
            type="button"
            onClick={() => setLangMode('en')}
            className={`flex-1 sm:flex-none h-7 px-2.5 sm:px-3 rounded-full text-[11px] font-bold flex items-center justify-center whitespace-nowrap transition-all ${
              langMode === 'en'
                ? 'bg-brand-green text-white shadow-sm'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLangMode('ur')}
            className={`flex-1 sm:flex-none h-7 px-3 rounded-full text-[11px] font-bold flex items-center justify-center whitespace-nowrap transition-all ${
              langMode === 'ur'
                ? 'bg-brand-green text-white shadow-sm'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`}
          >
            <span className="font-urdu leading-none pb-0.5">اردو</span>
          </button>
        </div>
      </PageHeroBanner>

      {/* ================= MISSION & VISION CARDS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Mission Card */}
        <div className="rounded-2xl sm:rounded-3xl border border-brand-green/30 bg-surface-light dark:bg-surface-dark p-5 sm:p-7 shadow-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-green/15 text-brand-green dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-green dark:text-emerald-400">
                Hamara Mission
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-text-light dark:text-text-dark">
                {langMode === 'en' ? 'Our Mission' : 'Hamara Maqsad (Mission)'}
              </h2>
            </div>
          </div>
          <p
            className={`text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed ${
              langMode === 'ur' ? 'font-urdu text-right text-base leading-loose' : ''
            }`}
            dir={langMode === 'ur' ? 'rtl' : 'ltr'}
          >
            {langMode === 'ur'
              ? 'ہمارا مشن قرآنِ مجید، مستند احادیثِ صحیحہ اور جدید سائنسی حقائق کو 100 فیصد مفت، اشتہارات سے پاک اور آف لائن پلیٹ فارم پر یکجا کرنا ہے تاکہ ہر مسلمان بغیر فرقہ واریت کے خالص دینِ اسلام کو دلیل اور شعور کے ساتھ سیکھ سکے۔'
              : langMode === 'roman'
              ? 'Hamara mission hai ke Quran-e-Majeed, Sahih Ahadees aur jadeed science ki tasdeeq-shuda maloomat ko 100% free, bina ads, aur offline-first platform par har insan tak pahunchaya jaye — taake log firqawariyat se nikal kar khalis ilm o tehqeeq ke sath Deen seekh sakein.'
              : 'Our mission is to bring verified Quranic scripture, authentic Sahih Hadith, and empirical scientific discoveries together on a 100% free, ad-free, offline-first platform—empowering Muslims to learn Deen with clarity, evidence, and zero sectarianism.'}
          </p>
        </div>

        {/* Vision Card */}
        <div className="rounded-2xl sm:rounded-3xl border border-brand-gold/30 bg-surface-light dark:bg-surface-dark p-5 sm:p-7 shadow-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-gold/15 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                Hamara Vision
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-text-light dark:text-text-dark">
                {langMode === 'en' ? 'Our Vision' : 'Hamara Khwab (Vision)'}
              </h2>
            </div>
          </div>
          <p
            className={`text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed ${
              langMode === 'ur' ? 'font-urdu text-right text-base leading-loose' : ''
            }`}
            dir={langMode === 'ur' ? 'rtl' : 'ltr'}
          >
            {langMode === 'ur'
              ? 'ہمارا وژن ایک ایسی باشعور نسل کی تعمیر ہے جو قرآن پر تدبر کرے، کائنات میں اللہ کی نشانیوں (آفاق و انفس) کو پہچانے، اور اختلافی مسائل میں نفرت کے بجائے علم، دلیل اور ادب کے ساتھ امت کو جوڑے۔'
              : langMode === 'roman'
              ? 'Hamara vision ek aisi ba-shaoor nasal tayyar karna hai jo Quran ko samajh kar parhe, kainat mein Allah ki nishaniyon (Aafaq-o-Anfus, Surah 41:53) par ghaur kare, aur ikhtilafi masail mein jhagde ke bajaye Quran o Sunnat ki roshni mein ittihad aur adab ko farogh de.'
              : 'Our vision is to nurture an enlightened generation that reflects deeply upon the Quran (Tadabbur), recognizes Allah’s signs across the horizons and within themselves (41:53), and builds unity through authentic knowledge and scholarly etiquette.'}
          </p>
        </div>
      </div>

      {/* ================= 5-STAGE LEARNING ROADMAP ================= */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 sm:p-5">
          <div className="flex items-center gap-3.5">
            <img
              src="/images/characters/muslim-scholar-student.png"
              alt="Seeker of Knowledge"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover shrink-0 border border-brand-green/20"
            />
            <div>
              <h2 className="text-lg sm:text-2xl font-bold text-text-light dark:text-text-dark flex items-center gap-2">
                <Compass className="w-5 h-5 text-brand-green dark:text-emerald-400 shrink-0" />
                <span>
                  {langMode === 'en'
                    ? '5-Stage Roadmap to Learn Deen on Aafaq'
                    : 'Website Follow Karne Ka 5-Stage Roadmap'}
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark mt-0.5">
                {langMode === 'en'
                  ? 'Follow these 5 stages in order to get the maximum benefit from Aafaq.'
                  : 'Behtareen nateejay ke liye neeche diye gaye 5 stages ko tarteeb se follow karein:'}
              </p>
            </div>
          </div>
          <span className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 text-xs font-bold shrink-0">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Step-by-Step Guide</span>
          </span>
        </div>

        <div className="space-y-4">
          {ROADMAP_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="rounded-2xl sm:rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 sm:p-7 shadow-sm hover:border-brand-green/40 transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${stage.accentBg}`}
                  >
                    {stage.icon}
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-black/5 dark:bg-white/10 text-text-light dark:text-text-dark">
                        STAGE {stage.step}
                      </span>
                      <span className="text-[11px] font-bold text-brand-green dark:text-emerald-400">
                        {langMode === 'en' ? stage.badgeEn : stage.badgeRomanUr}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-xl font-bold text-text-light dark:text-text-dark">
                      {langMode === 'en' ? stage.titleEn : stage.titleRomanUr}
                    </h3>
                    <p className="font-urdu text-sm sm:text-base text-brand-green dark:text-emerald-400 font-bold" dir="rtl">
                      {stage.titleUr}
                    </p>
                  </div>
                </div>

                <Link
                  to={stage.route}
                  className="self-start sm:self-center inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-bold shadow-xs hover:opacity-95 transition-all shrink-0"
                >
                  <span>{langMode === 'en' ? stage.ctaLabelEn : stage.ctaLabelRomanUr}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <p
                className={`text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed ${
                  langMode === 'ur' ? 'font-urdu text-right text-base leading-loose' : ''
                }`}
                dir={langMode === 'ur' ? 'rtl' : 'ltr'}
              >
                {langMode === 'ur'
                  ? stage.descUr
                  : langMode === 'roman'
                  ? stage.descRomanUr
                  : stage.descEn}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1">
                {(langMode === 'en' ? stage.tipsEn : stage.tipsRomanUr).map((tip, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-xs text-text-light dark:text-text-dark bg-background-light dark:bg-background-dark px-3 py-2.5 rounded-xl border border-border-light/60 dark:border-border-dark/60"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-green dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Roadmap;
