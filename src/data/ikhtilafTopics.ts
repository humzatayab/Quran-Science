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
];

export function getIkhtilafTopicBySlug(slug: string): IkhtilafTopic | undefined {
  return IKHTILAF_TOPICS.find((t) => t.slug === slug);
}
