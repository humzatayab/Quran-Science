import { LearningPath, LearningPathStep } from '../types';
import {
  UserProfileData,
  calculateAge,
  getAgeGroup,
  getKnowledgeLevel,
  AGE_GROUP_LABELS,
  KNOWLEDGE_LEVEL_LABELS,
} from '../hooks/useUserProfile';
import { getTopicBySlug, getDuaBySlug } from './dataLoader';
import { getIkhtilafTopicBySlug } from '../data/ikhtilafTopics';

function quranStep(
  ref: string,
  en: string,
  ur: string,
  phaseEn: string,
  phaseUr: string,
  phaseRoman: string,
  gEn: string,
  gRoman: string
): LearningPathStep {
  return {
    id: `quran:${ref}`,
    type: 'quran',
    ref,
    phase: { en: phaseEn, ur: phaseUr, romanUr: phaseRoman },
    title: { en, ur },
    guidance: { en: gEn, ur: gEn, romanUr: gRoman },
  };
}

function duaStep(
  slug: string,
  phaseEn: string,
  phaseUr: string,
  phaseRoman: string,
  gRoman: string
): LearningPathStep | null {
  const dua = getDuaBySlug(slug);
  if (!dua) return null;
  return {
    id: `dua:${slug}`,
    type: 'dua',
    ref: slug,
    phase: { en: phaseEn, ur: phaseUr, romanUr: phaseRoman },
    title: { en: dua.title.en, ur: dua.title.ur, romanUr: dua.title.romanUr },
    guidance: {
      en: dua.hikmat.purpose.en,
      ur: dua.hikmat.purpose.ur,
      romanUr: gRoman,
    },
  };
}

function topicStep(
  slug: string,
  phaseEn: string,
  phaseUr: string,
  phaseRoman: string,
  gRoman: string
): LearningPathStep | null {
  const t = getTopicBySlug(slug);
  if (!t) return null;
  return {
    id: `topic:${slug}`,
    type: 'topic',
    ref: slug,
    phase: { en: phaseEn, ur: phaseUr, romanUr: phaseRoman },
    title: { en: t.title.en, ur: t.title.ur },
    guidance: {
      en: t.summary.en,
      ur: t.summary.ur,
      romanUr: gRoman,
    },
  };
}

function ikhtilafStep(
  slug: string,
  phaseEn: string,
  phaseUr: string,
  phaseRoman: string,
  gRoman: string
): LearningPathStep | null {
  const ik = getIkhtilafTopicBySlug(slug);
  if (!ik) return null;
  return {
    id: `ikhtilaf:${slug}`,
    type: 'ikhtilaf',
    ref: slug,
    phase: { en: phaseEn, ur: phaseUr, romanUr: phaseRoman },
    title: { en: ik.titleEn, ur: ik.titleUr, romanUr: ik.titleRomanUr },
    guidance: {
      en: ik.taglineEn,
      ur: ik.taglineUr,
      romanUr: gRoman,
    },
  };
}

export function buildPersonalizedPath(profile: UserProfileData): LearningPath {
  const age = calculateAge(profile.dateOfBirth);
  const ageGroup = getAgeGroup(age);
  const level = getKnowledgeLevel(profile);
  const steps: LearningPathStep[] = [];

  const pushIf = (s: LearningPathStep | null) => {
    if (s && !steps.some((existing) => existing.id === s.id)) {
      steps.push(s);
    }
  };

  // Phase 1: Quran Foundation tailored to level & age
  const p1En = 'Phase 1: Your Quran Starting Point';
  const p1Ur = 'مرحلہ 1: آپ کی قرآنی شروعات';
  const p1Roman =
    level === 'foundation'
      ? 'Pehle asaan aur buniyadi Surahs tarjume ke sath shuru karein'
      : 'Rozana tadabbur ke liye aham Surahs parhein';

  pushIf(
    quranStep(
      '1:1',
      'Surah Al-Fatiha (Daily Prayer & Core Creed)',
      'سورۃ الفاتحہ: نماز کی روح اور روزانہ کی دعا',
      p1En,
      p1Ur,
      p1Roman,
      'Start with Surah Al-Fatiha translation so every Rakah of Salah becomes meaningful.',
      'Pehle Surah Al-Fatiha tarjume ke sath samjhein taake har Namaz mein dhyan lage.'
    )
  );

  if (ageGroup === 'kids' || level === 'foundation') {
    pushIf(
      quranStep(
        '112:1',
        'Surah Al-Ikhlas (Pure Tawheed in 4 Ayat)',
        'سورۃ الاخلاص: خالص توحید کی آسان پہچان',
        p1En,
        p1Ur,
        p1Roman,
        'Short & powerful Surah on who Allah is.',
        'Chhoti aur sab se aham Surah — Allah ki wahdaniyat samjhein.'
      )
    );
  }

  if (profile.quranWithTranslation !== 'regular') {
    pushIf(
      quranStep(
        '2:255',
        'Ayat al-Kursi (Protection & Tawheed)',
        'آیت الکرسی: حفاظت اور اللہ کی عظمت',
        p1En,
        p1Ur,
        p1Roman,
        'Read Ayat al-Kursi with Urdu/English translation.',
        'Ayat al-Kursi tarjume ke sath parhein aur har namaz ke baad ki aadat banayein.'
      )
    );
  } else {
    pushIf(
      quranStep(
        '67:1',
        'Surah Al-Mulk (Nightly Reflection & Cosmos)',
        'سورۃ الملک: کائنات کا مشاہدہ اور عذابِ قبر سے بچاؤ',
        p1En,
        p1Ur,
        p1Roman,
        'Read nightly and reflect on the heavens.',
        'Raat sone se pehle parhein aur kainat ki nishaniyon par ghaur karein.'
      )
    );
  }

  // Phase 2: Masnoon Duas based on prayers & duasKnown
  const p2En = 'Phase 2: Essential Duas for Your Daily Routine';
  const p2Ur = 'مرحلہ 2: آپ کے لیے اہم مسنون دعائیں';
  const p2Roman =
    profile.duasKnown === 'basic'
      ? 'Sab se asaan aur rozmarra ki 3-4 Duas yaad karein'
      : 'Aaj ki halat aur maqsad ke mutabiq Masnoon Duas seekhein';

  if (ageGroup === 'kids') {
    pushIf(duaStep('khane-se-pehle-ki-dua', p2En, p2Ur, p2Roman, 'Khane se pehle ki asaan dua yaad karein.'));
    pushIf(duaStep('sone-se-pehle-ki-dua', p2En, p2Ur, p2Roman, 'Sone se pehle Allah ki hifazat ki dua parhein.'));
    pushIf(duaStep('ilm-me-izafe-ki-dua', p2En, p2Ur, p2Roman, 'School/study se pehle Rabbi Zidni Ilma parhein.'));
  } else {
    if (profile.dailyPrayers !== '5') {
      pushIf(duaStep('wudu-ke-baad-ki-dua', p2En, p2Ur, p2Roman, 'Namaz aur Wudu ki buniyadi sunnat dua se shuru karein.'));
      pushIf(duaStep('deen-par-sabit-qadami-ki-dua', p2En, p2Ur, p2Roman, 'Namaz aur Deen par istiqamat ke liye yeh dua roz parhein.'));
    }
    pushIf(duaStep('ilm-me-izafe-ki-dua', p2En, p2Ur, p2Roman, 'Ilm aur samajh mein barakah ke liye Rabbi Zidni Ilma parhein.'));
    if (ageGroup === 'youth' || ageGroup === 'adult') {
      pushIf(duaStep('ghussa-qaboo-karne-ki-dua', p2En, p2Ur, p2Roman, 'Tension aur ghusse ke waqt dil ko thanda rakhne ki nabawi dua.'));
    }
    if (ageGroup === 'adult' || profile.primaryGoal === 'marriage-family') {
      pushIf(duaStep('nek-aulad-aur-sharik-e-hayat-ki-dua', p2En, p2Ur, p2Roman, 'Ghar, shadi aur aulad ki bhalai ke liye Qurani dua.'));
      pushIf(duaStep('istikhara-ki-dua', p2En, p2Ur, p2Roman, 'Zindagi ke bade faislon (shadi, job, business) se pehle Istikhara seekhein.'));
    }
    if (ageGroup === 'senior') {
      pushIf(duaStep('sayyid-ul-istighfar', p2En, p2Ur, p2Roman, 'Subah o shaam maafi aur jannat ki sab se afzal dua.'));
      pushIf(duaStep('tahajjud-aur-roohani-noor', p2En, p2Ur, p2Roman, 'Raat ki ibadat aur roohani sukoon ki dua.'));
    }
  }

  // Phase 3: Age- & Goal-Specific Core Studies
  const p3En = `Phase 3: Recommended Studies (${AGE_GROUP_LABELS[ageGroup].en})`;
  const p3Ur = `مرحلہ 3: آپ کی عمر اور ضرورت کے مطابق اسباق`;
  const p3Roman = 'Ab apni zindagi aur age ke hisab se yeh topics audio ke sath parhein';

  if (ageGroup === 'kids') {
    pushIf(topicStep('rights-of-parents-birr-walidayn', p3En, p3Ur, p3Roman, 'Walidain ka adab aur unki khidmat ki ahmiyat seekhein.'));
    pushIf(topicStep('honesty-amanat-character', p3En, p3Ur, p3Roman, 'Sach bolna aur amanatdari ki aadat banayein.'));
    pushIf(topicStep('mercy-to-creation-rahmah', p3En, p3Ur, p3Roman, 'Janwaron aur chhoton par reham karne ki kahani sunein.'));
    pushIf(topicStep('honey-bee-and-healing', p3En, p3Ur, p3Roman, 'Shahad ki makkhi mein Allah ki qudrat aur science dekhein.'));
  } else if (ageGroup === 'youth') {
    pushIf(topicStep('power-of-niyyah-sincere-intention', p3En, p3Ur, p3Roman, 'Har kaam aur padhai mein khalis niyyah ka asar samjhein.'));
    pushIf(topicStep('value-of-time-barakah-fajr', p3En, p3Ur, p3Roman, 'Jawani ke waqt ki qadr aur Fajr ki barakah parhein.'));
    pushIf(topicStep('seeking-knowledge-talab-al-ilm', p3En, p3Ur, p3Roman, 'Ilm hasil karne ka Islami maqsad aur adab seekhein.'));
    pushIf(topicStep('anger-management-islam', p3En, p3Ur, p3Roman, 'Ghusse aur stress ko control karne ka scientific o nabawi tariqa.'));
    pushIf(topicStep('tabayyun-critical-thinking-verification', p3En, p3Ur, p3Roman, 'Social media aur fake news ke daur mein Tabayyun (fact-checking) seekhein.'));
  } else if (ageGroup === 'adult') {
    pushIf(topicStep('itqan-excellence-halal-work-ethic', p3En, p3Ur, p3Roman, 'Halal rozgar, mehnat aur kaam mein perfection (Itqan) seekhein.'));
    pushIf(topicStep('guarding-tongue-avoiding-backbiting', p3En, p3Ur, p3Roman, 'Gheebat se bachne aur nekiyan mehfooz rakhne ka tariqa.'));
    pushIf(topicStep('nikah-sakoon-mawaddah-rahmah', p3En, p3Ur, p3Roman, 'Shadi aur ghar mein sukoon, mohabbat aur rahmat ka Qurani nizam.'));
    pushIf(topicStep('mutual-rights-respect-spouses', p3En, p3Ur, p3Roman, 'Miyan biwi ke aapas ke huqooq aur izzat ka tariqa.'));
    pushIf(topicStep('raising-children-prophetic-tarbiyat', p3En, p3Ur, p3Roman, 'Aulad ki behtareen tarbiyat ke nabawi usool.'));
  } else {
    pushIf(topicStep('sabr-patience-resilience', p3En, p3Ur, p3Roman, 'Zindagi ki azmaishon mein sabr aur dil ka sukoon.'));
    pushIf(topicStep('shukr-gratitude-mental-peace', p3En, p3Ur, p3Roman, 'Shukr guzari aur zehni itminan ka raaz.'));
    pushIf(topicStep('silah-rahmi-ties-of-kinship', p3En, p3Ur, p3Roman, 'Rishtedari jodne ki fazilat aur barakah.'));
    pushIf(topicStep('helping-others-sadaqah-jariyah', p3En, p3Ur, p3Roman, 'Sadqah Jariyah aur doosron ke kaam aane ka ajar.'));
    pushIf(topicStep('moderation-balanced-worship', p3En, p3Ur, p3Roman, 'Ibadat mein tawazun aur sunnat ke mutabiq zindagi.'));
  }

  // Phase 4: Goal-based Deepening (Science / Ikhtilaf / Life)
  const p4En = 'Phase 4: Goal-Focused Deep Dive';
  const p4Ur = 'مرحلہ 4: آپ کے منتخب کردہ ہدف کا مطالعہ';
  const p4Roman = 'Aapke chune hue goal ke mutabiq agla marhala';

  if (profile.primaryGoal === 'quran-science') {
    pushIf(topicStep('expanding-universe', p4En, p4Ur, p4Roman, 'Surah 51:47 aur kainat ke phailao par modern cosmology dekhein.'));
    pushIf(topicStep('aquatic-origin-of-life', p4En, p4Ur, p4Roman, 'Surah 21:30 aur pani se zindagi ki ibtida ka mutala karein.'));
    pushIf(topicStep('embryo-development-stages', p4En, p4Ur, p4Roman, 'Surah 23:14 aur human embryology ke marahil parhein.'));
  } else if (profile.primaryGoal === 'ikhtilaf-fiqh') {
    pushIf(topicStep('humility-adab-in-learning', p4En, p4Ur, p4Roman, 'Ikhtilaf parhne se pehle adab-e-ikhtilaf seekhein.'));
    pushIf(ikhtilafStep('rafa-ul-yadain', p4En, p4Ur, p4Roman, 'Rafa-ul-Yadain par dono masalik ke sahih dalail 5 steps mein dekhein.'));
    pushIf(ikhtilafStep('ameen-bil-jahr', p4En, p4Ur, p4Roman, 'Ameen unchi awaz se ya aahista — Sahih Hadith se tahqeeq parhein.'));
  } else if (profile.primaryGoal === 'marriage-family') {
    pushIf(topicStep('choosing-righteous-partner-nikah', p4En, p4Ur, p4Roman, 'Deen aur kirdar ko status/jahez par tarjeeh dene ka sabak.'));
    pushIf(topicStep('rights-of-parents-birr-walidayn', p4En, p4Ur, p4Roman, 'Shadi ke baad bhi walidain ke huqooq aur adab ka tawazun.'));
  } else if (profile.primaryGoal === 'real-life') {
    pushIf(topicStep('anger-management-islam', p4En, p4Ur, p4Roman, 'Ghusse par qaboo aur nabawi nizam-o-zabt.'));
    pushIf(topicStep('honesty-amanat-character', p4En, p4Ur, p4Roman, 'Sachai aur amanatdari se kirdar sazi.'));
  } else {
    pushIf(topicStep('moderation-balanced-worship', p4En, p4Ur, p4Roman, 'Namaz aur zindagi mein tawazun (moderation) seekhein.'));
    pushIf(ikhtilafStep('hath-bandhna-qiyam', p4En, p4Ur, p4Roman, 'Namaz ke buniyadi masail ko mohabbat aur adab se samjhein.'));
  }

  const topicIds = steps.filter((s) => s.type === 'topic').map((s) => s.ref);

  return {
    id: 'personalized-for-you',
    slug: 'personalized-for-you',
    title: {
      en: profile.name
        ? `${profile.name}'s Personalized Path`
        : 'Your Personalized Learning Path',
      ur: profile.name
        ? `${profile.name} کا ذاتی تعلیمی راستہ`
        : 'آپ کا ذاتی تعلیمی راستہ',
    },
    description: {
      en: `Tailored for ${AGE_GROUP_LABELS[ageGroup].en} (${KNOWLEDGE_LEVEL_LABELS[level].en}) — ${steps.length} guided steps combining Quran, Masnoon Duas, Life Studies, and Ikhtilaf.`,
      ur: `${AGE_GROUP_LABELS[ageGroup].ur} اور ${KNOWLEDGE_LEVEL_LABELS[level].ur} کے مطابق ترتیب دیا گیا ${steps.length} مراحل کا خصوصی نصاب۔`,
    },
    icon: 'Compass',
    topicIds,
    steps,
  };
}
