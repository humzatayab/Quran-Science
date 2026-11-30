import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { useSettings } from '../store/useSettings';
import { useBookmarks } from '../store/useBookmarks';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { formatAyahWithEndMarker } from '../lib/arabicUtils';
import { getUrduTextStyle, getQuranicArabicStyle, FONTS } from '../theme/typography';
import { Annotation } from '../types';
import { BadgePill } from './BadgePill';
import { Bookmark, Share2, Copy, Sparkles, Check, BookmarkCheck } from 'lucide-react-native';
import { useLastRead } from '../store/useLastRead';

export interface AyahCardProps {
  surah: number;
  ayah: number;
  arabic: string;
  translationEn: string;
  translationUr: string;
  surahNameEnglish: string;
  surahNameArabic?: string;
  annotations?: Annotation[];
  isHighlighted?: boolean;
  onOpenTopic?: (slug: string) => void;
  onShareAyah?: () => void;
  style?: ViewStyle;
}

export const AyahCard: React.FC<AyahCardProps> = ({
  surah,
  ayah,
  arabic,
  translationEn,
  translationUr,
  surahNameEnglish,
  surahNameArabic,
  annotations = [],
  isHighlighted = false,
  onOpenTopic,
  onShareAyah,
  style,
}) => {
  const {
    theme,
    language,
    urduFont,
    arabicFontSize,
    translationFontSize,
    showEnglishTranslation,
    showUrduTranslation,
    hapticsEnabled,
  } = useSettings();

  const { isAyahBookmarked, toggleBookmarkAyah } = useBookmarks();
  const bookmarked = isAyahBookmarked(surah, ayah);

  const { setLastRead, isLastRead } = useLastRead();
  const isThisLastRead = isLastRead(surah, ayah);

  const [copied, setCopied] = React.useState(false);

  const activeTheme: ThemeColors =
    theme === 'sepia'
      ? SEPIA_THEME
      : theme === 'dark'
      ? DARK_THEME
      : LIGHT_THEME;

  const formattedArabic = React.useMemo(() => {
    return formatAyahWithEndMarker(arabic, ayah);
  }, [arabic, ayah]);

  const handleBookmark = () => {
    if (hapticsEnabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    toggleBookmarkAyah(surah, ayah);
  };

  const handleCopy = async () => {
    let fullText = `${arabic}\n`;
    if (showEnglishTranslation && translationEn) {
      fullText += `\n"${translationEn}"\n`;
    }
    if (showUrduTranslation && translationUr) {
      fullText += `\n${translationUr}\n`;
    }
    fullText += `\n— [Surah ${surahNameEnglish} ${surah}:${ayah}]`;

    await Clipboard.setStringAsync(fullText);
    if (hapticsEnabled) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scienceAnnotation = annotations.find((a) => a.type === 'science');
  const otherAnnotations = annotations.filter((a) => a.type !== 'science');

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: activeTheme.surface,
          borderColor: isHighlighted ? activeTheme.brandGold : activeTheme.border,
          borderWidth: isHighlighted ? 2 : 1,
        },
        style,
      ]}
    >
      {/* Top Reference & Badges Strip */}
      <View style={styles.topStrip}>
        <View
          style={[
            styles.referenceBadge,
            {
              backgroundColor:
                theme === 'dark'
                  ? 'rgba(255, 255, 255, 0.08)'
                  : 'rgba(0, 0, 0, 0.05)',
            },
          ]}
        >
          <Text style={[styles.referenceText, { color: activeTheme.text }]}>
            {surah}:{ayah}
          </Text>
        </View>

        {otherAnnotations.length > 0 && (
          <View style={styles.badgesWrap}>
            {otherAnnotations.map((ann) => (
              <BadgePill key={ann.id} type={ann.type} size="sm" />
            ))}
          </View>
        )}
      </View>

      {/* Scripture Reading Frame (DESIGN.md Section 5.1) */}
      <View
        style={[
          styles.readingFrame,
          {
            backgroundColor: activeTheme.surfaceElevated,
            borderColor: activeTheme.border,
          },
        ]}
      >
        <Text
          style={[
            styles.arabicText,
            getQuranicArabicStyle(arabicFontSize),
            { color: activeTheme.text },
          ]}
        >
          {formattedArabic}
        </Text>
      </View>

      {/* Translations */}
      <View style={styles.translationsContainer}>
        {showUrduTranslation && Boolean(translationUr) && (
          <Text
            style={[
              styles.urduTranslation,
              getUrduTextStyle(urduFont, translationFontSize),
              { color: activeTheme.text },
            ]}
          >
            {translationUr}
          </Text>
        )}

        {showEnglishTranslation && Boolean(translationEn) && (
          <Text
            style={[
              styles.englishTranslation,
              {
                color: activeTheme.textMuted,
                fontSize: translationFontSize - 1,
                lineHeight: Math.round((translationFontSize - 1) * 1.5),
              },
            ]}
          >
            {translationEn}
          </Text>
        )}
      </View>

      {/* Gold Scientific Study / Related Topic Callout */}
      {scienceAnnotation && scienceAnnotation.sourceNote && (
        <TouchableOpacity
          style={[
            styles.scienceCallout,
            {
              backgroundColor: activeTheme.brandGoldMuted,
              borderColor: 'rgba(184, 150, 75, 0.35)',
            },
          ]}
          onPress={() => onOpenTopic && onOpenTopic(scienceAnnotation.sourceNote!)}
        >
          <View style={styles.scienceHeader}>
            <Sparkles size={16} color={activeTheme.brandGold} />
            <Text style={[styles.scienceLabel, { color: activeTheme.brandGold }]}>
              {language === 'ur' ? 'متعلقہ سائنسی تحقیق' : 'Related Scientific Research'}
            </Text>
          </View>
          <Text style={[styles.scienceTitle, { color: activeTheme.text }]}>
            {(scienceAnnotation.title as any)[language] || scienceAnnotation.title.en}
          </Text>
          <Text style={[styles.readStudyLink, { color: activeTheme.brandGold }]}>
            {language === 'ur' ? 'مکمل مطالعہ پڑھیں ←' : 'Read Full Study →'}
          </Text>
        </TouchableOpacity>
      )}

      {/* Action Toolbar */}
      <View style={[styles.toolbar, { borderTopColor: activeTheme.border }]}>
        <TouchableOpacity style={styles.toolBtn} onPress={handleBookmark}>
          <Bookmark
            size={18}
            color={bookmarked ? activeTheme.brandGold : activeTheme.textMuted}
            fill={bookmarked ? activeTheme.brandGold : 'none'}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.toolBtn, isThisLastRead && { backgroundColor: activeTheme.brandGreenMuted, borderRadius: 6 }]}
          onPress={() => {
            if (hapticsEnabled) {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }
            setLastRead({
              surah,
              ayah,
              surahNameEnglish,
              surahNameArabic: surahNameArabic || '',
              surahNameTransliterated: surahNameEnglish,
              arabicSnippet: arabic.slice(0, 60),
              timestamp: Date.now(),
            });
          }}
          accessibilityLabel="Mark as Last Read"
        >
          <BookmarkCheck
            size={18}
            color={isThisLastRead ? activeTheme.brandGreen : activeTheme.textMuted}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.toolBtn} onPress={handleCopy}>
          {copied ? (
            <Check size={18} color={activeTheme.brandGreen} />
          ) : (
            <Copy size={18} color={activeTheme.textMuted} />
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.toolBtn} onPress={onShareAyah}>
          <Share2 size={18} color={activeTheme.textMuted} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    marginBottom: 16,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  topStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
  },
  referenceBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.04)',
  },
  referenceText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  badgesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  readingFrame: {
    marginHorizontal: 14,
    marginVertical: 8,
    paddingHorizontal: 16,
    paddingVertical: 18,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arabicText: {
    width: '100%',
  },
  translationsContainer: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    gap: 10,
  },
  urduTranslation: {
    width: '100%',
  },
  englishTranslation: {
    fontFamily: FONTS.sans,
    letterSpacing: 0.2,
  },
  scienceCallout: {
    marginHorizontal: 14,
    marginVertical: 10,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    gap: 6,
  },
  scienceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  scienceLabel: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  scienceTitle: {
    fontSize: 15,
    fontFamily: FONTS.sansSemibold,
    lineHeight: 20,
  },
  readStudyLink: {
    fontSize: 13,
    fontFamily: FONTS.sansSemibold,
    marginTop: 2,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 16,
  },
  toolBtn: {
    padding: 6,
  },
});
