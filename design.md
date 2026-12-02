# Aafaq (آفاق) — Design System & Visual Guidelines

This document specifies the visual identity, typography rules, color tokens, layout specifications, and component designs for **Aafaq (آفاق)**.

---

## 1. Brand Identity & Design Principles

### Visual Media, Hero Banners & 3D Clay Shortcut Dock
* **Curved Full-Width Hero (`Home.tsx`)**: Edge-to-edge atmospheric hero (`home-hero-banner.png`) with slow Ken Burns motion, subtle dark gradient scrim, floating light motes, and an organic curved SVG divider.
* **3D Clay Circular Dock**: 9 frosted-glass circular medallions (`public/images/shortcuts/*.png`, `256px` optimized) mirroring all Explore Mega Menu hubs.
* **Reusable `PageHeroBanner`**: Consistent full-width banner header across Topics, Quran Browser, Learning Paths, Duas, Ikhtilaf, Roadmap, and Category pages.
* **Image Optimization Standard**: All web PNGs in `public/images/` (94 images, `12.72 MB` total) are quantized and resized via Sharp (`1280px` max banners, `880px` max cards) with `loading="lazy"` and `decoding="async"` for instant, lag-free rendering.
* **3-Column Card Grids & Aligned Audio Bars**: Topics, Ikhtilaf, Learning Paths, and Home Curated Tracks use a balanced 3-column desktop grid (`lg:grid-cols-3`) with `mt-auto` bottom-aligned inline audio players and card footers.
* **Focused Home Showcase**: Home page highlights 7 core domains + Complete Research Index (8 cards), 3 Featured Topics, Ayah/Dua of the Day, and 3 Featured Learning Paths.

### Brand Philosophy
Aafaq bridges divine scripture and empirical observation. The design balances classical Islamic dignity with modern, distraction-free digital design.

* **Primary Emblem**: Geometric star/horizon emblem set in Forest Emerald (`#1F5C4D`) with Warm Gold accents (`#B8964B`).
* **Visual Tenets**:
  1. **Clarity Over Clutter**: Generous margins, dedicated scripture reading boxes, and zero decorative noise that distracts from reading.
  2. **Scripture First**: Quranic Arabic is honored with generous sizing, King Fahd Complex Uthmanic typography, and traditional verse-end markers.
  3. **Zero Collision Typography**: Urdu text is given explicit vertical padding and high line heights (`2.7`–`3.3`) so ascenders and descenders never overlap.
  4. **At-A-Glance Categorization**: High-contrast, semantic badge colors allow immediate recognition of Prophets, Historical Events, Duas, Sajdahs, Legal Rulings, and Scientific correlations.

---

## 2. Color System & Theme Palettes

Aafaq implements three native theme modes with smooth CSS variable transitions:

```mermaid
graph LR
    A[Theme Controller] --> L[Light Theme: Crisp Paper]
    A --> D[Dark Theme: Deep Forest]
    A --> S[Sepia Theme: Warm Manuscript]
```

### Color Variables Reference

| Variable Name | Light Mode (Default) | Dark Mode (`.dark`) | Sepia Mode (`.sepia`) | Purpose |
|---|---|---|---|---|
| `--color-bg` | `#FAFAF8` (Soft Off-White) | `#121614` (Deep Night Emerald) | `#F6F1E7` (Parchment) | Global page background |
| `--color-surface` | `#FFFFFF` (Pure White) | `#1A211D` (Surface Card) | `#EDE5D4` (Warm Surface) | Cards and panels |
| `--color-surface-elevated`| `#F4F4F0` (Muted Box) | `#222B26` (Elevated Card) | `#E4DAC5` (Elevated Warm) | Ayah reading frames & inputs |
| `--color-border` | `#E6E5DF` (Soft Gray) | `#2A3630` (Muted Green Border) | `#DDD1BD` (Parchment Border) | Dividers & card outlines |
| `--color-text` | `#1A1A1A` (Near Black) | `#EAEAEA` (High-Contrast White) | `#3D3328` (Deep Espresso) | Primary headings & body text |
| `--color-text-muted` | `#65676B` (Muted Slate) | `#9BA39E` (Muted Mint Gray) | `#706050` (Warm Brown Muted) | Metadata, labels, references |
| `--color-brand-green` | `#1F5C4D` (Forest Emerald) | `#2B7A66` (Luminous Jade) | `#215A4B` (Deep Emerald) | Primary actions & identity |
| `--color-brand-gold` | `#B8964B` (Antique Gold) | `#C9A95C` (Radiant Gold) | `#A9833B` (Warm Bronze Gold) | Accents, studies & stars |

---

## 3. Thematic Badge Taxonomy & Colors

Badges allow users to instantly identify the nature of any chapter, verse, or annotation:

| Badge Type | Color Palette | Pill Token | Border Token | Semantic Meaning |
|---|---|---|---|---|
| **Science** | Antique Gold | `bg-amber-500/15 text-amber-800 dark:text-amber-300` | `border-amber-500/30` | Empirical scientific correlation |
| **Prophet** | Indigo | `bg-indigo-500/15 text-indigo-800 dark:text-indigo-300` | `border-indigo-500/30` | Prophet mention, mission, or history |
| **Event** | Vivid Orange | `bg-orange-500/15 text-orange-800 dark:text-orange-300` | `border-orange-500/30` | Key Seerah/historical milestone (e.g. Badr, Uhud) |
| **Dua** | Emerald | `bg-emerald-500/15 text-emerald-800 dark:text-emerald-300` | `border-emerald-500/30` | Prophetic or Quranic supplication |
| **Sajdah** | Purple | `bg-purple-500/15 text-purple-800 dark:text-purple-300` | `border-purple-500/30` | The 15 Sajdah at-Tilawah verses |
| **Law** | Teal | `bg-teal-500/15 text-teal-800 dark:text-teal-300` | `border-teal-500/30` | Legal injunctions, inheritance, fasting, contracts |
| **Virtue** | Rose | `bg-rose-500/15 text-rose-800 dark:text-rose-300` | `border-rose-500/30` | Verified authentic Hadith virtue (Fada'il) |
| **Story** | Blue | `bg-blue-500/15 text-blue-800 dark:text-blue-300` | `border-blue-500/30` | Quranic narratives (Ashab al-Kahf, Dhul-Qarnayn) |
| **Parable** | Cyan | `bg-cyan-500/15 text-cyan-800 dark:text-cyan-300` | `border-cyan-500/30` | Divine allegories (Spider web, Fly, Light) |
| **Hereafter** | Crimson Red | `bg-red-500/15 text-red-800 dark:text-red-300` | `border-red-500/30` | Resurrection, Day of Judgment, Paradise & Hell |
| **Nature Sign** | Pine Green | `bg-emerald-600/15 text-emerald-800 dark:text-emerald-300` | `border-emerald-600/30` | Cosmic signs in skies, rain, alternation of night & day |
| **Revelation** | Slate | `bg-slate-500/15 text-slate-800 dark:text-slate-300` | `border-slate-500/30` | Meccan / Medinan classification |

---

## 4. Typography System

All fonts are 100% locally bundled offline in `public/fonts/`.

### 4.1 Quranic Arabic Typography
* **Primary Font**: `UthmanicHafs` (Official King Fahd Glorious Quran Printing Complex font used by Quran.com).
* **Font Features**: OpenType ligatures activated via `font-feature-settings: "cv01" on, "cv02" on, "calt" on, "liga" on, "dlig" on`.
* **Rendering**: `-webkit-font-smoothing: antialiased`, `text-rendering: optimizeLegibility`.
* **Verse End Marker**: Rendered using canonical Quranic End of Ayah marker `\u06DD` (U+06DD `۝`) with Arabic numerals. In King Fahd Uthmanic Hafs, this automatically encloses the number inside the circled emblem:
  $$\text{ٱلرَّحْمَٰنِ ٱلرَّحِيمِ } \text{۝}٢$$
* **Line Height**: Strict minimum of `2.7` to prevent any tashkeel (fatha, damma, kasra, shadda) from clipping.

### 4.2 Urdu Typography
Urdu typography supports three selectable font families in Settings:
1. **Clean Screen Urdu** (`Noto Sans Arabic` — Default): Ultra-minimal, high-legibility, zero ascender/descender overlap, line-height `2.5`.
2. **Screen Nastaliq** (`Noto Nastaliq Urdu`): Balanced calligraphic style optimized for mobile screens, line-height `2.9`.
3. **Classic Kasheeda** (`Jameel Noori Nastaleeq`): Traditional calligraphy requiring generous line-height `3.3+` and vertical padding.

### 4.3 Latin UI Typography
* **Font Family**: `Inter`, `-apple-system`, `system-ui`, `sans-serif`.
* **Font Weights**: Regular (`400`), Medium (`500`), Semibold (`600`), Extrabold (`800`).

---

## 5. Component Design Specifications

### 5.1 Dedicated Ayah Reading Frame
Quranic text is always displayed inside a dedicated reading container:
```html
<div class="p-5 sm:p-8 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border shadow-xs">
  <div class="font-arabic text-center select-text font-normal leading-[2.6] sm:leading-[2.8]" dir="rtl">
    {formattedArabic}
  </div>
</div>
```
* **Contrast**: Uses high-contrast text against an elevated surface.
* **Separation**: Clear horizontal border separates Arabic scripture from human translations.
* **Translations**: English is styled in clean sans-serif with italic styling; Urdu is styled in emerald green with explicit right-to-left layout and generous line spacing.

### 5.2 Surah Explorer Card
* **Header**: Surah number badge on left, Transliterated and English names in center, Arabic name and Revelation type tag on right.
* **Badges Bar**: Displays up to 3 categorical badges (e.g. `Science (2)`, `Prophet (1)`, `Dua (1)`), followed by a `+N` badge if more categories exist.
* **Interactivity**: Clicking any badge opens the accessible [SurahBadgesPopover](file:///d:/Hamza/Developemnt/Project/Ayat%20&%20Ilm/src/components/SurahBadgesPopover.tsx) listing all grouped items and direct verse jump targets.

### 5.3 Quick Jump Input
* **Trigger**: Always accessible via keyboard shortcut `g`.
* **Feedback**: Instant inline validation. When a valid reference is recognized, it displays a green checkmark pill with the Surah name and verse count preview.
* **Execution**: Pressing `Enter` jumps directly to that verse with auto-scroll and highlight ring.

### 5.4 Ayah Bookmark Folder Modal (`AyahFolderModal.tsx`)
* **Trigger**: Clicking the Bookmark icon on any Ayah across Quran Browser, Science Topics, or Universal Search.
* **Layout**: Centered modal with backdrop blur (`backdrop-blur-sm bg-black/70`).
* **Content**:
  - Scripture reference & brief Arabic/English preview.
  - Radio list of folders with saved verse counts and folder icon (`📁`).
  - Inline `+ New Folder` expandable form with autofocus input and validation.
  - Actions: "Save to {Folder}" (Primary Emerald button) and "Remove" (Rose icon button if already saved).

### 5.5 Last Read Position Banner & Ayah Card Indicators
* **Ayah Action Button**: Dedicated Clock icon on every Ayah card header.
  - Active state: `bg-brand-green text-white font-semibold` with "Last Read" label.
  - Inactive state: Bordered icon button with "Last Seen" tooltip.
* **Resume Recitation Banner**:
  - Displayed at the top of Quran Explorer (`/quran`) when a position is recorded in `localStorage`.
  - Gradient styling: `bg-gradient-to-r from-brand-green/10 via-surfaceElevated to-surface`.
  - Details: Surah English & Arabic name, Ayah number, saved date.
  - Primary button: "Continue Reading →", triggering multi-frame smooth scroll and glowing green highlight ring (`ring-4 ring-brand-green bg-brand-green/10`).

### 5.6 Authentic Islamic Dua Card & Detail Layout
* **Grid Layout**: 3 cards per row on desktop (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5`), 2 on tablets, 1 on mobile.
* **Dua Card Elements**:
  - Category pill badge & authentic collection reference tag.
  - English title, Urdu title (Nastaliq), Roman Urdu pronunciation.
  - Dedicated vocalized Arabic box (`leading-[2.4] text-center`).
  - Roman Urdu translation preview.
* **Dua Detail Page**:
  - Large Uthmani Arabic recitation frame (`leading-[3.0]`).
  - Synchronized translations: Roman Urdu, Urdu (Nastaliq), English.
  - Hadith Context section with collection, book number, and authentic grade.
  - Spiritual Wisdom (*Hikmat*) card explaining why Allah and His Messenger ﷺ instructed this prayer.
  - Quranic Duas include a direct "Read in Quran Explorer" deep-link button.

### 5.7 Keyboard Shortcut Indicator (`<kbd>Ctrl+K</kbd>`)
* **Styling**: `px-2.5 py-1 text-[10px] font-mono font-medium rounded-lg border bg-black/5 dark:bg-white/10`.
* **Interactivity**: Highlighted on hover/focus in search inputs across Home and Navigation bars. Pressing `Ctrl+K` (or `Cmd+K`) anywhere globally navigates to `/#/search` and focuses the search input.

---

## 6. Social Share Card Canvas Design (`shareCard.ts`)

Share cards are rendered client-side on HTML5 Canvas:

```
+-------------------------------------------------------+
|  AAFAQ • آفاق                                          |
|  Topic: Primordial Universe (Big Bang)                |
|                                                       |
|  +-------------------------------------------------+  |
|  |     SURAH 21:30  •  THE PROPHETS                |  |
|  +-------------------------------------------------+  |
|                                                       |
|      أَوَلَمْ يَرَ ٱلَّذِينَ كَفَرُوٓا۟ أَنَّ ٱلسَّمَٰوَٰتِ     |
|      وَٱلْأَرْضَ كَانَتَا رَتْقًۭا فَفَتَقْنَٰهُمَا ۝         |
|                                                       |
|  ---------------------------------------------------  |
|                                                       |
|  SAHIH INTERNATIONAL TRANSLATION                      |
|  "Have those who disbelieved not considered that the  |
|  heavens and the earth were a joined entity..."       |
|                                                       |
|  Aafaq (آفاق)  •  📸 @aafaq.app  •  Verified Tanzil.net |
+-------------------------------------------------------+
```

### Optical Vertical Centering & Overflow Prevention
1. **Square Mode (1:1 / 1080x1080)**:
   - Outer card is strictly 1:1 (`980 x 980` centered inside `1080 x 1080`).
   - Two-pass measurement automatically reduces font size (`scale` tier down to `0.38`) for long verses (e.g. 2:60, 2:282) so text **never overflows the card border**.
   - Content is centered vertically with at least 50px of buffer room above the footer.
2. **Story / Reel Mode (9:16 / 1080x1920)**:
   - Inner card box dynamically adapts: `cardHeight = Math.min(1760, Math.max(1150, totalContentHeight + 170))`.
   - Both the card container and all its internal text are **centered on the 1920px screen**, providing balanced spacing at top and bottom so it looks like a professional Instagram Reel / Story post.
3. **Instagram Branding**:
   - Official vector camera glyph drawn next to `@aafaq.app` in Radiant Gold (`#C9A95C`).

---

## 7. Accessibility & Responsive Breakpoints

* **WCAG 2.1 AA Compliance**: All text combinations meet or exceed a minimum contrast ratio of `4.5:1` for normal text and `3:1` for large text.
* **Keyboard Navigation**: Full tab navigation with visible `focus-visible:ring-2 focus-visible:ring-brand-green` focus indicators.
* **RTL Bi-directional Support**: When switching to Urdu or Arabic, `dir="rtl"` is applied to the root document, swapping alignments and layout orientation automatically.
* **Breakpoints**:
  * `sm`: `640px` (Compact tablets & large phones)
  * `md`: `768px` (Tablets)
  * `lg`: `1024px` (Small laptops, desktop navigation appears)
  * `xl`: `1280px` (Full desktop view)
  * `2xl`: `1536px` (Widescreen displays)
