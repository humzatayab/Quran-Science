# Content TODO & Verification Tracker

Items marked `TODO_VERIFY` or `sourceNeeded: true` must be resolved and reviewed by a qualified scholar before switching a guide or topic from `status: "draft"` to `status: "published"` / `reviewStatus: "scholar-reviewed"`.

---

## Sunnat Guide (Batch 1: `wudu`, `salah`, `salat-al-janazah`, `nikah`)
All 4 guides are created as `status: "draft"` and `reviewStatus: "ai-drafted"` (hidden in production builds, visible in dev builds):

1. **`wudu` (`src/data/guides/wudu.json`)**:
   - Steps 2–7 (`sourceNeeded: true`): Awaiting verified Bukhari/Muslim Wudu narration in `hadith-data.json` (currently backed by Quran `5:6` and `src/data/duas.json` `dua-wudu-start` & `dua-after-wudu`).
   - `TODO_VERIFY`: Scholar review of Hanafi/Maliki/Shafi'i/Hanbali *tartib* (order), *masah* of ears/neck, and *muwalat* citations.
2. **`salah` (`src/data/guides/salah.json`)**:
   - Steps 1, 2, 3, 5, 6, 7, 8, 9, 10, 11 (`sourceNeeded: true`): Awaiting verified `hadith-data.json` entries for Takbirat al-Ihram, Sana, Ruku/Sajdah adhkar, Tashahhud, Durood-e-Ibrahim, and Salam (Step 4 Al-Fatiha & Surah uses verified Tanzil Quran `1:1-7` & `112:1-4`; Step 10 Du'a before Salam reuses `dua-tashahhud-abu-bakr` from `duas.json`).
   - `TODO_VERIFY`: Scholar review of all 8 school-difference dropdowns (Raf' al-Yadayn, hand placement, Ameen aloud/silent, recitation behind Imam, Sana, Qunoot, sitting postures, Tashahhud finger gesture).
3. **`salat-al-janazah` (`src/data/guides/salat-al-janazah.json`)**:
   - Steps 1–7 (`sourceNeeded: true`): Awaiting verified Bukhari/Muslim Janazah hadiths and *Allahummaghfir lahu* narration in `hadith-data.json` (Quran `3:185`, `59:10`, `2:156` hydrated).
   - `TODO_VERIFY`: Scholar review of 4-Takbir structure and school differences (reciting Al-Fatiha vs. Thana after 1st Takbir, 1 vs. 2 Salams).
4. **`nikah` (`src/data/guides/nikah.json`)**:
   - Steps 2, 3, 5, 6 (`sourceNeeded: true`): Awaiting verified Wali, consent, witnesses, Khutbah al-Hajah, and Walimah hadiths in `hadith-data.json` (Quran `4:4`, `4:19`, `4:21`, `30:21`, `24:32` hydrated).
   - `TODO_VERIFY`: Scholar review of Wali, witnesses, and *Ijab-o-Qubool* wording across schools.
