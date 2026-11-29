import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME } from '../theme/colors';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { Sparkles, BookOpen, Search, Compass, ChevronRight, Award } from 'lucide-react-native';

export const HomeScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();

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

  const t = getStrings(language);
  const isRTL = isRTLLanguage(language);

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top Header */}
        <View style={[styles.header, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          <View>
            <Text style={[styles.title, { color: activeTheme.text }]}>{t.appName}</Text>
            <Text
              style={[
                styles.tagline,
                { color: activeTheme.brandGold },
                language === 'ur' ? getUrduTextStyle(urduFont, 14) : undefined,
              ]}
            >
              {t.tagline}
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.searchBtn, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}
            onPress={() => navigation.navigate('SearchModal', { mode: 'global' })}
            accessibilityLabel={t.search}
          >
            <Search size={20} color={activeTheme.brandGold} />
          </TouchableOpacity>
        </View>

        {/* Featured Discovery Card */}
        <View
          style={[
            styles.featuredCard,
            { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
          ]}
        >
          <View style={[styles.badgeRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <View style={[styles.pill, { backgroundColor: activeTheme.brandGoldMuted }]}>
              <Sparkles size={14} color={activeTheme.brandGold} />
              <Text style={[styles.pillText, { color: activeTheme.brandGold }]}>
                {t.scientificExplanation}
              </Text>
            </View>
          </View>

          <Text style={[styles.featuredTitle, { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' }]}>
            {language === 'ur'
              ? 'کائنات کا مسلسل پھیلاؤ اور قرآنی بصیرت'
              : 'Cosmic Metric Expansion & Quranic Insight'}
          </Text>

          <Text
            style={[
              styles.featuredDesc,
              { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
              language === 'ur' ? getUrduTextStyle(urduFont, 14) : undefined,
            ]}
          >
            {language === 'ur'
              ? 'سورۂ الذاریات (51:47) میں کائنات کی مستقل وسعت اور ایڈون ہبل کی فلکیاتی مشاہدات کا تقابلی و تحقیقی جائزہ۔'
              : 'Empirical astronomical cosmology demonstrating metric universe expansion correlated with Surah Adh-Dhariyat 51:47.'}
          </Text>

          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: activeTheme.brandGreen }]}
            onPress={() => navigation.navigate('TopicDetail', { slug: 'expanding-universe' })}
          >
            <Text style={styles.actionBtnText}>{t.readTopic}</Text>
            <ChevronRight size={16} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Quick Hub Navigation Cards */}
        <View style={styles.grid}>
          <TouchableOpacity
            style={[styles.gridCard, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}
            onPress={() => navigation.navigate('MainTabs', { screen: 'TopicsTab' })}
          >
            <Sparkles size={24} color={activeTheme.brandGold} />
            <Text style={[styles.gridTitle, { color: activeTheme.text }]}>{t.tabTopics}</Text>
            <Text style={[styles.gridCount, { color: activeTheme.textMuted }]}>28 {t.tabTopics}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.gridCard, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}
            onPress={() => navigation.navigate('MainTabs', { screen: 'QuranTab' })}
          >
            <BookOpen size={24} color={activeTheme.brandGreen} />
            <Text style={[styles.gridTitle, { color: activeTheme.text }]}>{t.tabQuran}</Text>
            <Text style={[styles.gridCount, { color: activeTheme.textMuted }]}>114 {t.surah}</Text>
          </TouchableOpacity>
        </View>

        {/* Explore Hub Strip */}
        <TouchableOpacity
          style={[styles.exploreBanner, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}
          onPress={() => navigation.navigate('MainTabs', { screen: 'ExploreTab' })}
        >
          <View style={styles.exploreIconBox}>
            <Compass size={24} color={activeTheme.brandGold} />
          </View>
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <Text style={[styles.exploreBannerTitle, { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' }]}>
              {t.tabExplore}
            </Text>
            <Text style={[styles.exploreBannerDesc, { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' }]}>
              180 {language === 'ur' ? 'قرآنی انبیاء، قصص اور دعائیں' : 'Thematic annotations across 7 categories'}
            </Text>
          </View>
          <ChevronRight size={20} color={activeTheme.textMuted} />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 18,
    paddingBottom: 40,
  },
  header: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontFamily: FONTS.sansSemibold,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 13,
    marginTop: 2,
  },
  searchBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featuredCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 18,
    marginBottom: 20,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  badgeRow: {
    marginBottom: 10,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 6,
  },
  pillText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  featuredTitle: {
    fontSize: 19,
    fontFamily: FONTS.sansSemibold,
    lineHeight: 26,
    marginBottom: 8,
  },
  featuredDesc: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 16,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    gap: 6,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: FONTS.sansSemibold,
  },
  grid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  gridCard: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    alignItems: 'center',
    gap: 6,
  },
  gridTitle: {
    fontSize: 16,
    fontFamily: FONTS.sansSemibold,
    marginTop: 4,
  },
  gridCount: {
    fontSize: 12,
  },
  exploreBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  exploreIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(184, 150, 75, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exploreBannerTitle: {
    fontSize: 16,
    fontFamily: FONTS.sansSemibold,
  },
  exploreBannerDesc: {
    fontSize: 12,
    marginTop: 2,
  },
});
