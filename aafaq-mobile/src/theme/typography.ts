import { TextStyle } from 'react-native';

export type UrduFontKey = 'clean' | 'noto-nastaliq' | 'jameel';

export const FONTS = {
  // Arabic Quran
  quranArabic: 'UthmanicHafs',
  quranIndoPak: 'IndoPakQuran',
  arabicHafs: 'UthmanicHafs',
  arabicSerif: 'AmiriRegular',
  arabicSerifBold: 'AmiriBold',
  arabicBold: 'AmiriBold',

  // Urdu Fonts
  urduClean: 'NotoSansArabic',
  urduNastaliq: 'NotoNastaliqUrdu',
  urduKasheeda: 'JameelNooriNastaleeq',
  nastaliq: 'NotoNastaliqUrdu',

  // Latin / UI
  sans: 'InterRegular',
  sansRegular: 'InterRegular',
  sansMedium: 'InterSemiBold',
  sansSemibold: 'InterSemiBold',
  sansBold: 'InterSemiBold',
};

export interface TypographySpecs {
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  paddingVertical?: number;
}

export function getUrduFontFamily(key: UrduFontKey): string {
  switch (key) {
    case 'noto-nastaliq':
      return FONTS.urduNastaliq;
    case 'jameel':
      return FONTS.urduKasheeda;
    case 'clean':
    default:
      return FONTS.urduClean;
  }
}

/**
 * Returns strictly unclipped, generous line-height styles for Urdu Nastaliq and Arabic script.
 * Verified against Android Text rendering rules.
 */
export function getUrduTextStyle(
  fontKey: UrduFontKey,
  fontSize: number = 17,
  isHeadline = false
): TextStyle {
  const family = getUrduFontFamily(fontKey);

  // Line height factors from DESIGN.md:
  // Clean (Noto Sans): 2.5
  // Noto Nastaliq: 2.9
  // Jameel Kasheeda: 3.3+
  let factor = 2.5;
  let padVert = 4;

  if (fontKey === 'noto-nastaliq') {
    factor = 2.9;
    padVert = 6;
  } else if (fontKey === 'jameel') {
    factor = 3.35;
    padVert = 8;
  }

  return {
    fontFamily: family,
    fontSize,
    lineHeight: Math.round(fontSize * factor),
    paddingVertical: padVert,
    textAlign: 'right',
    writingDirection: 'rtl',
    includeFontPadding: false,
  };
}

/**
 * Returns strictly unclipped line-height styles for Quranic Arabic text with King Fahd Hafs font.
 */
export function getQuranicArabicStyle(fontSize: number = 28): TextStyle {
  return {
    fontFamily: FONTS.quranArabic,
    fontSize,
    lineHeight: Math.round(fontSize * 2.75),
    paddingVertical: 6,
    textAlign: 'center',
    writingDirection: 'rtl',
    includeFontPadding: false,
  };
}
