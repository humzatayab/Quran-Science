import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { getLearningPaths } from '../lib/dataLoader';
import { BANNER_IMAGES } from '../lib/imageAssets';
import { ScreenHeroBanner } from '../components/ScreenHeroBanner';
import { LearningPath } from '../types';
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Sparkles,
  Orbit,
  Heart,
  Globe2,
  TreeDeciduous,
  Landmark,
  ShieldAlert,
  Clock,
} from 'lucide-react-native';

const PATH_ICONS: Record<string, any> = {
  cosmos: Orbit,
  'human-body': Heart,
  'earth-oceans': Globe2,
  'nature-creation': TreeDeciduous,
  'history-archaeology': Landmark,
  'health-lifestyle': ShieldAlert,
  'math-time-balance': Clock,
};

export const LearningPathsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();

  const activeTheme: ThemeColors =
    theme === 'system'
      ? systemScheme === 'dark'
        ? DARK_THEME
        : LIGHT_THEME
      : theme === 'sepia'
      ? SEPIA_THEME
      : theme === 'dark'
      ? DARK_THEME
      : LIGHT_THEME;

  const t = getStrings(language);
  const isRTL = isRTLLanguage(language);

  const paths = getLearningPaths();

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: activeTheme.surface,
            borderBottomColor: activeTheme.border,
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          accessibilityLabel="Back"
        >
          {isRTL ? (
            <ArrowRight size={22} color={activeTheme.text} />
          ) : (
            <ArrowLeft size={22} color={activeTheme.text} />
          )}
        </TouchableOpacity>

        <Text
          style={[
            styles.headerTitle,
            { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
          ]}
        >
          {language === 'ur'
            ? 'سیکھنے کے راستے'
            : language === 'ar'
            ? 'مسارات التعلم'
            : 'Curated Learning Paths'}
        </Text>

        <View style={{ width: 36 }} />
      </View>

      <FlatList
        data={paths}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <ScreenHeroBanner
            imageSource={BANNER_IMAGES['paths-banner']}
            badgeText={`${paths.length} Curated Tracks`}
            title={
              language === 'ur'
                ? 'سیکھنے کے راستے'
                : 'Curated Learning Paths'
            }
            subtitle={
              language === 'ur'
                ? 'قرآن، سنت اور سائنسی و تاریخی حقائق کو موضوعاتی اور مرحلہ وار ٹریکس میں دریافت کریں۔'
                : 'Explore Quranic ayat, authentic Hadith, and modern discoveries through sequential thematic tracks.'
            }
          />
        }
        renderItem={({ item, index }) => {
          const IconComponent = PATH_ICONS[item.id] || Compass;
          const topicCount = item.topicIds.length;
          const estMinutes = topicCount * 6;

          return (
            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                styles.pathCard,
                { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
              ]}
              onPress={() => navigation.navigate('PathDetail', { pathId: item.id })}
            >
              <View style={[styles.cardHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <View
                  style={[
                    styles.iconCircle,
                    {
                      backgroundColor: activeTheme.surfaceElevated,
                      borderColor: activeTheme.border,
                    },
                  ]}
                >
                  <IconComponent size={22} color={activeTheme.brandGreen} />
                </View>

                <View style={{ flex: 1, marginHorizontal: 12 }}>
                  <Text
                    style={[
                      styles.pathTitleEn,
                      { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                    ]}
                  >
                    {item.title.en}
                  </Text>
                  {item.title.ur && (
                    <Text
                      style={[
                        styles.pathTitleUr,
                        getUrduTextStyle(urduFont, 14),
                        {
                          color: activeTheme.brandGold,
                          textAlign: isRTL ? 'right' : 'left',
                          marginTop: 3,
                        },
                      ]}
                    >
                      {item.title.ur}
                    </Text>
                  )}
                </View>
              </View>

              <Text
                style={[
                  styles.pathDesc,
                  { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
                ]}
                numberOfLines={3}
              >
                {item.description[language] || item.description.en}
              </Text>

              <View
                style={[
                  styles.cardFooter,
                  {
                    borderTopColor: activeTheme.border,
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                  },
                ]}
              >
                <View style={[styles.metaRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                  <BookOpen size={14} color={activeTheme.brandGreen} />
                  <Text style={[styles.metaText, { color: activeTheme.textMuted }]}>
                    {topicCount}{' '}
                    {language === 'ur'
                      ? 'موضوعات'
                      : topicCount === 1
                      ? 'Topic'
                      : 'Topics'}
                  </Text>
                  <Text style={[styles.metaText, { color: activeTheme.textMuted }]}>•</Text>
                  <Text style={[styles.metaText, { color: activeTheme.textMuted }]}>
                    ~{estMinutes} min
                  </Text>
                </View>

                <View style={[styles.viewTrackBtn, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                  <Text style={[styles.viewTrackText, { color: activeTheme.brandGreen }]}>
                    {language === 'ur' ? 'ٹریک شروع کریں' : 'Start Track'}
                  </Text>
                  {isRTL ? (
                    <ArrowLeft size={14} color={activeTheme.brandGreen} style={{ marginRight: 4 }} />
                  ) : (
                    <ArrowRight size={14} color={activeTheme.brandGreen} style={{ marginLeft: 4 }} />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 17,
    fontFamily: FONTS.sansSemibold,
    marginHorizontal: 10,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 40,
  },
  introHeader: {
    paddingVertical: 14,
  },
  introSubtitle: {
    fontSize: 13,
    lineHeight: 19,
    fontFamily: FONTS.sans,
  },
  pathCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,
  },
  cardHeader: {
    alignItems: 'center',
    marginBottom: 10,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pathTitleEn: {
    fontSize: 16,
    fontFamily: FONTS.sansSemibold,
  },
  pathTitleUr: {
    fontSize: 14,
  },
  pathDesc: {
    fontSize: 13,
    lineHeight: 19,
    fontFamily: FONTS.sans,
    marginBottom: 14,
  },
  cardFooter: {
    paddingTop: 12,
    borderTopWidth: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaRow: {
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 12,
    fontFamily: FONTS.sans,
  },
  viewTrackBtn: {
    alignItems: 'center',
  },
  viewTrackText: {
    fontSize: 12.5,
    fontFamily: FONTS.sansSemibold,
  },
});
