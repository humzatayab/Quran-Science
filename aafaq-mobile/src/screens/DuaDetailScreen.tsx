import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { getDuaBySlug } from '../lib/dataLoader';
import { useBookmarks } from '../store/useBookmarks';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME } from '../theme/colors';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import {
  ArrowLeft,
  Bookmark,
  Share2,
  ExternalLink,
  ShieldCheck,
  BookOpen,
  Sparkles,
  Info,
} from 'lucide-react-native';

type DuaDetailRouteProp = RouteProp<RootStackParamList, 'DuaDetail'>;

export const DuaDetailScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const route = useRoute<DuaDetailRouteProp>();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme, urduFont } = useSettings();

  const activeTheme =
    theme === 'system'
      ? systemScheme === 'dark'
        ? DARK_THEME
        : LIGHT_THEME
      : theme === 'sepia'
      ? SEPIA_THEME
      : theme === 'dark'
      ? DARK_THEME
      : LIGHT_THEME;

  const { slug } = route.params;
  const dua = getDuaBySlug(slug);

  const { toggleBookmarkDua, isDuaBookmarked } = useBookmarks();
  const bookmarked = dua ? isDuaBookmarked(dua.slug) : false;

  if (!dua) {
    return (
      <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top }]}>
        <View style={styles.header}>
          <TouchableOpacity
            style={[styles.iconBtn, { backgroundColor: activeTheme.surface }]}
            onPress={() => navigation.goBack()}
          >
            <ArrowLeft size={20} color={activeTheme.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: activeTheme.text }]}>Dua Not Found</Text>
        </View>
        <View style={styles.emptyContainer}>
          <Text style={{ color: activeTheme.textMuted }}>This supplication could not be located.</Text>
        </View>
      </View>
    );
  }

  const handleShare = async () => {
    try {
      const shareContent = `${dua.title.en}\n\n${dua.arabic}\n\n"${dua.translation.en}"\n\nSource: ${dua.source.reference}\n\nShared via Aafaq: Quran & Science`;
      await Share.share({
        message: shareContent,
        title: dua.title.en,
      });
    } catch {
      // share dismissed
    }
  };

  const handleOpenQuran = () => {
    if (dua.source.surah) {
      navigation.navigate('SurahReader', {
        surah: dua.source.surah,
        initialAyah: dua.source.ayah || 1,
      });
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top }]}>
      {/* Top Header */}
      <View style={[styles.header, { borderBottomColor: activeTheme.border }]}>
        <TouchableOpacity
          style={[styles.iconBtn, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}
          onPress={() => navigation.goBack()}
          accessibilityLabel="Back"
        >
          <ArrowLeft size={20} color={activeTheme.text} />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text style={[styles.headerTitle, { color: activeTheme.text }]} numberOfLines={1}>
            {dua.title.romanUr || dua.title.en}
          </Text>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.iconBtn, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}
            onPress={handleShare}
            accessibilityLabel="Share Dua"
          >
            <Share2 size={18} color={activeTheme.brandGold} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.iconBtn,
              {
                backgroundColor: bookmarked ? activeTheme.brandGreen : activeTheme.surface,
                borderColor: bookmarked ? activeTheme.brandGreen : activeTheme.border,
              },
            ]}
            onPress={() => toggleBookmarkDua(dua.slug)}
            accessibilityLabel="Bookmark Dua"
          >
            <Bookmark size={18} color={bookmarked ? '#FFFFFF' : activeTheme.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Badges / Category Banner */}
        <View style={styles.badgeRow}>
          <View style={[styles.badge, { backgroundColor: activeTheme.brandGreenMuted }]}>
            <Text style={[styles.badgeText, { color: activeTheme.brandGreen }]}>
              {dua.category.toUpperCase()}
            </Text>
          </View>

          {dua.source.type && (
            <View style={[styles.badge, { backgroundColor: activeTheme.brandGoldMuted }]}>
              <Text style={[styles.badgeText, { color: activeTheme.brandGold }]}>
                {dua.source.type === 'quran'
                  ? 'Quranic Dua'
                  : dua.source.type === 'hadith'
                  ? 'Hadith Masnoon'
                  : 'Quran & Hadith'}
              </Text>
            </View>
          )}

          {dua.source.grade && (
            <View style={[styles.badge, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
              <ShieldCheck size={12} color={activeTheme.brandGreen} style={{ marginRight: 4 }} />
              <Text style={[styles.badgeText, { color: activeTheme.brandGreen }]}>{dua.source.grade}</Text>
            </View>
          )}
        </View>

        {/* Title Header */}
        <View style={styles.titleSection}>
          <Text style={[styles.mainTitleEn, { color: activeTheme.text }]}>{dua.title.en}</Text>
          <Text style={[styles.mainTitleUr, getUrduTextStyle(urduFont, 20), { color: activeTheme.brandGreen, lineHeight: 34 }]}>{dua.title.ur}</Text>
          {dua.title.romanUr && (
            <Text style={[styles.mainTitleRoman, { color: activeTheme.textMuted }]}>
              {dua.title.romanUr}
            </Text>
          )}
        </View>

        {/* Arabic Recitation Card */}
        <View
          style={[
            styles.arabicCard,
            {
              backgroundColor: activeTheme.surface,
              borderColor: activeTheme.border,
            },
          ]}
        >
          <Text style={[styles.arabicText, { color: activeTheme.text }]}>{dua.arabic}</Text>

          {dua.transliteration && (
            <View style={[styles.transliterationBox, { backgroundColor: activeTheme.bg }]}>
              <Text style={[styles.sectionSubtitle, { color: activeTheme.brandGold }]}>
                ROMAN URDU / PRONUNCIATION:
              </Text>
              <Text style={[styles.transliterationText, { color: activeTheme.text }]}>
                "{dua.transliteration}"
              </Text>
            </View>
          )}
        </View>

        {/* Urdu Translation Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: activeTheme.surface,
              borderColor: activeTheme.border,
            },
          ]}
        >
          <Text style={[styles.sectionSubtitle, { color: activeTheme.brandGreen }]}>اردو ترجمہ:</Text>
          <Text style={[styles.urduText, getUrduTextStyle(urduFont, 18), { color: activeTheme.text, lineHeight: 34 }]}>"{dua.translation.ur}"</Text>

          {dua.translation.romanUr && (
            <Text style={[styles.romanUrduTranslation, { color: activeTheme.textMuted }]}>
              "{dua.translation.romanUr}"
            </Text>
          )}
        </View>

        {/* English Translation Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: activeTheme.surface,
              borderColor: activeTheme.border,
            },
          ]}
        >
          <Text style={[styles.sectionSubtitle, { color: activeTheme.brandGold }]}>
            ENGLISH TRANSLATION:
          </Text>
          <Text style={[styles.englishText, { color: activeTheme.text }]}>"{dua.translation.en}"</Text>
        </View>

        {/* Verified Source & Context */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: activeTheme.surface,
              borderColor: activeTheme.border,
            },
          ]}
        >
          <View style={styles.cardHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
              <ShieldCheck size={18} color={activeTheme.brandGreen} />
              <Text style={[styles.sourceReference, { color: activeTheme.text }]}>
                {dua.source.reference}
              </Text>
            </View>

            {dua.source.surah && (
              <TouchableOpacity
                style={[
                  styles.quranButton,
                  { backgroundColor: activeTheme.brandGreenMuted, borderColor: activeTheme.brandGreen },
                ]}
                onPress={handleOpenQuran}
              >
                <BookOpen size={14} color={activeTheme.brandGreen} />
                <Text style={[styles.quranButtonText, { color: activeTheme.brandGreen }]}>
                  Open Quran
                </Text>
                <ExternalLink size={12} color={activeTheme.brandGreen} />
              </TouchableOpacity>
            )}
          </View>

          {dua.source.context && (
            <View style={styles.contextContainer}>
              <Text style={[styles.sectionSubtitle, { color: activeTheme.brandGold, marginTop: 10 }]}>
                HADITH CONTEXT (حدیث کا پس منظر):
              </Text>
              <Text style={[styles.contextTextEn, { color: activeTheme.text }]}>
                {dua.source.context.en}
              </Text>
              <Text style={[styles.contextTextUr, getUrduTextStyle(urduFont, 16), { color: activeTheme.brandGreen, lineHeight: 30 }]}>
                {dua.source.context.ur}
              </Text>
              {dua.source.context.romanUr && (
                <Text style={[styles.contextTextRoman, { color: activeTheme.textMuted }]}>
                  {dua.source.context.romanUr}
                </Text>
              )}
            </View>
          )}
        </View>

        {/* Hikmat & Spiritual Benefits */}
        {dua.hikmat && (
          <View
            style={[
              styles.card,
              {
                backgroundColor: activeTheme.surface,
                borderColor: activeTheme.border,
              },
            ]}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <Sparkles size={18} color={activeTheme.brandGold} />
              <Text style={[styles.sectionTitle, { color: activeTheme.brandGold }]}>
                Spiritual Hikmat & Purpose (حکمت اور فوائد)
              </Text>
            </View>

            {dua.hikmat.purpose && (
              <View style={styles.hikmatPurposeBox}>
                <Text style={[styles.contextTextEn, { color: activeTheme.text }]}>
                  {dua.hikmat.purpose.en}
                </Text>
                <Text style={[styles.contextTextUr, getUrduTextStyle(urduFont, 16), { color: activeTheme.brandGreen, marginTop: 8, lineHeight: 30 }]}>
                  {dua.hikmat.purpose.ur}
                </Text>
                {dua.hikmat.purpose.romanUr && (
                  <Text style={[styles.contextTextRoman, { color: activeTheme.textMuted, marginTop: 4 }]}>
                    {dua.hikmat.purpose.romanUr}
                  </Text>
                )}
              </View>
            )}

            {dua.hikmat.benefits && dua.hikmat.benefits.length > 0 && (
              <View style={styles.benefitsList}>
                <Text style={[styles.sectionSubtitle, { color: activeTheme.brandGold, marginTop: 12, marginBottom: 6 }]}>
                  SPIRITUAL BENEFITS:
                </Text>
                {dua.hikmat.benefits.map((benefit, idx) => (
                  <View key={idx} style={[styles.benefitItem, { borderColor: activeTheme.border }]}>
                    <Text style={[styles.benefitIndex, { color: activeTheme.brandGold }]}>
                      {idx + 1}.
                    </Text>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.benefitTextEn, { color: activeTheme.text }]}>
                        {benefit.en}
                      </Text>
                      <Text style={[styles.benefitTextUr, getUrduTextStyle(urduFont, 15), { color: activeTheme.brandGreen, lineHeight: 28 }]}>
                        {benefit.ur}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  headerTitleContainer: {
    flex: 1,
    marginHorizontal: 12,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: FONTS.sansSemibold,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
    gap: 14,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  badgeText: {
    fontSize: 11,
    fontFamily: FONTS.sansMedium,
  },
  titleSection: {
    gap: 6,
    marginTop: 4,
  },
  mainTitleEn: {
    fontSize: 22,
    fontFamily: FONTS.sansBold,
  },
  mainTitleUr: {
    fontSize: 20,
    fontFamily: FONTS.nastaliq,
    lineHeight: 34,
    textAlign: 'right',
  },
  mainTitleRoman: {
    fontSize: 14,
    fontFamily: FONTS.sansMedium,
    fontStyle: 'italic',
  },
  arabicCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
    gap: 14,
  },
  arabicText: {
    fontSize: 24,
    fontFamily: FONTS.arabicBold,
    lineHeight: 46,
    textAlign: 'right',
  },
  transliterationBox: {
    padding: 12,
    borderRadius: 10,
    gap: 4,
  },
  sectionSubtitle: {
    fontSize: 11,
    fontFamily: FONTS.sansBold,
    letterSpacing: 0.8,
  },
  transliterationText: {
    fontSize: 14,
    fontFamily: FONTS.sansMedium,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 8,
  },
  urduText: {
    fontSize: 18,
    fontFamily: FONTS.nastaliq,
    lineHeight: 32,
    textAlign: 'right',
  },
  romanUrduTranslation: {
    fontSize: 13,
    fontFamily: FONTS.sansRegular,
    lineHeight: 20,
    fontStyle: 'italic',
    marginTop: 4,
  },
  englishText: {
    fontSize: 15,
    fontFamily: FONTS.sansRegular,
    lineHeight: 24,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  sourceReference: {
    fontSize: 14,
    fontFamily: FONTS.sansSemibold,
    flex: 1,
  },
  quranButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  quranButtonText: {
    fontSize: 12,
    fontFamily: FONTS.sansMedium,
  },
  contextContainer: {
    gap: 6,
  },
  contextTextEn: {
    fontSize: 14,
    fontFamily: FONTS.sansRegular,
    lineHeight: 22,
  },
  contextTextUr: {
    fontSize: 16,
    fontFamily: FONTS.nastaliq,
    lineHeight: 30,
    textAlign: 'right',
  },
  contextTextRoman: {
    fontSize: 13,
    fontFamily: FONTS.sansRegular,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: FONTS.sansBold,
  },
  hikmatPurposeBox: {
    gap: 6,
  },
  benefitsList: {
    gap: 8,
  },
  benefitItem: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  benefitIndex: {
    fontSize: 14,
    fontFamily: FONTS.sansBold,
    width: 20,
  },
  benefitTextEn: {
    fontSize: 13,
    fontFamily: FONTS.sansMedium,
    lineHeight: 20,
  },
  benefitTextUr: {
    fontSize: 15,
    fontFamily: FONTS.nastaliq,
    lineHeight: 28,
    textAlign: 'right',
    marginTop: 2,
  },
});
