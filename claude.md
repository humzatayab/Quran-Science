# Aafaq (آفاق) — AI Agent & Developer Reference Guide

This document is the authoritative instruction manual for any AI coding agent (Claude Code, Antigravity, Cursor, Codex) or software engineer working on the **Aafaq (آفاق)** codebase.

---

## 1. Project Mission & Identity

* **Name**: Aafaq (آفاق)
* **Tagline**:
  - English: *"Quran and Science at a glance"*
  - Urdu: *"قرآن اور سائنس ایک نظر میں"*
* **Foundational Inspiration**: Surah Fussilat 41:53 (*"We will show them Our signs in the horizons and within themselves..."*).
* **Social Identity**: Instagram: [`@aafaq.app`](https://www.instagram.com/aafaq.app/)
* **Core Purpose**: An educational, 100% offline-first reference mapping empirical science to authentic Quranic verses and verified Hadiths without apologetic exaggerations or sensationalism.

---

## 2. Invariant Rules (DO NOT BREAK)

### 🚨 Rule 1: Never Type Scripture From Memory
* **Quran Verses**: Never hardcode Arabic Quran text or translations into `.tsx` components. All verses must be referenced by `{ surah, ayah }` and hydrated at runtime via `getAyah(surah, ayah)` or `resolveTopic()`.
* **Hadith Records**: Hadiths must cite authentic collections (*Sahih al-Bukhari*, *Sahih Muslim*, *Jami at-Tirmidhi*, etc.), hadith numbers, and an authentic grade (**Sahih** or **Hasan**). Never invent or cite Da'if / fabricated traditions.

### 🚨 Rule 2: 100% Offline Purity
* **Zero CDNs**: No Google Fonts, unpkg, cdnjs, or external script/style tags. All fonts (WOFF2) are locally bundled in `public/fonts/`.
* **Zero Runtime APIs**: The application must remain fully functional with zero network connectivity. All search, reference parsing, canvas card rendering, and bookmarking run client-side.

### 🚨 Rule 3: Strict Epistemic Honesty
* Every scientific topic must have:
  - `scienceStatus`: `"established"` | `"accepted-theory"` | `"active-research"`
  - `interpretationStrength`: `"explicit"` | `"indicative"` | `"debated"`
  - Counter-arguments and objections accordion (`objections: [...]`)
  - Classical exegesis citations (`tafsirSnippets: [...]`)
* Never use concordist wording like *"The Quran proves science"*. Use *"Ayat related to..."* or *"Empirical correlation..."*.

### 🚨 Rule 4: Zero Urdu Glyph Collisions
* Urdu Nastaliq script requires generous vertical line spacing (`line-height: 2.7` to `3.3`) and vertical padding (`py-1` or `padding-top/bottom: 0.2rem`).
* Never reduce Urdu line height below `2.5`; doing so causes severe glyph collisions in Windows DirectWrite and mobile WebKit rendering.

### 🚨 Rule 5: Canvas Share Card Centering & Auto-Scaling
* In `src/lib/shareCard.ts`, long verses (such as 2:60 or 2:282) must auto-scale dynamically via two-pass measurement.
* **Square (1:1)** cards must remain 1080x1080, vertically centered, with zero text spilling outside the inner border.
* **Story / Reel (9:16)** cards must be centered on the 1920px screen with balanced top and bottom margins.
* Every share card must carry the Instagram watermark: `Aafaq (آفاق) • 📸 @aafaq.app • Verified Tanzil.net Scripture`.

---

## 3. Codebase Map & Key Locations

| Subsystem | File / Directory | Purpose |
|---|---|---|
| **Scripture Datasets** | `src/data/quran/` | `quran-arabic.json` (Tanzil), `quran-en.json`, `quran-ur.json`, `surahs.json` |
| **Scientific & Life Topics** | `src/data/topics/` | 48 Topic definitions across 15 categories + `index.json` |
| **Authentic Duas** | `src/data/duas.json` | 54 Authentic Islamic supplications with Hadith citations & hikmat |
| **Ikhtilafi Masail** | `src/data/ikhtilafTopics.ts` | 12 5-step evidence-based juristic studies in Roman Urdu, Urdu & English |
| **Thematic Annotations**| `src/data/annotations/` | 11 Annotation files (Prophets, Events, Duas, Sajdah, Laws, etc.) + `index.json` |
| **Learning Paths** | `src/data/paths/` | 11 Curated & Guided tracks (incl. 58-step Master Curriculum) + `index.json` |
| **Compressed Visuals** | `public/images/` | 94 compressed PNGs (12.72 MB total: banners, topics, duas, ikhtilaf, shortcuts) |
| **Image Optimizer** | `scripts/optimize-web-images.mjs` | Compresses all web PNGs via Sharp |
| **Mobile Companion** | `aafaq-mobile/` | Expo / React Native offline Android app (`v3.1.0`, `105.23 MB` standalone APK) |
| **Data Hydrator** | `src/lib/dataLoader.ts` | Pure functions hydrating topics, ayat, and authentic duas from disk |
| **Unified Link Index** | `src/lib/linkIndex.ts` | Multi-type indexing connecting surahs/ayat to all 48 topics & annotations |
| **Reference Parser** | `src/lib/parseReference.ts` | Universal reference parser (`12:56`, `۱۲:۵۶`, `yusuf 56`, etc.) |
| **Quran Search Engine** | `src/lib/quranSearch.ts` | Full-text multilingual search with diacritic normalization |
| **Universal Search** | `src/pages/Search.tsx` | Exact title-first search across Quran, Duas & 48 Topics with word highlighting (`Ctrl+K`) |
| **Contextual Navigation**| `src/lib/useReturnNavigation.ts` | Preserves origin route/label for Back buttons across Quran, Duas, Topics & Ikhtilaf |
| **Path Progress** | `src/hooks/usePathProgress.ts` | Step completion checkboxes, `Last Seen` tracking & backup integration |
| **Arabic Normalizer** | `src/lib/arabicNormalize.ts`| Strips tashkeel, waqf, unifies Alif/Yaa/Taa-Marbuta |
| **Bookmark Folders** | `src/hooks/useBookmarks.ts` | Persistent folder-based bookmark store + JSON import/export (incl. path progress) |
| **Folder Selection Modal**| `src/components/AyahFolderModal.tsx` | Modal popup to select or create folders when saving verses |
| **Reading Tracker** | `src/hooks/useLastRead.ts` | Persistent Quran reading position tracker (`quran_last_read_v1`) |
| **Canvas Share Engine** | `src/lib/shareCard.ts` | Two-pass auto-scaling canvas card renderer (1:1 and 9:16) |
| **Typography & Styles** | `src/styles/` | `fonts.css` (@font-face) and `index.css` (Tailwind, themes) |
| **Validation Suite** | `scripts/verify-quran.mjs` | Automated 8,000+ assertion scripture & schema integrity checker |
| **Unit Test Suite** | `scripts/test-unit.mjs` | Standalone unit tests for parser, normalizer, and canvas budget |

---

## 4. How-To Developer Recipes

### Recipe 1: Adding a New Scientific Topic
1. Run the interactive scaffolding CLI:
   ```bash
   npm run new-topic
   ```
2. Or create `src/data/topics/<slug>.json` adhering to `Topic` schema in `src/types/index.ts`.
3. Add the `<slug>` to `src/data/topics/index.json`.
4. Import and register the topic in `src/lib/dataLoader.ts`.
5. Run the validation suite:
   ```bash
   npm run validate
   ```

### Recipe 2: Adding a Categorical Annotation
1. Choose or create the relevant file in `src/data/annotations/<type>.json`.
2. Add the annotation entry:
   ```json
   {
     "id": "dua-new-slug",
     "type": "dua",
     "surah": 14,
     "ayahStart": 40,
     "ayahEnd": 41,
     "title": { "en": "Dua for Establishing Prayer", "ur": "اقامتِ نماز کی دعا", "ar": "دعاء إقامة الصلاة" },
     "summary": { "en": "...", "ur": "..." },
     "sourceTitle": "Tafsir Ibn Kathir",
     "verified": true
   }
   ```
3. Update `src/data/annotations/index.json` with the updated entry count.
4. Run `npm run validate`.

### Recipe 3: Modifying Share Card Layout
* Edit `src/lib/shareCard.ts`.
* Always test long verses (e.g. Surah 2:60 and Surah 2:282) in both Square (`square`) and Story (`story`) modes.
* Verify that `test-unit.mjs` passes:
  ```bash
  npm test
  ```

### Recipe 4: Adding an Authentic Islamic Dua
1. In `src/data/duas/`, create or update the supplication entry matching the `Dua` interface.
2. Must include:
   - `arabic`: Fully vocalized with correct harakat.
   - `translation`: English, Urdu, and Roman Urdu.
   - `source`: Authentic collection (e.g. Bukhari, Muslim, Tirmidhi) and reference.
   - `hikmat`: Spiritual wisdom, context, and practical benefits.
   - If Quranic: `relatedAyahRef: { surah: number, ayah: number }` to enable 1-click Quran Explorer jump.
3. Verify with `npm run validate` and `npm test`.

### Recipe 5: Saving Verses & Folder Management
* Never save an Ayah directly to `localStorage` without a designated `folder`.
* Default to `'General'` if unspecified.
* Use `AyahFolderModal` whenever triggering a bookmark from the UI.
* Use `useLastRead` (`setLastRead`) for reading position tracking, storing `{ surah, ayah, ... }`.

---

## 5. Verification Checklist Before Any Commit

Before pushing any code or completing any agent task, run the full verification chain:

```bash
# 1. Run Scripture & Schema Integrity Suite
npm run validate

# 2. Run Engine Unit Tests
npm test

# 3. Run TypeScript Compiler Strict Check
node node_modules/typescript/bin/tsc --noEmit

# 4. Verify Full Production Build & PWA Precache
npm run build
```

If all 4 commands succeed with `code 0`, the codebase is safe for deployment.
