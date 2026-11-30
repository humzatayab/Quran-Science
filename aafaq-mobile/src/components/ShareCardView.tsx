import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { useSettings } from '../store/useSettings';
import { formatAyahWithEndMarker } from '../lib/arabicUtils';

export type CardAspectRatio = 'square' | 'story';
export type CardThemeMode = 'dark' | 'light' | 'sepia';
export type CardTranslationLang = 'en' | 'ur' | 'both';

export interface ShareCardViewProps {
  surah: number;
  ayah: number;
  arabic: string;
  translationEn?: string;
  translationUr?: string;
  surahNameEnglish: string;
  topicTitle?: string;
  aspectRatio: CardAspectRatio;
  theme: CardThemeMode;
  transLang: CardTranslationLang;
}

const PALETTES = {
  dark: {
    bg: '#0E1310',
    card: '#151D18',
    border: '#26342B',
    text: '#FFFFFF',
    textMuted: '#9EABA2',
    gold: '#C9A95C',
    green: '#2B7A66',
    subtleBorder: 'rgba(201, 169, 92, 0.3)',
  },
  light: {
    bg: '#F0EFE9',
    card: '#FFFFFF',
    border: '#E2E0D8',
    text: '#1A202C',
    textMuted: '#718096',
    gold: '#B8964B',
    green: '#1F5C4D',
    subtleBorder: 'rgba(184, 150, 75, 0.35)',
  },
  sepia: {
    bg: '#E8DFC8',
    card: '#F5EEDC',
    border: '#D8CCA8',
    text: '#3D3328',
    textMuted: '#706050',
    gold: '#A9833B',
    green: '#215A4B',
    subtleBorder: 'rgba(169, 131, 59, 0.35)',
  },
};

const cardLogoDark = require('../../assets/card-logo-dark.png');
const cardLogoLight = require('../../assets/card-logo-light.png');

export const ShareCardView = React.forwardRef<any, ShareCardViewProps>(
  (
    {
      surah,
      ayah,
      arabic,
      translationEn,
      translationUr,
      surahNameEnglish,
      topicTitle,
      aspectRatio,
      theme,
      transLang,
    },
    ref
  ) => {
    const { urduFont } = useSettings();
    const palette = PALETTES[theme] || PALETTES.dark;
    const isStory = aspectRatio === 'story';

    // Width fixed at 340dp for clean responsive scaling
    const cardWidth = 340;
    const cardHeight = isStory ? 604 : 340;

    const formattedArabic = React.useMemo(() => {
      return formatAyahWithEndMarker(arabic, ayah);
    }, [arabic, ayah]);

    // Dynamic font sizing for long verses to prevent overflow
    const arabicLen = arabic.length;
    const arabicFontSize = isStory
      ? arabicLen > 250
        ? 18
        : arabicLen > 150
        ? 21
        : 24
      : arabicLen > 250
      ? 15
      : arabicLen > 150
      ? 17
      : 20;

    const arabicLineHeight = Math.round(arabicFontSize * 2.3);

    return (
      <View
        ref={ref}
        collapsable={false}
        style={[
          styles.outerFrame,
          {
            width: cardWidth,
            height: cardHeight,
            backgroundColor: palette.bg,
            borderColor: palette.border,
          },
        ]}
      >
        <View
          style={[
            styles.innerCard,
            {
              backgroundColor: palette.card,
              borderColor: palette.subtleBorder,
            },
          ]}
        >
          {/* Header with Official Logo */}
          <View style={styles.header}>
            <Image
              source={theme === 'dark' ? cardLogoDark : cardLogoLight}
              style={styles.brandLogo}
              resizeMode="contain"
            />

            {topicTitle && (
              <Text style={[styles.topicPill, { color: palette.textMuted }]} numberOfLines={1}>
                Topic: {topicTitle}
              </Text>
            )}

            <View style={[styles.surahBadge, { backgroundColor: `${palette.green}20`, borderColor: palette.green }]}>
              <Text style={[styles.surahBadgeText, { color: palette.green }]}>
                SURAH {surah}:{ayah} • {surahNameEnglish.toUpperCase()}
              </Text>
            </View>
          </View>

          {/* Scripture Center */}
          <View style={styles.centerBody}>
            {/* Arabic Quran Text */}
            <Text
              style={[
                styles.arabicText,
                {
                  color: palette.text,
                  fontSize: arabicFontSize,
                  lineHeight: arabicLineHeight,
                },
              ]}
            >
              {formattedArabic}
            </Text>

            {/* Translation Text */}
            <View style={styles.translationContainer}>
              {(transLang === 'en' || transLang === 'both') && translationEn && (
                <Text
                  style={[
                    styles.translationEn,
                    { color: palette.textMuted, fontSize: isStory ? 12.5 : 11 },
                  ]}
                  numberOfLines={isStory ? 8 : 4}
                >
                  "{translationEn}"
                </Text>
              )}

              {(transLang === 'ur' || transLang === 'both') && translationUr && (
                <Text
                  style={[
                    styles.translationUr,
                    getUrduTextStyle(urduFont, isStory ? 13.5 : 12),
                    {
                      color: palette.textMuted,
                      marginTop: transLang === 'both' ? 4 : 0,
                    },
                  ]}
                  numberOfLines={isStory ? 8 : 4}
                >
                  "{translationUr}"
                </Text>
              )}
            </View>
          </View>

          {/* Footer */}
          <View style={[styles.footer, { borderTopColor: palette.border }]}>
            <Text style={[styles.footerText, { color: palette.textMuted }]}>
              Aafaq • @aafaq.app • Verified Tanzil.net Scripture
            </Text>
          </View>
        </View>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  outerFrame: {
    padding: 10,
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden',
  },
  innerCard: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 8,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
  },
  brandLogo: {
    width: 140,
    height: 28,
    marginBottom: 4,
  },
  topicPill: {
    fontSize: 10,
    fontFamily: FONTS.sans,
    marginBottom: 6,
    textAlign: 'center',
  },
  surahBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
  },
  surahBadgeText: {
    fontSize: 9.5,
    fontFamily: FONTS.sansSemibold,
    letterSpacing: 0.5,
  },
  centerBody: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  arabicText: {
    fontFamily: FONTS.quranArabic,
    textAlign: 'center',
    marginVertical: 4,
  },
  translationContainer: {
    marginTop: 8,
    alignItems: 'center',
  },
  translationEn: {
    fontFamily: FONTS.sans,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 16,
  },
  translationUr: {
    textAlign: 'center',
  },
  footer: {
    paddingTop: 6,
    borderTopWidth: 1,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 8.5,
    fontFamily: FONTS.sans,
    letterSpacing: 0.5,
  },
});
