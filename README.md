# Quran & Science (القرآن والعلم)

An educational, 100% offline-first web application mapping modern scientific concepts (gravity, cosmological expansion, embryology, hydrological water cycle, plate tectonics, etc.) to verified Quranic verses (*ayat*) and authentic Hadiths (*sunnah*).

---

## 🌟 Key Features

* **100% Offline-First (Zero CDNs, Zero Runtime APIs)**: All datasets (6,236 ayat across Arabic, English, and Urdu), authentic Hadith records, and fonts are bundled directly into the application.
* **Verified Scripture Only**:
  * **Arabic**: Verified [Tanzil.net](https://tanzil.net) Uthmani script corpus.
  * **English**: Sahih International translation.
  * **Urdu**: Fateh Muhammad Jalandhry &amp; Abul A'la Maududi translation.
* **Authentic Urdu Typography**: Bundled local **Jameel Noori Nastaleeq Kasheeda** (`.woff2`) font rendering elegant traditional Nastaliq script.
* **Academic Rigor & Honest Exegesis**: Transparent correlation tiers:
  * **Explicit (صریح / قطعی الدلالة)**: Grammatically direct descriptions without linguistic distortion.
  * **Indicative (اشارہ / ظنی الدلالة)**: Strong metaphorical and physical harmony with modern science.
  * **Debated (مختلف فیہ)**: Includes dedicated scholarly notes where viewpoints vary.
* **Offline Fuzzy Search**: Real-time multi-lingual search across English, Urdu, Arabic, Surah numbers (e.g. `51:47`), and scientists (powered by Fuse.js).
* **Cross-Referenced Quran Browser**: Explore all 114 Surahs offline, with interactive links pointing directly to the scientific studies referencing any given verse.
* **Offline Bookmarks System**: Save topics and individual verses to local storage with full JSON backup export and restore.
* **PWA & Standalone App**: Workbox service worker precaching, install prompt, and optional Capacitor configuration for Android packaging.

---

## 🏗️ Tech Stack

* **Frontend**: React 18 + TypeScript (strict mode) + Vite
* **Styling**: Tailwind CSS with custom design tokens (Deep Green `#1F5C4D`, Soft Gold `#B8964B`, Off-white `#FAFAF8`, Dark `#121614`, Warm Sepia `#F6F1E7`)
* **Routing**: React Router (`HashRouter` for universal static host and file:// compatibility)
* **Search**: Fuse.js (offline fuzzy index)
* **PWA / Service Worker**: `vite-plugin-pwa` + Workbox
* **Icons**: `lucide-react` (zero CDN dependencies)
* **State Management**: Zustand with `localStorage` persistence

---

## 📁 Project Structure

```
quran-and-science/
├── public/
│   ├── favicon.svg
│   ├── fonts/               # 100% offline bundled WOFF2 fonts
│   │   ├── amiri-regular.woff2
│   │   ├── amiri-bold.woff2
│   │   ├── jameel-noori-nastaleeq.woff2
│   │   ├── noto-nastaliq-urdu.woff2
│   │   ├── inter-regular.woff2
│   │   └── inter-semibold.woff2
│   └── icons/               # PWA icons (192x192, 512x512)
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AyahCard.tsx
│   │   ├── HadithCard.tsx
│   │   ├── DiscoveryTimeline.tsx
│   │   ├── ScholarlyNote.tsx
│   │   ├── TopicCard.tsx
│   │   ├── Header.tsx
│   │   ├── BottomNav.tsx
│   │   ├── Layout.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── FontSizeControl.tsx
│   │   ├── LanguageSelector.tsx
│   │   ├── OfflineBadge.tsx
│   │   └── InstallPrompt.tsx
│   ├── data/
│   │   ├── quran/           # Complete 6,236 ayat local datasets
│   │   │   ├── quran-arabic.json
│   │   │   ├── quran-en.json
│   │   │   ├── quran-ur.json
│   │   │   └── surahs.json
│   │   ├── hadith/          # Authentic hadiths (Bukhari, Muslim, Abu Dawud)
│   │   │   └── hadith-data.json
│   │   ├── topics/          # 10 researched scientific topics
│   │   │   ├── gravity-sky-without-pillars.json
│   │   │   ├── expanding-universe.json
│   │   │   ├── big-bang-smoke-separation.json
│   │   │   ├── water-cycle.json
│   │   │   ├── mountains-as-stabilizers.json
│   │   │   ├── embryo-development-stages.json
│   │   │   ├── iron-sent-down.json
│   │   │   ├── barrier-between-seas.json
│   │   │   ├── orbits-sun-moon.json
│   │   │   ├── honey-bee-and-healing.json
│   │   │   └── index.json
│   │   └── categories.json  # 6 scientific domains
│   ├── hooks/
│   │   ├── useSettings.ts   # Theme, language, font scale store
│   │   └── useBookmarks.ts  # Bookmarks store & export/import
│   ├── lib/
│   │   ├── dataLoader.ts    # Scripture resolution & topic hydration
│   │   └── searchIndex.ts   # Fuse.js offline index
│   ├── pages/               # Views (Home, Topics, Detail, Quran, Search, Bookmarks, Methodology, Settings)
│   ├── styles/              # Global CSS & typography rules
│   ├── types/               # TypeScript schemas
│   ├── App.tsx
│   └── main.tsx
├── scripts/
│   ├── verify-quran.mjs     # Referential integrity validator
│   └── verify-quran.ts
├── capacitor.config.ts      # Android app packaging configuration
├── package.json
└── vite.config.ts
```

---

## 🚀 Quick Start

### 1. Prerequisites
* **Node.js**: v18.0.0 or higher
* **npm**: v9.0.0 or higher

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/your-username/quran-and-science.git
cd quran-and-science

# Install dependencies
npm install
```

### 3. Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
```
Generates a production build in the `dist/` directory with PWA Service Worker caching and bundled assets.

---

## 🔍 Validation Suite

To ensure no Quranic text is misquoted, misspelled, or hallucinated, an automated validation script verifies 100% referential integrity:

```bash
npm run validate
```

The script checks:
* All 6,236 ayat exist in Tanzil Arabic, Sahih English, and Jalandhry Urdu datasets.
* Every `surah:ayah` reference in every topic exists in the verified database.
* Every Hadith has an authentic grade (`Sahih` or `Hasan`) and valid collection.
* Every scientific claim includes an offline citation, scientist name, and year.
* Schema conformity across all topics.

---

## 📖 How to Add a New Scientific Topic

Adding a new topic is as simple as adding **one JSON file** to `src/data/topics/`. **You never need to retype Quran verses; they are dynamically resolved by `surah` and `ayah` numbers.**

### Step 1: Create `src/data/topics/<slug>.json`
Create a new file (e.g. `src/data/topics/sub-atomic-particles.json`) using this template:

```json
{
  "id": "sub-atomic-particles",
  "slug": "sub-atomic-particles",
  "category": "physics",
  "title": {
    "en": "Sub-Atomic Particles & Quarks",
    "ur": "ایٹم سے چھوٹے ذرات (کوآرکس)",
    "ar": "الجسيمات دون الذرية ومثقال الذرة"
  },
  "summary": {
    "en": "The existence of particles smaller than the atom, contrary to classical Greek atomic theory.",
    "ur": "ایٹم سے بھی چھوٹے ذرات کا وجود جو کلاسیکی نظریے کے برعکس ہے۔"
  },
  "scienceExplanation": {
    "en": "Classical philosophy viewed the atom as indivisible. Modern quantum physics proved that atoms consist of smaller constituents: protons, neutrons, electrons, and fundamental quarks.",
    "ur": "قدیم فلسفے کے مطابق ایٹم ناقابل تقسیم تھا۔ جدید طبیعیات نے ثابت کیا کہ ایٹم خود چھوٹے ذرات (پروٹان، نیوٹران، کوارکس) پر مشتمل ہے۔"
  },
  "discovery": [
    {
      "scientist": "J.J. Thomson & Ernest Rutherford",
      "year": 1897,
      "institution": "Cavendish Laboratory (Cambridge)",
      "description": {
        "en": "Discovered the electron and the atomic nucleus, demonstrating subatomic particle existence.",
        "ur": "الیکٹران اور ایٹمی مرکزہ دریافت کر کے ثابت کیا کہ ایٹم کے اندر بھی اجزاء موجود ہیں۔"
      },
      "sourceTitle": "Philosophical Magazine",
      "sourceUrl": "https://doi.org/10.1080/14786449708621070"
    }
  ],
  "ayat": [
    {
      "surah": 10,
      "ayah": 61,
      "relevance": {
        "en": "Mentions that not even an atom's weight (mithqala zarratin) or anything 'smaller than that' (asghara min dhalika) escapes God's knowledge.",
        "ur": "واضح طور پر فرمایا کہ ذرے کے وزن اور 'اس سے بھی چھوٹی چیز' کا علم اللہ کو ہے۔"
      },
      "tafsirNote": {
        "en": "Classical scholars noted this explicitly confirms subdivisions smaller than the smallest known entity.",
        "ur": "مفسرین نے نوٹ کیا کہ یہ کلام واضح کرتا ہے کہ ذرے سے چھوٹا وجود بھی موجود ہے۔"
      }
    }
  ],
  "hadith": [
    {
      "collection": "Sahih al-Bukhari",
      "bookNumber": 59,
      "hadithNumber": 3191,
      "grade": "Sahih",
      "relevance": {
        "en": "Reflects the precision and perfection of divine creation at all scales.",
        "ur": "ہر چھوٹی بڑی تخلیق کے کامل توازن پر دلالت۔"
      }
    }
  ],
  "scholarlyNote": {
    "en": "In classical Arabic, 'zarrah' was often visualized as a speck of dust or tiny ant. The Quranic phrase 'smaller than that' provides a profound linguistic foundation for subatomic reality.",
    "ur": "لفظ 'ذرہ' قدیم عربی میں غبار کے ننھے ذرے کو کہا جاتا تھا، اور 'اس سے چھوٹی چیز' کا ذکر ایٹمی ذرات کے ساتھ کامل مطابقت رکھتا ہے۔"
  },
  "interpretationStrength": "explicit",
  "tags": ["physics", "atomic-theory", "quarks", "subatomic"],
  "relatedTopicIds": ["iron-sent-down", "expanding-universe"]
}
```

### Step 2: Register in `src/data/topics/index.json`
Add the slug to the array:
```json
[
  ...
  "sub-atomic-particles"
]
```

### Step 3: Run Validation
```bash
npm run validate
```
If your references are valid, the test passes with 100% green checks!

---

## 📡 Testing 100% Offline Functionality

1. Build the production app:
   ```bash
   npm run build
   ```
2. Preview the built application:
   ```bash
   npm run preview
   ```
3. Open `http://localhost:3000` in Google Chrome or Microsoft Edge.
4. Open **Chrome DevTools** (`F12` or `Ctrl+Shift+I`).
5. Go to the **Network** tab, click the **Throttling** dropdown, and select **Offline**.
6. Refresh the page or click around:
   * Browse all 10 topics.
   * View Ayah and Hadith cards.
   * Search in English, Urdu, and Arabic.
   * Open the Quran Browser and read any Surah.
7. Notice that **everything continues to function at 100% speed with zero network calls**, and the green **Online** badge gracefully transitions to the amber **Offline Active** indicator.

---

## 📱 Mobile App Packaging (Android / iOS via Capacitor)

This app is configured with Capacitor (`capacitor.config.ts`):

```bash
# 1. Install Capacitor CLI & Android platform
npm install @capacitor/core @capacitor/cli @capacitor/android

# 2. Build the web dist folder
npm run build

# 3. Add Android platform
npx cap add android

# 4. Open in Android Studio to build APK
npx cap open android
```

---

## 🌐 Static Deployment

Because the application uses `HashRouter` and zero server-side APIs, the contents of the `dist/` directory can be deployed to any static host:

* **GitHub Pages**: Upload `dist/` to your `gh-pages` branch.
* **Netlify / Vercel**: Set Build Command to `npm run build` and Publish Directory to `dist`.
* **USB Drive / Local File**: Open `dist/index.html` directly in any web browser.

---

## ⚖️ License & Content Rights

* **Quranic Text**: Tanzil Project ([Tanzil.net](https://tanzil.net)) under Creative Commons Attribution License.
* **Hadith Datasets**: Authentic public domain Islamic scripture collections.
* **Software**: MIT License.
