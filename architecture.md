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
        Router --> Pages[Pages: Home, Topics, QuranBrowser, Search, Duas, Ikhtilaf, Roadmap, Explore, Paths, Bookmarks]
        Pages --> Components[Components: AyahCard, AyahFolderModal, QuickJump, ShareCardModal, PageHeroBanner, ExploreMegaMenu]
    end

    subgraph State_Layer [Reactive State Layer]
        ZustandSettings[useSettings: Theme, Language, Typography]
        ZustandBookmarks[useBookmarks: Folders, Backup Import/Export & Path Sync]
        ZustandLastRead[useLastRead: Quran Reading Position Tracking]
        PathProgress[usePathProgress: Step Checkboxes & Last Seen Tracking]
        Components --> ZustandSettings
        Components --> ZustandBookmarks
        Components --> ZustandLastRead
        Components --> PathProgress
    end

    subgraph Core_Engines [Client-Side Computational Engines]
        LinkIndex[Unified Link Index / linkIndex.ts]
        SearchEngine[Exact Title-First Search & Highlighting / quranSearch.ts & searchIndex.ts]
        RefParser[Reference Parser / parseReference.ts]
        ReturnNav[Contextual Back Navigation / useReturnNavigation.ts]
        CanvasEngine[Share Card Canvas Generator / shareCard.ts]
        KeyboardShortcuts[Global Shortcut Handler: Ctrl+K / Cmd+K]
    end

    subgraph Data_Tier [100% Bundled Scripture & Content Tier]
        TanzilQuran[Verified Tanzil.net 6,236 Ayat: AR, EN, UR]
        AnnotationsData[180 Thematic Annotations: 11 Categories]
        TopicsData[48 Topics across 15 Categories with Peer Citations & Audio]
        PathsData[11 Curated & Guided Learning Paths: Quran, Duas, Topics & Ikhtilaf]
        DuasData[54 Authentic Islamic Duas with Citations & Hikmat]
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
│   ├── images/                  # 94 compressed PNG artworks (12.72 MB total)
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
│   │   ├── AyahFolderModal.tsx  # Folder selection & creation popup
│   │   ├── BadgeGuideModal.tsx  # Legend modal explaining all badges
│   │   ├── BottomNav.tsx        # Mobile tab navigation
│   │   ├── Header.tsx           # Global responsive navigation header
│   │   ├── QuickJump.tsx        # Keyboard-accessible ('g') reference jump
│   │   ├── ShareCardModal.tsx   # Share card modal preview and controls
│   │   └── SurahBadgesPopover.tsx # Categorical annotations listing popover
│   ├── data/
│   │   ├── annotations/         # 11 Categorical annotation JSON files + index.json
│   │   ├── duas/                # 54 Authentic Islamic Duas with citations & hikmat
│   │   ├── hadith/              # Authentic Hadith records
│   │   ├── paths/               # Curated learning tracks + index.json
│   │   ├── quran/               # Verified 6,236 ayat (AR, EN, UR) + surahs.json
│   │   ├── topics/              # 28 Scientific research topic definitions
│   │   ├── categories.json      # Scientific domains metadata
│   │   └── search-keywords.json # Default quick-search queries
│   ├── hooks/                   # Reactive state hooks (useSettings, useBookmarks, useLastRead)
│   ├── lib/                     # Algorithmic and indexing modules
│   │   ├── arabicNormalize.ts   # Diacritic stripping and text normalization
│   │   ├── arabicUtils.ts       # Quranic end marker (U+06DD) and numeral utils
│   │   ├── dataLoader.ts        # Pure data hydration and verse resolver
│   │   ├── linkIndex.ts         # Unified multi-type annotation index
│   │   ├── parseReference.ts    # Fuzzy reference parser (12:56, Yusuf 56, etc.)
│   │   ├── quranSearch.ts       # Full-text multi-field Quran search engine
│   │   ├── searchIndex.ts       # Fuse.js offline indexer for science & topics
│   │   └── shareCard.ts         # Multi-pass HTML5 canvas rendering engine
│   ├── pages/                   # Application views
│   │   ├── About.tsx
│   │   ├── Bookmarks.tsx        # Folders management & saved items
│   │   ├── Duas.tsx             # Authentic Islamic Duas catalog (3-per-row grid)
│   │   ├── DuaDetail.tsx        # Full dua view with Arabic, Roman Urdu, Hadith & Hikmat
│   │   ├── Explore.tsx          # Cross-Quran thematic directory (7 tabs)
│   │   ├── Home.tsx
│   │   ├── LearningPaths.tsx
│   │   ├── Methodology.tsx
│   │   ├── PathDetail.tsx
│   │   ├── QuranBrowser.tsx     # 114 Surahs catalog, reader & Last Read resume
│   │   ├── QuranSearchResults.tsx # Dedicated verse search results
│   │   ├── Quiz.tsx
│   │   ├── Search.tsx           # Universal scripture, dua & science search (Ctrl+K)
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

### 3.6 Authentic Islamic Duas Engine (`data/duas/` & `dataLoader.ts`)
A dedicated collection of 54 authentic prayers structured as:
- Vocalized Uthmani Arabic script, Roman Urdu pronunciation, classical Urdu translation, and English translation.
- Authentic Hadith or Quranic citation (Sahih Bukhari, Sahih Muslim, Tirmidhi, Abu Dawud, etc.).
- Categorical classification: Daily Routine, Travel & Safety, Forgiveness, Protection & Shield, Health & Healing, Quranic Rabbana, Morning & Evening, Prayer & Solace.
- Deep spiritual wisdom (*hikmat*) explaining why Allah and His Messenger ﷺ taught this specific supplication.
- Quranic supplications include direct deep-link triggers jumping into the Quran Browser (`/quran/:surah/:ayah`).

### 3.7 Bookmark Folder System (`useBookmarks.ts` & `AyahFolderModal.tsx`)
Zustand store with persistent offline `localStorage` (`quran_science_bookmarks_v1`):
- `folders`: String array initialized with default categories (`General`, `Favorites`, `Daily Recitation`, `Tadabbur & Reflection`, `Supplications & Duas`), dynamically extensible with custom user folders.
- `ayat`: Array of `BookmarkedAyah` with `{ id, surah, ayah, folder, savedAt, ... }`.
- `duas`: Array of `BookmarkedDua` with `{ id, slug, titleEn, titleUr, category, reference, savedAt, ... }`.
- `AyahFolderModal`: Triggered from any bookmark icon across Quran Browser, Science Topics, or Search, providing folder selection, inline folder creation, and bookmark removal.
- In-place folder switching, folder deletion with auto-migration to `General`, and JSON backup import/export.

### 3.8 Reading Position Tracking (`useLastRead.ts`)
Zustand store persisted offline in `localStorage` (`quran_last_read_v1`):
- Stores `{ surah, ayah, surahNameEnglish, surahNameArabic, surahNameTransliterated, timestamp }`.
- On every Ayah card, a dedicated Clock button marks/updates the active reading position with a green badge.
- A top-level "Resume Recitation / آخری تلاوت" banner appears in the Quran Browser; clicking it uses multi-frame RAF DOM positioning to smoothly scroll to and illuminate the exact verse with a glowing green ring.

### 3.9 Global Keyboard Shortcuts & Universal Search (`Ctrl+K`)
In `Layout.tsx`, a global `window.addEventListener('keydown')` catches `Ctrl+K` (Windows/Linux) and `Cmd+K` (macOS):
- Prevents default browser shortcuts and navigates to `/#/search`.
- If already on `/#/search`, automatically focuses and selects all text in `#search-page-input`.
- Search queries synchronize to URL parameters (`/#/search?q=...`) with `{ replace: true }` enabling instant link sharing and reload persistence.

---

## 4. Routing & Deep Linking Strategy

The application uses `HashRouter` (`/#/...`) for 100% static host compatibility (Vercel, GitHub Pages, or local file system execution):
- `/` — Homepage with curated tracks, categories, universal search, and latest topics.
- `/topics` — Directory of all 28 scientific topics with filter chips.
- `/topics/:slug` — Deep-dive scientific topic view with ayat, hadiths, discoveries, tafsir, and objections.
- `/topics/:slug/quiz` — Interactive 3–5 question quiz for that topic.
- `/paths` — Curated sequential learning paths catalog (7 paths).
- `/paths/:id` — Sequential path detail with progress tracker.
- `/duas` — 54 Authentic Islamic Duas directory in responsive 3-per-row grid with category chips.
- `/duas/:slug` — Dedicated Dua view with vocalized Arabic, Roman Urdu, Hadith citations, and spiritual hikmat.
- `/quran` — 114 Surahs catalog with multi-type annotation badges and Last Read resume banner.
- `/quran/:surah` — Surah reader with Last Read marking.
- `/quran/:surah/:ayah` — Direct deep link to a specific ayah with highlight and auto-scroll.
- `/search` — Universal scripture, dua, and scientific research search engine (Ctrl+K).
- `/quran/search/:query` — Dedicated Quran verse search results page.
- `/explore` — Comprehensive cross-Quran directory with 7 thematic tabs (Prophets, Stories, Events, Duas, Sajdah, Laws, Virtues).
- `/bookmarks` — Saved ayat (with folder organization), saved duas, and saved topic bookmarks.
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
