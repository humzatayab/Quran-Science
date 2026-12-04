# Aafaq (آفاق) — Topic Content Style Guide

This guide defines the editorial, theological, and structural standards for all 8 topic types in Aafaq.

---

## 1. Non-Negotiable Content Rules (R1–R11)

- **R1 (Verified Scripture Only)**: Quranic text is hydrated exclusively by `{surah, ayah}` from Tanzil.net. Hadith must come from verified collections by `{collection, hadithNumber}`, **Sahih or Hasan only**, with `grade` (and `gradedBy` for collections outside *Sahih al-Bukhari* and *Sahih Muslim*). Never type scripture from memory.
- **R2 (Honest Wording)**: For rulings, akhlaq, and guidance topics, Quran and Hadith are primary evidence (*daleel*): say *"What the Quran says"* and *"What Hadith says"*. For science correlations, say *"Ayat related to this topic"*. Never claim science proves the Quran or the Quran proves a scientific theory. Avoid sensational words like `proves`, `proved`, `proven`, `verified investigation`, or `neurological hijack`.
- **R3 (Scholars)**: Attribute views only to named scholars and named classical works (*Tafsir at-Tabari*, *Ibn Kathir*, *al-Qurtubi*, *Sharh Sahih Muslim* by an-Nawawi, *Fath al-Bari* by Ibn Hajar, *al-Mughni*, *Tafheem-ul-Quran*, *Ma'ariful Quran*). Never invent quotes, page numbers, or *ijma* claims. If unsure, mark `TODO_VERIFY`.
- **R4 (Research Citations)**: Cite medicine, psychology, sociology, or education studies only with real `(authors/institution, title, journal/publisher, year)`. Never invent a study; omit if no solid research exists.
- **R5 (No Fatwa)**: Family and fiqh topics describe the texts and recorded scholarly positions only, ending with: *"Educational only. This is not a fatwa. For your situation, ask a qualified scholar."*
- **R6 (Disclaimers & Safety)**: Health topics keep `medicalDisclaimer: true`. Akhlaq and family topics touching mental health, abuse, divorce, or conflict include a gentle sentence recommending a qualified counsellor, and that safety comes first where danger is possible.
- **R7 (Tafsir)**: Never author tafsir text yourself; use only verified `tafsirSnippets` with a real `sourceTitle`.
- **R8 (Badges)**: `scienceStatus` (`Established Fact` / `Accepted Theory` / `Active Research`) is used **only** on `science-signs` topics. `interpretationStrength: "explicit"` is used only when the text directly states the matter and a source is cited; otherwise use `"indicative"` or `"debated"`.
- **R9 (Urdu)**: Keep Urdu natural, correct, and simple; mark uncertain Urdu/Arabic with `TODO_VERIFY`.
- **R10 (Drafting)**: Any topic with `TODO_VERIFY` in a hadith, scholar attribution, or citation must have `draft: true` and be listed in `CONTENT_TODO.md`.
- **R11 (Stability)**: Never rename `id` or `slug`; never delete a topic silently.

---

## 2. The 8 Topic Types & Section Headings

| Type | `scienceStatus` | `scienceExplanation` Heading (`en` / `ur`) | `discovery` Heading | `scholarlyNote` Heading | `objections` Heading |
|---|---|---|---|---|---|
| `science-signs` | Yes | Scientific Background & Empirical Mechanism / سائنسی پس منظر اور طریقہ کار | Empirical Discoveries & Scientific Milestones | Scholarly Exegesis & Critical Academic Note | Critical Inquiries, Objections & Scholarly Responses |
| `health-sunnah` | No | What Research Says & Practical Guidance / تحقیق کیا کہتی ہے اور عملی رہنمائی | Cited Studies & Public Health Milestones | Scholarly & Medical Perspective | Common Questions & Misconceptions |
| `history-archaeology` | No | Historical Context & Archaeological Record / تاریخی پس منظر اور آثارِ قدیمہ | Historical Sources & Excavations | Historians & Classical Exegetes | Common Questions & Historical Clarifications |
| `math-time` | No | How It Works (Worked Examples) / یہ نظام کیسے کام کرتا ہے | Mathematical & Astronomical References | Classical Scholarly Context (Not a Fatwa) | Common Questions & Calculation Clarifications |
| `family-fiqh` | No | What the Texts Say & Practical Adab / نصوصِ شرعیہ اور عملی آداب | *(Omit if empty)* | Recorded Scholarly Positions (By School) | Common Misconceptions |
| `akhlaq-real-life` | No | The Prophetic Example & Practical Steps / اسوۂ نبوی ﷺ اور عملی اقدامات | Supporting Research *(only if truly cited)* | Scholarly Guidance & Spiritual Wisdom | Common Questions & When It Is Hard |
| `hadith-studies` | No | What This Hadith & Science of Hadith Is / حدیث اور علومِ حدیث کا تعارف | How Grading Works & Worked Examples | Muhaddithin Commentary | Common Misunderstandings |
| `ilm-learning` | No | Quran, Hadith & Method of Learning / قرآن، حدیث اور حصولِ علم کا منہج | Scholars on the Method of Learning | Scholarly Guidance on Adab & Study | Common Questions & Practical Study Plan |

---

## 3. Good vs. Bad Wording Examples

- **Bad**: *"Modern neuroscience proves Surah Al-Alaq's warning about the frontal lobe."*
- **Good**: *"Neuroscience studies the prefrontal cortex's role in decision-making and inhibition; Surah Al-Alaq (96:15-16) refers to the 'nasiyah' (forelock) in a moral and linguistic context."*
- **Bad**: *"Psychology proves Sabr lowers cortisol by 40%."* (uncited)
- **Good**: *"In the Quran and Sunnah, Sabr means steadfastness under trial. Practical steps: 1) Pause before reacting [Hadith: Bukhari 6114]..."*
- **Bad**: *"Islam says you must..."* (fatwa tone in family topic)
- **Good**: *"Classical jurists recorded two main positions on this condition... Educational only. This is not a fatwa. For your situation, ask a qualified scholar."*
