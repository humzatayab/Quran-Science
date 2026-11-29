import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors, BADGE_COLORS } from '../theme/colors';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { getAllAnnotations, ANNOTATION_CONFIGS } from '../lib/linkIndex';
import { getSurah } from '../lib/dataLoader';
import { Annotation, AnnotationType } from '../types';
import { BadgePill } from '../components/BadgePill';
import {
  UserCheck,
  Calendar,
  HeartHandshake,
  Compass,
  Scale,
  Award,
  BookMarked,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  BookOpen,
} from 'lucide-react-native';

const EXPLORE_CATEGORIES: { id: AnnotationType; icon: any }[] = [
  { id: 'prophet', icon: UserCheck },
  { id: 'story', icon: BookMarked },
  { id: 'event', icon: Calendar },
  { id: 'dua', icon: HeartHandshake },
  { id: 'sajdah', icon: Compass },
  { id: 'law', icon: Scale },
  { id: 'virtue', icon: Award },
  { id: 'parable', icon: Sparkles },
  { id: 'akhirat', icon: Sparkles },
  { id: 'nature-sign', icon: Compass },
];

export const ExploreScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();

  const [activeCategory, setActiveCategory] = useState<AnnotationType>('prophet');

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

  const allAnnotations = useMemo(() => getAllAnnotations(), []);

  // Filter annotations for active category
  const filteredAnnotations = useMemo(() => {
    return allAnnotations.filter((ann) => ann.type === activeCategory);
  }, [allAnnotations, activeCategory]);

  // Counts map for category badges
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const ann of allAnnotations) {
      counts[ann.type] = (counts[ann.type] || 0) + 1;
    }
    return counts;
  }, [allAnnotations]);

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top }]}>
      {/* Header */}
      <View style={[styles.header, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.title,
              { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {t.tabExplore}
          </Text>
          <Text
            style={[
              styles.subtitle,
              { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {allAnnotations.length}{' '}
            {language === 'ur'
              ? 'قرآنی مقامات اور موضوعاتی ابواب'
              : 'Thematic Quranic Annotations'}
          </Text>
        </View>
      </View>

      {/* Horizontal Tabs for Categories */}
      <View style={[styles.tabsWrapper, { borderBottomColor: activeTheme.border }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[
            styles.tabsContent,
            { flexDirection: isRTL ? 'row-reverse' : 'row' },
          ]}
        >
          {EXPLORE_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            const config = ANNOTATION_CONFIGS[cat.id];
            const count = categoryCounts[cat.id] || 0;
            const label = language === 'ur' ? config.label.ur : config.label.en;

            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setActiveCategory(cat.id)}
                style={[
                  styles.tabChip,
                  {
                    backgroundColor: isSelected ? config.pillColor : activeTheme.surface,
                    borderColor: isSelected ? config.pillColor : activeTheme.border,
                  },
                ]}
              >
                <View
                  style={[
                    styles.tabDot,
                    { backgroundColor: isSelected ? '#FFFFFF' : config.pillColor },
                  ]}
                />
                <Text
                  style={[
                    styles.tabText,
                    language === 'ur' && getUrduTextStyle(urduFont, 12),
                    {
                      color: isSelected ? '#FFFFFF' : activeTheme.text,
                      fontFamily: isSelected ? FONTS.sansSemibold : FONTS.sans,
                    },
                  ]}
                >
                  {label} ({count})
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Annotations List */}
      <FlatList
        data={filteredAnnotations}
        keyExtractor={(item, index) => `${item.id}_${index}`}
        contentContainerStyle={styles.listContent}
        initialNumToRender={10}
        ListHeaderComponent={
          <View
            style={[
              styles.categoryInfoBox,
              { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
            ]}
          >
            <Text
              style={[
                styles.categoryInfoDesc,
                { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
              ]}
            >
              {(ANNOTATION_CONFIGS[activeCategory]?.description as any)[language] ||
                ANNOTATION_CONFIGS[activeCategory]?.description.en}
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const surahMeta = getSurah(item.surah);
          const rangeText = item.ayahEnd
            ? `${item.ayahStart}-${item.ayahEnd}`
            : `${item.ayahStart}`;

          return (
            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                styles.annotationCard,
                { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
              ]}
              onPress={() =>
                navigation.navigate('SurahReader', {
                  surah: item.surah,
                  initialAyah: item.ayahStart,
                })
              }
            >
              <View
                style={[styles.cardHeaderRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
              >
                <BadgePill type={item.type} />
                <Text style={[styles.surahRef, { color: activeTheme.brandGreen }]}>
                  {surahMeta?.nameTransliterated} {item.surah}:{rangeText}
                </Text>
              </View>

              <Text
                style={[
                  styles.cardTitleEn,
                  { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                ]}
              >
                {item.title.en}
              </Text>

              {item.title.ur && (
                <Text
                  style={[
                    styles.cardTitleUr,
                    getUrduTextStyle(urduFont, 15),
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

              {item.summary && (
                <Text
                  style={[
                    styles.cardDesc,
                    { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
                  ]}
                  numberOfLines={2}
                >
                  {(item.summary as any)[language] || item.summary.en}
                </Text>
              )}

              <View
                style={[
                  styles.cardFooter,
                  {
                    borderTopColor: activeTheme.border,
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                  },
                ]}
              >
                <View
                  style={[styles.jumpAyahBtn, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
                >
                  <Text style={[styles.jumpAyahText, { color: activeTheme.brandGreen }]}>
                    {t.goToAyah}
                  </Text>
                  {isRTL ? (
                    <ArrowLeft size={13} color={activeTheme.brandGreen} style={{ marginRight: 4 }} />
                  ) : (
                    <ArrowRight size={13} color={activeTheme.brandGreen} style={{ marginLeft: 4 }} />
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
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 26,
    fontFamily: FONTS.sansSemibold,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  tabsWrapper: {
    borderBottomWidth: 1,
    paddingVertical: 8,
  },
  tabsContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  tabChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 18,
    borderWidth: 1,
  },
  tabDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  tabText: {
    fontSize: 12,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 40,
    gap: 12,
  },
  categoryInfoBox: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
  },
  categoryInfoDesc: {
    fontSize: 12.5,
    lineHeight: 18,
    fontFamily: FONTS.sans,
  },
  annotationCard: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 4,
  },
  cardHeaderRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  surahRef: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  cardTitleEn: {
    fontSize: 15.5,
    fontFamily: FONTS.sansSemibold,
  },
  cardTitleUr: {
    fontSize: 14,
  },
  cardDesc: {
    fontSize: 12.5,
    lineHeight: 18,
    fontFamily: FONTS.sans,
    marginTop: 6,
  },
  cardFooter: {
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    justifyContent: 'flex-end',
  },
  jumpAyahBtn: {
    alignItems: 'center',
  },
  jumpAyahText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
});
