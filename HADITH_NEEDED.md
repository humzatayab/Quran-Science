# Hadith Needed for Sunnat Guide

The verified local dataset (`src/data/hadith/hadith-data.json`) currently contains 10 hadiths (creation, embryology, honey, sun's orbit, plague, siwak). The following authentic hadiths are needed so `sourceNeeded: true` steps in the first batch of Sunnat Guides can be hydrated with verified Arabic text, English/Urdu translations, and word-range recitation excerpts.

---

## G1: Wudu (Ablution)
| Step / Purpose | Preferred Collection(s) | What the Step Needs |
|---|---|---|
| Complete Prophetic Wudu sequence (washing hands 3x, rinsing mouth & nose, face 3x, arms 3x, wiping head once, feet 3x) | Sahih al-Bukhari (Humran's narration from 'Uthman), Sahih Muslim | Full Arabic text + EN/UR translations so washing counts and sequence are sourced directly. |
| Wiping the ears (with remaining water / inside & outside) | Sunan Abi Dawud / Jami' at-Tirmidhi (with `gradedBy`) | Graded narration for wiping ears vs. whether it is part of wiping the head. |
| Opening Bismillah in Wudu (note: `dua-wudu-start` already exists in `src/data/duas.json`) | Sunan Abi Dawud / Jami' at-Tirmidhi (with `gradedBy`) | Verified hadith record in `hadith-data.json` if needed for the References dropdown alongside `duas.json`. |

---

## G2: Salah (Daily Prayer)
| Step / Purpose | Preferred Collection(s) | What the Step Needs |
|---|---|---|
| Intention & Facing Qiblah / Takbirat al-Ihram ("Allahu Akbar") | Sahih al-Bukhari & Sahih Muslim (Hadith of the one who prayed badly / *Musī' Salatah*) | Verified Arabic + EN/UR text + excerpt range for Takbirat al-Ihram. |
| Raising hands (Raf' al-Yadayn) & Hand placement (Qiyam) | Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawud (with `gradedBy`) | Narrations for school differences dropdown (before/after Ruku vs. Takbir only; chest vs. below navel). |
| Opening Supplication (Du'a al-Istiftah / Sana) | Sahih Muslim, Sunan Abi Dawud (with `gradedBy`) | Exact Arabic text + EN/UR translation for Sana (*Subhanaka Allahumma...* / *Allahumma ba'id bayni...*). |
| Ruku & Dhikr in Ruku (*Subhana Rabbiyal-'Azim*) + Rising (*Sami'Allahu liman hamidah / Rabbana wa lakal-hamd*) | Sahih Muslim, Sahih al-Bukhari | Verified Arabic text + word-range excerpts for Ruku and Qawmah adhkar. |
| Two Sajdahs & Dhikr in Sajdah (*Subhana Rabbiyal-A'la*) + Sitting between two Sajdahs (*Rabbighfir li*) | Sahih Muslim, Sunan Abi Dawud / Ibn Majah (with `gradedBy`) | Verified Arabic text + word-range excerpts for Sajdah and Jalsah adhkar. |
| Tashahhud (*At-Tahiyyatu lillahi...*) & Finger gesture | Sahih al-Bukhari & Sahih Muslim | Verified Arabic text + word-range excerpt for Tashahhud (Ibn Mas'ud / Ibn 'Abbas narrations). |
| Salawat upon the Prophet ﷺ (*Durood-e-Ibrahim*) | Sahih al-Bukhari & Sahih Muslim | Verified Arabic text + word-range excerpt for *Allahumma salli 'ala Muhammad...*. |
| Salam (*As-salamu 'alaykum wa rahmatullah*) | Sahih Muslim & Sunan Abi Dawud (with `gradedBy`) | Verified Arabic text + word-range excerpt for ending Salah. |

---

## G3: Salat al-Janazah (Funeral Prayer)
| Step / Purpose | Preferred Collection(s) | What the Step Needs |
|---|---|---|
| Collective obligation (Fard Kifayah) & Imam's standing position (head of man / middle of woman) | Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawud (with `gradedBy`) | Verified hadith texts for Janazah reward, communal duty, and Imam positioning. |
| 4 Takbirs, Recitation of Al-Fatiha (1st Takbir) & Salawat (2nd Takbir) | Sahih al-Bukhari, Sunan an-Nasa'i / ash-Shafi'i's narration (with `gradedBy`) | Verified narrations showing Ibn 'Abbas reciting Al-Fatiha aloud and Salawat after 2nd Takbir (plus Hanafi/Maliki silent/thana position). |
| Du'a for the deceased (3rd Takbir) & Final Takbir + Salam (4th Takbir) | Sahih Muslim (*Allahummaghfir lahu warhamhu...*) | Verified Arabic text + word-range excerpt for the Prophet's ﷺ Janazah du'a. |
| Haste in burial & Condolence (*Ta'ziyah*) | Sahih al-Bukhari & Sahih Muslim | Verified hadith texts on hastening the funeral procession and comforting the bereaved. |

---

## G4: Nikah (Marriage Contract)
| Step / Purpose | Preferred Collection(s) | What the Step Needs |
|---|---|---|
| Guardian (Wali) & Bride's consent | Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawud / Tirmidhi (with `gradedBy`) | Verified hadith texts on virgin/previously married woman's consent and Wali requirement (with Hanafi nuance in differences). |
| Witnesses & Public Announcement | Jami' at-Tirmidhi / Sahih Ibn Hibban (with `gradedBy`) | Verified graded hadith on witnesses / announcing nikah (*duff*). |
| Khutbah al-Hajah (Nikah Sermon) | Sunan Abi Dawud / Jami' at-Tirmidhi / Sunan an-Nasa'i (with `gradedBy`) | Verified Arabic text + grader before any sermon text can be shown (per Section 2.4). |
| Walimah (Wedding Banquet) | Sahih al-Bukhari & Sahih Muslim | Verified hadith text (*Awlim wa law bi-shah* — host a walimah even if with one sheep). |
