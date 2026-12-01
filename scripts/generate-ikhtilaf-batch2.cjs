const fs = require('fs');
const path = require('path');

const part1 = require('./batch2-part1.cjs');
const part2 = require('./batch2-part2.cjs');
const enrichment = require('./batch2-hadith-enrichment.cjs');
const videosBySlug = JSON.parse(fs.readFileSync(path.join(__dirname, 'batch2-videos.json'), 'utf8'));
const quranArabic = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'quran', 'quran-arabic.json'), 'utf8'));
const allNewTopics = [...part1, ...part2];

function hydrateArabicIfQuran(ev) {
  if (ev.type !== 'Quran' || ev.arabic) return ev;
  const match = ev.source.match(/(\d+):(\d+)(?:-(\d+))?/);
  if (!match) return ev;
  const surah = match[1];
  const start = parseInt(match[2], 10);
  const end = match[3] ? parseInt(match[3], 10) : start;
  const parts = [];
  for (let a = start; a <= end; a++) {
    const txt = quranArabic[`${surah}:${a}`];
    if (txt) parts.push(txt);
  }
  if (parts.length > 0) {
    return { ...ev, arabic: parts.join(' ﴿' + start + '﴾ ') };
  }
  return ev;
}

// Helper to clean text for smooth single-paragraph TTS
function cleanForSpeech(str) {
  if (!str) return '';
  return str
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/ﷺ/g, 'Sallallahu Alaihi Wasallam')
    .replace(/\(RA\)/g, 'RaziAllahu Anhu')
    .replace(/\(RH\)/g, 'Rahimahullah')
    .replace(/\(AS\)/g, 'Alaihis Salam')
    .trim();
}

// Build single-paragraph storytelling Roman Urdu script covering all steps
function buildSingleParagraphScript(t) {
  const groupsText = t.groups
    .map((g) => `${cleanForSpeech(g.group)} ke nazdeek ${cleanForSpeech(g.descRomanUr)}`)
    .join(' Jabke ');

  const whyNotArgText = (t.whyNotArgs || [])
    .map((a) => `${cleanForSpeech(a.titleRomanUr)} ke mutabiq ${cleanForSpeech(a.summaryRomanUr)}`)
    .join(' ');

  const whyYesArgText = (t.whyYesArgs || [])
    .map((a) => `${cleanForSpeech(a.titleRomanUr)} ke mutabiq ${cleanForSpeech(a.summaryRomanUr)}`)
    .join(' ');

  const evidenceText = (t.evidences || [])
    .map((e) => `${cleanForSpeech(e.source)} mein aata hai ke ${cleanForSpeech(e.translationRomanUr)} ${cleanForSpeech(e.noteRomanUr)}`)
    .join(' ');

  const scholarsText = (t.scholars || [])
    .map((s) => `${cleanForSpeech(s.scholar)} farmate hain ke ${cleanForSpeech(s.stanceRomanUr)}`)
    .join(' ');

  const fullScript = [
    `Assalam-o-Alaikum, aaj hum aik nihayat ahem aur rozmarra ke ikhtilafi maslay par baat karenge, aur woh hai ${cleanForSpeech(t.titleRomanUr)}.`,
    `Pehle step mein is maslay ka ta'aruf samajhte hain.`,
    cleanForSpeech(t.defRomanUr),
    `Ab dekhte hain ke mukhtalif masalik is par kya amal karte hain:`,
    groupsText,
    `Doosray step mein aaiye dono taraf ke dalail ko thanday dil se samjhte hain.`,
    `Pehli taraf ke ulama ke dalail yeh hain:`,
    cleanForSpeech(t.whyNotRomanUr),
    whyNotArgText,
    `Doosri taraf ke ulama ke dalail bhi suniye:`,
    cleanForSpeech(t.whyYesRomanUr),
    whyYesArgText,
    `Ab chauthay step mein Quran aur Sahih Hadith ki roshni mein tahqeeq dekhte hain.`,
    cleanForSpeech(t.stanceSummaryRomanUr),
    evidenceText,
    `Aakhir mein panchwein step par khulasa, baray ulama ke aqwal aur ikhtilaf ka adab suniye.`,
    scholarsText,
    cleanForSpeech(t.conclusionRomanUr),
    `Adab-e-Ikhtilaf yehi hai ke ${cleanForSpeech(t.adabNoteRomanUr)}`,
    `Allah Ta'ala humein ilm-e-nafe, samajh aur Ummat mein mohabbat o ittihad ata farmaye. Ameen.`
  ]
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();

  return fullScript;
}

// 1. Build TypeScript objects matching IkhtilafTopic interface
const tsTopics = allNewTopics.map((t) => ({
  slug: t.slug,
  titleEn: t.titleEn,
  titleRomanUr: t.titleRomanUr,
  titleUr: t.titleUr,
  category: t.category,
  categoryUr: t.categoryUr,
  readTime: t.readTime,
  taglineEn: t.taglineEn,
  taglineRomanUr: t.taglineRomanUr,
  taglineUr: t.taglineUr,
  step1: {
    definitionEn: t.defEn,
    definitionRomanUr: t.defRomanUr,
    definitionUr: t.defUr,
    whenPerformed: t.whenPerformed,
    groups: t.groups.map((g) => ({
      group: g.group,
      groupUr: g.groupUr,
      status: g.status,
      badge: g.badge,
      descriptionEn: g.descEn,
      descriptionRomanUr: g.descRomanUr,
      descriptionUr: g.descUr,
    })),
  },
  step2: {
    whyNotEn: t.whyNotRomanUr,
    whyNotRomanUr: t.whyNotRomanUr,
    whyNotArguments: t.whyNotArgs,
    whyYesEn: t.whyYesRomanUr,
    whyYesRomanUr: t.whyYesRomanUr,
    whyYesArguments: t.whyYesArgs,
  },
  step3: {
    introRomanUr: 'Mukhtalif ulama ke YouTube clips aur lectures neeche diye gaye hain. Aap thumbnail par click kar ke direct YouTube par ja kar dono taraf ke dalail sun sakte hain:',
    introEn: 'Watch verified YouTube lectures from scholars across different perspectives to understand both sides clearly before reading our Quran & Hadith verification.',
    videos: videosBySlug[t.slug] || [],
  },
  step4: {
    stanceSummaryEn: t.stanceSummaryRomanUr,
    stanceSummaryRomanUr: t.stanceSummaryRomanUr,
    stanceSummaryUr: t.defUr,
    evidences: [...t.evidences, ...(enrichment[t.slug]?.extraEvidences || [])].map(hydrateArabicIfQuran),
    additionalHadithRefs: enrichment[t.slug]?.additionalRefs || [],
  },
  step5: {
    conclusionEn: t.conclusionRomanUr,
    conclusionRomanUr: t.conclusionRomanUr,
    conclusionUr: t.defUr,
    adabNoteRomanUr: t.adabNoteRomanUr,
    adabNoteEn: t.adabNoteRomanUr,
    scholars: t.scholars,
  },
}));

const tsContent = `import type { IkhtilafTopic } from './ikhtilafTopics';

export const IKHTILAF_TOPICS_BATCH2: IkhtilafTopic[] = ${JSON.stringify(tsTopics, null, 2)};
`;

const tsTarget = path.join(__dirname, '..', 'src', 'data', 'ikhtilafTopicsBatch2.ts');
fs.writeFileSync(tsTarget, tsContent, 'utf8');
console.log('Wrote TypeScript batch 2:', tsTarget);

// 2. Build NEW Audio Scripts JSON (ONLY the 50 new topics)
const audioScripts = {
  metadata: {
    project: 'Aafaq (Quran & Science)',
    title: 'Ikhtilafi Masail Batch 2 — 50 New Audio Narration Scripts (Roman Urdu)',
    description:
      'Single-paragraph Roman Urdu storytelling scripts for the 50 new Ikhtilafi Masail. Previous 12 already have generated audio and are excluded from this file.',
    totalTopics: allNewTopics.length,
    audioSaveFolder: 'public/audio/ikhtilaf/',
    recommendedFileFormat: '.wav (or .mp3)',
    narrationStyle:
      'Calm, respectful, single-paragraph storytelling in Roman Urdu covering all 5 steps.'
  },
  topics: allNewTopics.map((t, idx) => {
    const script = buildSingleParagraphScript(t);
    const words = script.split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(2, Math.round(words / 130));
    return {
      order: idx + 1,
      slug: t.slug,
      category: t.category,
      titleRomanUr: t.titleRomanUr,
      audioFileName: `${t.slug}.wav`,
      savePath: `public/audio/ikhtilaf/${t.slug}.wav`,
      wordCount: words,
      estimatedMinutes: minutes,
      script_roman: script,
    };
  }),
};

const audioSrcPath = path.join(__dirname, '..', 'src', 'data', 'ikhtilaf-audio-scripts-batch2.json');
const audioPubPath = path.join(__dirname, '..', 'public', 'data', 'ikhtilaf-audio-scripts-batch2.json');
fs.writeFileSync(audioSrcPath, JSON.stringify(audioScripts, null, 2), 'utf8');
fs.writeFileSync(audioPubPath, JSON.stringify(audioScripts, null, 2), 'utf8');
console.log('Wrote audio scripts batch 2:', audioSrcPath);

// 3. Build NEW Image Prompts JSON (ONLY the 50 new topics)
const imagePrompts = {
  metadata: {
    project: 'Aafaq (Quran & Science)',
    title: 'Ikhtilafi Masail Batch 2 — 50 Image Generation Prompts',
    description:
      'Atmospheric, respectful Islamic-themed artwork prompts for the 50 new Ikhtilaf cards, matching the deep emerald and warm golden sunlight aesthetic.',
    totalImages: allNewTopics.length,
    imageSaveFolder: 'public/images/ikhtilaf/',
    recommendedFormat: '.png (16:9 or 3:2 aspect ratio)',
    styleGuide: 'Cinematic, serene Islamic architecture/objects, deep emerald (#09120F / #1F5C4D) & warm amber-gold (#B8964B) lighting, no text or watermarks.'
  },
  images: allNewTopics.map((t, idx) => ({
    order: idx + 1,
    slug: t.slug,
    category: t.category,
    titleEn: t.titleEn,
    imageFileName: `${t.slug}.png`,
    savePath: `public/images/ikhtilaf/${t.slug}.png`,
    prompt: t.imagePrompt,
  })),
};

const imgSrcPath = path.join(__dirname, '..', 'src', 'data', 'ikhtilaf-image-prompts-batch2.json');
const imgPubPath = path.join(__dirname, '..', 'public', 'data', 'ikhtilaf-image-prompts-batch2.json');
fs.writeFileSync(imgSrcPath, JSON.stringify(imagePrompts, null, 2), 'utf8');
fs.writeFileSync(imgPubPath, JSON.stringify(imagePrompts, null, 2), 'utf8');
console.log('Wrote image prompts batch 2:', imgSrcPath);
console.log('Total new topics processed:', allNewTopics.length);
