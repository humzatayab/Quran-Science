<div align="center">

![Aafaq — Quran & Science Banner](public/images/banners/home-hero-banner.png)

# Aafaq (آفاق) — Quran & Science at a Glance
### قرآنی آیات اور جدید سائنسی حقائق کا مستند اور تفصیلی مرجع

[![Offline First](https://img.shields.io/badge/Offline--First-100%25-1F5C4D?style=for-the-badge)](https://aafaq-qs.vercel.app)
[![Quran Ayat](https://img.shields.io/badge/Verified%20Ayat-6%2C236-B8964B?style=for-the-badge)](https://aafaq-qs.vercel.app/#/quran)
[![Science Topics](https://img.shields.io/badge/Science%20Studies-28-1F5C4D?style=for-the-badge)](https://aafaq-qs.vercel.app/#/topics)
[![Authentic Duas](https://img.shields.io/badge/Masnoon%20Duas-54-B8964B?style=for-the-badge)](https://aafaq-qs.vercel.app/#/duas)
[![Android APK](https://img.shields.io/badge/Android%20APK-v3.1.0-1F5C4D?style=for-the-badge&logo=android)](https://github.com/humzatayab/Quran-Science/releases/download/v3.1.0/aafaq.apk)

**🌐 Live Web App:** [aafaq-qs.vercel.app](https://aafaq-qs.vercel.app) &nbsp;•&nbsp; **📱 Download Android APK:** [Aafaq v3.1.0 (105 MB)](https://github.com/humzatayab/Quran-Science/releases/download/v3.1.0/aafaq.apk)

</div>

An educational, **100% offline-first** web and Android application mapping modern scientific concepts (gravity, cosmic expansion, Big Bang singularity, embryology, water cycle, ocean barriers, isostatic mountain roots, honeybee navigation, etc.) to verified Quranic verses (*ayat*) and authentic Hadiths (*sunnah*).

Inspired by the noble verse:
> **سَنُرِيهِمْ ءَايَٰتِنَا فِى ٱلْءَافَاقِ وَفِىٓ أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ ٱلْحَقُّ**  
> *"We will show them Our signs in the horizons and within themselves until it becomes clear to them that it is the truth."* (Surah Fussilat 41:53)

---

## 🌟 Key Features

* **100% Offline-First (Zero CDNs, Zero Runtime APIs)**: All scripture datasets (6,236 ayat in Tanzil Arabic, Sahih International English, and Fateh Muhammad Jalandhry Urdu), authentic Hadith records (Sahih/Hasan), and typography fonts are bundled directly into the application.
* **Official Quran.com King Fahd Complex Uthmanic Font**: Bundled local King Fahd Glorious Quran Complex (KFGQPC) **Uthmanic Hafs** font with crystal-clear tashkeel (zabar, zer, pesh, jazm, tashdeed, and khada zabar), verse-end markers (`۝`), and dedicated reading frames.
* **Refined Urdu Typography with Zero Glyph Collision**:
  * **Clean Modern Urdu** (`Noto Sans Arabic`): Ultra-minimal, crisp, high-legibility.
  * **Classic Jameel Noori Nastaleeq**: Traditional Nastaliq with generous line-height (`3.2+`) and breathing room preventing any text clipping or collision.
  * **Noto Nastaliq Urdu**: Optimized screen Nastaliq.
* **Science Status & Epistemic Honesty**:
  * **Established Fact** (Green): Empirical laws (e.g. water cycle, orbits, gravity).
  * **Accepted Theory** (Gold): Heavily supported models (e.g. Big Bang expansion).
  * **Active Research** (Neutral): Dynamic scientific inquiries.
* **Counter-Arguments & Objections Accordion**: Balanced, respectful answers addressing common theological and scientific questions with citations.
* **Classical Tafsir Exegesis Snippets**: Direct citations from classical commentators (Ibn Kathir, Maududi, Usmani, Qurtubi).
* **Curated Learning Paths (`/paths` & `/paths/:id`)**:
  * **Cosmos & Astrophysics** (Kainaat)
  * **Human Body & Embryogenesis** (Insani Jism)
  * **Earth & Ocean Systems** (Zameen aur Samundar)
  * **Nature & Creation Dynamics** (Qudrat)
  * Step-by-step progress tracking, completion badges, and previous/next navigation.
* **Interactive Quiz Mode (`/topics/:slug/quiz`)**:
  * 3–5 multi-choice questions per topic.
  * Instant feedback with comprehensive explanations.
  * Score dashboard and offline progress tracker in Settings.
* **Authentic Islamic Duas (`/duas` & `/duas/:slug`)**:
  * 54 authentic Masnoon & Quranic prayers verified from Sahih Bukhari, Sahih Muslim, Abu Dawud, and Tirmidhi.
  * Full vocalized Arabic, Roman Urdu, Urdu, and English translations.
  * Spiritual purpose, hikmat, and benefits taught by Allah and His Messenger ﷺ.
  * Thematic filters: Daily Routine, Travel & Safety, Forgiveness, Protection & Shield, Health & Healing, Quranic Rabbana, Morning & Evening, and Prayer & Solace.
  * Direct deep linking to Quran Explorer for all Quranic supplications.
* **Ayat Bookmark Folder System (`/bookmarks`)**:
  * Organize saved Quranic verses into customized folders (`General`, `Favorites`, `Daily Recitation`, `Tadabbur & Reflection`, `Supplications & Duas`, or user-created custom folders).
  * Interactive popup modal (`AyahFolderModal`) when saving any verse across Quran Browser, Science Studies, or Universal Search.
  * In-place folder switching, folder filtering chips with verse counts, and folder deletion with safe migration to General.
* **Quran Explorer "Last Read / Last Seen" (آخری تلاوت)**:
  * Dedicated reading position tracker on every Ayah card in the Quran Browser.
  * Active green highlight and "Last Read" badge on the last saved verse.
  * Top-level "Resume Recitation / آخری تلاوت" banner with 1-click jump back to the exact Surah and Ayah with a glowing highlight animation.
  * Persisted offline in `localStorage` across browsing sessions.
* **Website-Wide Universal Search & Highlighting (`Ctrl + K`)**:
  * Full-text search across 6,236 Quranic Ayat (Arabic, Urdu, English), 114 Surahs, 54 authentic Duas, and 48 Topics & Studies.
  * Accurate title-first Urdu/Arabic matching (zero fuzzy false positives) with live **amber/gold matched-term highlighting**.
  * Global keyboard shortcut `Ctrl + K` (and `Cmd + K` on macOS) and live URL query sync (`/#/search?q=...`).
* **Contextual Back Navigation**:
  * Smart return-context tracking (`useReturnNavigation.ts`) across Quran Browser, Duas, Topics, and Ikhtilaf — clicking "Read in Quran" from a Learning Path or Search returns you straight back to that exact Path or Search result.
* **Canvas Share Card Generator**:
  * Client-side off-screen HTML5 Canvas generator.
  * Formats: Square 1:1 (Instagram feed) and Story 9:16 (Status / Reels / Stories).
  * 3 elegant themes: Dark, Light, and Warm Sepia.
  * Lossless PNG download and native Web Share API integration.
* **Offline Fuzzy Search**: Instant multilingual search across English, Urdu, Arabic, surah:ayah citations (`51:47`), and scientists (powered by Fuse.js).
* **Cross-Referenced Quran Browser**: Explore all 114 Surahs offline with interactive links back to scientific studies.
* **Curved Hero, 3D Clay Shortcut Dock & Daily Rotating Digest (`/`)**:
  * Full-width animated curved Hero Banner with instant `Ctrl + K` search.
  * **9 3D Clay Circular Quick-Access Medallions** mirroring all Explore Mega Menu hubs (`Science Topics`, `Noble Quran`, `Masnoon Duas`, `Ikhtilafi Masail`, `Learning Paths`, `Deen Roadmap`, `Surah Badges`, `Verse Search`, `Bookmarks`).
  * **Aaj Ka Paigham • Daily Digest**: Automatically rotates **Topic of the Day**, **Ayah of the Day**, and **Dua of the Day** every 24 hours based on the user's local calendar date.
* **Ikhtilafi Masail & Tahqeeq (`/ikhtilaf` & `/ikhtilaf/:slug`)**:
  * Evidence-based, respectful **5-step analysis** of juristic differences within the Ummah (Rafa-ul-Yadain, Ameen bil-Jahr, Qiraat Khalaf al-Imam, Taraweeh, Witr, and more) in Roman Urdu, Urdu, and English with Quran/Sahih Hadith proofs, scholar quotes, and audio summaries.
* **Deen Learning Roadmap (`/roadmap`)**:
  * Clear 5-stage guided path for newcomers to learn Deen step-by-step on Aafaq, alongside Mission & Vision statements.
* **11 Guided Learning Paths & `Last Seen` Tracking (`/paths`)**:
  * Includes the 58-step **Complete Aafaq Master Curriculum (All-in-One)** spanning 8 sequential phases (Quran Foundations -> Masnoon Duas -> Real Life & Akhlaq -> Marriage & Family -> Study & Ilm -> Hadith -> Ikhtilaf -> Science), plus dedicated domain tracks.
  * Step completion checkboxes, `Last Seen` resume banner, and full backup integration inside Bookmarks JSON Import/Export.
* **94 Optimized Offline Illustrations (`public/images/`)**:
  * Custom atmospheric artwork for Hero Banners, 48 Topics, 15 Domains, 7 Dua Categories, 12 Ikhtilaf studies, and 9 3D Clay Shortcut medallions — compressed to **12.72 MB total** for instant, lag-free loading.
* **Native Android Companion App (`aafaq-mobile/` — v3.1.0, 105 MB APK)**:
  * Full-featured Expo / React Native offline Android app with Prayer Times & Azan notifications, Quran Browser, Daily Digest, Duas, Ikhtilafi Masail, Guided Learning Paths, and Share Cards.
* **PWA & Standalone App**: Workbox service worker precaching, install prompts, and offline badge.

---

## 🛠️ CLI Utilities & Validation

### Validate Scripture & Topic Integrity
Runs the comprehensive 8,000+ check verification suite:
```bash
npm run validate
```
Validates that:
1. Every cited ayah exists in all 3 Quran datasets (`quran-arabic.json`, `quran-en.json`, `quran-ur.json`).
2. Every Hadith collection and grade is authentic (`Sahih` or `Hasan`).
3. Every topic has valid `scienceStatus` and `interpretationStrength`.
4. Every topic has $\ge 3$ quiz questions with valid `correctIndex`.
5. Every learning path references valid topics, and vice versa.
6. Zero `TODO` placeholders exist in user-facing content.

### Create a New Topic via CLI
Interactively create and validate a new topic adhering to all strict schema requirements:
```bash
npm run new-topic
```

---

## 🏗️ Tech Stack

* **Frontend**: React 18 + TypeScript (strict mode) + Vite 6
* **Styling**: Tailwind CSS with custom theme variables (Deep Green `#1F5C4D`, Soft Gold `#B8964B`, Off-white `#FAFAF8`, Dark `#121614`, Sepia `#F6F1E7`)
* **Routing**: React Router (`HashRouter` for static host and offline file:// compatibility)
* **Search Engine**: Fuse.js (offline fuzzy indexing)
* **PWA Engine**: `vite-plugin-pwa` + Workbox
* **Canvas Engine**: Client-side HTML5 Canvas with DPI scaling
* **State Management**: Zustand with persistent `localStorage`

---

## 📁 Directory Structure

```
aafaq/
├── public/
│   ├── favicon.svg
│   ├── logo.svg
│   ├── images/              # 74 compressed offline PNG illustrations (90% optimized)
│   │   ├── banners/         # Full-width page hero banners
│   │   ├── categories/      # Domain artwork headers
│   │   ├── characters/      # Atmospheric spot-art illustrations
│   │   ├── duas/            # 7 Dua category artworks
│   │   ├── ikhtilaf/        # Ikhtilafi Masail study artworks
│   │   ├── shortcuts/       # 9 3D clay circular dock icons
│   │   └── topics/          # 28 Science Topic illustrations
│   ├── fonts/               # 100% offline bundled WOFF2 fonts
│   │   ├── uthmanic-hafs.woff2        # Official Quran.com King Fahd Hafs font
│   │   ├── indopak-quran.woff2        # IndoPak Nastaleeq Quran font
│   │   ├── amiri-regular.woff2        # Amiri Arabic Calligraphy
│   │   ├── jameel-noori-nastaleeq.woff2
│   │   ├── noto-nastaliq-urdu.woff2
│   │   ├── noto-sans-arabic.woff2
│   │   ├── inter-regular.woff2
│   │   └── inter-semibold.woff2
│   └── icons/               # PWA icons (192x192, 512x512, maskable)
├── scripts/
│   ├── verify-quran.mjs     # 1,500+ check scripture validation suite
│   ├── new-topic.mjs        # Interactive CLI topic generator
│   └── migrate-topics-phase6.mjs
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AyahCard.tsx
│   │   ├── AyahFolderModal.tsx  # Folder selection & creation popup
│   │   ├── HadithCard.tsx
│   │   ├── StatusBadge.tsx
│   │   ├── TafsirSnippets.tsx
│   │   ├── ObjectionsAccordion.tsx
│   │   ├── ShareCardModal.tsx
│   │   ├── DiscoveryTimeline.tsx
│   │   ├── ScholarlyNote.tsx
│   │   ├── TopicCard.tsx
│   │   ├── Header.tsx
│   │   └── BottomNav.tsx
│   ├── data/
│   │   ├── quran/           # 6,236 ayat across Tanzil Arabic, English & Urdu
│   │   ├── hadith/          # Verified authentic hadiths
│   │   ├── duas/            # 54 Authentic Islamic Duas with citations & hikmat
│   │   ├── paths/           # Curated learning path tracks
│   │   ├── topics/          # 28 comprehensive scientific investigations
│   │   └── categories.json
│   ├── hooks/
│   │   ├── useSettings.ts
│   │   ├── useBookmarks.ts  # Folder-based bookmarks for topics, ayat & duas
│   │   ├── useLastRead.ts   # Persistent reading position tracker
│   │   ├── usePathProgress.ts
│   │   └── useQuizScores.ts
│   └── pages/
│       ├── Home.tsx
│       ├── Topics.tsx
│       ├── TopicDetail.tsx
│       ├── LearningPaths.tsx
│       ├── PathDetail.tsx
│       ├── Duas.tsx          # Authentic Islamic Duas catalog (3-per-row grid)
│       ├── DuaDetail.tsx     # Full dua view with Arabic, Roman Urdu, Hadith & Hikmat
│       ├── Quiz.tsx
│       ├── Search.tsx        # Universal scripture, dua & science search (Ctrl+K)
│       ├── QuranBrowser.tsx  # 114 Surahs catalog, reader & Last Read resume
│       ├── QuranSearchResults.tsx
│       ├── Bookmarks.tsx     # Folders management & saved items
│       ├── Ikhtilaf.tsx      # Ikhtilafi Masail catalog
│       ├── IkhtilafDetail.tsx # 5-step juristic study & proofs
│       ├── Roadmap.tsx       # 5-stage Deen learning roadmap, Mission & Vision
│       ├── Methodology.tsx
│       ├── About.tsx
│       └── Settings.tsx
└── aafaq-mobile/             # Expo / React Native offline Android app (v3.1.0)
```

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Verify scripture & topic integrity
npm run validate

# 4. Build for production (offline PWA)
npm run build
```

---

## 🚀 Deployment to Vercel (Static Site)

Aafaq is architected as an offline-first static web app with `HashRouter`, meaning it requires **zero server-side rewrites** and can be deployed directly to Vercel's global Edge network.

### Option A: Deploy via GitHub (Recommended)
1. Push your repository to GitHub:
   ```bash
   git add .
   git commit -m "chore: add Vercel deployment config, PWA headers, SEO/OG meta and deploy guide"
   git push origin main
   ```
2. In your [Vercel Dashboard](https://vercel.com/new), click **"Add New..."** > **"Project"** and import the repository.
3. Configure project settings:
   * **Framework Preset**: `Vite`
   * **Root Directory**: `./`
   * **Install Command**: `npm ci`
   * **Build Command**: `npm run build`
   * **Output Directory**: `dist`
4. Click **Deploy**. Vercel will run validation, compile TypeScript, generate the PWA precache, and deploy with security headers from `vercel.json`.

### Option B: Deploy via Vercel CLI
```bash
# 1. Preview deployment
npx vercel

# 2. Production deployment
npx vercel --prod
```

### Configuring a Custom Domain
1. In Vercel, navigate to: **Project Settings** > **Domains**.
2. Add your custom domain (e.g. `aafaq-app.org` or `science.quran-reference.com`).
3. Update `SITE_URL` in [`src/config.ts`](file:///d:/Hamza/Developemnt/Project/Ayat%20&%20Ilm/src/config.ts) to match your custom domain for canonical SEO links and Open Graph previews.

### Post-Deployment Checklist
- [ ] **Service Worker Active**: Open DevTools > Application > Service Workers and confirm `sw.js` is activated.
- [ ] **PWA Installable**: Verify the install icon appears in the browser address bar and the manifest is parsed with 0 errors.
- [ ] **100% Offline Capability**: In DevTools > Network, toggle **Offline** mode and navigate through Home, Topics, Quran Browser, Search, and Bookmarks. All content and fonts should render instantaneously.
- [ ] **Zero External Network Calls**: Confirm that zero requests are dispatched to external third-party origins or analytics providers.
- [ ] **Lighthouse Audit**: Run Google Lighthouse to ensure high scores (target 90+) across Performance, Accessibility, Best Practices, and PWA.

---

## 📜 License & Integrity Principles
Distributed under the MIT License. All Quranic text is sourced from verified Tanzil.net datasets. Hadith narrations are authenticated to Sahih/Hasan standards with cited collections and book numbers.
