const fs = require('fs');
const path = require('path');

const part1 = require('./batch2-part1.cjs');
const part2 = require('./batch2-part2.cjs');
const allTopics = [...part1, ...part2];

const SPEAKERS = [
  {
    key: 'mirza',
    speaker: 'Engineer Muhammad Ali Mirza',
    perspective: 'Research / Sahih Hadith',
    perspectiveColor: 'emerald',
    querySuffix: 'Engineer Muhammad Ali Mirza',
    descEn: 'Research-oriented Quran and Sahih Hadith analysis on this issue.',
    descRomanUr: 'Quran o Sahih Hadith ki roshni mein ilmi aur tehqeeqi bayan.'
  },
  {
    key: 'tariq',
    speaker: 'Mufti Tariq Masood',
    perspective: 'Hanafi / Deobandi',
    perspectiveColor: 'blue',
    querySuffix: 'Mufti Tariq Masood',
    descEn: 'Hanafi juristic explanation and practical guidance.',
    descRomanUr: 'Hanafi maslak ke dalail aur maslay ki fiqhi wazahat.'
  },
  {
    key: 'akmal',
    speaker: 'Mufti Muhammad Akmal',
    perspective: 'Sunni / Barelvi',
    perspectiveColor: 'amber',
    querySuffix: 'Mufti Akmal',
    descEn: 'Sunni Hanafi perspective and Q&A explanation.',
    descRomanUr: 'Sunni Hanafi nuqta-e-nazar se sharai hukm aur sawal-o-jawab.'
  },
  {
    key: 'zakir',
    speaker: 'Dr. Zakir Naik',
    perspective: 'Ahl-e-Hadith',
    perspectiveColor: 'purple',
    querySuffix: 'Dr Zakir Naik OR Assim Al Hakeem',
    descEn: 'Concise Quran and Sahih Hadith Q&A explanation.',
    descRomanUr: 'Sahih Bukhari o Muslim ke hawalon ke sath mukhtasar aur wazeh jawab.'
  }
];

function cleanSearchTitle(titleRomanUr) {
  return titleRomanUr
    .replace(/\([^)]*\)/g, '')
    .replace(/[?!؟]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function searchYouTubeVideo(query) {
  const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      'Accept-Language': 'en-US,en;q=0.9'
    }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const match = html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
  if (!match) return null;
  const data = JSON.parse(match[1]);
  const contents =
    data?.contents?.twoColumnSearchResultsRenderer?.primaryContents?.sectionListRenderer?.contents || [];

  for (const section of contents) {
    const items = section?.itemSectionRenderer?.contents || [];
    for (const item of items) {
      const vr = item.videoRenderer;
      if (vr && vr.videoId && vr.title?.runs?.[0]?.text) {
        return {
          id: vr.videoId,
          title: vr.title.runs[0].text,
          channel: vr.ownerText?.runs?.[0]?.text || ''
        };
      }
    }
  }
  return null;
}

async function main() {
  const outPath = path.join(__dirname, 'batch2-videos.json');
  let existing = {};
  if (fs.existsSync(outPath)) {
    existing = JSON.parse(fs.readFileSync(outPath, 'utf8'));
  }

  let totalFound = 0;
  for (let i = 0; i < allTopics.length; i++) {
    const t = allTopics[i];
    if (existing[t.slug] && existing[t.slug].length === 4) {
      totalFound += 4;
      continue;
    }

    const baseQuery = cleanSearchTitle(t.titleRomanUr);
    const videos = [];
    const seenIds = new Set();

    for (const sp of SPEAKERS) {
      const query = `${baseQuery} ${sp.querySuffix}`;
      try {
        const hit = await searchYouTubeVideo(query);
        if (hit && !seenIds.has(hit.id)) {
          seenIds.add(hit.id);
          videos.push({
            id: hit.id,
            title: hit.title,
            speaker: hit.channel ? `${sp.speaker} (${hit.channel})` : sp.speaker,
            perspective: sp.perspective,
            perspectiveColor: sp.perspectiveColor,
            descriptionEn: sp.descEn,
            descriptionRomanUr: sp.descRomanUr,
            youtubeUrl: `https://www.youtube.com/watch?v=${hit.id}`
          });
        }
      } catch (err) {
        console.error(`Error searching [${t.slug}] (${sp.key}):`, err.message);
      }
      // Small delay to avoid throttling
      await new Promise((r) => setTimeout(r, 120));
    }

    existing[t.slug] = videos;
    totalFound += videos.length;
    console.log(`[${i + 1}/${allTopics.length}] ${t.slug}: ${videos.length} videos`);
    if ((i + 1) % 5 === 0) {
      fs.writeFileSync(outPath, JSON.stringify(existing, null, 2), 'utf8');
    }
  }

  fs.writeFileSync(outPath, JSON.stringify(existing, null, 2), 'utf8');
  console.log(`Done! Saved ${totalFound} verified YouTube videos to ${outPath}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
