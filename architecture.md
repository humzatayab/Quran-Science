# Aafaq (آفاق) — System Architecture

This document describes the high-level architecture, subsystem boundaries, data flows, and offline-first runtime model of **Aafaq (آفاق)**.

---

## 1. Architectural Overview & Core Principles

Aafaq is designed as a **strictly offline-first, client-side reference platform** that connects empirical science to authentic Quranic ayat and verified Hadiths. 

```mermaid
graph TD
    User([User Browser / PWA]) --> SW[Service Worker / Workbox Precache]
    SW --> App[Single Page Application / Vite + React 18]
    
    subgraph UI_Layer [Presentation & Interaction Layer]
        Router[HashRouter & Deep Linking]
        App --> Router
        Router --> Pages[Pages: Home, Topics, QuranBrowser, Search, Explore, Paths, Bookmarks]
        Pages --> Components[Components: AyahCard, QuickJump, ShareCardModal, Badges]
    end

    subgraph State_Layer [Reactive State Layer]
        ZustandSettings[useSettings: Theme, Language, Typography]
        ZustandBookmarks[useBookmarks: Persistent LocalStorage]
        Components --> ZustandSettings
        Components --> ZustandBookmarks
    end

    subgraph Core_Engines [Client-Side Computational Engines]
        LinkIndex[Unified Link Index / linkIndex.ts]
        SearchEngine[Quran Search & Normalization / quranSearch.ts]
        RefParser[Reference Parser / parseReference.ts]
        CanvasEngine[Share Card Canvas Generator / shareCard.ts]
    end

    subgraph Data_Tier [100% Bundled Scripture & Content Tier]
        TanzilQuran[Verified Tanzil.net 6,236 Ayat: AR, EN, UR]
        AnnotationsData[180 Thematic Annotations: 11 Categories]
        TopicsData[10 Scientific Topics with Peer Citations]
        PathsData[4 Curated Learning Paths]
        HadithData[Authentic Hadith Records: Sahih / Hasan]
    end

    Components --> Core_Engines
    Core_Engines --> Data_Tier
```

### Key Architectural Tenets
1. **Zero External Runtime Dependencies**: Zero external CDNs, zero analytics, zero external API calls at runtime. Everything (fonts, scripture, translations, indices, icons) is pre-bundled into the build.
2. **Immutable Scripture Integrity**: Quranic text and Hadith records are never hardcoded in component files or authored from memory. All verses are hydrated by `surah:ayah` lookups from verified datasets (`quran-arabic.json`, `quran-en.json`, `quran-ur.json`).
3. **Deterministic State & Local Persistence**: User preferences (theme, language, fonts, font sizes) and bookmarks live in `localStorage` through Zustand stores.
4. **Client-Side Media Generation**: Social share cards are rendered entirely on an off-screen HTML5 Canvas with vector-accurate rendering and lossless PNG export.

---

## 2. Directory Structure

```
aafaq/
├── public/
│   ├── favicon.svg              # Minimal star/horizon logo
│   ├── og-image.png             # Social sharing preview
│   ├── fonts/                   # Bundled WOFF2 fonts
│   │   ├── uthmanic-hafs.woff2  # Official Quran.com King Fahd Complex font
│   │   ├── indopak-quran.woff2  # IndoPak Quran font
│   │   ├── amiri-regular.woff2  # Classical Arabic serif
│   │   ├── jameel-noori-nastaleeq.woff2
│   │   ├── noto-nastaliq-urdu.woff2
│   │   ├── noto-sans-arabic.woff2
│   │   ├── inter-regular.woff2
│   │   └── inter-semibold.woff2
│   └── icons/                   # PWA icons (192x192, 512x512, maskable)
├── src/
│   ├── components/              # UI components
│   │   ├── AyahCard.tsx         # Unified verse reader with audio/share/bookmark
│   │   ├── BadgeGuideModal.tsx  # Legend modal explaining all badges
│   │   ├── BottomNav.tsx        # Mobile tab navigation
│   │   ├── Header.tsx           # Global responsive navigation header
│   │   ├── QuickJump.tsx        # Keyboard-accessible ('g') reference jump
│   │   ├── ShareCardModal.tsx   # Share card modal preview and controls
│   │   └── SurahBadgesPopover.tsx # Categorical annotations listing popover
│   ├── data/
│   │   ├── annotations/         # 11 Categorical annotation JSON files + index.json
│   │   ├── hadith/              # Authentic Hadith records
│   │   ├── paths/               # Curated learning tracks + index.json
│   │   ├── quran/               # Verified 6,236 ayat (AR, EN, UR) + surahs.json
│   │   ├── topics/              # 10 Scientific research topic definitions
│   │   ├── categories.json      # Scientific domains metadata
│   │   └── search-keywords.json # Default quick-search queries
│   ├── hooks/                   # Reactive state hooks (useSettings, useBookmarks)
│   ├── lib/                     # Algorithmic and indexing modules
│   │   ├── arabicNormalize.ts   # Diacritic stripping and text normalization
│   │   ├── arabicUtils.ts       # Quranic end marker (U+06DD) and numeral utils
│   │   ├── dataLoader.ts        # Pure data hydration and verse resolver
│   │   ├── linkIndex.ts         # Unified multi-type annotation index
│   │   ├── parseReference.ts    # Fuzzy reference parser (12:56, Yusuf 56, etc.)
│   │   ├── quranSearch.ts       # Full-text multi-field Quran search engine
│   │   └── shareCard.ts         # Multi-pass HTML5 canvas rendering engine
│   ├── pages/                   # Application views
│   │   ├── About.tsx
│   │   ├── Bookmarks.tsx
│   │   ├── Explore.tsx          # Cross-Quran thematic directory (7 tabs)
│   │   ├── Home.tsx
│   │   ├── LearningPaths.tsx
│   │   ├── Methodology.tsx
│   │   ├── PathDetail.tsx
│   │   ├── QuranBrowser.tsx     # 114 Surahs catalog & detailed reader
│   │   ├── QuranSearchResults.tsx # Dedicated verse search results
│   │   ├── Quiz.tsx
│   │   ├── Settings.tsx
│   │   ├── TopicDetail.tsx
│   │   └── Topics.tsx
│   └── styles/
│       ├── fonts.css            # @font-face declarations for offline fonts
│       └── index.css            # Tailwind base, dark/sepia CSS variables, typography
├── scripts/
│   ├── generate-annotations.mjs # Annotation generator
│   ├── new-topic.mjs            # Interactive CLI scaffolding for topics
│   ├── test-unit.mjs            # Standalone unit test suite
│   └── verify-quran.mjs         # 3,000+ check scripture validation suite
├── package.json
├── vite.config.ts
└── vercel.json
```

---

## 3. Core Subsystems & Data Flow

### 3.1 Data Ingestion & Verse Hydration (`dataLoader.ts`)
The raw topic JSONs only store references (`surah: number`, `ayah: number`, `relevance: { en, ur }`). 
At runtime, `resolveTopic()` automatically hydrates every reference with:
- `arabic`: Verified Uthmani text from `quran-arabic.json`.
- `translationEn`: Verified Sahih International text from `quran-en.json`.
- `translationUr`: Verified Fateh Muhammad Jalandhry text from `quran-ur.json`.
- `surahNameArabic`, `surahNameEnglish`: From `surahs.json`.

This pattern ensures scripture text cannot drift or contain typos.

### 3.2 Unified Annotation Index (`linkIndex.ts`)
To allow users to find any topic, prophet, event, dua, or legal ruling instantly, all distinct datasets are unified into a single in-memory index:
```typescript
export interface Annotation {
  id: string;
  type: AnnotationType; // 'science' | 'prophet' | 'event' | 'dua' | 'sajdah' | 'law' | 'virtue' | ...
  surah: number;
  ayahStart: number;
  ayahEnd: number;
  title: LocalizedString;
  summary?: LocalizedString;
  sourceTitle: string;
  sourceNote?: string;
  verified: boolean;
  hadithRef?: { collection: string; number: number | string; grade: string };
}
```
`linkIndex.ts` maintains:
1. `ayahAnnotations: Map<"surah:ayah", Annotation[]>` — powers inline chips on verses.
2. `surahAnnotations: Map<surahNumber, Annotation[]>` — powers Surah Explorer badges.
3. `getSurahBadges(surahNumber)` — aggregates badges by frequency and prioritizes Science and Prophet badges on catalog cards.

### 3.3 Reference Parsing Engine (`parseReference.ts`)
Users can enter any reference string into Quick Jump or Search:
- Numeric: `12:56`, `12 56`, `12/56`, `12.56`, `12-56`
- Eastern Arabic-Indic numerals: `١٢:٥٦`
- Urdu/Persian numerals: `۱۲:۵۶`
- Named references: `"yusuf 56"`, `"al-baqarah 255"`, `"kahf 1-10"`, `"سورة يوسف 56"`
- Bare surah: `"12"` or `"yusuf"` -> jumps to verse 1
- Bounds verification: If a requested ayah exceeds `totalAyat` (e.g. `12:200`), it returns an error stating the exact total ayat for that Surah.

### 3.4 Quran Search & Arabic Normalization (`quranSearch.ts` & `arabicNormalize.ts`)
Full-text Quran search supports English, Urdu, and Arabic simultaneously:
1. **Arabic Normalization**:
   - Strips tashkeel (harakat): `\u064B-\u065F\u0670`.
   - Strips waqf stop marks and tatweel.
   - Normalizes Alif variants: `أ`, `إ`, `آ`, `ٱ` $\rightarrow$ `ا`.
   - Normalizes Yaa variants: `ى`, `ئ` $\rightarrow$ `ي`.
   - Normalizes Taa Marbuta: `ة` $\rightarrow$ `ه`.
2. **Search Pipeline**:
   - If the input is a valid scripture reference $\rightarrow$ surfaces top **Quick Jump** banner.
   - Searches all 114 Surahs $\rightarrow$ returns matching Surah cards.
   - Searches 180 thematic annotations $\rightarrow$ returns matching topics/prophets/events.
   - Searches 6,236 verses across normalized Arabic, English, and Urdu $\rightarrow$ returns matching ayat with deep links and Share buttons.

### 3.5 Canvas Share Card Generator (`shareCard.ts`)
Generates high-resolution social cards entirely in the browser:
1. **Dimensions**:
   - Square (1:1): `1080 x 1080` (optimized for Instagram Feed).
   - Story / Reel (9:16): `1080 x 1920` (optimized for Instagram Stories, Reels, TikTok).
2. **Two-Pass Auto-Scaling**:
   - Analyzes verse length and translation length across 9 scale tiers (`1.0` down to `0.38`).
   - Automatically sizes down long verses (such as Ayat ad-Dayn 2:282 or 2:60) so text never clips or overflows the inner card container.
3. **Optical Vertical Centering**:
   - Computes `contentStartY = cardY + (cardHeight - totalContentHeight) / 2`.
   - In 9:16 Story mode, the card box itself adapts and centers on screen with equal top and bottom margins.
4. **Attribution & Watermark**:
   - Renders vector Instagram camera glyph alongside `@aafaq.app` in brand gold:
     `Aafaq (آفاق) • 📸 @aafaq.app • Verified Tanzil.net Scripture`

---

## 4. Routing & Deep Linking Strategy

The application uses `HashRouter` (`/#/...`) for 100% static host compatibility (Vercel, GitHub Pages, or local file system execution):
- `/` — Homepage with curated tracks, categories, and latest topics.
- `/topics` — Directory of all 10 scientific topics with filter chips.
- `/topics/:slug` — Deep-dive scientific topic view with ayat, hadiths, discoveries, tafsir, and objections.
- `/topics/:slug/quiz` — Interactive 3–5 question quiz for that topic.
- `/paths` — Curated sequential learning paths catalog.
- `/paths/:id` — Sequential path detail with progress tracker.
- `/quran` — 114 Surahs catalog with multi-type annotation badges.
- `/quran/:surah` — Surah reader.
- `/quran/:surah/:ayah` — Direct deep link to a specific ayah with highlight and auto-scroll.
- `/quran/search/:query` — Dedicated search results page.
- `/explore` — Comprehensive cross-Quran directory with 7 thematic tabs (Prophets, Stories, Events, Duas, Sajdah, Laws, Virtues).
- `/bookmarks` — Saved ayat and topic bookmarks.
- `/methodology` — Scholarly and scientific standards manifesto.
- `/settings` — Theme, language, font family, and font size configuration.

---

## 5. Offline PWA & Caching Architecture

### Vite PWA & Workbox Configuration
`vite-plugin-pwa` configures Workbox to precache all static bundles:
- `globPatterns`: `**/*.{js,css,html,svg,png,woff,woff2,json,webmanifest}`
- `maximumFileSizeToCacheInBytes`: Configured to `15 MB` to precache the complete verified Quran datasets and local WOFF2 font files.
- `registerType`: `'autoUpdate'` with immediate client claim.
- `start_url`: `'/'`, `display`: `'standalone'`, `theme_color`: `'#1F5C4D'`.

### Vercel Production Headers (`vercel.json`)
- Static assets in `/assets/` are served with `Cache-Control: public, max-age=31536000, immutable`.
- `sw.js`, `registerSW.js`, and `manifest.webmanifest` are served with `Cache-Control: public, max-age=0, must-revalidate`.
- Content security headers enforce `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`.

---

## 6. Verification & Automated Quality Assurance

Aafaq enforces automated verification on every build:
```bash
npm run validate   # Executes scripts/verify-quran.mjs (3,000+ integrity checks)
npm test           # Executes scripts/test-unit.mjs (12 parser & normalization unit tests)
npm run build      # Executes validate + test + tsc typecheck + vite build
```

This guarantees no broken scripture references, unverified hadith grades, or formatting regressions can reach production.
