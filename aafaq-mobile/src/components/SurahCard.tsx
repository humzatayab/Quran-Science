import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SurahMeta, AnnotationType } from '../types';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { BadgePill } from './BadgePill';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS } from '../theme/typography';
import { UserCheck } from 'lucide-react-native';

export interface SurahCardProps {
  surah: SurahMeta;
  badgeTypes?: AnnotationType[];
  totalBadges?: number;
  prophetNames?: string[];
  onPress: () => void;
  onOpenBadges: () => void;
}

export const SurahCard: React.FC<SurahCardProps> = ({
  surah,
  badgeTypes = [],
  totalBadges = 0,
  prophetNames = [],
  onPress,
  onOpenBadges,
}) => {
  const { theme, language } = useSettings();

  const activeTheme: ThemeColors =
    theme === 'sepia'
      ? SEPIA_THEME
      : theme === 'dark'
      ? DARK_THEME
      : LIGHT_THEME;

  const t = getStrings(language);
  const isRTL = isRTLLanguage(language);

  // Show up to 3 badge pills, with +N if more
  const visibleBadges = badgeTypes.slice(0, 3);
  const remainingCount = totalBadges - visibleBadges.length;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        styles.card,
        {
          backgroundColor: activeTheme.surface,
          borderColor: activeTheme.border,
        },
      ]}
      onPress={onPress}
    >
      {/* Top Row: Number, Titles & Arabic */}
      <View style={[styles.mainRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        {/* Number Badge */}
        <View
          style={[
            styles.numberBox,
            {
              backgroundColor: activeTheme.surfaceElevated,
              borderColor: activeTheme.border,
            },
          ]}
        >
          <Text style={[styles.numberText, { color: activeTheme.brandGreen }]}>{surah.number}</Text>
        </View>

        {/* Names & Metadata */}
        <View style={{ flex: 1, marginHorizontal: 12 }}>
          <View style={[styles.titleRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <Text
              style={[
                styles.transliteratedName,
                { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
              ]}
            >
              {surah.nameTransliterated}
            </Text>
            <View
              style={[
                styles.revelationBadge,
                { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
              ]}
            >
              <Text style={[styles.revelationText, { color: activeTheme.textMuted }]}>
                {surah.revelationType === 'Meccan' ? t.makki : t.madani}
              </Text>
            </View>
          </View>

          <Text
            style={[
              styles.englishMeaning,
              { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {surah.nameEnglish} • {surah.totalAyat} {t.versesCount}
          </Text>
        </View>

        {/* Arabic Calligraphy */}
        <Text style={[styles.arabicCalligraphy, { color: activeTheme.text }]}>
          {surah.nameArabic}
        </Text>
      </View>

      {/* Prophet Names Mentioned Chips */}
      {prophetNames.length > 0 && (
        <View style={[styles.prophetsRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          <UserCheck size={12} color="#6366F1" />
          <Text style={styles.prophetNamesText} numberOfLines={1}>
            {prophetNames.join(', ')}
          </Text>
        </View>
      )}

      {/* Badges Strip */}
      {totalBadges > 0 && (
        <View style={[styles.badgesRow, { borderTopColor: activeTheme.border, flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          <View style={[styles.badgesGroup, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            {visibleBadges.map((bType) => (
              <BadgePill key={bType} type={bType} size="sm" onPress={onOpenBadges} />
            ))}
          </View>

          {remainingCount > 0 && (
            <TouchableOpacity
              style={[styles.moreBadgesBtn, { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border }]}
              onPress={onOpenBadges}
            >
              <Text style={[styles.moreBadgesText, { color: activeTheme.brandGold }]}>
                +{remainingCount}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  mainRow: {
    alignItems: 'center',
  },
  numberBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  numberText: {
    fontSize: 14,
    fontFamily: FONTS.sansSemibold,
  },
  titleRow: {
    alignItems: 'center',
    gap: 8,
  },
  transliteratedName: {
    fontSize: 16,
    fontFamily: FONTS.sansSemibold,
  },
  revelationBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
  },
  revelationText: {
    fontSize: 10,
    fontFamily: FONTS.sansSemibold,
  },
  englishMeaning: {
    fontSize: 12,
    marginTop: 2,
  },
  arabicCalligraphy: {
    fontSize: 22,
    fontFamily: FONTS.quranArabic,
  },
  prophetsRow: {
    alignItems: 'center',
    marginTop: 8,
    paddingHorizontal: 4,
    gap: 6,
  },
  prophetNamesText: {
    fontSize: 11,
    color: '#6366F1',
    fontFamily: FONTS.sansSemibold,
    flex: 1,
  },
  badgesRow: {
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badgesGroup: {
    flexWrap: 'wrap',
    gap: 6,
    flex: 1,
  },
  moreBadgesBtn: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  moreBadgesText: {
    fontSize: 11,
    fontFamily: FONTS.sansSemibold,
  },
});
