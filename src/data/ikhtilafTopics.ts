import { IKHTILAF_TOPICS_BATCH2 } from './ikhtilafTopicsBatch2';

export interface IkhtilafGroupPosition {
  group: string;
  groupUr: string;
  status: 'practice' | 'omit' | 'mixed';
  badge: string;
  descriptionEn: string;
  descriptionRomanUr: string;
  descriptionUr: string;
}

export interface IkhtilafArgument {
  titleEn: string;
  titleRomanUr: string;
  reference: string;
  summaryEn: string;
  summaryRomanUr: string;
  summaryUr: string;
}

export interface IkhtilafVideoClip {
  id: string; // YouTube Video ID
  title: string;
  speaker: string;
  perspective: 'Research / Sahih Hadith' | 'Hanafi / Deobandi' | 'Sunni / Barelvi' | 'Ahl-e-Hadith';
  perspectiveColor: 'emerald' | 'blue' | 'amber' | 'purple';
  descriptionRomanUr: string;
  descriptionEn: string;
  youtubeUrl: string;
}

export interface IkhtilafScholarQuote {
  scholar: string;
  era: string;
  school: string;
  stanceEn: string;
  stanceRomanUr: string;
  stanceUr: string;
}

export interface IkhtilafEvidenceItem {
  type: 'Quran' | 'Sahih Hadith';
  source: string;
  arabic?: string;
  translationEn: string;
  translationRomanUr: string;
  translationUr: string;
  noteRomanUr: string;
}

export interface IkhtilafHadithRef {
  book: string;
  number: string;
  narrator: string;
  summaryRomanUr: string;
  summaryEn: string;
}

export interface IkhtilafTopic {
  slug: string;
  titleEn: string;
  titleRomanUr: string;
  titleUr: string;
  category: string;
  categoryUr: string;
  readTime: string;
  taglineEn: string;
  taglineRomanUr: string;
  taglineUr: string;
  // Step 1: What is it & who practices it
  step1: {
    definitionEn: string;
    definitionRomanUr: string;
    definitionUr: string;
    whenPerformed: string[];
    groups: IkhtilafGroupPosition[];
  };
  // Step 2: Why some don't vs why others do
  step2: {
    whyNotEn: string;
    whyNotRomanUr: string;
    whyNotArguments: IkhtilafArgument[];
    whyYesEn: string;
    whyYesRomanUr: string;
    whyYesArguments: IkhtilafArgument[];
  };
  // Step 3: YouTube video clips
  step3: {
    introRomanUr: string;
    introEn: string;
    videos: IkhtilafVideoClip[];
  };
  // Step 4: Verified Quran & Sahih Hadith stance
  step4: {
    stanceSummaryEn: string;
    stanceSummaryRomanUr: string;
    stanceSummaryUr: string;
    evidences: IkhtilafEvidenceItem[];
    additionalHadithRefs?: IkhtilafHadithRef[];
  };
  // Step 5: Practical summary & major scholars
  step5: {
    conclusionEn: string;
    conclusionRomanUr: string;
    conclusionUr: string;
    adabNoteRomanUr: string;
    adabNoteEn: string;
    scholars: IkhtilafScholarQuote[];
  };
}

export const IKHTILAF_TOPICS: IkhtilafTopic[] = [
  {
    slug: 'rafa-ul-yadain',
    titleEn: 'Rafa-ul-Yadain in Salah',
    titleRomanUr: 'Namaz Mein Rafa-ul-Yadain (Haath Uthana)',
    titleUr: 'نماز میں رفع الیدین',
    category: 'Salah & Fiqh',
    categoryUr: 'نماز اور فقہی مسائل',
    readTime: '6 min read',
    taglineEn: 'Raising hands before Ruku, after Ruku, and when standing for the 3rd Rakah — comparing Ahl-e-Hadith, Shafi’i, Hanbali & Hanafi evidences.',
    taglineRomanUr: 'Ruku mein jate aur uthte waqt haath uthana — Ahl-e-Hadith, Shafi’i, Hanbali aur Hanafi masalik ke dalail, YouTube clips aur Sahih Hadith ki roshni mein tahqeeq.',
    taglineUr: 'رکوع میں جاتے اور اٹھتے وقت ہاتھ اٹھانا — مختلف مکاتبِ فکر کے دلائل اور صحیح احادیث کی روشنی میں تحقیق',
    step1: {
      definitionEn:
        'Rafa-ul-Yadain literally means "raising both hands" up to the shoulders or earlobes during Salah (prayer). All Muslims agree on raising the hands at the start of prayer (Takbeer-e-Tahreema). The juristic difference (Ikhtilaf) is specifically about raising the hands at three additional points: (1) before going into Ruku, (2) when rising from Ruku ("Sami’Allahu liman hamidah"), and (3) when standing up for the 3rd Rakah after the first Tashahhud.',
      definitionRomanUr:
        'Rafa-ul-Yadain ka matlab hai namaz ke dauran dono haathon ko kandhon ya kaanon ki lau tak uthana. Namaz shuru karte waqt (Takbeer-e-Tahreema par) haath uthanay par poori Ummat muttafiq hai. Ikhtilaf sirf baqi 3 maqamat par hai: (1) Ruku mein jate waqt, (2) Ruku se uthte waqt ("Sami’Allahu liman hamidah" kehte hue), aur (3) Doosri rakat ke Tashahhud ke baad teesri rakat ke liye khade hote waqt.',
      definitionUr:
        'رفع الیدین کا لغوی معنیٰ نماز کے دوران دونوں ہاتھوں کو کندھوں یا کانوں تک اٹھانا ہے۔ تکبیرِ تحریمہ کے وقت ہاتھ اٹھانے پر پوری امت کا اتفاق ہے، جبکہ اختلاف رکوع میں جاتے، رکوع سے اٹھتے اور تیسری رکعت کے لیے کھڑے ہوتے وقت ہاتھ اٹھانے میں ہے۔',
      whenPerformed: [
        'Takbeer-e-Tahreema (Opening Takbeer — Agreed by all)',
        'Before going into Ruku (Ruku mein jate waqt)',
        'Rising from Ruku (Ruku se sar uthate waqt)',
        'Standing for 3rd Rakah after 2nd Rakah Tashahhud',
      ],
      groups: [
        {
          group: 'Ahl-e-Hadith / Salafi',
          groupUr: 'اہلِ حدیث / سلفی',
          status: 'practice',
          badge: 'Karte Hain (Practice)',
          descriptionEn: 'Practice Rafa-ul-Yadain at all 4 positions as an emphasized Sunnah proven in Sahih Bukhari & Sahih Muslim.',
          descriptionRomanUr: 'Charon maqamat par Rafa-ul-Yadain karte hain aur isay Sahih Bukhari o Muslim se sabit Sunnat-e-Muakkadah samajhte hain.',
          descriptionUr: 'چاروں مقامات پر رفع الیدین کرتے ہیں اور اسے صحیح بخاری و مسلم سے ثابت سنت سمجھتے ہیں۔',
        },
        {
          group: 'Shafi’i & Hanbali Schools',
          groupUr: 'شافعی اور حنبلی مسلک',
          status: 'practice',
          badge: 'Karte Hain (Practice)',
          descriptionEn: 'Imam Shafi’i and Imam Ahmad ibn Hanbal both hold raising hands before and after Ruku as authentic Sunnah.',
          descriptionRomanUr: 'Imam Shafi’i aur Imam Ahmad bin Hanbal (RH) ke nazdeek Ruku se pehle aur baad Rafa-ul-Yadain karna masnoon aur afzal hai.',
          descriptionUr: 'امام شافعی اور امام احمد بن حنبل کے نزدیک رکوع سے پہلے اور بعد رفع الیدین کرنا مسنون ہے۔',
        },
        {
          group: 'Hanafi (Sunni Barelvi & Deobandi)',
          groupUr: 'حنفی (بریلوی و دیوبندی)',
          status: 'omit',
          badge: 'Nahi Karte (Only 1st Takbeer)',
          descriptionEn: 'Raise hands only at Takbeer-e-Tahreema, relying on the narration of Abdullah ibn Mas’ud (RA) and the practice of Kufa.',
          descriptionRomanUr: 'Sirf pehli Takbeer-e-Tahreema par haath uthate hain, aur Ruku se pehle ya baad Rafa-ul-Yadain nahi karte.',
          descriptionUr: 'صرف تکبیرِ تحریمہ پر ہاتھ اٹھاتے ہیں اور رکوع کے وقت رفع الیدین نہیں کرتے۔',
        },
        {
          group: 'Maliki School',
          groupUr: 'مالکی مسلک',
          status: 'mixed',
          badge: 'Mixed / Mashhoor: Nahi',
          descriptionEn: 'Famous narration (Ibn al-Qasim) omits it after initial Takbeer, while another narration in Al-Muwatta affirms it at Ruku.',
          descriptionRomanUr: 'Maliki fiqh ke mashhoor qaul mein sirf pehli takbeer par hai, jabke Muwatta Imam Malik ki riwayat mein Ruku par bhi zikr hai.',
          descriptionUr: 'مالکی فقہ کے مشہور قول میں صرف پہلی تکبیر پر ہے، جبکہ موطا امام مالک میں رکوع کا ذکر بھی موجود ہے۔',
        },
      ],
    },
    step2: {
      whyNotEn:
        'Why do Hanafi scholars (Sunni Barelvi & Deobandi) NOT perform Rafa-ul-Yadain at Ruku? Their primary reasoning rests on the narration of Abdullah ibn Mas’ud (RA), the practice of Kufan jurists, and the principle of preferring stillness (tuma’ninah) or viewing early raising of hands as abrogated (mansukh).',
      whyNotRomanUr:
        'Ahnaf (Sunni Barelvi aur Deobandi hazraat) Ruku ke waqt Rafa-ul-Yadain kyun nahi karte? Un ke bunyadi dalail Hazrat Abdullah bin Mas’ood (RA) ki riwayat, Kufa ke fuqaha ka amal, aur is nazariye par mabni hain ke shuru mein haath uthaya jata tha phir tark kar diya gaya.',
      whyNotArguments: [
        {
          titleEn: 'Hadith of Abdullah ibn Mas’ud (RA)',
          titleRomanUr: 'Hazrat Abdullah bin Mas’ood (RA) ki Riwayat',
          reference: 'Sunan Abu Dawud 748 / Jami’ at-Tirmidhi 257',
          summaryEn:
            'Alqamah narrated that Abdullah ibn Mas’ud (RA) said: "Shall I not lead you in the prayer of the Messenger of Allah ﷺ?" So he prayed and did not raise his hands except the first time.',
          summaryRomanUr:
            'Hazrat Abdullah bin Mas’ood (RA) ne farmaya: "Kya main tumhein Rasoolullah ﷺ jaisi namaz na parhaun?" Phir unhon ne namaz parhi aur sirf pehli martaba (Takbeer-e-Tahreema mein) haath uthaye.',
          summaryUr:
            'حضرت عبداللہ بن مسعودؓ نے فرمایا: کیا میں تمہیں رسول اللہ ﷺ کی طرح نماز نہ پڑھاؤں؟ پس انہوں نے صرف پہلی مرتبہ ہاتھ اٹھائے۔',
        },
        {
          titleEn: 'Practice of Hazrat Ali (RA) in Kufa',
          titleRomanUr: 'Hazrat Ali (RA) aur Kufa ke Ulama ka Amal',
          reference: 'Musannaf Ibn Abi Shaybah 2450',
          summaryEn:
            'Hanafi scholars cite narrations from Kufa stating that Hazrat Ali (RA) and senior companions settled on raising hands only at the opening Takbeer.',
          summaryRomanUr:
            'Ahnaf Kufa ki riwayat pesh karte hain ke Hazrat Ali (RA) aur baaz Sahaba aakhri daur mein sirf shuru ki takbeer par haath uthate the.',
          summaryUr:
            'احناف کوفہ کی روایات پیش کرتے ہیں کہ حضرت علیؓ اور بعض صحابہ آخر میں صرف پہلی تکبیر پر ہاتھ اٹھاتے تھے۔',
        },
        {
          titleEn: 'Stillness in Prayer (Tuma’ninah)',
          titleRomanUr: 'Namaz mein Sukoon aur Naskh ka Nazariya',
          reference: 'Sahih Muslim 430 (Context of greeting)',
          summaryEn:
            'They argue that extra hand movements were minimized to preserve calm focus, and that the Prophet ﷺ left repeated raising in his later years.',
          summaryRomanUr:
            'Un ka mauqaf hai ke namaz mein sukoon qaim rakhne ke liye baad mein baar baar haath uthana mansookh (tark) ho gaya tha.',
          summaryUr:
            'ان کا مؤقف ہے کہ نماز میں سکون برقرار رکھنے کے لیے بعد میں بار بار ہاتھ اٹھانا منسوخ ہو گیا تھا۔',
        },
      ],
      whyYesEn:
        'Why do Ahl-e-Hadith, Shafi’i, and Hanbali scholars perform Rafa-ul-Yadain? Because over 20 Companions—including the Ten Promised Paradise and Abdullah ibn Umar (RA)—narrated in the highest authentic books (Sahih Bukhari & Muslim) that the Prophet ﷺ consistently raised his hands before and after Ruku until his death.',
      whyYesRomanUr:
        'Ahl-e-Hadith, Shafi’i aur Hanbali ulama Rafa-ul-Yadain kyun karte hain? Kyunke 20 se zyada Sahaba-e-Kiram (bashamool Ashra Mubashra aur Abdullah bin Umar RA) se Sahih Bukhari aur Sahih Muslim mein mutawatir darjay ki riwayat maujood hain ke Nabi ﷺ ne aakhri umar tak Ruku se pehle aur baad haath uthaye.',
      whyYesArguments: [
        {
          titleEn: 'Agreed-Upon Narration of Ibn Umar (RA)',
          titleRomanUr: 'Hazrat Abdullah bin Umar (RA) ki Muttafaq Alaih Hadees',
          reference: 'Sahih al-Bukhari 735 & Sahih Muslim 390',
          summaryEn:
            'Ibn Umar (RA) explicitly reported that the Prophet ﷺ raised his hands at Takbeer-e-Tahreema, before Ruku, and when rising from Ruku—and never stopped doing so.',
          summaryRomanUr:
            'Hazrat Ibn Umar (RA) farmate hain ke Nabi ﷺ Takbeer-e-Tahreema, Ruku mein jate waqt aur Ruku se uthte waqt haath uthate the. Agar koi isay chhodta to Ibn Umar (RA) usay kankari maarte the.',
          summaryUr:
            'حضرت ابن عمرؓ فرماتے ہیں کہ نبی ﷺ تکبیرِ تحریمہ، رکوع میں جاتے اور اٹھتے وقت ہاتھ اٹھاتے تھے۔',
        },
        {
          titleEn: 'Late-Life Witness of Wail bin Hujr & Malik bin Huwayrith (RA)',
          titleRomanUr: 'Aakhri Daur ke Gawah: Wail bin Hujr aur Malik bin Huwayrith (RA)',
          reference: 'Sahih Muslim 391 / Sunan Abu Dawud 727',
          summaryEn:
            'Wail bin Hujr (RA) visited Madinah in 9–10 AH (just before the Prophet’s passing) and saw him performing Rafa-ul-Yadain—disproving the claim of abrogation.',
          summaryRomanUr:
            'Hazrat Wail bin Hujr (RA) 9 Hijri mein (Nabi ﷺ ki wafat se qareeb) Madinah aaye aur unhon ne dekha ke Nabi ﷺ Rafa-ul-Yadain kar rahe the. Is se naskh (mansookh hone) ka dawa khatam ho jata hai.',
          summaryUr:
            'حضرت وائل بن حجرؓ 9 ہجری میں مدینہ آئے اور آپ ﷺ کو رفع الیدین کرتے دیکھا، جس سے نسخ کا دعویٰ رد ہو جاتا ہے۔',
        },
        {
          titleEn: 'Scholarly Review of Ibn Mas’ud’s Narration',
          titleRomanUr: 'Ibn Mas’ood (RA) ki Riwayat par Muhadditheen ka Tabsera',
          reference: 'Juz’ Rafa al-Yadayn (Imam Bukhari) / Ibn Hibban',
          summaryEn:
            'Major Hadith masters (Imam Bukhari, Imam Ahmad, Ibn al-Mubarak, Bayhaqi) explained that a single negative report ("he did not do it once") cannot override 20+ positive eye-witness reports.',
          summaryRomanUr:
            'Muhadditheen (Imam Bukhari, Imam Ahmad, Ibn al-Mubarak) ne likha ke aik martaba na dekhne ki riwayat 20 se zyada Sahaba ke musbat mushahiday ko mansookh nahi kar sakti.',
          summaryUr:
            'محدثین کے نزدیک ایک مرتبہ نہ دیکھنے کی روایت بیس سے زائد صحابہ کے مثبت مشاہدے کو منسوخ نہیں کر سکتی۔',
        },
      ],
    },
    step3: {
      introEn:
        'Watch verified YouTube lectures from scholars across different perspectives to understand both sides clearly before reading our Quran & Hadith verification.',
      introRomanUr:
        'Mukhtalif ulama ke YouTube clips aur lectures neeche diye gaye hain. Aap thumbnail par click kar ke direct YouTube par ja kar dono taraf ke dalail sun sakte hain:',
      videos: [
        {
          id: 'TyMHVMHl_Qk',
          title: 'Rafa-ul-Yadain ki Haqeeqat | Mas’alah No. 70-b (Complete Research Lecture)',
          speaker: 'Engineer Muhammad Ali Mirza',
          perspective: 'Research / Sahih Hadith',
          perspectiveColor: 'emerald',
          descriptionEn: 'Detailed Hadith-by-Hadith comparison of Bukhari, Muslim, Abu Dawud, and Hanafi arguments.',
          descriptionRomanUr: 'Sahih Bukhari, Muslim aur Hanafi dalail ka mukammal ilmi aur tehqeeqi tajziya.',
          youtubeUrl: 'https://www.youtube.com/watch?v=TyMHVMHl_Qk',
        },
        {
          id: 'EKTTNSg6ReI',
          title: 'Rafa-ul-Yadain Karna Kaisa Hai? | Hanafi & Ikhtilaf Explanation',
          speaker: 'Mufti Tariq Masood',
          perspective: 'Hanafi / Deobandi',
          perspectiveColor: 'blue',
          descriptionEn: 'Explains the Hanafi view on why Rafa-ul-Yadain is omitted at Ruku while maintaining respect for Sahih Hadith.',
          descriptionRomanUr: 'Hanafi maslak ka mauqaf ke Ruku mein Rafa-ul-Yadain kyun nahi kiya jata aur ikhtilaf ka adab kya hai.',
          youtubeUrl: 'https://www.youtube.com/watch?v=EKTTNSg6ReI',
        },
        {
          id: 'RSjoMNqhlTs',
          title: 'Namaz Mein Rafa-ul-Yadain Ka Sharai Hukm',
          speaker: 'Mufti Muhammad Akmal (ARY Qtv)',
          perspective: 'Sunni / Barelvi',
          perspectiveColor: 'amber',
          descriptionEn: 'Sunni Hanafi fiqhi perspective explaining why both practices exist and why neither invalidates Salah.',
          descriptionRomanUr: 'Sunni Hanafi nuqta-e-nazar se sharai hukm aur namaz ki durustgi ki wazahat.',
          youtubeUrl: 'https://www.youtube.com/watch?v=RSjoMNqhlTs',
        },
        {
          id: 'XWY9xBMc1UQ',
          title: 'Kya Rafa-ul-Yadain Karna Chahiye? Na Karne Mein Koi Harj?',
          speaker: 'Dr. Zakir Naik',
          perspective: 'Ahl-e-Hadith',
          perspectiveColor: 'purple',
          descriptionEn: 'Presents the Sahih Bukhari & Muslim proofs for performing Rafa-ul-Yadain and answers common Q&A.',
          descriptionRomanUr: 'Sahih Bukhari o Muslim ki roshni mein Rafa-ul-Yadain karne ki ahmiyat aur sawal-o-jawab.',
          youtubeUrl: 'https://www.youtube.com/watch?v=XWY9xBMc1UQ',
        },
      ],
    },
    step4: {
      stanceSummaryEn:
        'When we test this issue strictly against the Quranic command to follow the Messenger ﷺ and the highest-authenticated Sahih Hadith collections (Sahih al-Bukhari & Sahih Muslim), the evidence for performing Rafa-ul-Yadain before Ruku, after Ruku, and when standing for the 3rd Rakah is overwhelming, continuous, and unbroken.',
      stanceSummaryRomanUr:
        'Jab hum Quran ke usool ("Rasool ﷺ ki itaat karo") aur Sahih Bukhari o Sahih Muslim ki mustanad ahadees ki roshni mein dekhte hain, to yeh baat bilkul wazeh aur sabit hoti hai ke Ruku mein jate waqt, Ruku se uthte waqt, aur teesri rakat ke liye khade hote waqt Rafa-ul-Yadain karna Nabi Kareem ﷺ ki pakki aur musalsal Sunnat hai.',
      stanceSummaryUr:
        'قرآنِ مجید کے اصولِ اطاعتِ رسول ﷺ اور صحیح بخاری و صحیح مسلم کی مستند احادیث کی روشنی میں یہ بات ثابت ہے کہ رکوع میں جاتے، اٹھتے اور تیسری رکعت کے لیے کھڑے ہوتے وقت رفع الیدین کرنا نبی کریم ﷺ کی ثابت شدہ اور مسلسل سنت ہے۔',
      evidences: [
        {
          type: 'Quran',
          source: 'Surah Al-Hashr (59:7)',
          arabic: 'وَمَآ ءَاتَىٰكُمُ ٱلرَّسُولُ فَخُذُوهُ وَمَا نَهَىٰكُمْ عَنْهُ فَٱنتَهُوا۟',
          translationEn: '"And whatever the Messenger has given you - take; and what he has forbidden you - refrain from."',
          translationRomanUr: '"Aur jo kuch Rasool tumhein dein usay le lo, aur jis cheez se tumhein rokein us se ruk jao."',
          translationUr: 'اور جو کچھ رسول تمہیں دیں وہ لے لو اور جس سے تمہیں روکیں اس سے رک جاؤ۔',
          noteRomanUr: 'Quran humein sikhata hai ke ibadat ka tareeqa direct Nabi ﷺ ki sabit Sunnat se lena chahiye.',
        },
        {
          type: 'Sahih Hadith',
          source: 'Sahih al-Bukhari 735 (Muttafaq Alaih)',
          arabic: 'أَنَّ رَسُولَ اللَّهِ صلى الله عليه وسلم كَانَ يَرْفَعُ يَدَيْهِ حَذْوَ مَنْكِبَيْهِ إِذَا افْتَتَحَ الصَّلاَةَ، وَإِذَا كَبَّرَ لِلرُّكُوعِ، وَإِذَا رَفَعَ رَأْسَهُ مِنَ الرُّكُوعِ رَفَعَهُمَا كَذَلِكَ أَيْضًا',
          translationEn:
            'Abdullah ibn Umar (RA) reported: "Allah’s Messenger (ﷺ) used to raise both his hands up to the level of his shoulders when opening the prayer; and on saying the Takbir for bowing (Ruku); and on raising his head from bowing he used to raise them likewise."',
          translationRomanUr:
            'Hazrat Abdullah bin Umar (RA) bayan karte hain ke Rasoolullah ﷺ jab namaz shuru karte to dono haath kandhon tak uthate, jab Ruku ke liye Takbeer kehte tab bhi uthate, aur jab Ruku se sar uthate tab bhi isi tarah dono haath uthate the.',
          translationUr:
            'حضرت عبداللہ بن عمرؓ بیان کرتے ہیں کہ رسول اللہ ﷺ نماز شروع کرتے وقت، رکوع کے لیے تکبیر کہتے وقت اور رکوع سے سر اٹھاتے وقت دونوں ہاتھ کندھوں تک اٹھاتے تھے۔',
          noteRomanUr: 'Yeh Sahih Bukhari ki sab se mazboot riwayat hai jo kisi shak ki gunjaish nahi chhodti.',
        },
        {
          type: 'Sahih Hadith',
          source: 'Sahih al-Bukhari 739 (Standing for 3rd Rakah)',
          arabic: 'وَإِذَا قَامَ مِنَ الرَّكْعَتَيْنِ رَفَعَ يَدَيْهِ',
          translationEn:
            'Nafi’ narrated from Ibn Umar (RA): "...and when he stood up after two rak’ahs, he used to raise his hands (likewise)."',
          translationRomanUr:
            'Hazrat Nafi’ (RH) Hazrat Ibn Umar (RA) se riwayat karte hain: "...aur jab Aap ﷺ do rakaton (Tashahhud) ke baad teesri rakat ke liye khade hote, to bhi dono haath uthate the."',
          translationUr:
            'حضرت نافع، ابن عمرؓ سے روایت کرتے ہیں کہ جب آپ ﷺ دو رکعتوں کے بعد کھڑے ہوتے تو بھی ہاتھ اٹھاتے تھے۔',
          noteRomanUr: 'Is se chautha maqam (teesri rakat ke liye uthte waqt Rafa-ul-Yadain) bhi Sahih Bukhari se sabit hota hai.',
        },
        {
          type: 'Sahih Hadith',
          source: 'Sahih Muslim 391a (Malik ibn al-Huwayrith RA)',
          arabic: 'كَانَ إِذَا صَلَّى كَبَّرَ وَرَفَعَ يَدَيْهِ، وَإِذَا أَرَادَ أَنْ يَرْكَعَ رَفَعَ يَدَيْهِ، وَإِذَا رَفَعَ رَأْسَهُ مِنَ الرُّكُوعِ رَفَعَ يَدَيْهِ',
          translationEn:
            'Malik ibn al-Huwayrith (RA) saw the Messenger of Allah (ﷺ) raise his hands when saying Takbir, when intending to bow (Ruku), and when raising his head from Ruku.',
          translationRomanUr:
            'Hazrat Malik bin Huwayrith (RA) ne bhi bilkul yahi gawahi di ke Nabi ﷺ Takbeer, Ruku mein jate waqt aur Ruku se uthte waqt haath uthate the.',
          translationUr:
            'حضرت مالک بن حویرثؓ نے بھی گواہی دی کہ نبی ﷺ تکبیر، رکوع میں جاتے اور رکوع سے اٹھتے وقت ہاتھ اٹھاتے تھے۔',
          noteRomanUr: 'Sahih Muslim ki yeh riwayat Ibn Umar (RA) ki hadees ki mukammal tasdeeq karti hai.',
        },
      ],
      additionalHadithRefs: [
        {
          book: 'Sahih al-Bukhari',
          number: '735',
          narrator: 'Abdullah ibn Umar (RA)',
          summaryRomanUr: 'Namaz shuru karte, Ruku mein jate aur Ruku se uthte waqt kandhon tak haath uthana (Sajdon mein nahi).',
          summaryEn: 'Raising hands to shoulders at opening Takbir, before Ruku, and rising from Ruku.',
        },
        {
          book: 'Sahih al-Bukhari',
          number: '736',
          narrator: 'Abdullah ibn Umar (RA)',
          summaryRomanUr: 'Doosri sanad se tasdeeq ke Nabi ﷺ Ruku se pehle aur baad Rafa-ul-Yadain karte the.',
          summaryEn: 'Second chain confirming raising hands before and after Ruku.',
        },
        {
          book: 'Sahih al-Bukhari',
          number: '737',
          narrator: 'Malik ibn al-Huwayrith (RA)',
          summaryRomanUr: 'Abu Qilaba bayan karte hain ke Malik bin Huwayrith (RA) ne Ruku mein jate aur uthte waqt haath uthaye aur farmaya Nabi ﷺ aisa hi karte the.',
          summaryEn: 'Malik ibn Huwayrith demonstrated Rafa-ul-Yadain before and after Ruku as the Prophet’s practice.',
        },
        {
          book: 'Sahih al-Bukhari',
          number: '738',
          narrator: 'Abdullah ibn Umar (RA)',
          summaryRomanUr: 'Takbeer-e-Tahreema, Ruku aur Sami’Allahu liman hamidah par kandhon tak haath uthane ka zikr.',
          summaryEn: 'Raising hands to shoulder level at opening, Ruku, and rising from Ruku.',
        },
        {
          book: 'Sahih al-Bukhari',
          number: '739',
          narrator: 'Nafi’ from Ibn Umar (RA)',
          summaryRomanUr: 'Ruku ke ilawa jab do rakaton (Tashahhud) ke baad teesri rakat ke liye khade hote tab bhi haath uthate the.',
          summaryEn: 'Explicitly includes raising hands when standing up after two rak’ahs.',
        },
        {
          book: 'Sahih Muslim',
          number: '390',
          narrator: 'Abdullah ibn Umar (RA)',
          summaryRomanUr: 'Kitab al-Salah mein Ruku se pehle aur baad haath uthane ki mutawatir-level sahih riwayat.',
          summaryEn: 'Authentic narration in Book of Prayer affirming Rafa-ul-Yadain at Ruku.',
        },
        {
          book: 'Sahih Muslim',
          number: '391',
          narrator: 'Malik ibn al-Huwayrith (RA)',
          summaryRomanUr: 'Kaanon ya kandhon ki lau tak haath uthana — shuru namaz, Ruku se pehle aur Ruku ke baad.',
          summaryEn: 'Raising hands up to earlobes/shoulders at Takbir, before Ruku, and after Ruku.',
        },
        {
          book: 'Sunan Abi Dawud',
          number: '722',
          narrator: 'Abdullah ibn Umar (RA)',
          summaryRomanUr: 'Takbeer-e-Tahreema aur Ruku ke waqt haath uthane ki mukammal kaifiyat.',
          summaryEn: 'Detailed description of raising hands at opening Takbir and Ruku.',
        },
        {
          book: 'Sunan Abi Dawud',
          number: '723',
          narrator: 'Wail ibn Hujr (RA)',
          summaryRomanUr: '9–10 Hijri mein Madinah aa kar Nabi ﷺ ki aakhri daur ki namaz mein Rafa-ul-Yadain dekhne ki gawahi.',
          summaryEn: 'Wail ibn Hujr witnessed the Prophet ﷺ performing Rafa-ul-Yadain in his late years.',
        },
        {
          book: 'Jami’ at-Tirmidhi',
          number: '255',
          narrator: 'Salim from Ibn Umar (RA)',
          summaryRomanUr: 'Imam Tirmidhi ne isay Hasan Sahih qarar diya ke Nabi ﷺ Ruku mein jate aur uthte waqt haath uthate the.',
          summaryEn: 'Graded Hasan Sahih by Imam Tirmidhi on raising hands before and after Ruku.',
        },
        {
          book: 'Sunan an-Nasa’i',
          number: '878',
          narrator: 'Abdullah ibn Umar (RA)',
          summaryRomanUr: 'Namaz ke aaghaz aur Ruku ke dono maqamat par Rafa-ul-Yadain, aur sajdon mein tark karne ka bayan.',
          summaryEn: 'Raising hands at opening and Ruku, and omitting between prostrations.',
        },
        {
          book: 'Sunan Ibn Majah',
          number: '858',
          narrator: 'Abdullah ibn Umar (RA)',
          summaryRomanUr: 'Sihah Sittah ki chhati kitaab mein bhi bilkul wahi Sahih riwayat kandhon tak haath uthane ke sath maujood hai.',
          summaryEn: 'Confirms raising hands parallel to shoulders at opening and Ruku.',
        },
      ],
    },
    step5: {
      conclusionEn:
        'Following the Sahih Sunnah of the Prophet ﷺ, we should perform Rafa-ul-Yadain at Takbeer-e-Tahreema, before Ruku, after Ruku, and when standing for the 3rd Rakah. It is an authentic, rewarding Sunnah proven by the highest chains of Hadith.',
      conclusionRomanUr:
        'Khulasa (Summary): Sahih Ahadees (Bukhari o Muslim) ki roshni mein humein namaz mein Rafa-ul-Yadain karna chahiye — yani Takbeer-e-Tahreema ke sath Ruku mein jate waqt, Ruku se uthte waqt aur doosri rakat ke baad teesri rakat ke liye khade hote waqt. Yeh Nabi ﷺ ki sab se zyada mustanad Sunnat hai.',
      conclusionUr:
        'خلاصہ: صحیح بخاری و مسلم کی احادیث کی روشنی میں ہمیں رکوع میں جاتے، اٹھتے اور تیسری رکعت کے لیے کھڑے ہوتے وقت رفع الیدین کرنا چاہیے۔ یہی سب سے زیادہ مستند سنت ہے۔',
      adabNoteEn:
        'Important Adab of Ikhtilaf: Performing Rafa-ul-Yadain is Sunnah (not Fard/Wajib). Therefore, the prayer of someone who does NOT perform it (following the Hanafi school) is still 100% valid. Never fight, divide masajid, or harbor hatred over this issue.',
      adabNoteRomanUr:
        'Ikhtilaf ka Adab (Zaroori Baat): Rafa-ul-Yadain Sunnat hai, Farz nahi. Is liye jo log Hanafi maslak par amal karte hue nahi karte, un ki namaz bhi durust hoti hai. Is maslay par kabhi ladaai, firqawariyat ya masjidon mein jhagda nahi karna chahiye.',
      scholars: [
        {
          scholar: 'Imam Muhammad ibn Isma’il al-Bukhari (RH)',
          era: '194–256 AH',
          school: 'Muhaddith / Author of Sahih al-Bukhari',
          stanceEn:
            'Wrote a dedicated book "Juz’ Rafa al-Yadayn" stating: "Not a single Companion of the Prophet ﷺ is authentically proven to have abandoned raising the hands at Ruku."',
          stanceRomanUr:
            'Unhon ne is par poori kitaab "Juz’ Rafa al-Yadayn" likhi aur farmaya ke kisi aik Sahabi se bhi sahih sanad se Rafa-ul-Yadain tark karna sabit nahi, balke Nabi ﷺ ne wisaal tak is par amal kiya.',
          stanceUr:
            'امام بخاریؒ نے اس موضوع پر مستقل کتاب "جزء رفع الیدین" لکھی اور فرمایا کہ کسی ایک صحابی سے بھی صحیح سند سے اس کا ترک ثابت نہیں۔',
        },
        {
          scholar: 'Imam al-Shafi’i & Imam Ahmad ibn Hanbal (RH)',
          era: '2nd–3rd Century AH',
          school: 'Shafi’i & Hanbali Imams',
          stanceEn:
            'Both great Imams of Fiqh ruled that raising hands before and after Ruku is a confirmed Sunnah of the Prophet ﷺ that every Muslim should strive to practice.',
          stanceRomanUr:
            'Dono azeem Imamon ne Sahih Ahadees ki buniyad par fatwa diya ke Ruku se pehle aur baad Rafa-ul-Yadain karna pakki Sunnat hai aur is par amal karna chahiye.',
          stanceUr:
            'امام شافعی اور امام احمد بن حنبلؒ دونوں نے صحیح احادیث کی بنا پر رکوع سے پہلے اور بعد رفع الیدین کو مؤکد سنت قرار دیا۔',
        },
        {
          scholar: 'Shah Waliullah Muhaddith Dehlawi (RH)',
          era: '1703–1762 CE',
          school: 'Grand Muhaddith of the Subcontinent',
          stanceEn:
            'In "Hujjatullah al-Balighah", he wrote that the narrations affirming Rafa-ul-Yadain are more numerous and stronger in chain, and he himself loved practicing the Sunnah while respecting Hanafi scholars.',
          stanceRomanUr:
            '"Hujjatullah al-Balighah" mein likha ke Rafa-ul-Yadain karne wali ahadees tadad aur sanad dono lihaz se zyada mazboot hain, jabke dono tareeqon ko ikhtilaf-e-masnoon mein shumar kiya.',
          stanceUr:
            'شاہ ولی اللہ محدث دہلویؒ نے "حجۃ اللہ البالغہ" میں لکھا کہ رفع الیدین والی احادیث تعداد اور سند کے اعتبار سے زیادہ مضبوط ہیں۔',
        },
        {
          scholar: 'Allama Ibn Baz & Mufti Taqi Usmani (Consensus on Respect)',
          era: 'Contemporary Scholars',
          school: 'Cross-School Scholars',
          stanceEn:
            'Allama Ibn Baz emphasized practicing Rafa-ul-Yadain as clear Sunnah; meanwhile Mufti Taqi Usmani (Hanafi) explicitly states in Dars-e-Tirmidhi that both ways are proven in Hadith and no one should criticize the other.',
          stanceRomanUr:
            'Allama Ibn Baz (RH) ne isay wazeh Sunnat qarar diya, aur Mufti Taqi Usmani (Hanafi) ne "Dars-e-Tirmidhi" mein tasleem kiya ke dono tareeqe hadees mein maujood hain aur kisi par tanqeed nahi karni chahiye.',
          stanceUr:
            'شیخ ابن بازؒ نے اسے واضح سنت قرار دیا جبکہ مفتی تقی عثمانی صاحب نے درسِ ترمذی میں لکھا کہ دونوں طریقے حدیث میں موجود ہیں اور اس پر جھگڑا نہیں کرنا چاہیے۔',
        },
      ],
    },
  },
  // ================= TOPIC 2: AMEEN BIL-JAHR =================
  {
    slug: 'ameen-bil-jahr',
    titleEn: 'Ameen bil-Jahr (Aloud vs Silent)',
    titleRomanUr: 'Namaz Mein Unchi Awaz Se Ameen Kehna (Ameen bil-Jahr)',
    titleUr: 'نماز میں آمین بالجہر (اونچی آواز سے آمین)',
    category: 'Salah & Fiqh',
    categoryUr: 'نماز اور فقہی مسائل',
    readTime: '5 min read',
    taglineEn: 'Should followers say "Ameen" aloud or softly after the Imam finishes Surah Al-Fatiha in Jahri prayers?',
    taglineRomanUr: 'Jahri namazon (Fajr, Maghrib, Isha) mein Imam ke "Walad-Daalleen" kehne ke baad unchi awaz se Ameen kehna ya aahista — dono masalik ke dalail aur Sahih Hadith se tahqeeq.',
    taglineUr: 'جہری نمازوں میں امام کے سورۃ الفاتحہ مکمل کرنے پر اونچی آواز سے آمین کہنا یا آہستہ — قرآن و حدیث کی روشنی میں تحقیق',
    step1: {
      definitionEn:
        'When the Imam finishes reciting Surah Al-Fatiha ("Ghayril-maghdubi alayhim walad-daalleen") in audible (Jahri) prayers like Fajr, Maghrib, Isha, and Jumu’ah, saying "Ameen" is agreed upon by all Muslims. The difference is whether to say it aloud (bil-Jahr) or softly (bis-Sirr).',
      definitionRomanUr:
        'Jab Imam Jahri namazon (Fajr, Maghrib, Isha, Jumu’ah) mein Surah Fatiha khatam karta hai to us ke baad "Ameen" kehne par poori Ummat muttafiq hai. Ikhtilaf sirf is baat par hai ke Ameen unchi awaz se (bil-Jahr) kahi jaye ya aahista awaz mein (bis-Sirr).',
      definitionUr:
        'جہری نمازوں میں امام کے سورۃ الفاتحہ ختم کرنے پر آمین کہنے پر سب متفق ہیں، اختلاف صرف اس بات پر ہے کہ آمین بلند آواز سے کہی جائے یا آہستہ۔',
      whenPerformed: [
        'Fajr Prayer (2 Rakaat Jahri)',
        'Maghrib Prayer (First 2 Rakaat)',
        'Isha Prayer (First 2 Rakaat)',
        'Jumu’ah, Eidain & Taraweeh',
      ],
      groups: [
        {
          group: 'Ahl-e-Hadith / Salafi',
          groupUr: 'اہلِ حدیث / سلفی',
          status: 'practice',
          badge: 'Unchi Awaz (Aloud)',
          descriptionEn: 'Say Ameen aloud together with the Imam in Jahri prayers based on Sahih Bukhari & Sahih Muslim.',
          descriptionRomanUr: 'Jahri namazon mein Imam aur Muqtadi sab mil kar buland awaz se Ameen kehte hain.',
          descriptionUr: 'جہری نمازوں میں امام اور مقتدی سب بلند آواز سے آمین کہتے ہیں۔',
        },
        {
          group: 'Shafi’i & Hanbali Schools',
          groupUr: 'شافعی اور حنبلی مسلک',
          status: 'practice',
          badge: 'Unchi Awaz (Aloud)',
          descriptionEn: 'Hold that saying Ameen aloud in audible prayers is an established Sunnah of the Prophet ﷺ.',
          descriptionRomanUr: 'Imam Shafi’i aur Imam Ahmad bin Hanbal (RH) ke nazdeek Jahri namazon mein buland awaz se Ameen kehna Sunnat hai.',
          descriptionUr: 'امام شافعی اور امام احمدؒ کے نزدیک جہری نمازوں میں بلند آواز سے آمین کہنا سنت ہے۔',
        },
        {
          group: 'Hanafi (Sunni Barelvi & Deobandi)',
          groupUr: 'حنفی (بریلوی و دیوبندی)',
          status: 'omit',
          badge: 'Aahista (Silent)',
          descriptionEn: 'Say Ameen silently (in low voice), viewing Ameen as a Dua (supplication) which is better done softly.',
          descriptionRomanUr: 'Ameen ko Dua qarar dete hue aahista (dil/halki awaz mein) kehte hain, unchi awaz se nahi.',
          descriptionUr: 'آمین کو دعا قرار دیتے ہوئے آہستہ آواز میں کہتے ہیں۔',
        },
        {
          group: 'Maliki School',
          groupUr: 'مالکی مسلک',
          status: 'mixed',
          badge: 'Silent (Followers)',
          descriptionEn: 'In the famous Maliki view, followers say Ameen silently while there are two narrations regarding the Imam.',
          descriptionRomanUr: 'Maliki maslak ke mashhoor qaul mein Muqtadi aahista Ameen kehta hai.',
          descriptionUr: 'مالکی مسلک کے مشہور قول میں مقتدی آہستہ آمین کہتا ہے۔',
        },
      ],
    },
    step2: {
      whyNotEn: 'Hanafi scholars prefer silent Ameen because Ameen means "O Allah, accept" (a Dua), and the Quran recommends making Dua humbly and quietly (7:55), supported by the narration of Shu’bah.',
      whyNotRomanUr: 'Ahnaf aahista Ameen kyun kehte hain? Kyunke Ameen ek Dua hai ("Ya Allah qubool farma"), aur Quran mein Dua aahista mangne ka hukm hai (Surah A’raf 7:55), sath hi Shu’bah ki riwayat mein "khafaa" (aahista) ke alfaz aaye hain.',
      whyNotArguments: [
        {
          titleEn: 'Quranic Etiquette of Dua',
          titleRomanUr: 'Dua Aahista Mangne ka Qurani Usool',
          reference: 'Surah Al-A’raf (7:55)',
          summaryEn: '"Call upon your Lord in humility and privately." Hanafi jurists classify Ameen as a Dua.',
          summaryRomanUr: '"Apne Rabb ko gidgida kar aur chupke se (aahista) pukaro." Ahnaf ke nazdeek Ameen Dua hai is liye aahista behtar hai.',
          summaryUr: 'اپنے رب کو عاجزی اور چپکے سے پکارو — آمین چونکہ دعا ہے اس لیے آہستہ کہنا بہتر ہے۔',
        },
        {
          titleEn: 'Narration of Wail ibn Hujr via Shu’bah',
          titleRomanUr: 'Shu’bah ki Riwayat (Khafaa biha Sautahu)',
          reference: 'Jami’ at-Tirmidhi 248 (Discussion on chain)',
          summaryEn: 'Hanafi scholars cite Shu’bah’s wording that the Prophet ﷺ lowered his voice for Ameen.',
          summaryRomanUr: 'Ahnaf Shu’bah ki riwayat pesh karte hain jis mein "aawaz past ki" ke alfaz aaye hain.',
          summaryUr: 'احناف شعبہ کی روایت پیش کرتے ہیں جس میں آواز پست کرنے کا ذکر ہے۔',
        },
      ],
      whyYesEn: 'Ahl-e-Hadith, Shafi’i, and Hanbali scholars say Ameen aloud in Jahri prayers because authentic Sahih narrations prove the Prophet ﷺ and his Companions raised their voices so much that the Masjid echoed.',
      whyYesRomanUr: 'Ahl-e-Hadith, Shafi’i aur Hanbali hazraat unchi awaz se Ameen kyun kehte hain? Kyunke Sahih Bukhari, Abu Dawud aur Ibn Majah ki sahih ahadees mein aata hai ke Nabi ﷺ aur Sahaba buland awaz se Ameen kehte the yahan tak ke masjid goonj uthti thi.',
      whyYesArguments: [
        {
          titleEn: 'Prophet ﷺ Raised His Voice for Ameen',
          titleRomanUr: 'Nabi ﷺ ka Buland Awaz se Ameen Kehna',
          reference: 'Sunan Abi Dawud 932 / Jami’ at-Tirmidhi 248',
          summaryEn: 'Wail ibn Hujr (RA) reported via Sufyan al-Thawri that when the Prophet ﷺ finished Al-Fatiha, he said "Ameen" and stretched/raised his voice.',
          summaryRomanUr: 'Wail bin Hujr (RA) bayan karte hain ke Nabi ﷺ ne Walad-Daalleen ke baad buland awaz se khinch kar "Ameen" kaha.',
          summaryUr: 'وائل بن حجرؓ بیان کرتے ہیں کہ نبی ﷺ نے بلند آواز سے کھینچ کر آمین کہی۔',
        },
        {
          titleEn: 'Masjid Echoed with Companions’ Ameen',
          titleRomanUr: 'Sahaba ki Ameen se Masjid ka Goonj Uthna',
          reference: 'Sunan Ibn Majah 853 / Sahih al-Bukhari (Ta’liq Ch. 111)',
          summaryEn: 'Ata ibn Abi Rabah said: "I met 200 Companions in this Masjid (Makkah); when the Imam said Walad-daalleen, they said Ameen so loudly that the Masjid echoed."',
          summaryRomanUr: 'Hazrat Ata (RH) farmate hain ke main ne 200 Sahaba ko dekha ke Imam ke Walad-Daalleen kehne par itni buland awaz se Ameen kehte ke masjid goonj jati thi.',
          summaryUr: 'حضرت عطاءؒ فرماتے ہیں کہ میں نے دو سو صحابہ کو دیکھا کہ ان کی آمین سے مسجد گونج اٹھتی تھی۔',
        },
      ],
    },
    step3: {
      introEn: 'Verified YouTube lectures explaining both the Sahih Hadith proofs and etiquette regarding Ameen bil-Jahr:',
      introRomanUr: 'Ameen bil-Jahr ke hawale se verified YouTube clips neeche diye gaye hain:',
      videos: [
        {
          id: 'QF7a_eJdJRY',
          title: 'Oonchi Ameen Sunnat Hai Ya Ahista Se?',
          speaker: 'Engineer Muhammad Ali Mirza',
          perspective: 'Research / Sahih Hadith',
          perspectiveColor: 'emerald',
          descriptionEn: 'Reviews the Sahih Bukhari, Abu Dawud, and Tirmidhi narrations on Ameen bil-Jahr.',
          descriptionRomanUr: 'Sahih Bukhari, Abu Dawud aur Tirmidhi ki roshni mein unchi Ameen ki tehqeeq.',
          youtubeUrl: 'https://www.youtube.com/watch?v=QF7a_eJdJRY',
        },
        {
          id: 'FYhHmtecv_g',
          title: 'Masjid Mein Oonchi Ameen Kehna — Hanafi (Barelvi & Deobandi) Perspective',
          speaker: 'Engineer Muhammad Ali Mirza',
          perspective: 'Research / Sahih Hadith',
          perspectiveColor: 'blue',
          descriptionEn: 'Addresses how to handle Ameen bil-Jahr respectfully in Hanafi masajid without conflict.',
          descriptionRomanUr: 'Hanafi masjidon mein unchi Ameen aur ikhtilaf ke adab par wazahat.',
          youtubeUrl: 'https://www.youtube.com/watch?v=FYhHmtecv_g',
        },
        {
          id: '0pS9QS7DrJA',
          title: 'Buland Awaz Se Ameen Kehna (Ameen Bil Jahar)',
          speaker: 'Qari Suhaib Ahmed Meer Muhammadi',
          perspective: 'Ahl-e-Hadith',
          perspectiveColor: 'purple',
          descriptionEn: 'Presents classical Hadith evidences for saying Ameen aloud.',
          descriptionRomanUr: 'Ahl-e-Hadith nuqta-e-nazar se Ameen bil-Jahr ke dalail.',
          youtubeUrl: 'https://www.youtube.com/watch?v=0pS9QS7DrJA',
        },
      ],
    },
    step4: {
      stanceSummaryEn:
        'Sahih Bukhari, Sahih Muslim, and Sunan collections clearly show that when the Imam says Ameen, followers should say Ameen too (with the promise of forgiveness of past sins), and in audible (Jahri) prayers the Prophet ﷺ and Sahaba said it audibly.',
      stanceSummaryRomanUr:
        'Sahih Bukhari aur Sahih Muslim ki ahadees se sabit hai ke jab Imam Ameen kahe to tum bhi Ameen kaho — aur Jahri namazon mein Nabi ﷺ aur Sahaba-e-Kiram buland awaz se Ameen kehte the (taki muqtadiyon ki Ameen farishton ki Ameen se mil jaye).',
      stanceSummaryUr:
        'صحیح بخاری و مسلم سے ثابت ہے کہ جب امام آمین کہے تو مقتدی بھی آمین کہیں اور جہری نمازوں میں نبی ﷺ اور صحابہ کرام بلند آواز سے آمین کہتے تھے۔',
      evidences: [
        {
          type: 'Sahih Hadith',
          source: 'Sahih al-Bukhari 780 & Sahih Muslim 410',
          arabic: 'إِذَا أَمَّنَ الإِمَامُ فَأَمِّنُوا، فَإِنَّهُ مَنْ وَافَقَ تَأْمِينُهُ تَأْمِينَ الْمَلاَئِكَةِ غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ',
          translationEn:
            'The Prophet (ﷺ) said: "When the Imam says Ameen, then say Ameen, for whoever’s Ameen coincides with the Ameen of the angels, all his past sins will be forgiven."',
          translationRomanUr:
            'Nabi ﷺ ne farmaya: "Jab Imam Ameen kahe to tum bhi Ameen kaho, kyunke jis ki Ameen farishton ki Ameen se mil gayi us ke pichle gunah maaf kar diye jayenge."',
          translationUr:
            'نبی ﷺ نے فرمایا: جب امام آمین کہے تو تم بھی آمین کہو، جس کی آمین فرشتوں کی آمین سے مل گئی اس کے پچھلے گناہ معاف کر دیے جائیں گے۔',
          noteRomanUr: 'Imam ka Ameen kehna muqtadi ko tabhi sunai dega jab Imam buland awaz se kahega.',
        },
        {
          type: 'Sahih Hadith',
          source: 'Sunan Abi Dawud 932 (Graded Sahih)',
          arabic: 'كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم إِذَا قَرَأَ ‏{‏غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلاَ الضَّالِّينَ‏}‏ قَالَ ‏"‏ آمِينَ ‏"‏ وَرَفَعَ بِهَا صَوْتَهُ',
          translationEn:
            'Wail ibn Hujr (RA) narrated: "When the Messenger of Allah (ﷺ) recited Ghayril-maghdubi alayhim walad-daalleen, he said Ameen and raised his voice with it."',
          translationRomanUr:
            'Hazrat Wail bin Hujr (RA) farmate hain ke jab Rasoolullah ﷺ Walad-Daalleen parhte to "Ameen" kehte aur apni awaz buland farmate.',
          translationUr:
            'حضرت وائل بن حجرؓ فرماتے ہیں کہ رسول اللہ ﷺ ولا الضالین کے بعد آمین کہتے اور اپنی آواز بلند فرماتے۔',
          noteRomanUr: 'Imam Darqutni, Imam Hakim aur Allama Albani ne is riwayat ko Sahih qarar diya hai.',
        },
      ],
      additionalHadithRefs: [
        { book: 'Sahih al-Bukhari', number: '780', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Imam ke Ameen kehne par Ameen kaho — pichle gunah maafi ki basharat.', summaryEn: 'Say Ameen when Imam says Ameen.' },
        { book: 'Sahih al-Bukhari', number: '781', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Farishte bhi aasman mein Ameen kehte hain.', summaryEn: 'Angels in heaven say Ameen simultaneously.' },
        { book: 'Sahih al-Bukhari', number: '782', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Imam ke Walad-Daalleen kehne par Ameen kehne ki fazilat.', summaryEn: 'Virtue of saying Ameen after Al-Fatiha.' },
        { book: 'Sahih Muslim', number: '410', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Muttafaq Alaih riwayat: Ameen kehne par gunahon ki maghfirat.', summaryEn: 'Agreed-upon narration on Ameen.' },
        { book: 'Sunan Abi Dawud', number: '932', narrator: 'Wail ibn Hujr (RA)', summaryRomanUr: 'Nabi ﷺ ne apni awaz buland farma kar Ameen kaha.', summaryEn: 'Prophet ﷺ raised his voice saying Ameen.' },
        { book: 'Sunan Abi Dawud', number: '933', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Imam ne unchi awaz se Ameen kaha aur pichli safon walon ne suna.', summaryEn: 'Prophet ﷺ said Ameen loudly enough for the back rows.' },
        { book: 'Jami’ at-Tirmidhi', number: '248', narrator: 'Wail ibn Hujr (RA)', summaryRomanUr: 'Imam Tirmidhi kehte hain aksar Sahaba o Tabi’een buland awaz se Ameen kehte the.', summaryEn: 'Tirmidhi notes many Companions practiced audible Ameen.' },
        { book: 'Sunan an-Nasa’i', number: '879', narrator: 'Wail ibn Hujr (RA)', summaryRomanUr: 'Walad-Daalleen ke baad buland awaz se Ameen kehne ka zikr.', summaryEn: 'Audible Ameen after Surah Al-Fatiha.' },
        { book: 'Sunan Ibn Majah', number: '853', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Masjid mein buland awaz se Ameen kehne se masjid goonj jati thi.', summaryEn: 'The Masjid echoed with Ameen.' },
        { book: 'Sunan Ibn Majah', number: '855', narrator: 'Wail ibn Hujr (RA)', summaryRomanUr: 'Sufyan al-Thawri ki sanad se buland awaz se Ameen ki tasdeeq.', summaryEn: 'Chain via Sufyan confirming raised voice for Ameen.' },
      ],
    },
    step5: {
      conclusionEn:
        'In audible (Jahri) prayers, saying Ameen aloud is the stronger Sunnah supported by Sahih Hadith and the practice of the Companions. However, silent Ameen is also permissible according to Hanafi Fiqh, and neither invalidates Salah.',
      conclusionRomanUr:
        'Khulasa: Sahih Ahadees ki roshni mein Jahri namazon (Fajr, Maghrib, Isha) mein buland awaz se Ameen kehna zyada mazboot Sunnat hai. Lekin aahista Ameen kehne walon ki namaz bhi bilkul sahi hoti hai.',
      conclusionUr:
        'خلاصہ: صحیح احادیث کی روشنی میں جہری نمازوں میں بلند آواز سے آمین کہنا زیادہ قوی سنت ہے، تاہم آہستہ آمین کہنے والوں کی نماز بھی درست ہے۔',
      adabNoteEn: 'Adab: Never shout aggressively or disturb others in prayer, and never argue in the Masjid over loud vs silent Ameen.',
      adabNoteRomanUr: 'Ikhtilaf ka Adab: Ameen itminan aur khushoo se kahein (chillana maqsood nahi), aur is par kisi se jhagda na karein.',
      scholars: [
        {
          scholar: 'Imam al-Bukhari (RH)',
          era: '194–256 AH',
          school: 'Sahih al-Bukhari',
          stanceEn: 'Dedicated a whole chapter "Bab Jahr al-Imam bit-Ta’meen" citing Ata (RA) that 200 Sahaba said Ameen aloud.',
          stanceRomanUr: 'Sahih Bukhari mein poora baab "Bab Jahr al-Imam bit-Ta’meen" qaim kiya aur 200 Sahaba ka amal naqal kiya.',
          stanceUr: 'امام بخاریؒ نے مستقل باب قائم کیا کہ امام اور مقتدی بلند آواز سے آمین کہیں۔',
        },
        {
          scholar: 'Imam at-Tirmidhi (RH)',
          era: '209–279 AH',
          school: 'Jami’ at-Tirmidhi',
          stanceEn: 'Wrote under Hadith 248 that the majority of scholars among the Companions and Tabi’een held raising the voice for Ameen.',
          stanceRomanUr: 'Tirmidhi (248) mein likha ke aksar Sahaba, Tabi’een, Imam Shafi’i aur Imam Ahmad buland awaz se Ameen ke qail hain.',
          stanceUr: 'امام ترمذیؒ نے لکھا کہ اکثر صحابہ و تابعین بلند آواز سے آمین کے قائل ہیں۔',
        },
      ],
    },
  },

  // ================= TOPIC 3: QIRA'AT KHALAF AL-IMAM =================
  {
    slug: 'qiraat-khalaf-al-imam',
    titleEn: 'Reciting Surah Al-Fatiha Behind the Imam',
    titleRomanUr: 'Imam Ke Peeche Surah Fatiha Parhna (Qira’at Khalaf al-Imam)',
    titleUr: 'امام کے پیچھے سورۃ الفاتحہ پڑھنا',
    category: 'Salah & Fiqh',
    categoryUr: 'نماز اور فقہی مسائل',
    readTime: '6 min read',
    taglineEn: 'Should a follower (Muqtadi) recite Surah Al-Fatiha behind the Imam in congregational prayer?',
    taglineRomanUr: 'Kya Jamaat ki namaz mein Muqtadi ko Imam ke peeche Surah Fatiha parhni chahiye ya chup rehna chahiye? Sahih Bukhari, Muslim aur Hanafi dalail ka muqabla.',
    taglineUr: 'جماعت کی نماز میں مقتدی کو امام کے پیچھے سورۃ الفاتحہ پڑھنی چاہیے یا خاموش رہنا چاہیے؟ قرآن و حدیث سے تحقیق',
    step1: {
      definitionEn:
        'Qira’at Khalaf al-Imam refers to whether a person praying behind an Imam in congregation (Jama’ah) must recite Surah Al-Fatiha themselves in silent (Sirri: Zuhr, Asr) and/or audible (Jahri: Fajr, Maghrib, Isha) prayers.',
      definitionRomanUr:
        'Jab hum Jamaat ke sath namaz parhte hain to kya Muqtadi (peeche khade hone wala) khud Surah Fatiha parhega ya Imam ki qiraat us ke liye kafi hai? Yeh ikhtilaf khas taur par Sirri (Zuhr, Asr) aur Jahri (Fajr, Maghrib, Isha) namazon mein hota hai.',
      definitionUr:
        'جماعت کی نماز میں مقتدی خود سورۃ الفاتحہ پڑھے گا یا امام کی قراءت اس کے لیے کافی ہے؟ یہ فقہی اختلاف سری اور جہری نمازوں میں پایا جاتا ہے۔',
      whenPerformed: [
        'Sirri Prayers (Zuhr & Asr — Silent)',
        'Jahri Prayers (Fajr, Maghrib & Isha — Audible)',
        '3rd & 4th Rakah of Maghrib/Isha',
        'Jumu’ah & Eid Prayers',
      ],
      groups: [
        {
          group: 'Ahl-e-Hadith & Shafi’i School',
          groupUr: 'اہلِ حدیث اور شافعی مسلک',
          status: 'practice',
          badge: 'Har Rakah Mein Farz',
          descriptionEn: 'Recite Surah Al-Fatiha in every Rakah (both silent and audible prayers), citing "La salata illa bi-Fatihatil-Kitab".',
          descriptionRomanUr: 'Sirri aur Jahri dono namazon ki har rakat mein Muqtadi Surah Fatiha parhta hai (Sahih Bukhari 756 ki roshni mein).',
          descriptionUr: 'سری اور جہری دونوں نمازوں کی ہر رکعت میں مقتدی سورۃ الفاتحہ پڑھتا ہے۔',
        },
        {
          group: 'Hanbali & Maliki Schools',
          groupUr: 'حنبلی اور مالکی مسلک',
          status: 'mixed',
          badge: 'Sirri Mein Haan / Jahri Mein Chup',
          descriptionEn: 'Recite Surah Al-Fatiha in silent prayers (Zuhr, Asr), and listen silently when the Imam recites aloud.',
          descriptionRomanUr: 'Sirri namazon (Zuhr, Asr) mein parhte hain, jabke Jahri namazon mein jab Imam buland awaz se parhe to chup sunte hain.',
          descriptionUr: 'سری نمازوں میں پڑھتے ہیں جبکہ جہری نمازوں میں امام کی تلاوت غور سے سنتے ہیں۔',
        },
        {
          group: 'Hanafi (Sunni Barelvi & Deobandi)',
          groupUr: 'حنفی (بریلوی و دیوبندی)',
          status: 'omit',
          badge: 'Imam ki Qiraat Kafi',
          descriptionEn: 'Do not recite behind the Imam in either silent or audible prayers, relying on Quran 7:204 and "The Imam’s recitation is his recitation".',
          descriptionRomanUr: 'Imam ke peeche Muqtadi qiraat nahi karta (na Sirri mein na Jahri mein), balke chup khada rehta hai.',
          descriptionUr: 'امام کے پیچھے مقتدی قراءت نہیں کرتا بلکہ خاموش کھڑا رہتا ہے۔',
        },
      ],
    },
    step2: {
      whyNotEn: 'Hanafi scholars cite Quran 7:204 ("When the Quran is recited, listen to it and be silent") and the narration "Whoever has an Imam, the Imam’s recitation is his recitation."',
      whyNotRomanUr: 'Ahnaf Imam ke peeche Surah Fatiha kyun nahi parhte? Woh Surah Al-A’raf (7:204) ki ayat pesh karte hain ke jab Quran parha jaye to chup raho, aur hadees: "Jis ka Imam ho to Imam ki qiraat us ki qiraat hai."',
      whyNotArguments: [
        {
          titleEn: 'Quranic Command to Listen Silently',
          titleRomanUr: 'Tilawat ke Waqt Chup Rehne ka Hukum',
          reference: 'Surah Al-A’raf (7:204)',
          summaryEn: '"So when the Quran is recited, then listen to it and pay attention that you may receive mercy."',
          summaryRomanUr: '"Jab Quran parha jaye to usay ghaur se suno aur chup raho taake tum par reham kiya jaye."',
          summaryUr: 'جب قرآن پڑھا جائے تو اسے غور سے سنو اور خاموش رہو۔',
        },
        {
          titleEn: 'Imam’s Recitation Suffices for Follower',
          titleRomanUr: 'Imam ki Qiraat Muqtadi ki Qiraat Hai',
          reference: 'Sunan Ibn Majah 850 / Musnad Ahmad',
          summaryEn: 'Jabir (RA) narrated: "Whoever has an Imam, then the Imam’s recitation is his recitation." (Note: Muhadditheen discussed its chain).',
          summaryRomanUr: '"Jis ka Imam ho to Imam ki qiraat hi us ki qiraat hai." (Muhadditheen ne is ki sanad par kalam kiya hai).',
          summaryUr: 'جس کا امام ہو تو امام کی قراءت ہی اس کی قراءت ہے۔',
        },
      ],
      whyYesEn: 'Ahl-e-Hadith and Shafi’i scholars emphasize that the Prophet ﷺ explicitly declared: "There is no prayer for the one who does not recite Surah Al-Fatiha", and even in audible prayers he instructed companions to recite only Al-Fatiha.',
      whyYesRomanUr: 'Ahl-e-Hadith aur Shafi’i hazraat kyun parhte hain? Kyunke Sahih Bukhari (756) mein farman-e-Nabawi ﷺ hai: "Us shakhs ki koi namaz nahi jis ne Surah Fatiha na parhi" — aur Jahri namazon mein bhi Nabi ﷺ ne sirf Surah Fatiha parhne ki ijazat di.',
      whyYesArguments: [
        {
          titleEn: 'No Prayer Without Surah Al-Fatiha',
          titleRomanUr: 'Surah Fatiha ke Baghair Namaz Nahi',
          reference: 'Sahih al-Bukhari 756 & Sahih Muslim 394',
          summaryEn: 'Ubadah ibn al-Samit (RA) narrated: "There is no prayer for the one who does not recite the Opening of the Book (Al-Fatiha)."',
          summaryRomanUr: '"Us shakhs ki namaz nahi hoti jis ne Surah Fatiha na parhi."',
          summaryUr: 'اس شخص کی نماز نہیں جس نے سورۃ الفاتحہ نہ پڑھی۔',
        },
        {
          titleEn: 'Exception Specifically Made for Al-Fatiha Behind Imam',
          titleRomanUr: 'Imam ke Peeche Sirf Surah Fatiha Parhne ka Hukm',
          reference: 'Sunan Abi Dawud 823 / Jami’ at-Tirmidhi 311',
          summaryEn: 'When the Prophet ﷺ asked why they recited behind him in Fajr, he said: "Do not do so except for the Opening of the Book (Al-Fatiha), for there is no prayer for one who does not recite it."',
          summaryRomanUr: 'Nabi ﷺ ne Fajr ki namaz mein farmaya: "Mere peeche kuch mat parha karo siwaye Surah Fatiha ke, kyunke is ke baghair namaz nahi hoti."',
          summaryUr: 'نبی ﷺ نے فرمایا: میرے پیچھے کچھ نہ پڑھا کرو سوائے سورۃ الفاتحہ کے، کیونکہ اس کے بغیر نماز نہیں ہوتی۔',
        },
      ],
    },
    step3: {
      introEn: 'Watch verified YouTube explanations from both perspectives:',
      introRomanUr: 'Imam ke peeche Surah Fatiha parhne ke maslay par verified YouTube lectures:',
      videos: [
        {
          id: 'Qaqb9x4Qtm0',
          title: '84-Mas’alah: Fateha Khalf-ul-Imam ka Tahqeeqi Jaizah',
          speaker: 'Engineer Muhammad Ali Mirza',
          perspective: 'Research / Sahih Hadith',
          perspectiveColor: 'emerald',
          descriptionEn: 'Comprehensive analysis of Sahih Bukhari, Muslim, Abu Dawud, and Hanafi evidences.',
          descriptionRomanUr: 'Sahih Bukhari, Muslim aur Hanafi dalail ka mukammal ilmi tajziya.',
          youtubeUrl: 'https://www.youtube.com/watch?v=Qaqb9x4Qtm0',
        },
        {
          id: '3vYn2SzUZnw',
          title: 'Imam Ke Peeche Surah Fatiha Parhna — Hanafi Perspective',
          speaker: 'Mufti Tariq Masood',
          perspective: 'Hanafi / Deobandi',
          perspectiveColor: 'blue',
          descriptionEn: 'Explains the Hanafi juristic approach and tolerance between schools.',
          descriptionRomanUr: 'Hanafi nuqta-e-nazar aur fiqhi ikhtilaf ki wazahat.',
          youtubeUrl: 'https://www.youtube.com/watch?v=3vYn2SzUZnw',
        },
      ],
    },
    step4: {
      stanceSummaryEn:
        'The strongest Sahih Hadith evidence shows that reciting Surah Al-Fatiha softly (to oneself) behind the Imam—especially in silent prayers (Zuhr, Asr) and during pauses or quietly in Jahri prayers—is directly commanded by the Prophet ﷺ.',
      stanceSummaryRomanUr:
        'Sahih Bukhari (756), Sahih Muslim (394, 395) aur Abu Dawud (823) ki roshni mein Muqtadi ka Imam ke peeche aahista (dil mein/halki awaz se) Surah Fatiha parhna sab se mazboot aur mehfooz amal hai.',
      stanceSummaryUr:
        'صحیح بخاری و مسلم اور ابوداؤد کی احادیث کی روشنی میں امام کے پیچھے مقتدی کا آہستہ آواز سے سورۃ الفاتحہ پڑھنا سب سے محفوظ اور قوی عمل ہے۔',
      evidences: [
        {
          type: 'Sahih Hadith',
          source: 'Sahih al-Bukhari 756 & Sahih Muslim 394',
          arabic: 'لاَ صَلاَةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ',
          translationEn: 'The Messenger of Allah (ﷺ) said: "There is no prayer for whoever does not recite Fatihatil-Kitab (Surah Al-Fatiha)."',
          translationRomanUr: 'Rasoolullah ﷺ ne farmaya: "Us shakhs ki namaz nahi jis ne Surah Fatiha na parhi."',
          translationUr: 'رسول اللہ ﷺ نے فرمایا: اس شخص کی نماز نہیں جس نے سورۃ الفاتحہ نہ پڑھی۔',
          noteRomanUr: 'Yeh Sahih Bukhari aur Sahih Muslim dono ki Muttafaq Alaih hadees hai.',
        },
        {
          type: 'Sahih Hadith',
          source: 'Sahih Muslim 395a (Abu Hurairah RA)',
          arabic: 'مَنْ صَلَّى صَلاَةً لَمْ يَقْرَأْ فِيهَا بِأُمِّ الْقُرْآنِ فَهْىَ خِدَاجٌ ثَلاَثًا غَيْرُ تَمَامٍ',
          translationEn: 'Abu Hurairah (RA) narrated: "Whoever offers a prayer in which he does not recite Umm al-Quran (Al-Fatiha), it is deficient (repeated 3 times) — incomplete." When asked "What if we are behind an Imam?", he replied: "Recite it to yourself (silently)."',
          translationRomanUr: 'Hazrat Abu Hurairah (RA) ne farmaya ke jis namaz mein Surah Fatiha na parhi jaye woh naqis (adhoori) hai. Jab un se poocha gaya ke jab hum Imam ke peeche hon tab? To unhon ne farmaya: "Apne dil/jee mein (aahista) parh liya karo."',
          translationUr: 'حضرت ابوہریرہؓ نے فرمایا: جس نماز میں سورۃ الفاتحہ نہ پڑھی جائے وہ ناقص ہے۔ پوچھا گیا امام کے پیچھے ہوں تو؟ فرمایا: اپنے جی میں آہستہ پڑھ لیا کرو۔',
          noteRomanUr: 'Sahih Muslim ki yeh hadees bilkul saf faisla kar deti hai.',
        },
      ],
      additionalHadithRefs: [
        { book: 'Sahih al-Bukhari', number: '756', narrator: 'Ubadah ibn al-Samit (RA)', summaryRomanUr: 'Surah Fatiha ke baghair namaz nahi hoti.', summaryEn: 'No prayer without Al-Fatiha.' },
        { book: 'Sahih al-Bukhari', number: '757', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Har rakat mein qiraat wajib hai.', summaryEn: 'Recitation is required in every rak’ah.' },
        { book: 'Sahih Muslim', number: '394', narrator: 'Ubadah ibn al-Samit (RA)', summaryRomanUr: 'Fatihatil-Kitab ki farziyat par muttafaq alaih riwayat.', summaryEn: 'Agreed-upon Hadith on Al-Fatiha.' },
        { book: 'Sahih Muslim', number: '395', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Imam ke peeche aahista (fi nafsik) Surah Fatiha parhne ka hukm.', summaryEn: 'Recite it to yourself behind the Imam.' },
        { book: 'Sahih Muslim', number: '404', narrator: 'Abu Musa al-Ash’ari (RA)', summaryRomanUr: 'Jab Imam qiraat kare to chup raho (Context: Surah Fatiha ke ilawa qiraat).', summaryEn: 'Be silent when Imam recites.' },
        { book: 'Sunan Abi Dawud', number: '822', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Imam ke peeche qiraat ke maslay ki wazahat.', summaryEn: 'Clarification on reciting behind Imam.' },
        { book: 'Sunan Abi Dawud', number: '823', narrator: 'Ubadah ibn al-Samit (RA)', summaryRomanUr: 'Fajr mein farmaya: Mere peeche sirf Surah Fatiha parho.', summaryEn: 'Do not recite behind me except Al-Fatiha.' },
        { book: 'Jami’ at-Tirmidhi', number: '311', narrator: 'Ubadah ibn al-Samit (RA)', summaryRomanUr: 'Imam Tirmidhi ne isay Hasan qarar diya.', summaryEn: 'Graded Hasan by Imam Tirmidhi.' },
        { book: 'Sunan an-Nasa’i', number: '910', narrator: 'Ubadah ibn al-Samit (RA)', summaryRomanUr: 'Fajr ki namaz mein Surah Fatiha ki qiraat ka bayan.', summaryEn: 'Reciting Al-Fatiha in Fajr behind Imam.' },
        { book: 'Sunan Ibn Majah', number: '837', narrator: 'Ubadah ibn al-Samit (RA)', summaryRomanUr: 'Umm al-Quran ke baghair namaz mukammal nahi.', summaryEn: 'Prayer is incomplete without Al-Fatiha.' },
      ],
    },
    step5: {
      conclusionEn:
        'Reciting Surah Al-Fatiha quietly to yourself behind the Imam (especially during pauses or softly while keeping focus) follows the safest and strongest Sahih Hadith path.',
      conclusionRomanUr:
        'Khulasa: Sahih Muslim (395) aur Abu Dawud (823) ke mutabiq Imam ke peeche aahista awaz mein sirf Surah Fatiha parh lena sab se mehfooz aur mazboot amal hai.',
      conclusionUr:
        'خلاصہ: صحیح مسلم اور ابوداؤد کی احادیث کے مطابق امام کے پیچھے آہستہ آواز سے سورۃ الفاتحہ پڑھ لینا سب سے محفوظ اور قوی عمل ہے۔',
      adabNoteEn: 'Adab: This is a classical disagreement between major Imams (Abu Hanifa vs Shafi’i). Respect both views and never declare anyone’s prayer invalid.',
      adabNoteRomanUr: 'Ikhtilaf ka Adab: Yeh Imamon ka purana ilmi ikhtilaf hai. Dono taraf ke musalliyon ki namaz durust hai, is par kisi ki takfeer ya tanqeed na karein.',
      scholars: [
        {
          scholar: 'Imam al-Bukhari & Imam al-Shafi’i (RH)',
          era: '2nd–3rd Century AH',
          school: 'Muhadditheen & Shafi’iyyah',
          stanceEn: 'Held that reciting Al-Fatiha is obligatory in every Rakah for both the Imam and the follower.',
          stanceRomanUr: 'Imam aur Muqtadi dono par har rakat mein Surah Fatiha parhna farz/wajib qarar diya.',
          stanceUr: 'امام اور مقتدی دونوں پر ہر رکعت میں سورۃ الفاتحہ پڑھنا ضروری قرار دیا۔',
        },
        {
          scholar: 'Imam Abu Hanifa (RH)',
          era: '80–150 AH',
          school: 'Hanafi Fiqh',
          stanceEn: 'Held that listening silently to the Imam suffices for the follower, prioritizing Quran 7:204.',
          stanceRomanUr: 'Surah A’raf (7:204) ki buniyad par Imam ke peeche chup rehne ko tarjeeh di.',
          stanceUr: 'سورۃ الاعراف کی آیت کی بنیاد پر امام کے پیچھے خاموش رہنے کو ترجیح دی۔',
        },
      ],
    },
  },

  // ================= TOPIC 4: HAATH BANDHNA (CHEST VS NAVEL) =================
  {
    slug: 'hath-bandhna-qiyam',
    titleEn: 'Placing Hands in Salah (Chest vs Below Navel)',
    titleRomanUr: 'Namaz Mein Haath Bandhna (Seene Par vs Naaf Ke Neeche)',
    titleUr: 'نماز میں ہاتھ باندھنا (سینے پر یا ناف کے نیچے)',
    category: 'Salah & Fiqh',
    categoryUr: 'نماز اور فقہی مسائل',
    readTime: '5 min read',
    taglineEn: 'Where should hands be placed during Qiyam (standing) in Salah — on the chest, above the navel, or below the navel?',
    taglineRomanUr: 'Qiyam mein dayein haath ko bayein haath par kahan rakha jaye — seenay par, naaf ke ooper ya naaf ke neeche? Mustanad ahadees ki roshni mein wazahat.',
    taglineUr: 'قیام میں ہاتھ سینے پر باندھے جائیں یا ناف کے نیچے؟ تمام مکاتبِ فکر کے دلائل اور احادیث کا جائزہ',
    step1: {
      definitionEn:
        'All four Sunni schools of thought agree on placing the right hand over the left hand during Qiyam (standing in prayer) — except a famous Maliki view of keeping hands at the sides (Irsal). The difference among Hanafi, Shafi’i, Hanbali, and Ahl-e-Hadith is the exact height: on the chest, above the navel, or below the navel.',
      definitionRomanUr:
        'Namaz ke Qiyam mein dayein (right) haath ko bayein (left) haath par rakhne par aksar Ummat muttafiq hai. Ikhtilaf sirf is baat par hai ke haath seenay par bandhe jayein, naaf ke ooper ya naaf ke neeche.',
      definitionUr:
        'قیام میں دایاں ہاتھ بائیں ہاتھ پر رکھنے پر جمہور امت متفق ہے، اختلاف صرف جگہ پر ہے کہ سینے پر باندھے جائیں یا ناف کے نیچے۔',
      whenPerformed: [
        'Standing in Qiyam after Takbeer-e-Tahreema',
        'During recitation of Al-Fatiha & Surah',
        'Right palm/forearm over left wrist/forearm',
      ],
      groups: [
        {
          group: 'Ahl-e-Hadith / Salafi',
          groupUr: 'اہلِ حدیث / سلفی',
          status: 'practice',
          badge: 'Seene Par (On Chest)',
          descriptionEn: 'Place hands on the chest, citing Sahih Ibn Khuzaymah (479) and Abu Dawud (759).',
          descriptionRomanUr: 'Haath seenay par bandhte hain (Sahih Ibn Khuzaymah 479 aur Abu Dawud 759 ki roshni mein).',
          descriptionUr: 'صحیح ابن خزیمہ اور ابوداؤد کی روایت کے مطابق سینے پر ہاتھ باندھتے ہیں۔',
        },
        {
          group: 'Shafi’i School',
          groupUr: 'شافعی مسلک',
          status: 'practice',
          badge: 'Seene ke Neeche / Naaf se Ooper',
          descriptionEn: 'Place hands below the chest and above the navel.',
          descriptionRomanUr: 'Seenay se neeche aur naaf se ooper haath bandhte hain.',
          descriptionUr: 'سینے سے نیچے اور ناف سے اوپر ہاتھ باندھتے ہیں۔',
        },
        {
          group: 'Hanafi (Sunni Barelvi & Deobandi)',
          groupUr: 'حنفی (بریلوی و دیوبندی)',
          status: 'omit',
          badge: 'Naaf ke Neeche (Below Navel)',
          descriptionEn: 'Men place hands below the navel (women on the chest), citing narrations of Hazrat Ali (RA).',
          descriptionRomanUr: 'Mard naaf ke neeche (aur khawateen seenay par) haath bandhti hain.',
          descriptionUr: 'مرد ناف کے نیچے اور خواتین سینے پر ہاتھ باندھتی ہیں۔',
        },
        {
          group: 'Hanbali School',
          groupUr: 'حنبلی مسلک',
          status: 'mixed',
          badge: 'Below Navel or Chest',
          descriptionEn: 'Imam Ahmad allowed placing hands either below the navel or above it/on the chest.',
          descriptionRomanUr: 'Imam Ahmad bin Hanbal (RH) ke nazdeek naaf ke neeche aur seenay par dono jaiz hain.',
          descriptionUr: 'امام احمدؒ کے نزدیک ناف کے نیچے اور سینے پر دونوں جائز ہیں۔',
        },
      ],
    },
    step2: {
      whyNotEn: 'Hanafi scholars place hands below the navel based on a narration attributed to Hazrat Ali (RA) in Sunan Abi Dawud (756) saying: "It is from the Sunnah to place the palm over the palm below the navel."',
      whyNotRomanUr: 'Ahnaf naaf ke neeche haath kyun bandhte hain? Woh Sunan Abi Dawud (756) mein Hazrat Ali (RA) ka qaul pesh karte hain ke "Sunnat yeh hai ke hatheli ko hatheli par rakh kar naaf ke neeche bandha jaye" (halanke Muhadditheen ne is ki sanad ko zaeef kaha hai).',
      whyNotArguments: [
        {
          titleEn: 'Athar of Hazrat Ali (RA)',
          titleRomanUr: 'Hazrat Ali (RA) se Mansoob Riwayat',
          reference: 'Sunan Abi Dawud 756',
          summaryEn: 'Abu Juhayfah reported that Ali (RA) said: "It is Sunnah to place the palm on the palm in prayer below the navel." (Graded weak by Imam Ahmad, Nawawi & others due to Abdur-Rahman ibn Ishaq al-Kufi).',
          summaryRomanUr: 'Sunan Abi Dawud (756) mein Hazrat Ali (RA) se riwayat hai ke naaf ke neeche haath bandhna Sunnat hai (is ke ek rawi par Muhadditheen ne jarah ki hai).',
          summaryUr: 'سنن ابوداؤد میں حضرت علیؓ سے ناف کے نیچے ہاتھ باندھنے کی روایت منقول ہے۔',
        },
      ],
      whyYesEn: 'Ahl-e-Hadith and Shafi’i scholars place hands on the chest (or above the navel) because Sahih al-Bukhari (740) mentions placing right hand over left forearm, and Sahih Ibn Khuzaymah (479) & Abu Dawud (759) explicitly mention "on his chest".',
      whyYesRomanUr: 'Seenay par haath kyun bandhte hain? Sahih Bukhari (740) mein haath bandhne ka hukm hai, aur Sahih Ibn Khuzaymah (479) o Abu Dawud (759) mein saf "Ala Sadrihi" (seenay par) ke alfaz aaye hain.',
      whyYesArguments: [
        {
          titleEn: 'Placing Hands on the Chest',
          titleRomanUr: 'Seenay Par Haath Bandhne ki Sareeh Riwayat',
          reference: 'Sahih Ibn Khuzaymah 479 / Sunan Abi Dawud 759',
          summaryEn: 'Wail ibn Hujr (RA) reported: "I prayed with the Prophet ﷺ and he placed his right hand over his left hand on his chest."',
          summaryRomanUr: 'Hazrat Wail bin Hujr (RA) farmate hain: "Main ne Nabi ﷺ ke sath namaz parhi to Aap ﷺ ne apna dayaan haath bayein haath par apne seenay par rakha."',
          summaryUr: 'حضرت وائل بن حجرؓ فرماتے ہیں کہ نبی ﷺ نے دایاں ہاتھ بائیں ہاتھ پر اپنے سینے پر رکھا۔',
        },
      ],
    },
    step3: {
      introEn: 'Watch verified YouTube clips explaining both views:',
      introRomanUr: 'Namaz mein haath bandhne ke maslay par verified YouTube clips:',
      videos: [
        {
          id: '-f8UsIX_ZRg',
          title: 'Namaz Mein Hath Kahan Bandhe Jayen — Naaf Se Neeche Ya Ooper?',
          speaker: 'Engineer Muhammad Ali Mirza',
          perspective: 'Research / Sahih Hadith',
          perspectiveColor: 'emerald',
          descriptionEn: 'Compares Bukhari, Ibn Khuzaymah, and Abu Dawud chains on hand placement.',
          descriptionRomanUr: 'Bukhari, Ibn Khuzaymah aur Abu Dawud ki asnad ka tehqeeqi jaiza.',
          youtubeUrl: 'https://www.youtube.com/watch?v=-f8UsIX_ZRg',
        },
        {
          id: 'NIm-dr6MZlA',
          title: 'Namaz Me Hath Kahan Bandhe? (Hanafi & Ikhtilaf Adab)',
          speaker: 'Mufti Tariq Masood',
          perspective: 'Hanafi / Deobandi',
          perspectiveColor: 'blue',
          descriptionEn: 'Explains why Hanafis tie below the navel and why there is broad flexibility in this Sunnah.',
          descriptionRomanUr: 'Hanafi mauqaf aur is baat ki wazahat ke dono tareeqon se namaz ho jati hai.',
          youtubeUrl: 'https://www.youtube.com/watch?v=NIm-dr6MZlA',
        },
      ],
    },
    step4: {
      stanceSummaryEn:
        'Sahih Bukhari & Sahih Muslim establish placing the right hand over the left hand/forearm (without specifying a rigid spot), while Ibn Khuzaymah (479) and Abu Dawud (759) have the stronger specific chain pointing to the chest / upper abdomen.',
      stanceSummaryRomanUr:
        'Sahih Bukhari (740) mein sirf dayein haath ko bayein kalai par rakhne ka zikr hai (jagah ki qaid nahi), jabke sanad ke lihaz se seenay par (Ibn Khuzaymah 479) ya naaf se ooper rakhne wali riwayat zyada mazboot hain.',
      stanceSummaryUr:
        'صحیح بخاری میں صرف دایاں ہاتھ بائیں کلائی پر رکھنے کا حکم ہے، جبکہ سند کے اعتبار سے سینے پر باندھنے کی روایت زیادہ قوی ہے۔',
      evidences: [
        {
          type: 'Sahih Hadith',
          source: 'Sahih al-Bukhari 740 (Sahl ibn Sa’d RA)',
          arabic: 'كَانَ النَّاسُ يُؤْمَرُونَ أَنْ يَضَعَ الرَّجُلُ الْيَدَ الْيُمْنَى عَلَى ذِرَاعِهِ الْيُسْرَى فِي الصَّلاَةِ',
          translationEn: 'Sahl ibn Sa’d (RA) narrated: "The people were ordered to place the right hand on the left forearm in the prayer."',
          translationRomanUr: 'Hazrat Sahl bin Sa’d (RA) farmate hain: "Logon ko hukm diya jata tha ke namaz mein apna dayaan haath apni bayein kalai/bazoo par rakhein."',
          translationUr: 'حضرت سہل بن سعدؓ فرماتے ہیں کہ لوگوں کو حکم دیا جاتا تھا کہ نماز میں دایاں ہاتھ بائیں بازو پر رکھیں۔',
          noteRomanUr: 'Sahih Bukhari mein asal Sunnat haath bandhna hai; jagah par ulama mein wus’at hai.',
        },
        {
          type: 'Sahih Hadith',
          source: 'Sahih Ibn Khuzaymah 479 (Wail ibn Hujr RA)',
          arabic: 'صَلَّيْتُ مَعَ رَسُولِ اللَّهِ صلى الله عليه وسلم فَوَضَعَ يَدَهُ الْيُمْنَى عَلَى يَدِهِ الْيُسْرَى عَلَى صَدْرِهِ',
          translationEn: 'Wail ibn Hujr (RA): "I prayed with the Messenger of Allah ﷺ and he placed his right hand over his left hand on his chest."',
          translationRomanUr: 'Wail bin Hujr (RA) ne Nabi ﷺ ko seenay par haath bandhte hue dekha.',
          translationUr: 'حضرت وائل بن حجرؓ نے نبی ﷺ کو سینے پر ہاتھ باندھتے دیکھا۔',
          noteRomanUr: 'Allama Albani aur kai Muhadditheen ne isay Hasan/Sahih qarar diya hai.',
        },
      ],
      additionalHadithRefs: [
        { book: 'Sahih al-Bukhari', number: '740', narrator: 'Sahl ibn Sa’d (RA)', summaryRomanUr: 'Dayein haath ko bayein bazoo/kalai par rakhne ka hukm.', summaryEn: 'Placing right hand over left forearm.' },
        { book: 'Sahih Muslim', number: '401', narrator: 'Wail ibn Hujr (RA)', summaryRomanUr: 'Nabi ﷺ ne Takbeer ke baad dayaan haath bayein par rakha.', summaryEn: 'Placed right hand over left.' },
        { book: 'Sahih Ibn Khuzaymah', number: '479', narrator: 'Wail ibn Hujr (RA)', summaryRomanUr: 'Seenay par (Ala Sadrihi) haath bandhne ki riwayat.', summaryEn: 'Explicit mention of on the chest.' },
        { book: 'Sunan Abi Dawud', number: '755', narrator: 'Ibn Mas’ud (RA)', summaryRomanUr: 'Baein haath ko dayein se pakadna.', summaryEn: 'Grasping left hand with right.' },
        { book: 'Sunan Abi Dawud', number: '756', narrator: 'Ali ibn Abi Talib (RA)', summaryRomanUr: 'Naaf ke neeche haath bandhne ka athar (Hanafi dalil).', summaryEn: 'Below the navel narration.' },
        { book: 'Sunan Abi Dawud', number: '759', narrator: 'Tawus (RH)', summaryRomanUr: 'Nabi ﷺ seenay par haath rakhte the (Mursal Sahih).', summaryEn: 'Prophet ﷺ placed hands on his chest.' },
        { book: 'Sunan an-Nasa’i', number: '887', narrator: 'Ibn Mas’ud (RA)', summaryRomanUr: 'Qiyam mein dayaan haath bayein par rakhna.', summaryEn: 'Right hand over left in Qiyam.' },
        { book: 'Sunan an-Nasa’i', number: '888', narrator: 'Wail ibn Hujr (RA)', summaryRomanUr: 'Dayein haath ko bayein kalai aur jor par rakhna.', summaryEn: 'Placing on left wrist and forearm.' },
        { book: 'Sunan an-Nasa’i', number: '889', narrator: 'Wail ibn Hujr (RA)', summaryRomanUr: 'Qiyam ki mukammal kaifiyat.', summaryEn: 'Posture in standing.' },
        { book: 'Musnad Ahmad', number: '21967', narrator: 'Hulb al-Ta’i (RA)', summaryRomanUr: 'Seenay ke upar/seene par haath rakhne ki gawahi.', summaryEn: 'Hands placed on the chest.' },
      ],
    },
    step5: {
      conclusionEn:
        'Placing hands on the chest (or above the navel) has stronger Hadith chains, while placing them below the navel is a respected Hanafi practice. Both prayers are 100% valid.',
      conclusionRomanUr:
        'Khulasa: Sanad ke lihaz se seenay par (ya naaf se ooper) haath bandhna zyada mazboot hai, lekin naaf ke neeche bandhne se bhi namaz bilkul durust hoti hai.',
      conclusionUr:
        'خلاصہ: سند کے اعتبار سے سینے پر ہاتھ باندھنا زیادہ قوی ہے، تاہم ناف کے نیچے باندھنے سے بھی نماز بالکل درست ہے۔',
      adabNoteEn: 'Adab: Imam Malik, Imam Abu Hanifa, Imam Shafi’i, and Imam Ahmad all considered hand placement a Sunnah/Mustahab matter — never a reason to divide.',
      adabNoteRomanUr: 'Ikhtilaf ka Adab: Haath bandhne ki jagah farz nahi balke Mustahab hai. Chahe seenay par bandhein ya naaf ke neeche, dil mein ikhlas aur khushoo hona asal cheez hai.',
      scholars: [
        {
          scholar: 'Imam Ahmad ibn Hanbal (RH)',
          era: '164–241 AH',
          school: 'Hanbali Fiqh',
          stanceEn: 'Explicitly gave choice between below the navel and above it/on the chest because both came via Companions.',
          stanceRomanUr: 'Naaf ke neeche aur seenay par dono ki ijazat di aur kaha dono mein wus’at hai.',
          stanceUr: 'امام احمد بن حنبلؒ نے ناف کے نیچے اور سینے پر دونوں کی اجازت دی۔',
        },
        {
          scholar: 'Imam Ibn al-Qayyim & Allama Albani (RH)',
          era: 'Classical & Modern',
          school: 'Muhadditheen',
          stanceEn: 'Preferred placing hands on the chest based on Wail ibn Hujr’s and Hulb al-Ta’i’s chains.',
          stanceRomanUr: 'Wail bin Hujr aur Hulb al-Ta’i (RA) ki riwayat ki buniyad par seenay par haath bandhne ko tarjeeh di.',
          stanceUr: 'وائل بن حجرؓ کی روایت کی بنا پر سینے پر ہاتھ باندھنے کو راجح قرار دیا۔',
        },
      ],
    },
  },

  // ================= TOPIC 5: TARAWEEH 8 YA 20 =================
  {
    slug: 'taraweeh-8-ya-20',
    titleEn: 'Taraweeh Prayer: 8 Rakaat vs 20 Rakaat',
    titleRomanUr: 'Namaz-e-Taraweeh Ki Rakaat (8 Rakaat vs 20 Rakaat)',
    titleUr: 'نمازِ تراویح کی رکعتیں (8 یا 20 رکعت)',
    category: 'Ramadan & Fiqh',
    categoryUr: 'رمضان اور فقہی مسائل',
    readTime: '6 min read',
    taglineEn: 'Is Taraweeh in Ramadan 8 Rakaat (plus 3 Witr) or 20 Rakaat? Understanding the Prophetic Sunnah and Caliphate of Umar (RA).',
    taglineRomanUr: 'Ramazan mein Taraweeh 8 rakaat hai ya 20 rakaat? Sahih Bukhari (Hazrat Aisha RA ki riwayat) aur Hazrat Umar (RA) ke daur ki 20 rakaat ka mukammal tehqeeqi jaiza.',
    taglineUr: 'رمضان میں تراویح 8 رکعت ہے یا 20 رکعت؟ صحیح بخاری اور عہدِ فاروقی کی روایات کی روشنی میں تحقیق',
    step1: {
      definitionEn:
        'Taraweeh (Qiyam-ul-Ramadan) is the special voluntary night prayer performed in Ramadan. All Muslims agree it is a great Sunnah-e-Muakkadah. The historical difference is whether the preferred number of Rakaat is 8 (with 3 Witr = 11) or 20 (with 3 Witr = 23).',
      definitionRomanUr:
        'Ramazan ki raaton mein parhi jane wali namaz (Qiyam-ul-Ramazan / Taraweeh) par poori Ummat muttafiq hai ke yeh Sunnat-e-Muakkadah hai. Ikhtilaf sirf tadad par hai ke 8 rakaat (+ 3 Witr = 11) parhi jayein ya 20 rakaat (+ 3 Witr = 23).',
      definitionUr:
        'رمضان المبارک میں قیامِ رمضان (تراویح) کے سنتِ مؤکدہ ہونے پر پوری امت متفق ہے، اختلاف صرف تعداد (8 یا 20 رکعت) پر ہے۔',
      whenPerformed: [
        'Every night of Ramadan after Isha prayer',
        'Performed in sets of 2 Rakaat (Mathna Mathna)',
        'Followed by Witr prayer (1 or 3 Rakaat)',
      ],
      groups: [
        {
          group: 'Ahl-e-Hadith / Salafi',
          groupUr: 'اہلِ حدیث / سلفی',
          status: 'practice',
          badge: '8 Rakaat (+ 3 Witr = 11)',
          descriptionEn: 'Pray 8 Rakaat Taraweeh + 3 Witr = 11 Rakaat, following Sahih Bukhari 1147 & 2013 (Aisha RA).',
          descriptionRomanUr: 'Hazrat Aisha (RA) ki Sahih Bukhari wali riwayat ke mutabiq 8 rakaat + 3 Witr (kul 11 rakaat) parhte hain.',
          descriptionUr: 'حضرت عائشہؓ کی صحیح بخاری والی روایت کے مطابق 8 تراویح اور 3 وتر (کل 11 رکعت) پڑھتے ہیں۔',
        },
        {
          group: 'Hanafi, Shafi’i & Hanbali (Masjid al-Haram)',
          groupUr: 'حنفی، شافعی، حنبلی (حرمین شریفین)',
          status: 'omit',
          badge: '20 Rakaat (+ 3 Witr = 23)',
          descriptionEn: 'Pray 20 Rakaat based on the consensus practice established during the Caliphate of Umar ibn al-Khattab (RA) and observed in Makkah & Madinah.',
          descriptionRomanUr: 'Hazrat Umar (RA) ke daur-e-khilafat aur Haramain Sharifain ke tasalsul ke mutabiq 20 rakaat parhte hain.',
          descriptionUr: 'عہدِ فاروقیؓ اور حرمین شریفین کے تعامل کے مطابق 20 رکعت تراویح پڑھتے ہیں۔',
        },
      ],
    },
    step2: {
      whyNotEn: 'Why do Hanafi, Shafi’i, and Hanbali scholars pray 20 Rakaat? They cite the practice established by Umar (RA) in Madinah (Muwatta 250 / Bayhaqi 4288) and point out that night prayer has no strict upper limit ("Salatul-layl mathna mathna").',
      whyNotRomanUr: '20 rakaat parhne wale ulama kehte hain ke Hazrat Umar (RA) ne tamam Sahaba ko 20 rakaat par jama kiya (Muwatta Imam Malik), aur Nabi ﷺ ne farmaya: "Raat ki namaz 2-2 kar ke hai" — yani zyada parhne par koi pabandi nahi.',
      whyNotArguments: [
        {
          titleEn: 'Practice of Umar (RA) & Companions',
          titleRomanUr: 'Hazrat Umar (RA) ke Daur mein 20 Rakaat',
          reference: 'Al-Sunan al-Kubra al-Bayhaqi 4288 / Muwatta 250',
          summaryEn: 'Sa’ib ibn Yazid (RA) reported: "In the time of Umar ibn al-Khattab (RA), they used to stand in Ramadan with 20 Rakaat." (Note: Muwatta 249 also records 11 Rakaat by Umar’s order!).',
          summaryRomanUr: 'Sa’ib bin Yazid (RA) bayan karte hain ke Hazrat Umar (RA) ke daur mein log 20 rakaat parhte the (Muwatta mein 11 rakaat ka zikr bhi maujood hai).',
          summaryUr: 'سائب بن یزیدؓ بیان کرتے ہیں کہ حضرت عمرؓ کے زمانے میں لوگ 20 رکعت پڑھتے تھے۔',
        },
        {
          titleEn: 'Open Number in Night Prayer',
          titleRomanUr: 'Raat ki Nafli Namaz mein Tadaad ki Wus’at',
          reference: 'Sahih al-Bukhari 990',
          summaryEn: 'The Prophet ﷺ said: "The night prayer is two by two (mathna mathna)." No upper limit was fixed.',
          summaryRomanUr: 'Nabi ﷺ ne farmaya: "Raat ki namaz do-do rakaat hai" — yani jitni chahein parhein.',
          summaryUr: 'نبی ﷺ نے فرمایا: رات کی نماز دو دو رکعت ہے، اس میں تعداد کی کوئی سخت قید نہیں۔',
        },
      ],
      whyYesEn: 'Ahl-e-Hadith scholars prefer 8 Rakaat (+ 3 Witr = 11) because Hazrat Aisha (RA) explicitly testified in Sahih al-Bukhari (2013 & 1147) that the Prophet ﷺ never exceeded 11 Rakaat in Ramadan or outside Ramadan.',
      whyYesRomanUr: '8 rakaat parhne wale hazraat kehte hain ke Hazrat Aisha (RA) ne Sahih Bukhari (2013) mein wazeh gawahi di ke Nabi ﷺ ne Ramazan aur ghair-Ramazan mein kabhi 11 rakaat (8 + 3 Witr) se zyada nahi parhein — aur lambe qiyam ke sath parhna afzal hai.',
      whyYesArguments: [
        {
          titleEn: 'Testimony of Aisha (RA) in Sahih Bukhari',
          titleRomanUr: 'Hazrat Aisha (RA) ki Sareeh Gawahi',
          reference: 'Sahih al-Bukhari 2013 & 1147 / Sahih Muslim 738',
          summaryEn: 'Aisha (RA) said: "The Messenger of Allah ﷺ never prayed more than eleven Rakaat in Ramadan or outside Ramadan."',
          summaryRomanUr: 'Hazrat Aisha (RA) farmati hain: "Rasoolullah ﷺ Ramazan ho ya ghair-Ramazan, 11 rakaat (8 + 3 Witr) se zyada nahi parhte the."',
          summaryUr: 'حضرت عائشہؓ فرماتی ہیں کہ رسول اللہ ﷺ رمضان اور غیر رمضان میں 11 رکعت سے زیادہ نہیں پڑھتے تھے۔',
        },
        {
          titleEn: '11 Rakaat Ordered by Umar (RA) in Muwatta',
          titleRomanUr: 'Muwatta Imam Malik mein 11 Rakaat ka Hukum',
          reference: 'Muwatta Imam Malik (Kitab as-Salah fil-Layl, 249)',
          summaryEn: 'Umar ibn al-Khattab (RA) ordered Ubayy ibn Ka’b and Tamim al-Dari (RA) to lead the people with 11 Rakaat.',
          summaryRomanUr: 'Muwatta Imam Malik mein hi yeh bhi maujood hai ke Hazrat Umar (RA) ne Ubayy bin Ka’b aur Tamim Dari (RA) ko 11 rakaat parhane ka hukm diya tha.',
          summaryUr: 'موطا امام مالک میں ہے کہ حضرت عمرؓ نے 11 رکعت پڑھانے کا حکم دیا تھا۔',
        },
      ],
    },
    step3: {
      introEn: 'Watch verified YouTube lectures discussing 8 vs 20 Rakaat Taraweeh:',
      introRomanUr: 'Taraweeh 8 ya 20 rakaat par verified YouTube lectures:',
      videos: [
        {
          id: 'N_47T7rX34A',
          title: 'Taraweeh 8 Ya 20 Rakat? (Asal Haqeeqat) | Sahih Ahadith & Dalail',
          speaker: 'Engineer Muhammad Ali Mirza',
          perspective: 'Research / Sahih Hadith',
          perspectiveColor: 'emerald',
          descriptionEn: 'Explains why Qiyam-ul-Layl is flexible, why 11 Rakaat is the Prophet’s exact practice, and why 20 Rakaat is also valid.',
          descriptionRomanUr: 'Sahih Bukhari ki 11 rakaat aur Umar (RA) ke daur ki 20 rakaat ka mukammal tajziya.',
          youtubeUrl: 'https://www.youtube.com/watch?v=N_47T7rX34A',
        },
        {
          id: 'ah9DqM0o8x0',
          title: 'Taraweeh 08 Ya 20 ? | Hanafi & Haramain Practice',
          speaker: 'Mufti Tariq Masood',
          perspective: 'Hanafi / Deobandi',
          perspectiveColor: 'blue',
          descriptionEn: 'Presents the 20 Rakaat view while emphasizing unity and avoiding conflict in Ramadan.',
          descriptionRomanUr: '20 rakaat Taraweeh ke dalail aur Ramazan mein ittihad ki dawat.',
          youtubeUrl: 'https://www.youtube.com/watch?v=ah9DqM0o8x0',
        },
      ],
    },
    step4: {
      stanceSummaryEn:
        'The Prophet’s own consistent practice in Ramadan and outside Ramadan was 11 Rakaat (8 Rakaat + 3 Witr) with long, peaceful recitation. At the same time, Taraweeh is a voluntary night prayer where praying 20 Rakaat (as practiced in Makkah & Madinah) is also completely permissible.',
      stanceSummaryRomanUr:
        'Sahih Bukhari (2013) aur Sahih Muslim (738) ke mutabiq Nabi ﷺ ka apna mamool 8 rakaat + 3 Witr (11 rakaat) tha — lekin chunkeh raat ki nafli namaz mein "2-2 kar ke jitni chahein parhein" ki ijazat hai, is liye 20 rakaat parhna bhi jaiz aur sawab ka kaam hai.',
      stanceSummaryUr:
        'صحیح بخاری و مسلم کے مطابق نبی ﷺ کا اپنا معمول 11 رکعت تھا، تاہم نفل نماز ہونے کی وجہ سے 20 رکعت پڑھنا بھی جائز اور باعثِ اجر ہے۔',
      evidences: [
        {
          type: 'Sahih Hadith',
          source: 'Sahih al-Bukhari 2013 & Sahih Muslim 738',
          arabic: 'مَا كَانَ يَزِيدُ فِي رَمَضَانَ وَلاَ فِي غَيْرِهِ عَلَى إِحْدَى عَشْرَةَ رَكْعَةً',
          translationEn: 'Aisha (RA) said: "The Prophet (ﷺ) never prayed more than eleven Rakaat in Ramadan or outside it. He would pray four, and do not ask about their beauty and length..."',
          translationRomanUr: 'Hazrat Aisha (RA) farmati hain: "Nabi ﷺ Ramazan aur ghair-Ramazan mein 11 rakaat se zyada nahi parhte the."',
          translationUr: 'حضرت عائشہؓ فرماتی ہیں کہ نبی ﷺ رمضان اور غیر رمضان میں 11 رکعت سے زیادہ نہیں پڑھتے تھے۔',
          noteRomanUr: 'Yeh Nabi ﷺ ki apni Sunnat ka sab se sahih bayan hai.',
        },
        {
          type: 'Sahih Hadith',
          source: 'Sahih al-Bukhari 990 (Open flexibility of Night Prayer)',
          arabic: 'صَلاَةُ اللَّيْلِ مَثْنَى مَثْنَى',
          translationEn: 'The Prophet (ﷺ) said: "The night prayer is two by two (in pairs); and if one of you fears dawn is near, let him pray one Rakah Witr."',
          translationRomanUr: 'Nabi ﷺ ne farmaya: "Raat ki namaz do-do rakaat hai..." — is mein 8, 12, 20 ya 36 ki koi sakht had bandi nahi lagai gayi.',
          translationUr: 'نبی ﷺ نے فرمایا: رات کی نماز دو دو رکعت ہے (تعداد کی کوئی پابندی نہیں لگائی)۔',
          noteRomanUr: 'Isi usool par Imam Malik 36 aur Imam Abu Hanifa/Shafi’i/Ahmad 20 rakaat ki ijazat dete hain.',
        },
      ],
      additionalHadithRefs: [
        { book: 'Sahih al-Bukhari', number: '1147', narrator: 'Aisha (RA)', summaryRomanUr: 'Nabi ﷺ ki raat ki namaz 11 rakaat thi.', summaryEn: 'Prophet’s night prayer was 11 Rakaat.' },
        { book: 'Sahih al-Bukhari', number: '2008', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Ramazan mein Qiyam karne wale ke pichle gunah maaf.', summaryEn: 'Forgiveness for Qiyam in Ramadan.' },
        { book: 'Sahih al-Bukhari', number: '2009', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Umar (RA) ne logon ko Ubayy ibn Ka’b (RA) ke peeche jama kiya.', summaryEn: 'Umar (RA) gathered people behind Ubayy.' },
        { book: 'Sahih al-Bukhari', number: '2010', narrator: 'Ubayy / Abdur-Rahman', summaryRomanUr: 'Jamaat ke sath Taraweeh parhne ki tareekh.', summaryEn: 'History of congregational Taraweeh.' },
        { book: 'Sahih al-Bukhari', number: '2013', narrator: 'Aisha (RA)', summaryRomanUr: '11 rakaat (4+4+3) ki mukammal kaifiyat aur husn.', summaryEn: 'Detailed 11 Rakaat narration.' },
        { book: 'Sahih Muslim', number: '738', narrator: 'Aisha (RA)', summaryRomanUr: 'Ramazan aur ghair-Ramazan mein 11 rakaat ka mamool.', summaryEn: '11 Rakaat in and outside Ramadan.' },
        { book: 'Sahih Muslim', number: '759', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Qiyam-ul-Ramadan ki fazilat o targhib.', summaryEn: 'Virtue of Qiyam-ul-Ramadan.' },
        { book: 'Sahih Muslim', number: '761', narrator: 'Aisha (RA)', summaryRomanUr: 'Nabi ﷺ ne 3 raatein masjid mein jamaat se Qiyam farmaya.', summaryEn: 'Prophet ﷺ led 3 nights in congregation.' },
        { book: 'Muwatta Imam Malik', number: '249', narrator: 'Sa’ib ibn Yazid (RA)', summaryRomanUr: 'Hazrat Umar (RA) ne 11 rakaat parhane ka hukm diya.', summaryEn: 'Umar (RA) ordered 11 Rakaat.' },
        { book: 'Sunan al-Kubra Bayhaqi', number: '4288', narrator: 'Sa’ib ibn Yazid (RA)', summaryRomanUr: 'Umar (RA) ke daur mein 20 rakaat parhne ki riwayat.', summaryEn: '20 Rakaat practiced in Umar’s era.' },
      ],
    },
    step5: {
      conclusionEn:
        'Praying 8 Rakaat (+ 3 Witr) calmly with reflection follows the exact Prophetic example, while praying 20 Rakaat (as in Masjid al-Haram) is also completely valid and rewarding. Choose quality and Khushoo over rushing!',
      conclusionRomanUr:
        'Khulasa: Nabi ﷺ ka apna amal 8 rakaat (+ 3 Witr) itminan se parhna tha. Lekin 20 rakaat parhna bhi jayaz aur Haramain Sharifain ka mamool hai. Asal cheez tezi se 20 parhna nahi balke khushoo o itminan se parhna hai.',
      conclusionUr:
        'خلاصہ: نبی ﷺ کا اپنا عمل 8 رکعت اطمینان سے پڑھنا تھا، جبکہ 20 رکعت پڑھنا بھی جائز اور باعثِ اجر ہے۔ اصل چیز خشوع و خضوع ہے۔',
      adabNoteEn: 'Adab: Never fight over 8 vs 20. Someone who prays 8 calmly and someone who prays 20 are both worshipping Allah in the blessed nights of Ramadan.',
      adabNoteRomanUr: 'Ikhtilaf ka Adab: 8 aur 20 ke maslay par masjidon mein larai karna Ramadan ki barkaton ko zaya karna hai. Dono tareeqe mustanad aur ba-barkat hain.',
      scholars: [
        {
          scholar: 'Imam Ibn Taymiyyah (RH)',
          era: '661–728 AH',
          school: 'Majmu’ al-Fatawa',
          stanceEn: 'Wrote that both 11 Rakaat and 20 Rakaat (or 36) are permissible; what matters most is length and devotion.',
          stanceRomanUr: 'Fatawa mein likha ke 11, 20 ya 36 sab jaiz hain; afzal woh hai jis mein qiyam aur khushoo zyada ho.',
          stanceUr: 'امام ابن تیمیہؒ نے لکھا کہ 11 اور 20 دونوں جائز ہیں، اصل اہمیت خشوع کی ہے۔',
        },
        {
          scholar: 'Shah Waliullah & Allama Ibn Baz (RH)',
          era: 'Subcontinent & Saudi Arabia',
          school: 'Cross-School Consensus',
          stanceEn: 'Confirmed that while 11 Rakaat is the Prophet’s Sunnah, 20 Rakaat is a valid practice of the Companions and Haramain.',
          stanceRomanUr: 'Dono ne tasleem kiya ke 11 rakaat Nabawi mamool hai aur 20 rakaat bhi bilkul jaiz o masnoon amal hai.',
          stanceUr: 'شاہ ولی اللہؒ اور شیخ ابن بازؒ نے دونوں طریقوں کو جائز اور صحیح قرار دیا۔',
        },
      ],
    },
  },

  // ================= TOPIC 6: NAMAZ-E-WITR =================
  {
    slug: 'witr-ka-tareeqa',
    titleEn: 'Witr Prayer: 1 Salam vs 2+1 & Dua-e-Qunoot',
    titleRomanUr: 'Namaz-e-Witr Ka Tareeqa (1 Salam vs 2+1 aur Dua-e-Qunoot)',
    titleUr: 'نمازِ وتر کا طریقہ اور دعائے قنوت',
    category: 'Salah & Fiqh',
    categoryUr: 'نماز اور فقہی مسائل',
    readTime: '6 min read',
    taglineEn: 'Should 3 Rakaat Witr be prayed with 1 Salam (like Maghrib), 2+1 Rakaat, or 3 continuous? And is Qunoot before or after Ruku?',
    taglineRomanUr: 'Witr ki 3 rakaat kaise parhi jayein — Hanafi tareeqa (2 par Tashahhud aur 1 Salam), 2+1 rakaat, ya 3 musalsal? Aur Dua-e-Qunoot Ruku se pehle ho ya baad?',
    taglineUr: 'وتر کی نماز 2+1 رکعت پڑھیں یا ایک سلام سے 3 رکعت؟ اور دعائے قنوت رکوع سے پہلے ہو یا بعد؟',
    step1: {
      definitionEn:
        'Witr means "odd number" and is the concluding prayer of the night after Isha. All Muslims agree Witr is highly emphasized (Wajib in Hanafi, Sunnah-e-Muakkadah in the other three schools). The difference is in how 3 Rakaat are prayed and when Dua-e-Qunoot is recited.',
      definitionRomanUr:
        'Witr ka matlab hai "taaq (odd)" rakaat aur yeh Isha ke baad raat ki aakhri namaz hai. Ikhtilaf is baat par hai ke 3 rakaat ek salam se parhein (Hanafi), ya 2+1 (do par salam pher kar ek alag), ya 3 lagataar ek tashahhud ke sath; aur Dua-e-Qunoot Ruku se pehle parhi jaye ya Ruku ke baad.',
      definitionUr:
        'وتر کا معنیٰ طاق رکعت ہے جو عشاء کے بعد پڑھی جاتی ہے۔ اختلاف اس کی ادائیگی کے طریقے (2+1 یا ایک سلام سے 3) اور دعائے قنوت کے وقت پر ہے۔',
      whenPerformed: [
        '1 Rakah Witr (Minimum valid according to Jumhur)',
        '3 Rakaat as 2 + 1 (Two Salams)',
        '3 Rakaat Continuous with 1 Tashahhud & 1 Salam',
        '3 Rakaat with 2 Tashahhuds & 1 Salam (Hanafi)',
      ],
      groups: [
        {
          group: 'Ahl-e-Hadith / Salafi & Shafi’i / Hanbali',
          groupUr: 'اہلِ حدیث، شافعی اور حنبلی',
          status: 'practice',
          badge: '2+1 Rakaat (or 1 / 3 Continuous)',
          descriptionEn: 'Typically pray 2 Rakaat + Salam, then 1 Rakah + Salam (or 3 continuous with 1 Tashahhud) so it does not resemble Maghrib; Qunoot usually after Ruku.',
          descriptionRomanUr: 'Aksar 2 rakaat par salam pher kar 1 rakaat alag parhte hain (ya 3 musalsal ek tashahhud se) aur Qunoot Ruku ke baad (ya pehle) parhte hain.',
          descriptionUr: 'عموماً دو رکعت پر سلام پھیر کر ایک رکعت الگ پڑھتے ہیں اور قنوت عموماً رکوع کے بعد پڑھتے ہیں۔',
        },
        {
          group: 'Hanafi (Sunni Barelvi & Deobandi)',
          groupUr: 'حنفی (بریلوی و دیوبندی)',
          status: 'omit',
          badge: '3 Rakaat 1 Salam (Qunoot Before Ruku)',
          descriptionEn: 'Pray 3 Rakaat with 2 Tashahhuds and 1 Salam (like Maghrib, adding a Surah in the 3rd Rakah), and recite Dua-e-Qunoot before Ruku.',
          descriptionRomanUr: '3 rakaat ek salam se (doosri par Attahiyat ke baad teesri mein Surah mila kar Ruku se pehle Takbeer keh kar Dua-e-Qunoot) parhte hain.',
          descriptionUr: 'تین رکعت ایک سلام سے پڑھتے ہیں اور تیسری رکعت میں رکوع سے پہلے تکبیر کہہ کر دعائے قنوت پڑھتے ہیں۔',
        },
      ],
    },
    step2: {
      whyNotEn: 'Hanafi scholars pray 3 Rakaat with one Salam based on Hazrat Aisha’s narration in Mustadrak Hakim ("He used to pray 3 Witr and not give Salam except in the last") and Ibn Mas’ud’s practice, reciting Qunoot before Ruku (Bukhari 1002).',
      whyNotRomanUr: 'Ahnaf 3 rakaat ek salam se kyun parhte hain? Woh Hazrat Aisha (RA) ki riwayat (ke Nabi ﷺ 3 Witr parhte aur aakhir mein salam pherte) aur Hazrat Ibn Mas’ood (RA) ka amal pesh karte hain, aur Qunoot Ruku se pehle (Bukhari 1002) parhte hain.',
      whyNotArguments: [
        {
          titleEn: '3 Rakaat with Single Salam',
          titleRomanUr: 'Aakhir Mein Ek Salam ki Riwayat',
          reference: 'Al-Mustadrak al-Hakim 1140 / Sunan an-Nasa’i 1699',
          summaryEn: 'Aisha (RA) narrated: "The Prophet ﷺ used to pray Witr as three Rakaat, and did not give Salam except in the final one."',
          summaryRomanUr: 'Hazrat Aisha (RA) se riwayat hai ke Nabi ﷺ 3 Witr parhte aur sirf aakhri rakat mein salam pherte the.',
          summaryUr: 'حضرت عائشہؓ سے روایت ہے کہ نبی ﷺ تین وتر پڑھتے اور صرف آخری رکعت میں سلام پھیرتے۔',
        },
        {
          titleEn: 'Qunoot Before Ruku',
          titleRomanUr: 'Ruku se Pehle Dua-e-Qunoot',
          reference: 'Sahih al-Bukhari 1002',
          summaryEn: 'Anas (RA) confirmed that Qunoot was recited before Ruku (as well as after Ruku on occasions).',
          summaryRomanUr: 'Sahih Bukhari (1002) mein Anas (RA) se Ruku se pehle Qunoot parhne ka saboot maujood hai.',
          summaryUr: 'صحیح بخاری میں حضرت انسؓ سے رکوع سے پہلے قنوت پڑھنے کا ثبوت موجود ہے۔',
        },
      ],
      whyYesEn: 'Ahl-e-Hadith, Shafi’i, and Hanbali scholars prefer 2+1 Rakaat (or 3 continuous without sitting at 2) because of the Hadith "Do not make Witr resemble Maghrib" (Hakim / Darqutni) and Ibn Umar’s narration separating the two with Salam.',
      whyYesRomanUr: 'Ahl-e-Hadith, Shafi’i aur Hanbali hazraat 2+1 ya 3 musalsal kyun parhte hain? Kyunke Sahih Bukhari (990, 991) mein Ibn Umar (RA) 2 rakaat par salam pher kar 1 rakaat Witr parhte the, aur ek hadees mein aata hai ke Witr ko Maghrib jaisa na banao.',
      whyYesArguments: [
        {
          titleEn: 'Separating 2 Rakaat and 1 Rakah with Salam',
          titleRomanUr: '2 Rakaat par Salam Pher kar 1 Rakah Parhna',
          reference: 'Sahih al-Bukhari 990 & 991 / Sahih Muslim 749',
          summaryEn: 'Ibn Umar (RA) used to pray two Rakaat, give Salam, and then pray one Rakah Witr — stating the Prophet ﷺ did so.',
          summaryRomanUr: 'Hazrat Ibn Umar (RA) 2 rakaat par salam pherte phir 1 rakaat Witr parhte aur farmate Nabi ﷺ aisa hi karte the.',
          summaryUr: 'حضرت ابن عمرؓ دو رکعت پر سلام پھیر کر پھر ایک رکعت وتر پڑھتے تھے۔',
        },
        {
          titleEn: 'Avoid Resembling Maghrib Prayer',
          titleRomanUr: 'Witr ko Maghrib Jaisa na Banane ki Hadees',
          reference: 'Sahih Ibn Hibban 2429 / Mustadrak al-Hakim',
          summaryEn: '"Do not pray Witr as three resembling Maghrib." Meaning if praying 3, either separate 2+1 or pray 3 continuous with only one Tashahhud at the end.',
          summaryRomanUr: '"Teen Witr ko Maghrib ke mushabeh na banao" — is liye ya 2+1 parhein ya 3 lagataar ek hi Tashahhud ke sath.',
          summaryUr: 'تین وتر کو مغرب کے مشابہ نہ بناؤ — اس لیے 2+1 پڑھیں یا ایک تشہد کے ساتھ تین مسلسل۔',
        },
      ],
    },
    step3: {
      introEn: 'Watch verified YouTube clips explaining the Witr methods:',
      introRomanUr: 'Namaz-e-Witr ke tareeqon par verified YouTube lectures:',
      videos: [
        {
          id: 'DSoGoZ77Kjw',
          title: 'Witr ki Namaz ka Tarika | Dua e Qunoot | Sahih Hadith',
          speaker: 'Engineer Muhammad Ali Mirza',
          perspective: 'Research / Sahih Hadith',
          perspectiveColor: 'emerald',
          descriptionEn: 'Covers 1, 3 (2+1 & continuous), and Qunoot before/after Ruku from Sahih Hadith.',
          descriptionRomanUr: 'Sahih Bukhari o Muslim ki roshni mein Witr ke mukhtalif jaiz tareeqon aur Dua-e-Qunoot ki wazahat.',
          youtubeUrl: 'https://www.youtube.com/watch?v=DSoGoZ77Kjw',
        },
        {
          id: 'l4oe-3WETN0',
          title: 'Namaz Witr Parhne Ka Sahih Tareeqa (Hanafi)',
          speaker: 'Mufti Tariq Masood',
          perspective: 'Hanafi / Deobandi',
          perspectiveColor: 'blue',
          descriptionEn: 'Step-by-step Hanafi practical guide for 3 Rakaat Witr and Dua-e-Qunoot.',
          descriptionRomanUr: 'Hanafi fiqh ke mutabiq 3 rakaat Witr aur Dua-e-Qunoot parhne ka aasan tareeqa.',
          youtubeUrl: 'https://www.youtube.com/watch?v=l4oe-3WETN0',
        },
      ],
    },
    step4: {
      stanceSummaryEn:
        'Sahih Bukhari & Sahih Muslim prove multiple authentic ways of praying Witr from the Prophet ﷺ: praying 1 Rakah, praying 2+1 Rakaat, or praying 3 continuous Rakaat with one sitting. Both before-Ruku and after-Ruku Qunoot are also proven in Sahih Bukhari!',
      stanceSummaryRomanUr:
        'Sahih Bukhari (990, 991, 1002) aur Sahih Muslim (736, 749) ki roshni mein Witr mein bari wus’at hai: 2+1 rakaat parhna aur 3 musalsal (ya 1 rakaat) parhna dono Sahih Ahadees se sabit hain, aur Dua-e-Qunoot Ruku se pehle aur baad dono jaiz hain.',
      stanceSummaryUr:
        'صحیح بخاری و مسلم کے مطابق وتر میں 2+1 رکعت، تین مسلسل اور ایک رکعت سب طریقے ثابت ہیں، اور دعائے قنوت رکوع سے پہلے اور بعد دونوں طرح جائز ہے۔',
      evidences: [
        {
          type: 'Sahih Hadith',
          source: 'Sahih al-Bukhari 990 & Sahih Muslim 749',
          arabic: 'صَلاَةُ اللَّيْلِ مَثْنَى مَثْنَى، فَإِذَا خَشِيَ أَحَدُكُمُ الصُّبْحَ صَلَّى رَكْعَةً وَاحِدَةً تُوتِرُ لَهُ مَا قَدْ صَلَّى',
          translationEn: 'The Prophet (ﷺ) said: "The night prayer is two by two; and when one of you fears dawn is near, let him pray one Rakah to make his previous prayers odd (Witr)."',
          translationRomanUr: 'Nabi ﷺ ne farmaya: "Raat ki namaz do-do rakaat hai, phir jab subah ka khauf ho to ek rakaat parh le jo us ki pehli namazon ko taaq (Witr) bana degi."',
          translationUr: 'نبی ﷺ نے فرمایا: رات کی نماز دو دو رکعت ہے، پھر جب صبح کا اندیشہ ہو تو ایک رکعت پڑھ لے جو پچھلی نماز کو طاق بنا دے۔',
          noteRomanUr: 'Is se 2+1 ya 1 rakaat Witr ka saboot bilkul wazeh hai.',
        },
        {
          type: 'Sahih Hadith',
          source: 'Sahih al-Bukhari 1002 (Qunoot Before & After Ruku)',
          arabic: 'سُئِلَ أَنَسٌ عَنِ الْقُنُوتِ قَبْلَ الرُّكُوعِ أَوْ بَعْدَ الرُّكُوعِ فَقَالَ: كَانُوا يَفْعَلُونَ قَبْلَ الرُّكُوعِ',
          translationEn: 'Anas (RA) was asked about Qunoot before Ruku or after Ruku, and he confirmed the Prophet ﷺ and Companions practiced Qunoot before Ruku (and also after Ruku on occasions).',
          translationRomanUr: 'Hazrat Anas (RA) se poocha gaya ke Qunoot Ruku se pehle hai ya baad? Farmaya ke Ruku se pehle (bhi) karte the (aur baad mein bhi sabit hai).',
          translationUr: 'حضرت انسؓ نے فرمایا کہ قنوت رکوع سے پہلے بھی کرتے تھے (اور بعد میں بھی ثابت ہے)۔',
          noteRomanUr: 'Yani Dua-e-Qunoot Ruku se pehle aur baad dono Sahih Bukhari se sabit hain.',
        },
      ],
      additionalHadithRefs: [
        { book: 'Sahih al-Bukhari', number: '990', narrator: 'Ibn Umar (RA)', summaryRomanUr: 'Raat ki namaz 2-2 kar ke aur aakhir mein 1 rakaat Witr.', summaryEn: 'Night prayer two by two, then 1 Witr.' },
        { book: 'Sahih al-Bukhari', number: '991', narrator: 'Ibn Umar (RA)', summaryRomanUr: 'Ibn Umar (RA) 2 par salam pher kar 1 Witr parhte the.', summaryEn: 'Separating 2 and 1 with Salam.' },
        { book: 'Sahih al-Bukhari', number: '998', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Nabi ﷺ ne sone se pehle Witr parhne ki wasiyat ki.', summaryEn: 'Advice to pray Witr before sleeping.' },
        { book: 'Sahih al-Bukhari', number: '1002', narrator: 'Anas ibn Malik (RA)', summaryRomanUr: 'Ruku se pehle Qunoot parhne ka wazeh saboot.', summaryEn: 'Qunoot before Ruku in Bukhari.' },
        { book: 'Sahih Muslim', number: '736', narrator: 'Aisha (RA)', summaryRomanUr: 'Nabi ﷺ raat mein 11 rakaat parhte jis mein 1 Witr hoti.', summaryEn: '11 Rakaat concluding with 1 Witr.' },
        { book: 'Sahih Muslim', number: '746', narrator: 'Aisha (RA)', summaryRomanUr: '9 rakaat aur 7 rakaat musalsal Witr ka bayan.', summaryEn: '9 or 7 Rakaat continuous Witr.' },
        { book: 'Sahih Muslim', number: '749', narrator: 'Ibn Umar (RA)', summaryRomanUr: '2+1 Witr parhne ki sahih riwayat.', summaryEn: '2+1 Witr narration.' },
        { book: 'Sahih Muslim', number: '752', narrator: 'Abu Ayyub al-Ansari (RA)', summaryRomanUr: 'Witr haq hai — jo chahe 5, jo chahe 3, jo chahe 1 parhe.', summaryEn: 'Witr can be 5, 3, or 1 Rakah.' },
        { book: 'Sunan Abi Dawud', number: '1422', narrator: 'Abu Ayyub al-Ansari (RA)', summaryRomanUr: '1, 3, ya 5 rakaat Witr parhne ki ijazat.', summaryEn: 'Flexibility of 1, 3, or 5 Rakaat.' },
        { book: 'Sunan an-Nasa’i', number: '1699', narrator: 'Ubayy ibn Ka’b (RA)', summaryRomanUr: '3 rakaat Witr mein aakhri rakat par salam pherna.', summaryEn: '3 Rakaat Witr with final Salam.' },
      ],
    },
    step5: {
      conclusionEn:
        'The Prophet ﷺ practiced multiple valid forms of Witr (2+1 Rakaat, 3 continuous with 1 Tashahhud, or 1 Rakah), and Qunoot is proven both before and after Ruku. Following 2+1 (or 3 continuous) is closest to avoiding resemblance to Maghrib, while the Hanafi 3-Rakah form is also practiced by millions.',
      conclusionRomanUr:
        'Khulasa: Sahih Bukhari o Muslim ke mutabiq Witr 2+1 rakaat (ya 3 musalsal ek tashahhud ke sath) parhna sab se zyada wazeh Sunnat hai. Hanafi tareeqa bhi ummat mein mashhoor hai aur dono ki namaz durust hai.',
      conclusionUr:
        'خلاصہ: صحیح بخاری و مسلم کے مطابق وتر 2+1 رکعت یا تین مسلسل پڑھنا واضح سنت ہے، جبکہ حنفی طریقہ بھی امت میں رائج ہے اور دونوں درست ہیں۔',
      adabNoteEn: 'Adab: Never skip Witr over technical debates, and pray behind whichever Imam leads in Ramadan or Isha respectfully.',
      adabNoteRomanUr: 'Ikhtilaf ka Adab: Ramazan mein jab Imam Witr parhaye to us ke peeche ittihad ke sath parhein, chahe woh 2+1 parhaye ya 3 ek salam se.',
      scholars: [
        {
          scholar: 'Imam al-Nawawi & Ibn Qudamah (RH)',
          era: 'Classical Jurists',
          school: 'Shafi’i & Hanbali',
          stanceEn: 'Confirmed that separating 2+1 with Salam is most virtuous, while praying 3 continuous with one Tashahhud is also valid.',
          stanceRomanUr: '2+1 parhne ko afzal qarar diya, aur 3 musalsal ek tashahhud ke sath bhi jaiz bataya.',
          stanceUr: 'امام نوویؒ اور ابن قدامہؒ نے 2+1 کو افضل اور 3 مسلسل کو بھی جائز قرار دیا۔',
        },
        {
          scholar: 'Imam Abu Hanifa (RH)',
          era: '80–150 AH',
          school: 'Hanafi Fiqh',
          stanceEn: 'Held Witr to be Wajib and prayed as 3 Rakaat with one Salam based on Kufan traditions.',
          stanceRomanUr: 'Witr ko Wajib aur 3 rakaat ek salam se parhne ko ikhtiyar kiya.',
          stanceUr: 'امام ابوحنیفہؒ نے وتر کو واجب اور ایک سلام سے 3 رکعت کو اختیار کیا۔',
        },
      ],
    },
  },

  // ================= TOPIC 7: TEEN TALAQ EK MAJLIS =================
  {
    slug: 'teen-talaq-ek-majlis',
    titleEn: 'Three Divorces in One Sitting (Teen Talaq)',
    titleRomanUr: 'Ek Majlis Mein Teen Talaq (1 Shumar Hogi Ya 3?)',
    titleUr: 'ایک مجلس میں تین طلاق کا شرعی حکم',
    category: 'Family & Fiqh',
    categoryUr: 'نکاح و طلاق کے مسائل',
    readTime: '6 min read',
    taglineEn: 'If someone pronounces three Talaqs at once in a single sitting, does it count as 1 revocable divorce or 3 irrevocable divorces?',
    taglineRomanUr: 'Agar koi shakhs gussay ya ek hi majlis mein ek sath "Talaq, Talaq, Talaq" keh de to kya woh 1 ruju’i talaq hogi ya 3 mughallaza? Quran, Sahih Muslim (1472) aur chaar Imamon ka mauqaf.',
    taglineUr: 'ایک ہی مجلس میں تین مرتبہ طلاق کہنے سے ایک طلاق واقع ہوگی یا تین؟ قرآن اور صحیح مسلم کی روشنی میں تحقیق',
    step1: {
      definitionEn:
        'Pronouncing three divorces (Talaq) in one sitting or one phrase ("I divorce you three times") is prohibited (Bid’ah) by consensus of all scholars. The juristic difference is about its legal consequence: does it take effect as 3 separate divorces (ending the marriage immediately) or 1 revocable divorce (allowing reconciliation during Iddah)?',
      definitionRomanUr:
        'Ek hi majlis mein ek sath teen talaq dena tamam ulama ke nazdeek ghalat aur Sunnat ke khilaf (Bid’at) hai. Ikhtilaf is baat par hai ke agar koi aisa kar baithe to shariyat mein kitni talaqen waqe hongi: 3 (jis ke baad ruju nahi ho sakta) ya 1 (jis mein Iddat ke andar ruju ho sakta hai)?',
      definitionUr:
        'ایک مجلس میں اکٹھی تین طلاقیں دینا تمام علماء کے نزدیک سنت کے خلاف ہے۔ اختلاف اس کے شرعی نتیجے پر ہے کہ ایک شمار ہوگی یا تین۔',
      whenPerformed: [
        'Quranic Sunnah Method: 1 Talaq in one Tuhr (clean period), then wait for Iddah',
        'Irregular Method: Saying "Talaq, Talaq, Talaq" in one breath/sitting',
        'Ruju (Reconciliation) vs Halala issue',
      ],
      groups: [
        {
          group: 'Ahl-e-Hadith / Salafi & Ibn Taymiyyah',
          groupUr: 'اہلِ حدیث / سلفی / ابن تیمیہؒ',
          status: 'practice',
          badge: '1 Talaq Shumar Hogi',
          descriptionEn: 'Count three Talaqs in one sitting as 1 revocable Talaq, citing Sahih Muslim 1472 (Prophet’s era, Abu Bakr’s era, and first 2 years of Umar RA).',
          descriptionRomanUr: 'Sahih Muslim (1472) ki roshni mein ek majlis ki teen talaqon ko 1 ruju’i talaq shumar karte hain.',
          descriptionUr: 'صحیح مسلم (1472) کی روشنی میں ایک مجلس کی تین طلاقوں کو ایک رجعی طلاق شمار کرتے ہیں۔',
        },
        {
          group: 'Four Sunni Imams (Hanafi, Shafi’i, Maliki, Hanbali)',
          groupUr: 'ائمہ اربعہ (حنفی، شافعی، مالکی، حنبلی)',
          status: 'omit',
          badge: '3 Talaqen Waqe Ho Jati Hain',
          descriptionEn: 'Hold that all 3 Talaqs take effect immediately, following the later administrative ruling of Umar ibn al-Khattab (RA) to deter people from misusing Talaq.',
          descriptionRomanUr: 'Chaar Imamon ke mashhoor qaul mein teeno talaqen waqe ho jati hain (Hazrat Umar RA ke baad ke taziri faislay ki buniyad par).',
          descriptionUr: 'ائمہ اربعہ کے مشہور قول میں تینوں طلاقیں واقع ہو جاتی ہیں (حضرت عمرؓ کے تعزیری فیصلے کی بنا پر)۔',
        },
      ],
    },
    step2: {
      whyNotEn: 'The four classical schools rule it as 3 Talaqs based on Umar’s (RA) enforcement during his Caliphate (Sahih Muslim 1472) when people began abusing rapid Talaqs.',
      whyNotRomanUr: 'Chaar Imamon ke nazdeek 3 talaqen kyun waqe hoti hain? Kyunke Hazrat Umar (RA) ne apni khilafat ke 2 saal baad logon ko is ghalat aadat se rokne ke liye 3 talaqon ko nafiz kar diya tha.',
      whyNotArguments: [
        {
          titleEn: 'Deterrent Ruling of Umar (RA)',
          titleRomanUr: 'Hazrat Umar (RA) ka Taziri Faisla',
          reference: 'Sahih Muslim 1472a',
          summaryEn: 'Umar (RA) saw people hastening in a matter where they had been granted respite, so he enforced all three upon them.',
          summaryRomanUr: 'Hazrat Umar (RA) ne dekha ke log jaldbazi kar rahe hain to saza ke taur par un par teeno nafiz kar dein.',
          summaryUr: 'حضرت عمرؓ نے لوگوں کی جلدبازی روکنے کے لیے سزا کے طور پر تینوں طلاقیں نافذ کر دیں۔',
        },
      ],
      whyYesEn: 'Ahl-e-Hadith, Ibn Taymiyyah, and Ibn al-Qayyim hold it as 1 Talaq because Quran 2:229 prescribes Talaq twice separately, and Sahih Muslim 1472 explicitly proves that in the Prophet’s ﷺ lifetime, Abu Bakr’s era, and early Umar’s era it was counted as 1.',
      whyYesRomanUr: '1 talaq shumar karne wale ulama kehte hain ke Quran (2:229) mein "At-Talaqu marratan" (talaq do martaba alag-alag hai) farmaya gaya, aur Sahih Muslim (1472) mein hai ke Nabi ﷺ aur Abu Bakr (RA) ke poore daur mein ek majlis ki 3 talaqen 1 hi mani jati theen.',
      whyYesArguments: [
        {
          titleEn: 'Prophetic & Abu Bakr’s Era Practice',
          titleRomanUr: 'Nabi ﷺ aur Abu Bakr (RA) ke Daur ka Faisla',
          reference: 'Sahih Muslim 1472a (Ibn Abbas RA)',
          summaryEn: 'Ibn Abbas (RA) reported: "In the time of the Messenger of Allah ﷺ, Abu Bakr, and the first two years of Umar’s caliphate, three pronouncements of divorce were counted as one."',
          summaryRomanUr: 'Ibn Abbas (RA) farmate hain: "Nabi ﷺ ke daur, Abu Bakr (RA) ke daur aur Umar (RA) ke shuru ke 2 saal mein teen talaqen 1 hi shumar hoti theen."',
          summaryUr: 'حضرت ابن عباسؓ فرماتے ہیں کہ عہدِ نبوی، عہدِ صدیقی اور عہدِ فاروقی کے ابتدائی دو سال میں تین طلاقیں ایک شمار ہوتی تھیں۔',
        },
      ],
    },
    step3: {
      introEn: 'Watch verified scholarly discussions on Teen Talaq:',
      introRomanUr: 'Teen Talaq ke maslay par verified YouTube lecture:',
      videos: [
        {
          id: 'aR0jm8YhOd0',
          title: '3 Talaq Ka Masla — Comparative Scholarly Discussion',
          speaker: 'Comparative Scholars (Mirza / Tariq Masood / Akmal)',
          perspective: 'Research / Sahih Hadith',
          perspectiveColor: 'emerald',
          descriptionEn: 'Compares the Sahih Muslim 1472 narration and the four schools’ juristic stances on three divorces in one sitting.',
          descriptionRomanUr: 'Sahih Muslim 1472 aur chaar Imamon ke mauqaf ka mukammal taqabuli mutala.',
          youtubeUrl: 'https://www.youtube.com/watch?v=aR0jm8YhOd0',
        },
      ],
    },
    step4: {
      stanceSummaryEn:
        'The Quran (2:229, 65:1) mandates giving divorce in stages with a waiting period for reconciliation, and Sahih Muslim (1472) + Musnad Ahmad (2387) establish that the Prophetic ruling for three Talaqs pronounced in one sitting is 1 revocable Talaq.',
      stanceSummaryRomanUr:
        'Quran (2:229, 65:1) aur Sahih Muslim (1472) ki roshni mein Nabi Kareem ﷺ ka faisla yehi tha ke ek majlis mein di gayi teen talaqen 1 ruju’i talaq shumar hongi — aur gharon ko tootne aur Halala jaisi lanat se bachane ka yehi Qurani rasta hai.',
      stanceSummaryUr:
        'قرآنِ مجید اور صحیح مسلم (1472) کی روشنی میں ایک مجلس کی تین طلاقیں ایک رجعی طلاق شمار ہوتی ہیں تاکہ گھر آباد رہ سکیں۔',
      evidences: [
        {
          type: 'Quran',
          source: 'Surah Al-Baqarah (2:229)',
          arabic: 'ٱلطَّلَـٰقُ مَرَّتَانِ ۖ فَإِمْسَاكٌۢ بِمَعْرُوفٍ أَوْ تَسْرِيحٌۢ بِإِحْسَـٰنٍ',
          translationEn: '"Divorce is twice. Then, either keep [her] in an acceptable manner or release [her] with good treatment."',
          translationRomanUr: '"Talaq do martaba (alag-alag waqton mein) hai, phir ya to achhe tareeqe se rok lo ya bhalai ke sath rukhsat kar do."',
          translationUr: 'طلاق دو مرتبہ ہے، پھر یا تو بھلائی کے ساتھ روک لیا جائے یا احسان کے ساتھ رخصت کر دیا جائے۔',
          noteRomanUr: 'Allah ne ruju ke liye har talaq ke baad sochne ka waqt rakha hai.',
        },
        {
          type: 'Sahih Hadith',
          source: 'Sahih Muslim 1472a (Ibn Abbas RA)',
          arabic: 'كَانَ الطَّلاَقُ عَلَى عَهْدِ رَسُولِ اللَّهِ صلى الله عليه وسلم وَأَبِي بَكْرٍ وَسَنَتَيْنِ مِنْ خِلاَفَةِ عُمَرَ طَلاَقُ الثَّلاَثِ وَاحِدَةً',
          translationEn: 'Ibn Abbas (RA) said: "The pronouncement of three divorces (at once) during the lifetime of Allah’s Messenger ﷺ, Abu Bakr, and two years of Umar’s caliphate was treated as one."',
          translationRomanUr: 'Ibn Abbas (RA) farmate hain ke Rasoolullah ﷺ aur Abu Bakr (RA) ke daur mein teen talaqen ek hi mani jati theen.',
          translationUr: 'عہدِ نبوی ﷺ اور عہدِ صدیقیؓ میں اکٹھی تین طلاقیں ایک شمار کی جاتی تھیں۔',
          noteRomanUr: 'Yeh Sahih Muslim ki sab se wazeh aur mustanad hadees hai.',
        },
      ],
      additionalHadithRefs: [
        { book: 'Sahih Muslim', number: '1472a', narrator: 'Ibn Abbas (RA)', summaryRomanUr: 'Nabi ﷺ ke daur mein 3 talaq 1 mani jati thi.', summaryEn: 'Three Talaqs counted as one in Prophet’s era.' },
        { book: 'Sahih Muslim', number: '1472b', narrator: 'Ibn Abbas (RA)', summaryRomanUr: 'Abu Bakr (RA) ke poore daur mein bhi 1 hi shumar hui.', summaryEn: 'Counted as one throughout Abu Bakr’s era.' },
        { book: 'Sahih al-Bukhari', number: '5251', narrator: 'Ibn Umar (RA)', summaryRomanUr: 'Talaq ka sahi tareeqa aur Iddat ke ahkam.', summaryEn: 'Proper Sunnah method of divorce.' },
        { book: 'Musnad Ahmad', number: '2387', narrator: 'Rukanah ibn Abd Yazid (RA)', summaryRomanUr: 'Rukanah (RA) ne ek majlis mein 3 talaq di to Nabi ﷺ ne 1 qarar di.', summaryEn: 'Prophet ﷺ counted Rukanah’s 3 Talaqs as 1.' },
        { book: 'Sunan Abi Dawud', number: '2196', narrator: 'Ibn Abbas (RA)', summaryRomanUr: 'Rukanah (RA) ko Nabi ﷺ ne ruju karne ka hukm diya.', summaryEn: 'Prophet ﷺ told Rukanah to take his wife back.' },
        { book: 'Sunan an-Nasa’i', number: '3401', narrator: 'Mahmud ibn Labid (RA)', summaryRomanUr: 'Ek sath 3 talaq dene par Nabi ﷺ sakht naraz hue.', summaryEn: 'Prophet ﷺ was angered by 3 Talaqs at once.' },
        { book: 'Surah At-Talaq', number: '65:1', narrator: 'Quranic Command', summaryRomanUr: 'Talaq Iddat ke shuru mein do aur Allah se daro.', summaryEn: 'Divorce for their waiting period.' },
        { book: 'Surah Al-Baqarah', number: '2:230', narrator: 'Quranic Command', summaryRomanUr: 'Teesri talaq (3 alag mauqon ke baad) mughallaza hoti hai.', summaryEn: 'Third separate divorce is final.' },
      ],
    },
    step5: {
      conclusionEn:
        'Following the Prophetic Sunnah (Sahih Muslim 1472 & Musnad Ahmad 2387), three Talaqs pronounced in a single sitting count as 1 revocable Talaq, preserving families without unlawful Halala. Many Muslim countries (Egypt, Jordan, UAE, Pakistan’s Muslim Family Laws Ordinance) also follow this.',
      conclusionRomanUr:
        'Khulasa: Sahih Muslim (1472) ke mutabiq ek majlis ki teen talaqen 1 ruju’i talaq shumar hoti hain. Pakistan aur kai Islami mulkon ka qanoon bhi isi par hai. Albatta is maslay mein hamesha kisi mustanad mufti ya darul-ifta se ruju zaroor karein.',
      conclusionUr:
        'خلاصہ: صحیح مسلم (1472) کے مطابق ایک مجلس کی تین طلاقیں ایک رجعی طلاق شمار ہوتی ہیں۔ تاہم ایسے نازک عائلی مسائل میں مستند علماء سے رجوع ضرور کریں۔',
      adabNoteEn: 'Adab: Divorce is a serious legal matter; never utter Talaq in anger, and always consult qualified scholars for personal family rulings.',
      adabNoteRomanUr: 'Zaroori Naseehat: Gussay mein kabhi talaq ka lafz zuban par na layein, aur ghar ke masail mein tahammul aur ulama se mashwara ikhtiyar karein.',
      scholars: [
        {
          scholar: 'Imam Ibn Taymiyyah & Ibn al-Qayyim (RH)',
          era: '7th–8th Century AH',
          school: 'Muhadditheen',
          stanceEn: 'Proved extensively from Sahih Muslim 1472 that 3 in one sitting = 1 revocable Talaq.',
          stanceRomanUr: 'Sahih Muslim 1472 ki roshni mein sabit kiya ke ek majlis ki 3 talaqen 1 hi shumar hongi.',
          stanceUr: 'امام ابن تیمیہؒ اور ابن قیمؒ نے ثابت کیا کہ ایک مجلس کی تین طلاقیں ایک شمار ہوں گی۔',
        },
        {
          scholar: 'Darul Ifta Al-Azhar & Modern Family Laws',
          era: 'Contemporary',
          school: 'International Consensus',
          stanceEn: 'Adopted the ruling that simultaneous three pronouncements count as one revocable divorce.',
          stanceRomanUr: 'Misr, Jordan, UAE aur Pakistan ke family laws mein bhi ek majlis ki 3 talaqon ko 1 shumar kiya jata hai.',
          stanceUr: 'مصر، اردن اور دیگر اسلامی ممالک کے عائلی قوانین میں بھی ایک مجلس کی تین طلاقیں ایک شمار ہوتی ہیں۔',
        },
      ],
    },
  },

  // ================= TOPIC 8: FARZ NAMAZ KE BAAD IJTIMAI DUA =================
  {
    slug: 'farz-namaz-ijtimai-dua',
    titleEn: 'Collective Dua After Farz Prayer (Ijtimai Dua)',
    titleRomanUr: 'Farz Namaz Ke Baad Ijtima’i Dua (Haath Utha Kar)',
    titleUr: 'فرض نماز کے بعد اجتماعی دعا کا حکم',
    category: 'Salah & Sunnah',
    categoryUr: 'نماز اور سنت کے مسائل',
    readTime: '5 min read',
    taglineEn: 'Should the Imam and congregation raise their hands together for loud collective Dua immediately after every Farz prayer?',
    taglineRomanUr: 'Kya har Farz namaz ke baad Imam aur muqtadiyon ka mil kar haath utha kar ijtima’i dua karna Sunnat hai ya infiradi zikr o azkar karna chahiye?',
    taglineUr: 'کیا ہر فرض نماز کے بعد امام اور مقتدیوں کا مل کر اجتماعی دعا کرنا سنت ہے یا انفرادی ذکر و اذکار؟',
    step1: {
      definitionEn:
        'Raising hands and making Dua is one of the greatest acts of worship. The difference is about making a regular, fixed habit of collective loud Dua (with everyone raising hands together led by the Imam) immediately after every five-times Farz prayer.',
      definitionRomanUr:
        'Dua mangna aur haath uthana khud ek azeem ibadat hai. Ikhtilaf sirf is baat par hai ke kya har Farz namaz ke salam pherne ke foran baad Imam ki qayadat mein sab ka mil kar haath utha kar ijtima’i dua karne ko lazmi mamool banana Sunnat hai ya infiradi masnoon azkar parhna?',
      definitionUr:
        'دعا مانگنا عظیم عبادت ہے، اختلاف صرف فرض نماز کے فوراً بعد امام کے ساتھ اجتماعی ہاتھ اٹھا کر دعا کو معمول بنانے پر ہے۔',
      whenPerformed: [
        'Immediately after Salam of Farz Salah',
        'Sunnah Adhkar: Astaghfirullah (3x), Allahumma Antas-Salam, Ayat al-Kursi, Tasbih Fatimi (33-33-34)',
        'Individual Dua vs Collective Imam-led Dua',
      ],
      groups: [
        {
          group: 'Ahl-e-Hadith / Salafi & Haramain Practice',
          groupUr: 'اہلِ حدیث / سلفی (حرمین شریفین)',
          status: 'practice',
          badge: 'Infiradi Zikr o Dua (No Collective Routine)',
          descriptionEn: 'Practice individual Sunnah Adhkar after Salam and make silent individual Dua; avoid turning collective Imam-led Dua into a fixed ritual.',
          descriptionRomanUr: 'Salam ke baad har musalli apna masnoon zikr o azkar aur infiradi dua karta hai; ijtima’i dua ko lazmi mamool nahi banate.',
          descriptionUr: 'سلام کے بعد ہر نمازی مسنون اذکار اور انفرادی دعا کرتا ہے، اجتماعی دعا کو معمول نہیں بناتے۔',
        },
        {
          group: 'Hanafi (Sunni Barelvi & Deobandi)',
          groupUr: 'حنفی (بریلوی و دیوبندی)',
          status: 'omit',
          badge: 'Ijtima’i Dua Karte Hain',
          descriptionEn: 'Commonly practice collective Dua led by the Imam after Farz prayers (viewing it as Mustahab/permissible, though classical Hanafi books note it is not obligatory).',
          descriptionRomanUr: 'Masajid mein Farz namaz ke baad Imam ke sath mil kar haath utha kar dua karte hain (isay Mustahab samajhte hain).',
          descriptionUr: 'مساجد میں فرض نماز کے بعد امام کے ساتھ اجتماعی دعا کرتے ہیں۔',
        },
      ],
    },
    step2: {
      whyNotEn: 'Supporters of collective Dua cite general Hadiths on raising hands in Dua (Abu Dawud 1488) and the Prophet’s saying that Dua after prescribed prayers is accepted (Tirmidhi 3499).',
      whyNotRomanUr: 'Ijtima’i dua karne wale hazraat general ahadees pesh karte hain ke farz namaz ke baad dua qubool hoti hai (Tirmidhi 3499) aur Allah dua mein uthe haathon ko khali nahi lautata.',
      whyNotArguments: [
        {
          titleEn: 'Dua After Prescribed Prayers is Accepted',
          titleRomanUr: 'Farz Namaz ke Baad Dua ki Qubooliyat',
          reference: 'Jami’ at-Tirmidhi 3499',
          summaryEn: 'When asked which Dua is most heard, the Prophet ﷺ said: "In the last part of the night and after the prescribed prayers." (Note: "Dubur" can mean at the end of prayer before Salam or after Salam individually).',
          summaryRomanUr: 'Tirmidhi (3499) mein aata hai ke farz namaz ke baad ki dua qubool hoti hai (magar is mein ijtima’i ya haath uthane ka zikr nahi).',
          summaryUr: 'ترمذی میں فرض نماز کے بعد دعا کی قبولیت کا ذکر ہے (تاہم اجتماعی ہاتھ اٹھانے کی صراحت نہیں)۔',
        },
      ],
      whyYesEn: 'Muhadditheen explain that the Prophet ﷺ prayed ~1,800+ times a year in Masjid al-Nabawi, and not a single Sahih Hadith records him regularly leading a collective raised-hands Dua after Farz Salah. Instead, he taught specific Adhkar.',
      whyYesRomanUr: 'Infiradi zikr par zor dene wale ulama kehte hain ke Nabi ﷺ ne 10 saal Madinah mein 5 waqt ki namazein parhayein, kisi ek Sahih Hadees mein nahi milta ke Aap ﷺ ne salam ke baad Sahaba ke sath mil kar haath utha kar ijtima’i dua karwayi ho — balke Aap ﷺ masnoon azkar parhte the.',
      whyYesArguments: [
        {
          titleEn: 'Prophet’s Exact Practice After Salam',
          titleRomanUr: 'Salam ke Baad Nabi ﷺ ka Asal Mamool',
          reference: 'Sahih Muslim 591 & 592',
          summaryEn: 'Thawban (RA) reported: "When the Messenger of Allah ﷺ finished his prayer, he would ask forgiveness three times and say: Allahumma Antas-Salam..."',
          summaryRomanUr: 'Hazrat Thawban (RA) farmate hain: "Nabi ﷺ jab namaz se farigh hote to 3 baar Astaghfirullah kehte aur Allahumma Antas-Salam parhte."',
          summaryUr: 'نبی ﷺ سلام پھیرنے کے بعد تین بار استغفراللہ اور اللہم انت السلام پڑھتے تھے۔',
        },
      ],
    },
    step3: {
      introEn: 'Watch verified YouTube clips from both perspectives:',
      introRomanUr: 'Farz namaz ke baad ijtima’i dua par verified YouTube clips:',
      videos: [
        {
          id: 'VxgAWWvYGFM',
          title: 'Farz Namaz ke Baad Ijtemai Dua — Sahih Hadith Analysis',
          speaker: 'Engineer Muhammad Ali Mirza',
          perspective: 'Research / Sahih Hadith',
          perspectiveColor: 'emerald',
          descriptionEn: 'Explains the difference between Masnoon Adhkar after Salah and turning collective Dua into a fixed ritual.',
          descriptionRomanUr: 'Farz namaz ke baad masnoon azkar aur ijtima’i dua par Sahih Ahadees ki roshni mein wazahat.',
          youtubeUrl: 'https://www.youtube.com/watch?v=VxgAWWvYGFM',
        },
        {
          id: '7QKME-vHUQg',
          title: 'Farz Namaz ke Baad Ijtimai Dua | Hanafi Perspective',
          speaker: 'Mufti Tariq Masood',
          perspective: 'Hanafi / Deobandi',
          perspectiveColor: 'blue',
          descriptionEn: 'Clarifies that collective Dua is not Wajib/Farz in Hanafi Fiqh, just permissible if not treated as mandatory.',
          descriptionRomanUr: 'Wazahat ke Hanafi fiqh mein bhi ijtima’i dua farz ya wajib nahi, balke jaiz mamool hai.',
          youtubeUrl: 'https://www.youtube.com/watch?v=7QKME-vHUQg',
        },
      ],
    },
    step4: {
      stanceSummaryEn:
        'Following the authentic Sunnah after Farz prayer means prioritizing the Prophetic Adhkar (Astaghfirullah 3x, Allahumma Antas-Salam, Ayat al-Kursi, Tasbih Fatimi) and making silent Dua before Salam (in Tashahhud) or individually after Salam.',
      stanceSummaryRomanUr:
        'Sahih Bukhari (844, 6329) aur Sahih Muslim (591, 595, 597) se sabit hai ke Farz namaz ke baad ka asal Sunnat tareeqa masnoon azkar (Astaghfirullah 3x, Ayat al-Kursi, Tasbih Fatimi) parhna aur apni infiradi dua mangna hai.',
      stanceSummaryUr:
        'صحیح بخاری و مسلم سے ثابت ہے کہ فرض نماز کے بعد مسنون اذکار (استغفار، آیۃ الکرسی، تسبیح فاطمی) اور انفرادی دعا پڑھنا ہی مسنون طریقہ ہے۔',
      evidences: [
        {
          type: 'Sahih Hadith',
          source: 'Sahih Muslim 591 (Prophet’s Practice After Salam)',
          arabic: 'كَانَ رَسُولُ اللَّهِ صلى الله عليه وسلم إِذَا انْصَرَفَ مِنْ صَلاَتِهِ اسْتَغْفَرَ ثَلاَثًا وَقَالَ ‏ "‏ اللَّهُمَّ أَنْتَ السَّلاَمُ وَمِنْكَ السَّلاَمُ تَبَارَكْتَ ذَا الْجَلاَلِ وَالإِكْرَامِ ‏"',
          translationEn: 'When the Messenger of Allah (ﷺ) finished his prayer, he sought forgiveness three times and said: "O Allah, You are Peace and from You comes peace..."',
          translationRomanUr: 'Nabi ﷺ salam pherne ke foran baad 3 baar Astaghfirullah kehte aur Allahumma Antas-Salam parhte the.',
          translationUr: 'نبی ﷺ سلام پھیرنے کے بعد تین بار استغفار کرتے اور اللهم أنت السلام پڑھتے۔',
          noteRomanUr: 'Haramain Sharifain (Makkah & Madinah) mein aaj bhi isi Sunnat par amal hota hai.',
        },
      ],
      additionalHadithRefs: [
        { book: 'Sahih Muslim', number: '591', narrator: 'Thawban (RA)', summaryRomanUr: 'Salam ke baad 3 baar Astaghfirullah aur Allahumma Antas-Salam.', summaryEn: 'Istighfar 3x after Salam.' },
        { book: 'Sahih Muslim', number: '593', narrator: 'Mughirah ibn Shu’bah (RA)', summaryRomanUr: 'La ilaha illAllahu wahdahu la sharika lah... parhna.', summaryEn: 'Tahlil after every Farz prayer.' },
        { book: 'Sahih Muslim', number: '597', narrator: 'Abu Hurairah (RA)', summaryRomanUr: '33x SubhanAllah, 33x Alhamdulillah, 34x Allahu Akbar (Tasbih Fatimi).', summaryEn: 'Tasbih Fatimi after Farz Salah.' },
        { book: 'Sahih al-Bukhari', number: '844', narrator: 'Mughirah ibn Shu’bah (RA)', summaryRomanUr: 'Namaz ke baad masnoon kalimaat ka bayan.', summaryEn: 'Prophetic words after prayer.' },
        { book: 'Sahih al-Bukhari', number: '835', narrator: 'Ibn Mas’ud (RA)', summaryRomanUr: 'Tashahhud ke baad (salam se pehle) apni pasand ki dua mango.', summaryEn: 'Make Dua before Salam.' },
        { book: 'Sunan an-Nasa’i (Kubra)', number: '9928', narrator: 'Abu Umamah (RA)', summaryRomanUr: 'Har farz namaz ke baad Ayat al-Kursi parhne wale ke liye Jannat.', summaryEn: 'Ayat al-Kursi after every Farz prayer.' },
        { book: 'Sunan Abi Dawud', number: '1522', narrator: 'Mu’adh ibn Jabal (RA)', summaryRomanUr: 'Allahumma a’inni ala dhikrika wa shukrika wa husni ibadatik.', summaryEn: 'Dua taught to Mu’adh after Salah.' },
        { book: 'Sahih Muslim', number: '595', narrator: 'Ka’b ibn Ujrah (RA)', summaryRomanUr: 'Mu’aqqibat (har namaz ke baad tasbihat) parhne wala mehroom nahi rehta.', summaryEn: 'Tasbihat after prayer never disappoint.' },
      ],
    },
    step5: {
      conclusionEn:
        'Prioritize the authentic Sunnah Adhkar and personal Dua after Farz Salah. Collective Dua should never be treated as obligatory or a cause for splitting congregations.',
      conclusionRomanUr:
        'Khulasa: Farz namaz ke baad sab se pehle masnoon azkar (Astaghfirullah, Ayat al-Kursi, Tasbih Fatimi) aur infiradi dua karein. Ijtima’i dua ko Farz ya Sunnat-e-Muakkadah na samjha jaye.',
      conclusionUr:
        'خلاصہ: فرض نماز کے بعد مسنون اذکار اور انفرادی دعا کو ترجیح دینی چاہیے اور اجتماعی دعا کو لازم یا سنتِ مؤکدہ نہیں سمجھنا چاہیے۔',
      adabNoteEn: 'Adab: If you pray in a Masjid where collective Dua happens, remain respectful and avoid causing fitnah; focus on your Sunnah Adhkar quietly.',
      adabNoteRomanUr: 'Ikhtilaf ka Adab: Agar kisi masjid mein ijtima’i dua ho rahi ho to wahan shor ya jhagda na karein, balke apna masnoon zikr itminan se mukammal karein.',
      scholars: [
        {
          scholar: 'Imam Ibn al-Qayyim (RH)',
          era: '691–751 AH',
          school: 'Zad al-Ma’ad',
          stanceEn: 'Noted that the Prophet’s regular guidance after Salam was Adhkar, while Dua was mostly made inside Salah before Salam.',
          stanceRomanUr: 'Zad al-Ma’ad mein likha ke Nabi ﷺ salam ke baad azkar parhte aur dua aksar Tashahhud (salam se pehle) mein mangte the.',
          stanceUr: 'امام ابن قیمؒ نے لکھا کہ نبی ﷺ سلام کے بعد اذکار پڑھتے اور دعا عموماً سلام سے پہلے مانگتے تھے۔',
        },
        {
          scholar: 'Maulana Ashraf Ali Thanwi & Anwar Shah Kashmiri (RH)',
          era: 'Hanafi Scholars',
          school: 'Deobandi / Hanafi',
          stanceEn: 'Explicitly clarified in Hanafi works that collective Dua after Salah is Mustahab/Mubah only, NOT obligatory, and leaving it carries no sin.',
          stanceRomanUr: 'Wazeh likha ke salam ke baad ijtima’i dua wajib ya sunnat-e-muakkadah nahi hai, chhodne par koi gunah nahi.',
          stanceUr: 'اکابر علماءِ احناف نے بھی واضح کیا کہ اجتماعی دعا لازم نہیں بلکہ محض مباح و مستحب ہے۔',
        },
      ],
    },
  },

  // ================= TOPIC 9: JURABON PAR MASAH =================
  {
    slug: 'jurabon-par-masah',
    titleEn: 'Wiping Over Socks in Wudu (Jurabon Par Masah)',
    titleRomanUr: 'Wudu Mein Aam Jurabon (Socks) Par Masah Karna',
    titleUr: 'وضو میں جرابوں پر مسح کرنے کا حکم',
    category: 'Taharah & Fiqh',
    categoryUr: 'طہارت اور وضو کے مسائل',
    readTime: '5 min read',
    taglineEn: 'Is wiping (Masah) during Wudu allowed on regular cotton/wool socks (Jawrabain), or only on leather socks (Khuffain)?',
    taglineRomanUr: 'Kya wudu mein sirf chamre ke mozon (Khuffain) par masah jaiz hai ya sardi/aam cotton o woolen jurabon (socks) par bhi masah kiya ja sakta hai?',
    taglineUr: 'وضو میں صرف چمڑے کے موزوں پر مسح جائز ہے یا عام سوتی/اونی جرابوں پر بھی؟ احادیث کی روشنی میں تحقیق',
    step1: {
      definitionEn:
        'All scholars agree that wiping (Masah) over leather socks (Khuffain) during Wudu is an established Sunnah (1 day/night for residents, 3 days/nights for travelers). The disagreement is whether Masah is valid on non-leather socks (cotton, wool, nylon — Jawrabain).',
      definitionRomanUr:
        'Chamre ke mozon (Khuffain) par wudu mein masah karne par poori Ummat muttafiq hai (muqeem ke liye 24 ghante, musafir ke liye 72 ghante). Ikhtilaf is baat par hai ke kya aaj kal ki aam moti cotton ya woolen jurabon (socks) par bhi masah ho sakta hai ya nahi?',
      definitionUr:
        'چمڑے کے موزوں پر مسح پر سب کا اتفاق ہے، اختلاف عام جرابوں (سوتی یا اونی موزوں) پر مسح کے جواز میں ہے۔',
      whenPerformed: [
        'Must be worn while in a state of complete Wudu',
        'Valid for 24 hours (resident) / 72 hours (traveler)',
        'Invalidated by major impurity (Janabah) — requires Ghusl',
      ],
      groups: [
        {
          group: 'Ahl-e-Hadith, Hanbali & Later Hanafi (Abu Yusuf / Muhammad)',
          groupUr: 'اہلِ حدیث، حنبلی اور صاحبین (امام ابو یوسف و محمدؒ)',
          status: 'practice',
          badge: 'Moti Jurabon Par Jaiz Hai',
          descriptionEn: 'Allow Masah on thick, opaque non-leather socks (Jawrabain) based on Abu Dawud 159 & Tirmidhi 99.',
          descriptionRomanUr: 'Aisi moti juraben jin se paon nazar na aaye aur chalne mein phatein nahi, un par masah jaiz hai.',
          descriptionUr: 'موٹی جرابوں پر مسح جائز قرار دیتے ہیں جن سے پاؤں نظر نہ آئے۔',
        },
        {
          group: 'Classical Hanafi (Imam Abu Hanifa’s Early View) & Shafi’i',
          groupUr: 'متقدمین حنفی اور شافعی',
          status: 'omit',
          badge: 'Sirf Khuffain / Leather Sole',
          descriptionEn: 'Require leather socks (Khuffain) or thick socks capable of walking miles without tearing (though Imam Abu Hanifa reportedly retracted to allow thick Jawrabain near the end of his life!).',
          descriptionRomanUr: 'Chamre ke mozon ya aisi sakht jurabon ki shart lagate hain jin se meelon chala ja sake (jabke riwayat hai ke Imam Abu Hanifa ne aakhri umar mein ruju kar ke moti jurabon ki ijazat de di thi).',
          descriptionUr: 'چمڑے کے موزوں یا اتنی مضبوط جرابوں کی شرط لگاتے ہیں جن پر میلوں چلا جا سکے۔',
        },
      ],
    },
    step2: {
      whyNotEn: 'Stricter jurists argue that thin modern socks absorb water and do not match the durability of leather Khuffain.',
      whyNotRomanUr: 'Sakht shart rakhne wale fuqaha kehte hain ke patli jurabon par masah karne se paani andar chala jata hai aur woh chamre ke mozon jaisi mazboot nahi hoteen.',
      whyNotArguments: [
        {
          titleEn: 'Thin Socks vs Thick Jawrabain',
          titleRomanUr: 'Patli Jurabon aur Sakht Mozon ka Farq',
          reference: 'Al-Hidayah / Classical Fiqh',
          summaryEn: 'Classical Hanafi & Shafi’i texts stipulate that socks must stay up on their own, not leak water, and withstand walking.',
          summaryRomanUr: 'Fiqh ki kitabon mein shart hai ke jurab khud paon par qaim rahe aur chalne se na phate.',
          summaryUr: 'فقہ کی کتابوں میں جراب کے مضبوط ہونے اور پانی نہ چھننے کی شرط بیان کی گئی ہے۔',
        },
      ],
      whyYesEn: 'Imam Ahmad, Imam Ibn Taymiyyah, and the two senior students of Imam Abu Hanifa (Imam Abu Yusuf & Imam Muhammad) allowed Masah on thick socks because Mughirah ibn Shu’bah (RA) explicitly narrated the Prophet ﷺ wiped over Jawrabain (socks) and sandals.',
      whyYesRomanUr: 'Ijazat dene wale ulama kehte hain ke Tirmidhi (99) aur Abu Dawud (159) mein saf aata hai ke Nabi ﷺ ne "Jawrabain" (jurabon) par masah farmaya, aur 10 se zyada Sahaba se bhi jurabon par masah sabit hai.',
      whyYesArguments: [
        {
          titleEn: 'Prophet ﷺ Wiped Over Socks (Jawrabain)',
          titleRomanUr: 'Nabi ﷺ ka Jurabon par Masah Karna',
          reference: 'Jami’ at-Tirmidhi 99 / Sunan Abi Dawud 159',
          summaryEn: 'Al-Mughirah ibn Shu’bah (RA) reported: "The Messenger of Allah ﷺ performed Wudu and wiped over his socks (Jawrabain) and sandals." Imam Tirmidhi graded it Hasan Sahih.',
          summaryRomanUr: 'Mughirah bin Shu’bah (RA) farmate hain ke Nabi ﷺ ne wudu kiya aur apni jurabon (Jawrabain) aur jooton par masah farmaya.',
          summaryUr: 'مغیرہ بن شعبہؓ فرماتے ہیں کہ نبی ﷺ نے وضو کیا اور جرابوں اور جوتوں پر مسح فرمایا۔',
        },
      ],
    },
    step3: {
      introEn: 'Watch verified YouTube clips on Masah over socks:',
      introRomanUr: 'Jurabon par masah ke maslay par verified YouTube clips:',
      videos: [
        {
          id: 'dgd_QynnSnM',
          title: 'Jurabon Per Masah Karna — Practical Rules',
          speaker: 'Mufti Tariq Masood',
          perspective: 'Hanafi / Deobandi',
          perspectiveColor: 'blue',
          descriptionEn: 'Explains which types of thick/leather socks qualify for Masah in Hanafi Fiqh.',
          descriptionRomanUr: 'Hanafi fiqh ke mutabiq kis tarah ki jurabon par masah ho sakta hai.',
          youtubeUrl: 'https://www.youtube.com/watch?v=dgd_QynnSnM',
        },
        {
          id: 'L60grR1hzZ0',
          title: 'Konsi Jurabon Par Masah Kiya Ja Sakta Hai?',
          speaker: 'Engineer Muhammad Ali Mirza',
          perspective: 'Research / Sahih Hadith',
          perspectiveColor: 'emerald',
          descriptionEn: 'Analyzes Tirmidhi 99, Abu Dawud 159, and Imam Abu Hanifa’s reported retraction.',
          descriptionRomanUr: 'Tirmidhi 99, Abu Dawud 159 aur aam jurabon par masah ki sahih tehqeeq.',
          youtubeUrl: 'https://www.youtube.com/watch?v=L60grR1hzZ0',
        },
      ],
    },
    step4: {
      stanceSummaryEn:
        'Wiping over thick, non-transparent socks (Jawrabain) that cover the ankles and were put on after full Wudu is authentically established from the Prophet ﷺ (Tirmidhi 99) and numerous Companions.',
      stanceSummaryRomanUr:
        'Jami’ at-Tirmidhi (99) aur Abu Dawud (159) ke mutabiq agar aap ne mukammal wudu kar ke aisi moti juraben pehni hain jo takhnon (ankles) ko dhanp leti hain aur jin se jild nazar nahi aati, to un par 24 ghante (musafir ke liye 72 ghante) tak masah karna bilkul jaiz hai.',
      stanceSummaryUr:
        'جامع ترمذی اور ابوداؤد کی احادیث کے مطابق مکمل وضو کے بعد پہنی گئی موٹی جرابوں (جو ٹخنوں کو ڈھانپ لیں) پر مسح کرنا جائز ہے۔',
      evidences: [
        {
          type: 'Sahih Hadith',
          source: 'Jami’ at-Tirmidhi 99 (Hasan Sahih)',
          arabic: 'تَوَضَّأَ النَّبِيُّ صلى الله عليه وسلم وَمَسَحَ عَلَى الْجَوْرَبَيْنِ وَالنَّعْلَيْنِ',
          translationEn: 'Al-Mughirah ibn Shu’bah (RA) narrated: "The Prophet (ﷺ) performed Wudu and wiped over his socks (Jawrabain) and sandals."',
          translationRomanUr: 'Nabi ﷺ ne wudu farmaya aur apni jurabon (Jawrabain) aur jooton par masah farmaya.',
          translationUr: 'نبی ﷺ نے وضو فرمایا اور اپنی جرابوں اور جوتوں پر مسح فرمایا۔',
          noteRomanUr: 'Imam Tirmidhi ne is hadees ko Hasan Sahih qarar diya hai.',
        },
      ],
      additionalHadithRefs: [
        { book: 'Jami’ at-Tirmidhi', number: '99', narrator: 'Mughirah ibn Shu’bah (RA)', summaryRomanUr: 'Jawrabain (jurabon) par masah ki sahih hadees.', summaryEn: 'Wiping over Jawrabain.' },
        { book: 'Sunan Abi Dawud', number: '159', narrator: 'Mughirah ibn Shu’bah (RA)', summaryRomanUr: 'Jurabon aur jooton par masah karne ka bayan.', summaryEn: 'Wiping over socks and sandals.' },
        { book: 'Sahih al-Bukhari', number: '206', narrator: 'Mughirah ibn Shu’bah (RA)', summaryRomanUr: 'Wudu ke baad mozon par masah ki asal shart.', summaryEn: 'Wearing socks after complete Wudu.' },
        { book: 'Sahih Muslim', number: '276', narrator: 'Ali ibn Abi Talib (RA)', summaryRomanUr: 'Muqeem ke liye 1 din raat aur musafir ke liye 3 din raat.', summaryEn: '24h for resident, 72h for traveler.' },
        { book: 'Sahih Muslim', number: '274', narrator: 'Mughirah ibn Shu’bah (RA)', summaryRomanUr: 'Mozon ke ooper ke hissay par masah karna.', summaryEn: 'Wiping over the top of socks.' },
        { book: 'Sunan Ibn Majah', number: '559', narrator: 'Abu Musa al-Ash’ari (RA)', summaryRomanUr: 'Nabi ﷺ ne jurabon aur jooton par masah farmaya.', summaryEn: 'Prophet ﷺ wiped over socks.' },
        { book: 'Sunan Abi Dawud', number: '162', narrator: 'Ali ibn Abi Talib (RA)', summaryRomanUr: 'Masah paon ke ooper hoga neeche (talway par) nahi.', summaryEn: 'Wipe on top, not underneath.' },
        { book: 'Musannaf Ibn Abi Shaybah', number: '1976', narrator: 'Multiple Sahaba', summaryRomanUr: 'Hazrat Ali, Ibn Mas’ud, Abu Mas’ud aur Anas (RA) jurabon par masah karte the.', summaryEn: 'Companions wiped over regular socks.' },
      ],
    },
    step5: {
      conclusionEn:
        'Thick cotton/wool socks (that cover the ankles and aren’t see-through) are valid for Masah during Wudu if put on while in Wudu. Avoid wiping over extremely thin, see-through nylon socks.',
      conclusionRomanUr:
        'Khulasa: Moti cotton ya woolen juraben (jo takhnon ko chhupa lein aur jin mein se jild na dikhe) par wudu mein masah karna jaiz aur sahulat hai, jabke bilkul barik jaali wali jurabon se bachna chahiye.',
      conclusionUr:
        'خلاصہ: موٹی سوتی یا اونی جرابوں پر وضو میں مسح کرنا جائز اور شریعت کی دی ہوئی سہولت ہے۔',
      adabNoteEn: 'Adab: Islam is a religion of ease ("Yusra"); if someone prefers washing feet instead of Masah on socks for extra caution, both are great.',
      adabNoteRomanUr: 'Ikhtilaf ka Adab: Agar kisi ko ehtiyat ke taur par paon dhone mein itminan milta hai to woh paon dho le, aur jo moti jurabon par masah karta hai us par tanqeed na kare.',
      scholars: [
        {
          scholar: 'Imam Abu Yusuf & Imam Muhammad (RH)',
          era: '2nd Century AH',
          school: 'Hanafi Senior Disciples',
          stanceEn: 'Issued the fatwa permitting Masah on thick Jawrabain (non-leather socks), and reported Imam Abu Hanifa agreed at the end of his life.',
          stanceRomanUr: 'Dono Sahibain ne moti jurabon par masah ka fatwa diya aur Imam Abu Hanifa ke ruju ka bhi zikr kiya.',
          stanceUr: 'صاحبین (امام ابو یوسف و امام محمدؒ) نے موٹی جرابوں پر مسح کے جواز کا فتویٰ دیا۔',
        },
        {
          scholar: 'Imam Ibn Taymiyyah & Sheikh Ibn Uthaymeen (RH)',
          era: 'Classical & Modern',
          school: 'Hanbali / Muhadditheen',
          stanceEn: 'Confirmed that any thick socks worn in cold or daily life qualify for Masah just like Khuffain.',
          stanceRomanUr: 'Sardi ya aam halat mein pehni jane wali moti jurabon par masah ko bilkul jaiz qarar diya.',
          stanceUr: 'روزمرہ پہنی جانے والی موٹی جرابوں پر مسح کو بالکل جائز قرار دیا۔',
        },
      ],
    },
  },

  // ================= TOPIC 10: BISMILLAH IN SALAH =================
  {
    slug: 'bismillah-jahri-ya-sirri',
    titleEn: 'Bismillah Before Al-Fatiha: Aloud or Silent?',
    titleRomanUr: 'Namaz Mein Bismillah Unchi Awaz Se Parhna Ya Aahista?',
    titleUr: 'نماز میں بسم اللہ اونچی آواز سے یا آہستہ؟',
    category: 'Salah & Fiqh',
    categoryUr: 'نماز اور فقہی مسائل',
    readTime: '4 min read',
    taglineEn: 'In audible prayers (Fajr, Maghrib, Isha), should the Imam recite "Bismillahir-Rahmanir-Rahim" aloud or silently before Surah Al-Fatiha?',
    taglineRomanUr: 'Jahri namazon mein Surah Fatiha shuru karne se pehle "Bismillahir-Rahmanir-Rahim" unchi awaz se parhi jaye ya aahista? Sahih Muslim aur Imam Shafi’i ka mauqaf.',
    taglineUr: 'جہری نمازوں میں سورۃ الفاتحہ سے پہلے بسم اللہ بلند آواز سے پڑھی جائے یا آہستہ؟ احادیث کی روشنی میں تحقیق',
    step1: {
      definitionEn:
        'All Muslims agree that reciting "Bismillahir-Rahmanir-Rahim" before Surah Al-Fatiha is part of Salah. The difference is whether the Imam recites it aloud (Shafi’i view) or silently (Hanafi, Hanbali & Ahl-e-Hadith view) in Fajr, Maghrib, and Isha.',
      definitionRomanUr:
        'Namaz mein Surah Fatiha se pehle "Bismillahir-Rahmanir-Rahim" parhne par sab muttafiq hain. Ikhtilaf sirf is par hai ke Jahri namazon mein Imam isay unchi awaz se parhe ya aahista awaz mein.',
      definitionUr:
        'نماز میں سورۃ الفاتحہ سے پہلے بسم اللہ پڑھنے پر سب متفق ہیں، اختلاف صرف اس کے بلند یا آہستہ پڑھنے پر ہے۔',
      whenPerformed: [
        'Opening of Surah Al-Fatiha in every Rakah',
        'Audible Prayers (Fajr, Maghrib, Isha, Jumu’ah)',
      ],
      groups: [
        {
          group: 'Hanafi, Hanbali & Ahl-e-Hadith',
          groupUr: 'حنفی، حنبلی اور اہلِ حدیث',
          status: 'practice',
          badge: 'Aahista Parhte Hain (Silent)',
          descriptionEn: 'Recite Bismillah silently, citing Sahih Muslim 399 (Anas RA: Prophet ﷺ, Abu Bakr & Umar began aloud with Alhamdulillahi Rabbil-Alameen).',
          descriptionRomanUr: 'Sahih Muslim (399) ke mutabiq Bismillah aahista parhte hain aur qiraat "Alhamdulillahi Rabbil-Alameen" se shuru karte hain.',
          descriptionUr: 'صحیح مسلم (399) کے مطابق بسم اللہ آہستہ پڑھتے ہیں اور قراءت الحمدللہ سے شروع کرتے ہیں۔',
        },
        {
          group: 'Shafi’i School',
          groupUr: 'شافعی مسلک',
          status: 'omit',
          badge: 'Unchi Awaz Se (Aloud)',
          descriptionEn: 'Recite Bismillah aloud because they count Bismillah as the 1st Ayah of Surah Al-Fatiha.',
          descriptionRomanUr: 'Imam Shafi’i (RH) ke nazdeek Bismillah Surah Fatiha ki pehli aayat hai is liye Jahri namazon mein unchi awaz se parhte hain.',
          descriptionUr: 'امام شافعیؒ کے نزدیک بسم اللہ سورۃ الفاتحہ کی پہلی آیت ہے اس لیے بلند آواز سے پڑھتے ہیں۔',
        },
      ],
    },
    step2: {
      whyNotEn: 'Shafi’i scholars recite it aloud citing narrations of Umm Salamah (RA) and Abu Hurairah (RA) in Sunan al-Daraqutni & Sahih Ibn Khuzaymah.',
      whyNotRomanUr: 'Shafi’i ulama isay unchi awaz se kyun parhte hain? Woh Umm Salamah (RA) aur Ibn Khuzaymah ki riwayat pesh karte hain aur Bismillah ko Surah Fatiha ki pehli aayat shumar karte hain.',
      whyNotArguments: [
        {
          titleEn: 'Bismillah as First Verse of Al-Fatiha',
          titleRomanUr: 'Bismillah Surah Fatiha ka Hissa',
          reference: 'Sahih Ibn Khuzaymah 493',
          summaryEn: 'Umm Salamah (RA) mentioned the Prophet ﷺ recited Bismillah clearly when reciting Al-Fatiha.',
          summaryRomanUr: 'Umm Salamah (RA) se riwayat hai ke Nabi ﷺ ne Bismillah ko Surah Fatiha ke shuru mein parha.',
          summaryUr: 'ام سلمہؓ سے روایت ہے کہ نبی ﷺ نے بسم اللہ کو سورۃ الفاتحہ کے شروع میں پڑھا۔',
        },
      ],
      whyYesEn: 'Hanafi, Hanbali, and Ahl-e-Hadith recite it silently because Sahih Muslim (399) & Sahih Bukhari (743) explicitly state Anas (RA) prayed behind the Prophet ﷺ, Abu Bakr, Umar, and Uthman (RA) and they all started audible recitation with "Alhamdulillahi Rabbil-Alameen".',
      whyYesRomanUr: 'Aahista parhne wale ulama Sahih Muslim (399) aur Sahih Bukhari (743) pesh karte hain ke Hazrat Anas (RA) ne Nabi ﷺ, Abu Bakr, Umar aur Uthman (RA) ke peeche namazein parhein aur sab ne buland qiraat "Alhamdulillahi Rabbil-Alameen" se shuru ki.',
      whyYesArguments: [
        {
          titleEn: 'Agreed Testimony of Anas (RA)',
          titleRomanUr: 'Hazrat Anas (RA) ki Muttafaq Alaih Gawahi',
          reference: 'Sahih al-Bukhari 743 & Sahih Muslim 399',
          summaryEn: 'Anas (RA) said: "I prayed behind the Prophet ﷺ, Abu Bakr, Umar, and Uthman, and they used to start (audible recitation) with Alhamdulillahi Rabbil-Alameen."',
          summaryRomanUr: 'Hazrat Anas (RA) farmate hain ke main ne Nabi ﷺ aur Khulafa-e-Rashideen ke peeche namaz parhi, woh sab "Alhamdulillahi Rabbil-Alameen" se buland qiraat shuru karte the.',
          summaryUr: 'حضرت انسؓ فرماتے ہیں کہ نبی ﷺ اور خلفائے راشدین الحمدللہ رب العالمین سے بلند قراءت شروع کرتے تھے۔',
        },
      ],
    },
    step3: {
      introEn: 'For this topic, no verified clip was required — all authentic Hadith references are clearly listed in Step 4 below.',
      introRomanUr: 'Is maslay par video clip abhi attach nahi kiya gaya — is ki mukammal Sahih Ahadees Step 4 mein di gayi hain.',
      videos: [],
    },
    step4: {
      stanceSummaryEn:
        'Reciting Bismillah silently before Al-Fatiha is the strongest position in Sahih Bukhari & Sahih Muslim, while reciting it aloud occasionally or following the Shafi’i view is also valid.',
      stanceSummaryRomanUr:
        'Sahih Bukhari (743) aur Sahih Muslim (399) ki roshni mein Jahri namazon mein Bismillah aahista parhna sab se mazboot Sunnat hai (jaisa ke Haramain Sharifain aur Pakistan ki aksar masajid mein hota hai).',
      stanceSummaryUr:
        'صحیح بخاری و مسلم کے مطابق جہری نمازوں میں بسم اللہ آہستہ پڑھنا زیادہ راجح سنت ہے۔',
      evidences: [
        {
          type: 'Sahih Hadith',
          source: 'Sahih al-Bukhari 743 & Sahih Muslim 399',
          arabic: 'صَلَّيْتُ مَعَ رَسُولِ اللَّهِ صلى الله عليه وسلم وَأَبِي بَكْرٍ وَعُمَرَ وَعُثْمَانَ، فَلَمْ أَسْمَعْ أَحَدًا مِنْهُمْ يَقْرَأُ بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ',
          translationEn: 'Anas (RA) narrated: "I prayed with the Messenger of Allah ﷺ, Abu Bakr, Umar, and Uthman, and I never heard any of them reciting Bismillahir-Rahmanir-Rahim (aloud)."',
          translationRomanUr: 'Hazrat Anas (RA) farmate hain ke main ne Nabi ﷺ, Abu Bakr, Umar aur Uthman (RA) ke sath namaz parhi aur un mein se kisi ko buland awaz se Bismillah parhte nahi suna.',
          translationUr: 'حضرت انسؓ فرماتے ہیں کہ میں نے نبی ﷺ، ابوبکر، عمر اور عثمانؓ کے ساتھ نماز پڑھی، ان میں سے کسی کو بلند آواز سے بسم اللہ پڑھتے نہیں سنا۔',
          noteRomanUr: 'Sahih Bukhari aur Sahih Muslim ki yeh riwayat aahista Bismillah par sab se badi daleel hai.',
        },
      ],
      additionalHadithRefs: [
        { book: 'Sahih al-Bukhari', number: '743', narrator: 'Anas ibn Malik (RA)', summaryRomanUr: 'Khulafa-e-Rashideen Alhamdulillahi Rabbil-Alameen se qiraat shuru karte.', summaryEn: 'Started audible recitation with Alhamdulillah.' },
        { book: 'Sahih Muslim', number: '399a', narrator: 'Anas ibn Malik (RA)', summaryRomanUr: 'Nabi ﷺ, Abu Bakr, Umar (RA) se Bismillah ki buland awaz nahi suni.', summaryEn: 'Did not hear Bismillah aloud.' },
        { book: 'Sahih Muslim', number: '399b', narrator: 'Anas ibn Malik (RA)', summaryRomanUr: 'Na shuru mein na aakhir mein buland Bismillah parhte the.', summaryEn: 'Silent Bismillah confirmed.' },
        { book: 'Jami’ at-Tirmidhi', number: '244', narrator: 'Abdullah ibn Mughaffal (RA)', summaryRomanUr: 'Nabi ﷺ aur Khulafa Bismillah aahista parhte the.', summaryEn: 'Prophet & Caliphs recited Bismillah silently.' },
        { book: 'Sunan an-Nasa’i', number: '906', narrator: 'Anas ibn Malik (RA)', summaryRomanUr: 'Aahista Bismillah parhne ki riwayat.', summaryEn: 'Silent Bismillah narration.' },
        { book: 'Sunan Ibn Majah', number: '813', narrator: 'Anas ibn Malik (RA)', summaryRomanUr: 'Alhamdulillahi Rabbil-Alameen se qiraat ka aaghaz.', summaryEn: 'Opening recitation with Alhamdulillah.' },
        { book: 'Sahih Muslim', number: '395', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Hadith-e-Qudsi: Jab banda Alhamdulillahi kehta hai...', summaryEn: 'Allah responds when servant says Alhamdulillah.' },
        { book: 'Sahih Ibn Khuzaymah', number: '493', narrator: 'Umm Salamah (RA)', summaryRomanUr: 'Shafi’i dalil: Bismillah ko alag aayat ke taur par parhna.', summaryEn: 'Shafi’i evidence for audible Bismillah.' },
      ],
    },
    step5: {
      conclusionEn: 'Reciting Bismillah silently before Al-Fatiha is the stronger Sunnah. Both silent and loud Bismillah are valid within Ahlus Sunnah.',
      conclusionRomanUr: 'Khulasa: Bismillah aahista parhna Sahih Muslim (399) se sabit mazboot Sunnat hai, jabke agar koi Shafi’i Imam buland awaz se parhe to us ke peeche bhi namaz bilkul durust hai.',
      conclusionUr: 'خلاصہ: بسم اللہ آہستہ پڑھنا راجح سنت ہے، جبکہ شافعی مسلک کے مطابق بلند آواز سے پڑھنے سے بھی نماز درست ہے۔',
      adabNoteEn: 'Adab: Never argue with a Shafi’i brother/Imam if they recite Bismillah aloud.',
      adabNoteRomanUr: 'Ikhtilaf ka Adab: Arab/Shafi’i masajid mein agar Imam buland awaz se Bismillah parhe to ehtiram karein.',
      scholars: [
        {
          scholar: 'Imam Ibn Taymiyyah (RH)',
          era: '661–728 AH',
          school: 'Majmu’ al-Fatawa',
          stanceEn: 'Confirmed silent Bismillah is the dominant Sunnah, while occasionally reciting aloud to teach or harmonize is permissible.',
          stanceRomanUr: 'Likha ke aahista Bismillah asal Sunnat hai, jabke dono tareeqon se namaz sahi hai.',
          stanceUr: 'فرمایا کہ آہستہ بسم اللہ اصل سنت ہے جبکہ دونوں طریقوں سے نماز صحیح ہے۔',
        },
        {
          scholar: 'Imam al-Shafi’i (RH)',
          era: '150–204 AH',
          school: 'Shafi’i Fiqh',
          stanceEn: 'Held reciting Bismillah aloud as Sunnah based on counting it as verse 1 of Surah Al-Fatiha.',
          stanceRomanUr: 'Bismillah ko Surah Fatiha ki pehli aayat mante hue buland awaz se parhne ko ikhtiyar kiya.',
          stanceUr: 'امام شافعیؒ نے بسم اللہ کو پہلی آیت مانتے ہوئے بلند آواز سے پڑھنے کو اختیار کیا۔',
        },
      ],
    },
  },

  // ================= TOPIC 11: MASBOOQ RUKU MEIN SHAMIL HONA =================
  {
    slug: 'masbooq-ruku-rakah',
    titleEn: 'Catching the Imam in Ruku (Does That Rakah Count?)',
    titleRomanUr: 'Imam Ko Ruku Mein Paane Se Rakat Ho Jati Hai Ya Nahi?',
    titleUr: 'امام کو رکوع میں پانے سے رکعت شمار ہوگی یا نہیں؟',
    category: 'Salah & Fiqh',
    categoryUr: 'نماز اور فقہی مسائل',
    readTime: '5 min read',
    taglineEn: 'If a latecomer (Masbooq) joins the congregation while the Imam is already in Ruku, does that Rakah count or must he repeat it?',
    taglineRomanUr: 'Agar koi musalli late aaye aur Imam ko Ruku ki halat mein pa le (Surah Fatiha parhe baghair), to kya us ki woh rakat shumar ho jayegi ya dobara parhni hogi?',
    taglineUr: 'اگر کوئی مقتدی دیر سے آئے اور امام کو رکوع میں پا لے تو کیا وہ رکعت شمار ہوگی یا دوبارہ پڑھنی ہوگی؟',
    step1: {
      definitionEn:
        'A "Masbooq" is someone who joins the congregational prayer late. If he arrives while the Imam is already bowing in Ruku and joins him in Ruku before the Imam rises, does he get that Rakah (Jumhur view) or did he miss it because he missed Surah Al-Fatiha (some scholars’ view)?',
      definitionRomanUr:
        'Agar koi shakhs masjid mein late pahunche aur Imam Ruku mein ho, aur woh Takbeer-e-Tahreema keh kar Imam ke Ruku se uthne se pehle Ruku mein shamil ho jaye — to kya usay woh rakat mil jayegi ya Surah Fatiha chhootne ki wajah se woh rakat dobara parhni hogi?',
      definitionUr:
        'اگر مقتدی دیر سے پہنچے اور امام کے رکوع سے اٹھنے سے پہلے رکوع میں شامل ہو جائے تو کیا وہ رکعت مل جائے گی یا دوبارہ پڑھنی ہوگی؟',
      whenPerformed: [
        'Say Takbeer-e-Tahreema standing upright first',
        'Then bow down into Ruku before the Imam rises',
        'Must achieve stillness (Tuma’ninah) in Ruku with the Imam',
      ],
      groups: [
        {
          group: 'All Four Imams (Hanafi, Maliki, Shafi’i, Hanbali) & Many Ahl-e-Hadith',
          groupUr: 'ائمہ اربعہ اور جمہور محدثین',
          status: 'practice',
          badge: 'Rakat Mil Jati Hai (Counts)',
          descriptionEn: 'Hold that catching the Imam in Ruku counts as catching the full Rakah, citing Abu Bakrah’s Hadith (Bukhari 783) & Abu Dawud 893.',
          descriptionRomanUr: 'Imam ke Ruku se uthne se pehle agar Ruku mein shamil ho gaya to rakat mil jati hai (Sahih Bukhari 783 aur Abu Dawud 893).',
          descriptionUr: 'امام کے رکوع سے اٹھنے سے پہلے رکوع میں شامل ہونے سے رکعت مل جاتی ہے۔',
        },
        {
          group: 'Some Muhadditheen (e.g., Imam Bukhari in Juz’ al-Qira’ah / Ibn Hazm)',
          groupUr: 'بعض محدثین (جیسے علامہ ابن حزمؒ و بعض اہلِ حدیث)',
          status: 'omit',
          badge: 'Rakat Nahi Milti (Repeat Rakah)',
          descriptionEn: 'Argue that without standing and reciting Surah Al-Fatiha, the Rakah is incomplete ("La salata illa bi-Fatihatil-Kitab").',
          descriptionRomanUr: 'Baaz ulama kehte hain ke chunkeh Surah Fatiha nahi parhi gayi is liye woh rakat shumar nahi hogi, salam ke baad dobara parhe.',
          descriptionUr: 'بعض علماء کے نزدیک سورۃ الفاتحہ رہ جانے کی وجہ سے وہ رکعت شمار نہیں ہوگی۔',
        },
      ],
    },
    step2: {
      whyNotEn: 'Scholars who require repeating it rely on the generality of "There is no prayer without Al-Fatiha" (Bukhari 756) and view Al-Fatiha as a pillar even for a latecomer.',
      whyNotRomanUr: 'Jo ulama kehte hain ke rakat dobara parhni chahiye, woh Bukhari (756) pesh karte hain ke "Surah Fatiha ke baghair namaz nahi hoti" aur Ruku mein shamil hone wale ne Fatiha nahi parhi.',
      whyNotArguments: [
        {
          titleEn: 'Pillar of Surah Al-Fatiha',
          titleRomanUr: 'Surah Fatiha ki Farziyat',
          reference: 'Sahih al-Bukhari 756',
          summaryEn: 'They hold that missing Qiyam and Al-Fatiha means the Rakah itself was missed.',
          summaryRomanUr: 'Un ke nazdeek Qiyam aur Surah Fatiha chhoot jane se rakat nahi milti.',
          summaryUr: 'ان کے نزدیک قیام اور سورۃ الفاتحہ چھوٹ جانے سے رکعت شمار نہیں ہوتی۔',
        },
      ],
      whyYesEn: 'The overwhelming majority (4 Imams + Abu Hurairah + Ibn Umar + Albani) hold that catching Ruku catches the Rakah, because in Sahih al-Bukhari (783), Abu Bakrah (RA) bowed before reaching the row and the Prophet ﷺ did NOT tell him to repeat the Rakah—and Abu Dawud (893) explicitly says "Whoever catches the Ruku has caught the Rakah."',
      whyYesRomanUr: 'Jumhur ulama (Chaar Imamon aur aksar Muhadditheen) kehte hain ke Sahih Bukhari (783) mein Hazrat Abu Bakrah (RA) ne saf se peeche Ruku kiya aur shamil ho gaye, Nabi ﷺ ne unhein rakat doharane ka hukm nahi diya — aur Abu Dawud (893) mein saf aata hai: "Jis ne Ruku pa liya us ne rakat pa li."',
      whyYesArguments: [
        {
          titleEn: 'Incident of Abu Bakrah (RA) in Sahih Bukhari',
          titleRomanUr: 'Hazrat Abu Bakrah (RA) ka Waqia',
          reference: 'Sahih al-Bukhari 783',
          summaryEn: 'Abu Bakrah (RA) reached the Prophet ﷺ while he was in Ruku, so he bowed before joining the row. The Prophet ﷺ said: "May Allah increase your eagerness, but do not do it again" — and did NOT order him to repeat the Rakah!',
          summaryRomanUr: 'Abu Bakrah (RA) ne Nabi ﷺ ko Ruku mein dekha to saf mein pahunchne se pehle hi Ruku kar liya. Nabi ﷺ ne farmaya: "Allah tumhara shauq barhaye, dobara aisa mat karna (saf se peeche ruku)" — magar rakat doharane ko nahi kaha!',
          summaryUr: 'حضرت ابوبکرہؓ نے رکوع میں شمولیت اختیار کی تو نبی ﷺ نے انہیں رکعت لوٹانے کا حکم نہیں دیا۔',
        },
      ],
    },
    step3: {
      introEn: 'Watch verified YouTube clips explaining catching Ruku:',
      introRomanUr: 'Ruku mein shamil hone par verified YouTube lectures:',
      videos: [
        {
          id: 'Tyq9blYndcU',
          title: 'Ruku Mein Kitna Shamil Hone Se Rakat Mile Gi?',
          speaker: 'Mufti Tariq Masood',
          perspective: 'Hanafi / Deobandi',
          perspectiveColor: 'blue',
          descriptionEn: 'Explains the exact conditions for catching Ruku (standing Takbeer first, then bowing before Imam rises).',
          descriptionRomanUr: 'Ruku paane ki sharaait (khade ho kar Takbeer-e-Tahreema kehna, phir Ruku mein jana).',
          youtubeUrl: 'https://www.youtube.com/watch?v=Tyq9blYndcU',
        },
        {
          id: 'gSNOQI6FPQQ',
          title: 'Ruku Me Rakat Mil Jati Hai | Imam ke Peeche Fatiha ke Baghair Ruku',
          speaker: 'Engineer Muhammad Ali Mirza',
          perspective: 'Research / Sahih Hadith',
          perspectiveColor: 'emerald',
          descriptionEn: 'Explains why Bukhari 783 and Abu Dawud 893 prove the Rakah counts when catching the Imam in Ruku.',
          descriptionRomanUr: 'Bukhari 783 aur Abu Dawud 893 ki roshni mein wazahat ke Ruku paane se rakat mil jati hai.',
          youtubeUrl: 'https://www.youtube.com/watch?v=gSNOQI6FPQQ',
        },
      ],
    },
    step4: {
      stanceSummaryEn:
        'Sahih al-Bukhari (783) and Sunan Abi Dawud (893) establish that catching the Imam in Ruku (after saying Takbeer-e-Tahreema upright) counts as catching that Rakah — and the obligation of Al-Fatiha is waived for the latecomer who caught Ruku.',
      stanceSummaryRomanUr:
        'Sahih Bukhari (783) aur Sunan Abi Dawud (893) ki roshni mein agar aap ne khade ho kar Takbeer-e-Tahreema kahi aur Imam ke Ruku se uthne se pehle Ruku mein itminan se shamil ho gaye, to aap ki woh rakat mukammal shumar ho jayegi.',
      stanceSummaryUr:
        'صحیح بخاری (783) اور ابوداؤد (893) کی روشنی میں امام کے رکوع سے اٹھنے سے پہلے رکوع میں شامل ہو جانے سے رکعت مل جاتی ہے۔',
      evidences: [
        {
          type: 'Sahih Hadith',
          source: 'Sahih al-Bukhari 783 (Abu Bakrah RA)',
          arabic: 'زَادَكَ اللَّهُ حِرْصًا وَلاَ تَعُدْ',
          translationEn: 'Abu Bakrah (RA) joined the Prophet ﷺ in Ruku before reaching the row, then walked into the row. The Prophet ﷺ told him: "May Allah increase your eagerness, and do not do it again (bowing outside the row)" — without asking him to repeat the Rakah.',
          translationRomanUr: 'Nabi ﷺ ne Abu Bakrah (RA) ko saf se peeche Ruku karne se mana farmaya magar woh rakat dobara parhne ka hukm nahi diya — is se sabit hua ke Ruku paane se rakat mil jati hai.',
          translationUr: 'نبی ﷺ نے ابوبکرہؓ کو صف سے پیچھے رکوع کرنے سے منع فرمایا مگر رکعت دہرانے کا حکم نہیں دیا۔',
          noteRomanUr: 'Agar woh rakat na hoti to Nabi ﷺ zaroor farmate ke ek rakat aur parh lo.',
        },
        {
          type: 'Sahih Hadith',
          source: 'Sunan Abi Dawud 893 (Abu Hurairah RA)',
          arabic: 'مَنْ أَدْرَكَ الرَّكْعَةَ فَقَدْ أَدْرَكَ الصَّلاَةَ',
          translationEn: 'The Prophet (ﷺ) said: "Whoever catches the Ruku (bowing) has caught the prayer (that Rakah)."',
          translationRomanUr: 'Nabi ﷺ ne farmaya: "Jis ne Ruku pa liya us ne (woh rakat/namaz) pa li."',
          translationUr: 'نبی ﷺ نے فرمایا: جس نے رکوع پا لیا اس نے نماز (وہ رکعت) پا لی۔',
          noteRomanUr: 'Allama Albani aur kai Muhadditheen ne isay Hasan/Sahih qarar diya hai.',
        },
      ],
      additionalHadithRefs: [
        { book: 'Sahih al-Bukhari', number: '783', narrator: 'Abu Bakrah (RA)', summaryRomanUr: 'Abu Bakrah (RA) ne Ruku paya aur Nabi ﷺ ne rakat qubool farmai.', summaryEn: 'Abu Bakrah caught Ruku; Rakah counted.' },
        { book: 'Sunan Abi Dawud', number: '893', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Jis ne Ruku paya us ne rakat/namaz pa li.', summaryEn: 'Whoever catches Ruku catches the Rakah.' },
        { book: 'Sahih al-Bukhari', number: '636', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Masjid ki taraf bhaag kar na aao, itminan se aao aur jo mile parh lo.', summaryEn: 'Walk calmly to prayer; join where Imam is.' },
        { book: 'Sahih Muslim', number: '602', narrator: 'Abu Hurairah (RA)', summaryRomanUr: 'Jo rakat mil jaye parho aur jo chhoot jaye woh poori karo.', summaryEn: 'Pray what you catch and complete what you missed.' },
        { book: 'Muwatta Imam Malik', number: '198', narrator: 'Ibn Umar & Zayd ibn Thabit (RA)', summaryRomanUr: 'Sahaba ka fatwa ke Ruku paane se rakat mil jati hai.', summaryEn: 'Companions ruled catching Ruku counts.' },
        { book: 'Sunan al-Kubra Bayhaqi', number: '3122', narrator: 'Ibn Mas’ud (RA)', summaryRomanUr: 'Ibn Mas’ud (RA) farmate: Jis ne Ruku nahi paya us ne rakat nahi payi.', summaryEn: 'Whoever misses Ruku misses the Rakah.' },
        { book: 'Sunan Abi Dawud', number: '683', narrator: 'Abu Bakrah (RA)', summaryRomanUr: 'Saf ke peeche ruku kar ke chalne ki mumaniyat.', summaryEn: 'Do not bow before joining the row.' },
        { book: 'Sahih Muslim', number: '603', narrator: 'Abu Qatadah (RA)', summaryRomanUr: 'Namaz mein sukoon o waqar ke sath shamil hona.', summaryEn: 'Join prayer with calmness.' },
      ],
    },
    step5: {
      conclusionEn:
        'Say Takbeer-e-Tahreema while standing straight, then say Takbeer and bow into Ruku. If you settle in Ruku before the Imam rises, that Rakah counts! If you arrive in Sajdah, that Rakah does NOT count and you must make it up after the Imam’s Salam.',
      conclusionRomanUr:
        'Khulasa: Pehle seedha khade ho kar Takbeer-e-Tahreema kahein, phir Ruku mein jayein. Agar Imam ke uthne se pehle aap Ruku mein shamil ho gaye to woh rakat mil gayi. Agar Sajde mein shamil hue to woh rakat shumar nahi hogi.',
      conclusionUr:
        'خلاصہ: پہلے سیدھا کھڑے ہو کر تکبیرِ تحریمہ کہیں پھر رکوع میں جائیں۔ اگر امام کے اٹھنے سے پہلے رکوع مل گیا تو رکعت شمار ہوگی۔',
      adabNoteEn: 'Adab: Never run loudly in the Masjid to catch Ruku (Bukhari 636 forbids running); walk calmly with dignity.',
      adabNoteRomanUr: 'Zaroori Adab: Ruku pakarne ke liye masjid mein daudna mana hai (Sahih Bukhari 636), itminan aur waqar ke sath chal kar aayein.',
      scholars: [
        {
          scholar: 'Imam Malik, Abu Hanifa, Shafi’i & Ahmad (RH)',
          era: 'All 4 Sunni Imams',
          school: 'Jumhur Consensus',
          stanceEn: 'Unanimously agreed that catching the Imam in Ruku catches the Rakah.',
          stanceRomanUr: 'Charon Imamon ka is baat par ittefaq hai ke Imam ke sath Ruku paane se rakat mil jati hai.',
          stanceUr: 'ائمہ اربعہ کا اتفاق ہے کہ امام کے ساتھ رکوع پانے سے رکعت مل جاتی ہے۔',
        },
        {
          scholar: 'Allama Albani & Sheikh Ibn Uthaymeen (RH)',
          era: 'Contemporary Muhadditheen',
          school: 'Ahl-e-Hadith / Salafi',
          stanceEn: 'Confirmed the Jumhur view based on Sahih Bukhari 783 and Abu Dawud 893.',
          stanceRomanUr: 'Sahih Bukhari 783 ki roshni mein Jumhur ke mauqaf ko hi sahih qarar diya.',
          stanceUr: 'صحیح بخاری (783) کی روشنی میں جمہور کے موقف کو ہی راجح قرار دیا۔',
        },
      ],
    },
  },

  // ================= TOPIC 12: QABRON PAR DUA AUR WASEELA =================
  {
    slug: 'qabron-par-dua-waseela',
    titleEn: 'Visiting Graves, Dua & Tawassul (Waseela)',
    titleRomanUr: 'Qabron Par Dua, Ziyarat aur Waseela ka Sharai Hukm',
    titleUr: 'قبروں پر دعا، زیارت اور وسیلہ کا شرعی حکم',
    category: 'Aqeedah & Sunnah',
    categoryUr: 'عقیدہ اور سنت کے مسائل',
    readTime: '6 min read',
    taglineEn: 'What is the Sunnah way of visiting graves? Making Dua FOR the deceased to Allah vs asking FROM the deceased or using Waseela.',
    taglineRomanUr: 'Qabristan ja kar mayyit ke liye Allah se dua karna aur murdon se madad mangna (Istighatha) ya waseela dena — Quran aur Sahih Hadith ki roshni mein wazeh farq.',
    taglineUr: 'قبرستان میں میت کے لیے دعا کرنا، وسیلہ دینا اور قبروں والوں سے مانگنے میں شرعی فرق — قرآن و حدیث سے تحقیق',
    step1: {
      definitionEn:
        'Visiting graves (Ziyarat al-Quboor) to remember death and pray for the deceased is an encouraged Sunnah (Sahih Muslim 977). The major difference arises over: (1) asking Allah directly using the status of righteous people (Tawassul), vs (2) calling upon the deceased themselves for help (Istighatha), which Quran & Sunnah strictly forbid.',
      definitionRomanUr:
        'Qabristan ja kar aakhirat ko yaad karna aur mayyit ke liye maghfirat ki dua karna Nabi ﷺ ki pakki Sunnat hai (Sahih Muslim 977). Ikhtilaf do cheezon par hota hai: (1) Dua mein kisi nek shakhsiyat ka waseela dena (Tawassul), aur (2) Qabar wale se direct madad mangna (Istighatha), jis se Quran sakhti se mana karta hai.',
      definitionUr:
        'قبرستان جا کر آخرت کی یاد تازہ کرنا اور میت کے لیے مغفرت کی دعا کرنا سنت ہے۔ اختلاف وسیلہ اور صاحبِ قبر سے براہِ راست مدد مانگنے کے مسائل میں ہے۔',
      whenPerformed: [
        'Sunnah Greeting: "Assalamu alaykum ahlad-diyari minal-mu’mineen..."',
        'Praying TO Allah FOR the deceased’s forgiveness',
        'Permissible Tawassul: Allah’s Names/Attributes, one’s own good deeds, or Dua of a living righteous person',
      ],
      groups: [
        {
          group: 'Ahl-e-Hadith / Salafi & Deobandi (Strict Tawheed)',
          groupUr: 'اہلِ حدیث اور دیوبندی',
          status: 'practice',
          badge: 'Dua Sirf Allah Se (Qabar Walon Se Nahi)',
          descriptionEn: 'Pray strictly to Allah alone for the deceased; forbid calling upon anyone in graves (citing Quran 35:14 & 46:5). Deobandi scholars permit verbal Tawassul with conditions, while Ahl-e-Hadith restrict to Allah’s names, good deeds & living persons’ Dua.',
          descriptionRomanUr: 'Qabristan ja kar mayyit ke liye Allah se dua karte hain; kisi qabar wale se hajat mangne ko haram o shirk qarar dete hain.',
          descriptionUr: 'قبرستان میں میت کے لیے اللہ سے دعا کرتے ہیں اور صاحبِ قبر سے مانگنے کو حرام و شرک قرار دیتے ہیں۔',
        },
        {
          group: 'Barelvi / Sufi Traditions',
          groupUr: 'بریلوی / صوفی مکتبِ فکر',
          status: 'mixed',
          badge: 'Tawassul & Istighatha (With Intention of Allah’s Grant)',
          descriptionEn: 'Permit Tawassul through Prophets and Awliya, and some allow calling upon them believing Allah granted them spiritual help (though orthodox scholars warn against directing worship/Dua to graves).',
          descriptionRomanUr: 'Ambiya o Awliya ke waseela aur baaz jagah un se madad mangne (Istighatha) ko jaiz samajhte hain (is aqeeday ke sath ke asal dene wala Allah hai).',
          descriptionUr: 'انبیاء و اولیاء کے وسیلے اور بعض صورتوں میں استغاثہ کو اس عقیدے کے ساتھ جائز سمجھتے ہیں کہ اصل عطا اللہ کی ہے۔',
        },
      ],
    },
    step2: {
      whyNotEn: 'Proponents of Tawassul through deceased saints cite the blind man’s Hadith (Tirmidhi 3578 — which occurred during the Prophet’s lifetime!) and Umar’s (RA) seeking rain via Abbas (RA) (Bukhari 1010 — who was ALIVE!).',
      whyNotRomanUr: 'Waseela aur Istighatha ke qail hazraat Tirmidhi (3578 — nabina sahabi ka waqia) aur Bukhari (1010 — Hazrat Umar RA ka Abbas RA ke zariye barish ki dua karwana) pesh karte hain (halanke dono waqiat mein woh shakhsiyat zinda theen aur khud dua kar rahi theen).',
      whyNotArguments: [
        {
          titleEn: 'Hadith of Umar (RA) & Abbas (RA)',
          titleRomanUr: 'Hazrat Umar (RA) aur Abbas (RA) ka Waseela',
          reference: 'Sahih al-Bukhari 1010',
          summaryEn: 'Umar (RA) said: "O Allah, we used to seek Your favor through Your Prophet ﷺ and now we ask through the uncle of Your Prophet ﷺ (Abbas RA)" — and then Abbas (RA), who was ALIVE, stood up and made Dua!',
          summaryRomanUr: 'Sahih Bukhari (1010) mein Hazrat Umar (RA) ne zinda Hazrat Abbas (RA) se barish ki dua karwayi — Nabi ﷺ ke wisaal ke baad un ki qabar par ja kar nahi manga.',
          summaryUr: 'صحیح بخاری (1010) میں حضرت عمرؓ نے زندہ حضرت عباسؓ سے بارش کی دعا کروائی۔',
        },
      ],
      whyYesEn: 'The Quran explicitly states that calling upon anyone besides Allah—who cannot hear or answer—is forbidden and misguidance (Quran 35:13–14, 46:5, 72:18). Even at the Prophet’s own grave, Companions turned away from the grave toward the Qiblah when making Dua to Allah.',
      whyYesRomanUr: 'Quran ki wazeh aayat (Surah Fatir 35:14, Surah Ahqaf 46:5, Surah Jinn 72:18) farmati hain ke Allah ke siwa kisi ko mat pukaro; qabron wale tumhari pukar nahi sun sakte aur agar sun bhi lein to jawab nahi de sakte. Qabar par sirf salam aur mayyit ke liye Allah se dua karna Sunnat hai.',
      whyYesArguments: [
        {
          titleEn: 'Quran Forbids Calling Upon Anyone Besides Allah',
          titleRomanUr: 'Ghair-Ullah ko Pukarne ki Mumaniyat',
          reference: 'Surah Fatir (35:14) & Surah Al-Ahqaf (46:5)',
          summaryEn: '"If you invoke them, they do not hear your supplication; and if they heard, they would not respond to you. And on the Day of Resurrection they will deny your association."',
          summaryRomanUr: '"Agar tum unhein pukaro to woh tumhari pukar nahi sunte, aur agar sun bhi lein to tumhara jawab nahi de sakte, aur Qayamat ke din tumhare shirk ka inkar kar denge."',
          summaryUr: 'اگر تم انہیں پکارو تو وہ تمہاری پکار نہیں سنتے، اور اگر سن بھی لیں تو جواب نہیں دے سکتے۔',
        },
      ],
    },
    step3: {
      introEn: 'Watch verified YouTube lectures clarifying Ziyarat, Dua, and Waseela:',
      introRomanUr: 'Qabron par dua aur waseela ke maslay par verified YouTube lectures:',
      videos: [
        {
          id: 'bMtfce4J0R0',
          title: 'Qabristan Main Ja Kar Dua Karna — Sunnat Tareeqa',
          speaker: 'Engineer Muhammad Ali Mirza',
          perspective: 'Research / Sahih Hadith',
          perspectiveColor: 'emerald',
          descriptionEn: 'Explains the exact Sahih Muslim 975/977 Sunnah of visiting graves and praying for the deceased.',
          descriptionRomanUr: 'Sahih Muslim ki roshni mein qabristan jane aur mayyit ke liye dua karne ka sahi tareeqa.',
          youtubeUrl: 'https://www.youtube.com/watch?v=bMtfce4J0R0',
        },
        {
          id: 'GneBhfHI0qM',
          title: 'Dua Mein Wali Ka Waseela vs Dua Sirf Allah Se',
          speaker: 'Engineer Muhammad Ali Mirza',
          perspective: 'Research / Sahih Hadith',
          perspectiveColor: 'purple',
          descriptionEn: 'Clarifies permissible Tawassul (Allah’s names, good deeds) vs impermissible calling upon graves.',
          descriptionRomanUr: 'Jaiz waseela aur qabron se mangne ke darmiyan Qurani farq ki wazahat.',
          youtubeUrl: 'https://www.youtube.com/watch?v=GneBhfHI0qM',
        },
      ],
    },
    step4: {
      stanceSummaryEn:
        'Dua is the essence of worship (Tirmidhi 3371), and worship belongs strictly to Allah alone (Quran 1:5, 72:18). Visit graves to remember the Hereafter and pray TO Allah FOR the deceased’s forgiveness—never ask FROM the deceased.',
      stanceSummaryRomanUr:
        'Quran (1:5, 35:14, 72:18) aur Sahih Muslim (975, 977) ki roshni mein Dua sirf ek Allah se hi mangni chahiye. Qabristan ja kar mayyit ko salam karein aur un ki maghfirat ke liye Allah se dua karein — qabar walon se madad na mangein.',
      stanceSummaryUr:
        'قرآن و حدیث کی روشنی میں دعا صرف اللہ تعالیٰ ہی سے مانگنی چاہیے۔ قبرستان جا کر میت کے لیے اللہ سے مغفرت کی دعا کریں، صاحبِ قبر سے نہ مانگیں۔',
      evidences: [
        {
          type: 'Quran',
          source: 'Surah Al-Fatiha (1:5) & Surah Al-Jinn (72:18)',
          arabic: 'وَأَنَّ ٱلْمَسَـٰجِدَ لِلَّهِ فَلَا تَدْعُوا۟ مَعَ ٱللَّهِ أَحَدًۭا',
          translationEn: '"And [He revealed] that the masjids are for Allah, so do not invoke anyone along with Allah."',
          translationRomanUr: '"Aur beshak masjidein Allah hi ke liye hain, pas Allah ke sath kisi aur ko mat pukaro."',
          translationUr: 'اور بے شک مسجدیں اللہ ہی کے لیے ہیں پس اللہ کے ساتھ کسی اور کو مت پکارو۔',
          noteRomanUr: 'Surah Fatiha mein hum har namaz mein kehte hain: "Iyyaka na’budu wa iyyaka nasta’een" (Hum sirf Tujhi se madad mangte hain).',
        },
        {
          type: 'Sahih Hadith',
          source: 'Sahih Muslim 975 & 977 (Visiting Graves)',
          arabic: 'السَّلاَمُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَلاَحِقُونَ، أَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ',
          translationEn: 'The Prophet ﷺ taught to say at graves: "Peace be upon you, O inhabitants of the graves among the believers... We ask Allah for well-being for us and for you."',
          translationRomanUr: 'Nabi ﷺ ne qabristan ja kar yeh dua sikhayi: "Tum par salam ho aye momino... aur hum Allah se apni aur tumhari aafiyat (maghfirat) ka sawal karte hain."',
          translationUr: 'نبی ﷺ نے سکھایا کہ قبرستان میں میت کو سلام کریں اور اللہ سے ان کی مغفرت مانگیں۔',
          noteRomanUr: 'Dekhein Nabi ﷺ ne farmaya: "As’alullaha lana wa lakum" (Hum Allah se mangte hain).',
        },
      ],
      additionalHadithRefs: [
        { book: 'Sahih Muslim', number: '975', narrator: 'Buraydah (RA)', summaryRomanUr: 'Qabristan ki masnoon dua: "As’alullaha lana wa lakum".', summaryEn: 'Sunnah Dua at graves asking Allah.' },
        { book: 'Sahih Muslim', number: '977', narrator: 'Buraydah (RA)', summaryRomanUr: 'Qabron ki ziyarat karo kyunke yeh aakhirat ki yaad dilati hai.', summaryEn: 'Visit graves to remember the Hereafter.' },
        { book: 'Sahih al-Bukhari', number: '1010', narrator: 'Anas (RA)', summaryRomanUr: 'Zinda buzurg (Abbas RA) se barish ki dua karwana — qabar se nahi.', summaryEn: 'Tawassul via living person’s Dua.' },
        { book: 'Sahih al-Bukhari', number: '2274', narrator: 'Ibn Umar (RA)', summaryRomanUr: 'Apne nek aamaal ke waseela se Allah se dua mangna (Ghaar walon ka waqia).', summaryEn: 'Tawassul via one’s own good deeds.' },
        { book: 'Jami’ at-Tirmidhi', number: '3371', narrator: 'Anas (RA)', summaryRomanUr: 'Dua ibadat ka maghz (essence) hai — aur ibadat sirf Allah ki hai.', summaryEn: 'Dua is the essence of worship.' },
        { book: 'Sahih Muslim', number: '532', narrator: 'Aisha (RA)', summaryRomanUr: 'Qabron ko sajda-gah (ibadat ki jagah) banane se sakht mumaniyat.', summaryEn: 'Prohibition of turning graves into shrines.' },
        { book: 'Sahih Muslim', number: '969', narrator: 'Jabir (RA)', summaryRomanUr: 'Qabron ko pakka karne aur un par imarat banane ki mumaniyat.', summaryEn: 'Prohibition of building structures over graves.' },
        { book: 'Surah Al-Anfal', number: '8:2 / 35:14', narrator: 'Quran', summaryRomanUr: 'Allah ke siwa jinhein pukara jata hai woh ek khajoor ke chilke ke bhi malik nahi.', summaryEn: 'None besides Allah owns anything.' },
      ],
    },
    step5: {
      conclusionEn:
        'Always direct all Dua, help-seeking, and worship to Allah alone. Visit graves with humility to remember death and pray TO Allah FOR the deceased. Permissible Tawassul is through Allah’s Names, your own righteous deeds, or asking a living pious person to pray for you.',
      conclusionRomanUr:
        'Khulasa: Dua sirf Allah hi se mangein — qabristan ja kar mayyit ke liye Allah se maghfirat ki dua karein, aur apni zarooratein aur hajat sirf Allah ke samne rakhein. Jaiz waseela Allah ke Asma-ul-Husna aur apne nek aamaal ka hai.',
      conclusionUr:
        'خلاصہ: دعا اور مدد صرف اللہ تعالیٰ ہی سے مانگیں۔ قبرستان میں میت کے لیے مغفرت کی دعا کریں اور جائز وسیلہ اللہ کے ناموں اور اپنے نیک اعمال کا ہے۔',
      adabNoteEn: 'Adab: Teach Tawheed with wisdom, gentleness, and Quranic proof—never with harshness or disrespect.',
      adabNoteRomanUr: 'Ikhtilaf ka Adab: Tawheed ki dawat hamesha hikmat, narmi aur Quran o Hadith ki daleel ke sath dein, kisi ki dil-aazari na karein.',
      scholars: [
        {
          scholar: 'Imam Abu Hanifa (RH)',
          era: '80–150 AH',
          school: 'Al-Durr al-Mukhtar (Hanafi)',
          stanceEn: 'Stated it is Makruh (disliked/forbidden) to say in Dua: "I ask You by the right of so-and-so Prophet or Wali" — because no creation has a binding right over Allah.',
          stanceRomanUr: 'Imam Abu Hanifa (RH) ne farmaya ke dua mein yeh kehna ke "Falan wali ya buzurg ke haq ke wastay" makruh hai, kyunke makhlooq ka Khaliq par koi haq nahi.',
          stanceUr: 'امام ابوحنیفہؒ نے فرمایا کہ دعا میں کسی مخلوق کے حق کا واسطہ دینا مکروہ ہے۔',
        },
        {
          scholar: 'Shah Waliullah & Imam Ibn Taymiyyah (RH)',
          era: 'Classical Muhadditheen',
          school: 'Quran & Sunnah',
          stanceEn: 'Emphasized keeping graves strictly for remembering death and making Dua exclusively to Allah.',
          stanceRomanUr: 'Dono ne qabron par kisi bhi tarah ki ghair-Ullah se fariyad ko haram aur dua ko sirf Allah ke liye khas qarar diya.',
          stanceUr: 'شاہ ولی اللہؒ اور امام ابن تیمیہؒ نے دعا کو خالص اللہ کے لیے خاص قرار دیا۔',
        },
      ],
    },
  },
  ...IKHTILAF_TOPICS_BATCH2,
];

export function getIkhtilafTopicBySlug(slug: string): IkhtilafTopic | undefined {
  return IKHTILAF_TOPICS.find((t) => t.slug === slug);
}
