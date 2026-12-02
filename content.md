# Aafaq (آفاق) — Content Standards & Editorial Manifesto

This document outlines the theological, editorial, and scientific standards governing all content in **Aafaq (آفاق)**, alongside complete data schemas and catalog records.

---

## 1. Core Editorial Principles

### 1.1 Inviolability of Scripture
* **No Memorized Typing**: No verse of the Quran or text of a Hadith may ever be typed from human memory or hardcoded into component source files.
* **Database Hydration**: All Quranic texts are loaded exclusively from the verified Tanzil.net Uthmani database (`6,236` verses), coupled with verified translations:
  - **Arabic**: Tanzil Uthmani Text (`quran-arabic.json`)
  - **English**: Sahih International (`quran-en.json`)
  - **Urdu**: Maulana Fateh Muhammad Jalandhry (`quran-ur.json`)
* **Authentic Hadith Only**: Only Hadiths graded **Sahih** or **Hasan** by classical muhaddithin are admitted. Every Hadith must state its collection, volume/book (if applicable), hadith number, and grade.

### 1.2 Epistemic Honesty & Phrasing Rules
* **No "Concordism" or "Proof" Claims**: We strictly forbid sensationalist wording such as *"The Quran proved the Big Bang 1,400 years ago"*.
* **Permitted Terminology**:
  - *"Ayat related to cosmic expansion..."*
  - *"Quranic descriptions correlating with embryogenesis stages..."*
  - *"Thematic and linguistic resonance with empirical observation..."*
* **Dynamic Science vs. Eternal Revelation**: Science is an evolving, provisional empirical endeavor based on observation and revision; the Quran is divine, eternal guidance. Scientific theories may change, and the Quran must never be forced into transient scientific models.

### 1.3 Ikhtilafi Masail & Tahqeeq Editorial Adab
* **Respectful Multi-School Representation**: Every juristic issue (`src/data/ikhtilafTopics.ts`) presents both sides' arguments fairly without sectarian mockery or bias, honoring all four classical Sunni schools (*Hanafi, Shafi'i, Maliki, Hanbali*) and Ahl-e-Hadith scholarship.
* **5-Step Structure**: (1) Definition & Who Practices It, (2) Arguments From Both Sides, (3) Verified Scholar Clips, (4) Quran & Sahih Hadith Evidence, (5) Balanced Conclusion & Classical/Modern Scholar Quotes.

---

## 2. Scientific Classification Standards

Every topic in Aafaq is classified across two independent epistemic axes:

### 2.1 Science Status (`scienceStatus`)
1. **`established`**: Universally verified empirical laws and observed natural mechanisms (e.g. the water cycle, gravitational orbits, isostatic mountain roots, honeybee navigation).
2. **`accepted-theory`**: The prevailing, heavily supported consensus model in modern science that remains open to mathematical refinement (e.g. Big Bang cosmological expansion, cosmic singularity).
3. **`active-research`**: Front-line inquiries and hypotheses undergoing active observation (e.g. cosmic inflation, multiverse debates, quantum vacuum fluctuations).

### 2.2 Interpretation Strength (`interpretationStrength`)
1. **`explicit`**: Direct lexical and linguistic correspondence between the Arabic text and the physical phenomenon (e.g. *Sulalah min teen*, *Rataqan fa-fataqnahuma*).
2. **`indicative`**: Metaphorical, allegorical, or contextual allusion that invites deep reflection (*tadabbur*) rather than literal prescription.
3. **`debated`**: Verses where classical and modern scholars hold differing interpretations (*ikhtilaf*), fully transparently documented.

---

## 3. Data Schemas

### 3.1 Topic Schema (`src/types/index.ts`)
```typescript
export interface Topic {
  id: string;                                // e.g. "expanding-universe"
  slug: string;
  category: CategoryId;                      // "physics" | "astronomy" | "biology" | ...
  title: { en: string; ur: string; ar: string };
  summary: { en: string; ur: string };
  scienceExplanation: { en: string; ur: string };
  discovery: DiscoveryItem[];                 // Peer citations
  ayat: TopicAyahRef[];                      // Scripture references (hydrated at runtime)
  hadith: TopicHadithRef[];                  // Sahih/Hasan traditions
  scholarlyNote?: { en: string; ur: string };
  interpretationStrength: "explicit" | "indicative" | "debated";
  scienceStatus: "established" | "accepted-theory" | "active-research";
  objections: ObjectionItem[];               // Counter-arguments & answers
  tafsirSnippets?: TafsirSnippet[];          // Classical exegesis citations
  reviewedBy?: ReviewerInfo;                 // Optional credentials
  quiz: QuizQuestion[];                      // 3-5 Educational questions
  learningPathIds?: string[];                // Associated learning paths
  tags: string[];
  relatedTopicIds: string[];
}
```

* **48 Total Topics across 15 Categories**: Spanning Science & Cosmos (28 topics) plus Real Life & Akhlaq (5), Marriage & Family (5), Hadith Studies (5), and Study & Ilm (5), each with Urdu/Roman Urdu audio narration (`public/audio/`), artwork (`public/images/topics/`), and 3+ quiz questions.
* **11 Curated & Guided Learning Paths (`src/data/paths/`)**: Including the 58-step **Complete Aafaq Master Curriculum** (8 sequential phases covering Quran Foundations, Masnoon Duas, Real Life, Marriage, Study/Ilm, Hadith, all 12 Ikhtilaf studies, and Empirical Science), plus dedicated tracks for Life & Marriage, Salah & Ikhtilaf, Hadith & Duas, and 7 Science domains.

### 3.2 Categorical Annotation Schema
```typescript
export interface Annotation {
  id: string;
  type: AnnotationType; // 'prophet' | 'event' | 'dua' | 'sajdah' | 'law' | 'virtue' | ...
  surah: number;        // 1 - 114
  ayahStart: number;
  ayahEnd: number;
  title: LocalizedString;
  summary?: LocalizedString;
  sourceTitle: string;  // e.g. "Tafsir Ibn Kathir", "Sahih Muslim 810"
  sourceNote?: string;
  verified: boolean;
  hadithRef?: {
    collection: string;
    number: number | string;
    grade: string;
  };
}
```

### 3.3 Authentic Islamic Dua Schema
```typescript
export interface Dua {
  id: string;                                // e.g. "safar-sawari-dua"
  slug: string;
  title: {
    en: string;
    ur: string;
    romanUr: string;                         // Roman Urdu transliterated title
  };
  arabic: string;                            // Fully vocalized Uthmani Arabic
  translation: {
    en: string;
    ur: string;
    romanUr?: string;                        // Roman Urdu translation
  };
  transliteration?: string;
  category: DuaCategory;                     // "daily" | "travel" | "forgiveness" | "protection" | ...
  source: {
    collection: string;                      // e.g. "Sahih al-Bukhari", "Quran 43:13-14"
    reference: string;                       // e.g. "Book 75, Hadith 381"
    grade?: string;                          // "Sahih" | "Hasan"
    type: "Hadith Masnoon" | "Quranic Dua";
  };
  contextHadith?: {                          // Hadith background & narrative
    en: string;
    ur: string;
    romanUr: string;
  };
  hikmat: {                                  // Spiritual rationale & hikmat
    en: string;
    ur: string;
    romanUr: string;
  };
  benefits: Array<{ en: string; ur: string; romanUr: string }>;
  tags: string[];
  relatedAyahRef?: {                         // Direct trigger to Quran Explorer
    surah: number;
    ayah: number;
  };
}
```

### 3.4 Bookmark & Folder Schema
```typescript
export interface BookmarkedAyah {
  id: string;                                // e.g. "51:47"
  surah: number;
  ayah: number;
  surahName: string;
  arabic: string;
  translationEn: string;
  translationUr: string;
  topicSlug?: string;
  topicTitle?: string;
  folder?: string;                           // Defaults to 'General'
  savedAt: number;
}

export interface BookmarkedDua {
  id: string;
  slug: string;
  titleEn: string;
  titleUr: string;
  titleRomanUr: string;
  arabic: string;
  translationEn: string;
  translationUr: string;
  translationRomanUr: string;
  category: string;
  reference: string;
  savedAt: number;
}
```

### 3.5 Last Read Position Schema
```typescript
export interface LastReadPosition {
  surah: number;
  ayah: number;
  surahNameEnglish: string;
  surahNameArabic: string;
  surahNameTransliterated: string;
  arabicSnippet?: string;
  timestamp: number;
}
```

---

## 4. The 10 Seed Scientific Topics

| # | Topic ID | Title (EN / UR) | Category | Status / Strength | Core Ayah | Cited Discovery |
|---|---|---|---|---|---|---|
| 1 | `expanding-universe` | Cosmic Metric Expansion / کائنات کا پھیلاؤ | Astronomy | Accepted Theory / Explicit | Surah 51:47 | Edwin Hubble (1929), Mount Wilson Observatory |
| 2 | `big-bang-smoke-separation` | Primordial Singularity & Gas / ابتدائی دھواں اور زمین و آسمان کی جدائی | Cosmology | Accepted Theory / Explicit | Surah 21:30, 41:11 | Georges Lemaître (1931), Cosmic Microwave Background |
| 3 | `gravity-sky-without-pillars` | Invisible Gravitational Pillars / بغیر ستونوں کے بلند آسمان اور کششِ ثقل | Physics | Established / Explicit | Surah 13:2, 31:10 | Sir Isaac Newton (1687), Albert Einstein (1915) |
| 4 | `water-cycle` | The Hydrological Water Cycle / بارش اور پانی کا ہائیڈرولوجیکل چکر | Earth Science | Established / Explicit | Surah 39:21, 30:48 | Bernard Palissy (1580), French Hydrological Treatise |
| 5 | `mountains-as-stabilizers` | Mountains as Isostatic Pegs / پہاڑ بطورِ میخیں اور زمین کا توازن | Earth Science | Established / Indicative | Surah 78:6-7, 21:31 | George B. Airy (1855), Deep Isostatic Roots |
| 6 | `embryo-development-stages` | Prenatal Embryogenesis Stages / انسانی رحمِ مادر میں تخلیق کے مراحل | Biology | Established / Explicit | Surah 23:12-14 | Dr. Keith L. Moore (1982), The Developing Human |
| 7 | `iron-sent-down` | Extraterrestrial Origin of Iron / لوہے کا خلاء سے زمین پر اتارا جانا | Physics | Established / Explicit | Surah 57:25 | Core-Collapse Supernovae Stellar Nucleosynthesis |
| 8 | `barrier-between-seas` | Halocline & Pycnocline Sea Barriers / دو مختلف سمندروں کے درمیان رکاوٹ | Oceanography | Established / Explicit | Surah 55:19-20, 25:53 | Mediterranean-Atlantic Hydrographic Survey |
| 9 | `orbits-sun-moon` | Celestial Orbits & Axial Rotation / سورج اور چاند کا مدار میں گردش کرنا | Astronomy | Established / Explicit | Surah 21:33, 36:38-40 | Johannes Kepler (1609), Laws of Planetary Motion |
| 10 | `honey-bee-and-healing` | Honeybee Navigation & Antimicrobial Honey / شہد کی مکھی اور شفاء | Biology | Established / Explicit | Surah 16:68-69 | Karl von Frisch (1973 Nobel Prize), Waggle Dance |

---

## 5. Curated Learning Paths

| Path ID | Title (EN / UR) | Topics Included | Educational Goal |
|---|---|---|---|
| `cosmos` | Cosmos & Astrophysics / کائنات اور فلکی طبیعیات | `expanding-universe`, `big-bang-smoke-separation`, `gravity-sky-without-pillars`, `orbits-sun-moon` | Trace the origin of space-time, cosmological metric expansion, and orbital dynamics. |
| `human-body` | Human Body & Biology / انسانی جسم اور حیاتیات | `embryo-development-stages`, `honey-bee-and-healing` | Investigate human prenatal morphological development and biological coordination. |
| `earth-oceans`| Earth & Oceans / زمین اور سمندر | `water-cycle`, `mountains-as-stabilizers`, `barrier-between-seas`, `iron-sent-down` | Study planetary crust stability, atmospheric hydrology, and oceanographic boundaries. |
| `nature-creation` | Nature & Creation / فطرت اور تخلیق | `honey-bee-and-healing`, `water-cycle`, `orbits-sun-moon`, `gravity-sky-without-pillars` | Reflect on the ecological balance and precision governing organic existence. |

---

## 6. The 180 Thematic Annotations Catalog

The application indexes 180 verified thematic annotations across 11 categories in `src/data/annotations/`:

1. **`makki-madani` (114 entries)**: Every chapter categorized by historic revelation period (Tanzil metadata).
2. **`sajdah` (15 entries)**: The 15 verified consensus places of Sajdah at-Tilawah in the Quran (7:206, 13:15, 16:50, 17:109, 19:58, 22:18, 22:77, 25:60, 27:26, 32:15, 38:24, 41:38, 53:62, 84:21, 96:19).
3. **`prophet` (9 major entries)**: Detailed narratives and missions of Adam, Nuh, Ibrahim, Yusuf, Musa, Isa, Muhammad ﷺ, Dawud & Sulayman, and Yunus.
4. **`event` (7 entries)**: Decisive Seerah milestones: Battle of Badr (8:1-19), Battle of Uhud (3:121-128), Battle of the Trench / Khandaq (33:9-27), Treaty of Hudaybiyah (48:1-18), Expedition of Tabuk (9:38-42), Al-Isra wal-Mi'raj (17:1), and Year of the Elephant (105:1-5).
5. **`dua` (9 entries)**: Foundational Quranic prayers (Good in dunya and akhirah 2:201, steadfastness 2:250, Al-Baqarah conclusion 2:286, guidance of heart 3:8, parents 17:24, increase in knowledge 20:114, Yunus in whale distress 21:87, righteous family 25:74, Musa's ease 20:25-28).
6. **`law` (6 entries)**: Legal jurisprudence: Fasting rules (2:183-187), Riba prohibition (2:275-279), Debt documentation Ayat ad-Dayn (2:282), Inheritance (4:11-12), Dietary laws (5:3-4), Zakat recipients (9:60).
7. **`virtue` (5 entries)**: Authenticated Hadith virtues: Ayat-ul-Kursi (Sahih Muslim 810), Al-Baqarah conclusion (Sahih al-Bukhari 5009), Al-Kahf protection from Dajjal (Sahih Muslim 809), Al-Mulk intercession (Jami at-Tirmidhi 2891), Al-Ikhlas one-third of Quran (Sahih al-Bukhari 5013).
8. **`story` (5 entries)**: Timeless narratives: Ashab al-Kahf (18:9-26), Musa & Al-Khidr (18:60-82), Dhul-Qarnayn (18:83-98), Qarun's downfall (28:76-82), Luqman's wisdom (31:12-19).
9. **`parable` (4 entries)**: Amthal al-Quran: Spider's fragile house (29:41), Two gardens (18:32-44), Helplessness to create a fly (22:73), Divine light Ayat an-Nur (24:35).
10. **`akhirat` (3 entries)**: Eschatological descriptions: Al-Waqiah (56:1-56), At-Takwir (81:1-14), Sublime gardens of Ar-Rahman (55:46-78).
11. **`nature-sign` (3 entries)**: Cosmic contemplation: Alternation of day & night (3:190-191), Winds as heralds of rain (30:46-48), Diversity of human languages & colors (30:22).

---

## 7. Content Verification Protocol (`verify-quran.mjs`)

Before any release, `npm run validate` executes 3,000+ automated assertions:
- Verifies every ayah exists across Arabic, English, and Urdu datasets.
- Ensures all Hadith records cite collection, number, and Sahih/Hasan grade.
- Verifies all annotation start and end ranges are within each chapter's `totalAyat`.
- Ensures zero `TODO` or unverified placeholder text in user-facing content.
