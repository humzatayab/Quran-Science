import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  TextInput,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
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
  ChevronRight,
  BookOpen,
  Search,
  X,
  Layers,
} from 'lucide-react-native';

type ExploreFilterId = 'all' | AnnotationType;

interface CategoryTab {
  id: ExploreFilterId;
  label: { en: string; ur: string };
  icon: any;
  color: string;
}

const EXPLORE_CATEGORIES: CategoryTab[] = [
  { id: 'all', label: { en: 'All Themes', ur: 'تمام موضوعات' }, icon: Layers, color: '#10B981' },
  { id: 'science', label: { en: 'Science Studies', ur: 'سائنسی حقائق' }, icon: Sparkles, color: '#B8964B' },
  { id: 'makki-madani', label: { en: 'Makki / Madani', ur: 'مکی و مدنی' }, icon: BookOpen, color: '#64748B' },
  { id: 'prophet', label: { en: 'Prophets', ur: 'انبیاء کرام' }, icon: UserCheck, color: '#6366F1' },
  { id: 'story', label: { en: 'Stories', ur: 'قرآنی قصص' }, icon: BookMarked, color: '#3B82F6' },
  { id: 'event', label: { en: 'Events', ur: 'تاریخی واقعات' }, icon: Calendar, color: '#F97316' },
  { id: 'dua', label: { en: 'Duas', ur: 'قرآنی دعائیں' }, icon: HeartHandshake, color: '#10B981' },
  { id: 'sajdah', label: { en: 'Sajdah', ur: 'سجدۂ تلاوت' }, icon: Compass, color: '#8B5CF6' },
  { id: 'law', label: { en: 'Laws', ur: 'شرعی احکام' }, icon: Scale, color: '#14B8A6' },
  { id: 'virtue', label: { en: 'Virtues', ur: 'فضائل و برکات' }, icon: Award, color: '#F43F5E' },
  { id: 'parable', label: { en: 'Parables', ur: 'قرآنی تمثیلات' }, icon: Sparkles, color: '#06B6D4' },
  { id: 'akhirat', label: { en: 'Hereafter', ur: 'آخرت و قیامت' }, icon: Sparkles, color: '#EF4444' },
  { id: 'nature-sign', label: { en: 'Nature Signs', ur: 'کائناتی نشانیاں' }, icon: Compass, color: '#059669' },
];

export const ExploreScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();

  const [activeCategory, setActiveCategory] = useState<ExploreFilterId>('all');
  const [searchQuery, setSearchQuery] = useState('');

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

  // Counts map for category badges
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allAnnotations.length };
    for (const ann of allAnnotations) {
      counts[ann.type] = (counts[ann.type] || 0) + 1;
    }
    return counts;
  }, [allAnnotations]);

  // Filter annotations by active category and search keyword
  const filteredAnnotations = useMemo(() => {
    let list =
      activeCategory === 'all'
        ? allAnnotations
        : allAnnotations.filter((ann) => ann.type === activeCategory);

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter((ann) => {
        const titleEn = ann.title?.en?.toLowerCase() || '';
        const titleUr = ann.title?.ur?.toLowerCase() || '';
        const sumEn = ann.summary?.en?.toLowerCase() || '';
        const sumUr = ann.summary?.ur?.toLowerCase() || '';
        const ref = `${ann.surah}:${ann.ayahStart}`;
        const surahMeta = getSurah(ann.surah);
        const surahName = (surahMeta?.nameTransliterated || '').toLowerCase();

        return (
          titleEn.includes(q) ||
          titleUr.includes(q) ||
          sumEn.includes(q) ||
          sumUr.includes(q) ||
          ref.includes(q) ||
          surahName.includes(q)
        );
      });
    }

    return list;
  }, [allAnnotations, activeCategory, searchQuery]);

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top }]}>
      {/* Header */}
      <View style={[styles.header, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Compass size={22} color={activeTheme.brandGold} />
            <Text
              style={[
                styles.title,
                { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
              ]}
            >
              {t.tabExplore}
            </Text>
          </View>
          <Text
            style={[
              styles.subtitle,
              { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {allAnnotations.length}{' '}
            {language === 'ur'
              ? 'مکمل قرآنی مقامات، سائنسی و موضوعاتی ابواب'
              : 'Thematic Quranic & Scientific Annotations'}
          </Text>
        </View>
      </View>

      {/* Search Input Bar */}
      <View style={[styles.searchBox, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
        <Search size={16} color={activeTheme.textMuted} />
        <TextInput
          style={[styles.searchInput, { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' }]}
          placeholder={
            language === 'ur'
              ? 'موضوع، نبی، تاریخی واقعہ، آیت تلاش کریں...'
              : 'Search 237 themes by prophet, event, ayah...'
          }
          placeholderTextColor={activeTheme.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <X size={16} color={activeTheme.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Horizontal Scrollable Tabs for ALL 13 Categories */}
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
            const count = categoryCounts[cat.id] || 0;
            const label = language === 'ur' ? cat.label.ur : cat.label.en;
            const IconComp = cat.icon;

            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setActiveCategory(cat.id)}
                style={[
                  styles.tabChip,
                  {
                    backgroundColor: isSelected ? cat.color : activeTheme.surface,
                    borderColor: isSelected ? cat.color : activeTheme.border,
                  },
                ]}
              >
                <IconComp size={13} color={isSelected ? '#FFFFFF' : cat.color} />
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
        contentContainerStyle={[styles.listContent, { paddingBottom: 110 }]}
        initialNumToRender={12}
        ListHeaderComponent={
          activeCategory !== 'all' && ANNOTATION_CONFIGS[activeCategory] ? (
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
                  language === 'ur' && getUrduTextStyle(urduFont, 13),
                ]}
              >
                {(ANNOTATION_CONFIGS[activeCategory]?.description as any)[language] ||
                  ANNOTATION_CONFIGS[activeCategory]?.description.en}
              </Text>
            </View>
          ) : (
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 12, fontFamily: FONTS.sansMedium, color: activeTheme.textMuted }}>
                Showing {filteredAnnotations.length} of {allAnnotations.length} thematic annotations
              </Text>
            </View>
          )
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={[styles.emptyText, { color: activeTheme.textMuted }]}>
              {language === 'ur'
                ? 'کوئی موضوعاتی اندراج نہیں ملا'
                : 'No annotations found matching your search.'}
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const surahMeta = getSurah(item.surah);
          const rangeText = item.ayahEnd
            ? `${item.ayahStart}-${item.ayahEnd}`
            : `${item.ayahStart}`;

          const isScience = item.type === 'science';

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
              onPress={() => {
                if (isScience && item.sourceNote) {
                  navigation.navigate('TopicDetail', { slug: item.sourceNote });
                } else {
                  // Direct jump without auto-marking as Last Seen
                  navigation.navigate('SurahReader', {
                    surah: item.surah,
                    initialAyah: item.ayahStart,
                  });
                }
              }}
            >
              <View
                style={[
                  styles.cardHeader,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                <View
                  style={[
                    styles.refBadge,
                    {
                      backgroundColor: activeTheme.surfaceElevated,
                      borderColor: activeTheme.border,
                    },
                  ]}
                >
                  <Text style={[styles.refText, { color: activeTheme.text }]}>
                    {surahMeta?.nameTransliterated || `Surah ${item.surah}`} {item.surah}:{rangeText}
                  </Text>
                </View>

                <BadgePill type={item.type} size="sm" />
              </View>

              {/* Title En & Ur */}
              <View style={styles.titleWrapper}>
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
                      { color: activeTheme.brandGreen, textAlign: 'right' },
                    ]}
                  >
                    {item.title.ur}
                  </Text>
                )}
              </View>

              {/* Summary */}
              {item.summary && (
                <Text
                  numberOfLines={3}
                  style={[
                    styles.summaryText,
                    { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
                    language === 'ur' && getUrduTextStyle(urduFont, 13),
                  ]}
                >
                  {language === 'ur' && item.summary.ur
                    ? item.summary.ur
                    : item.summary.en}
                </Text>
              )}

              {/* Card Footer */}
              <View
                style={[
                  styles.cardFooter,
                  {
                    borderTopColor: activeTheme.border,
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                  },
                ]}
              >
                <View style={styles.readMore}>
                  <Text
                    style={[
                      styles.readMoreText,
                      { color: activeTheme.brandGreen },
                    ]}
                  >
                    {isScience
                      ? language === 'ur'
                        ? 'سائنسی مطالعہ کھولیں ←'
                        : 'Open Scientific Study →'
                      : language === 'ur'
                      ? 'قرآن میں تلاوت کریں ←'
                      : 'Read in Quran Explorer →'}
                  </Text>
                  <ChevronRight size={14} color={activeTheme.brandGreen} />
                </View>

                {item.sourceTitle && (
                  <Text
                    style={[
                      styles.sourceText,
                      { color: activeTheme.textMuted },
                    ]}
                    numberOfLines={1}
                  >
                    {item.sourceTitle}
                  </Text>
                )}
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
    paddingTop: 8,
    paddingBottom: 6,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontFamily: FONTS.sansBold,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 12,
    marginTop: 2,
    fontFamily: FONTS.sansMedium,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    paddingVertical: 0,
    fontFamily: FONTS.sansRegular,
  },
  tabsWrapper: {
    borderBottomWidth: 1,
    paddingVertical: 6,
  },
  tabsContent: {
    paddingHorizontal: 16,
    gap: 8,
    alignItems: 'center',
  },
  tabChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 18,
    borderWidth: 1,
    gap: 5,
  },
  tabText: {
    fontSize: 12,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  categoryInfoBox: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    marginBottom: 12,
  },
  categoryInfoDesc: {
    fontSize: 12.5,
    lineHeight: 19,
    fontFamily: FONTS.sansRegular,
  },
  emptyBox: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 13,
    fontFamily: FONTS.sansMedium,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
  },
  cardHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  refBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  refText: {
    fontSize: 11.5,
    fontFamily: FONTS.sansBold,
  },
  titleWrapper: {
    marginBottom: 6,
    gap: 2,
  },
  cardTitleEn: {
    fontSize: 15,
    fontFamily: FONTS.sansBold,
  },
  cardTitleUr: {
    fontSize: 15,
    lineHeight: 26,
  },
  summaryText: {
    fontSize: 12.5,
    lineHeight: 19,
    fontFamily: FONTS.sansRegular,
    marginBottom: 10,
  },
  cardFooter: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 8,
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  readMore: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  readMoreText: {
    fontSize: 11.5,
    fontFamily: FONTS.sansSemibold,
  },
  sourceText: {
    fontSize: 11,
    fontFamily: FONTS.sansRegular,
    flex: 1,
    textAlign: 'right',
  },
});
