import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  ScrollView,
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
import categoriesData from '../data/categories.json';
import { getRawTopics } from '../lib/dataLoader';
import { Topic, CategoryMeta, CategoryId, InterpretationStrength, ScienceStatus } from '../types';
import { TopicCard } from '../components/TopicCard';
import { ScreenHeroBanner } from '../components/ScreenHeroBanner';
import { BANNER_IMAGES } from '../lib/imageAssets';
import { Search, X, SlidersHorizontal, Sparkles } from 'lucide-react-native';

const categories = categoriesData as CategoryMeta[];
const allTopics = getRawTopics();

export const TopicsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStrength, setSelectedStrength] = useState<InterpretationStrength | 'all'>('all');
  const [selectedStatus, setSelectedStatus] = useState<ScienceStatus | 'all'>('all');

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

  // Category map for quick lookup
  const categoryMap = useMemo(() => {
    const map = new Map<string, CategoryMeta>();
    for (const cat of categories) {
      map.set(cat.id, cat);
    }
    return map;
  }, []);

  // Live count per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allTopics.length };
    for (const topic of allTopics) {
      counts[topic.category] = (counts[topic.category] || 0) + 1;
    }
    return counts;
  }, []);

  // Filtered topics
  const filteredTopics = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return allTopics.filter((topic) => {
      // 1. Category filter
      if (selectedCategory !== 'all' && topic.category !== selectedCategory) {
        return false;
      }

      // 2. Interpretation Strength filter
      if (selectedStrength !== 'all' && topic.interpretationStrength !== selectedStrength) {
        return false;
      }

      // 3. Science Status filter
      if (selectedStatus !== 'all' && topic.scienceStatus !== selectedStatus) {
        return false;
      }

      // 4. Search query
      if (!query) return true;

      const titleEn = topic.title.en.toLowerCase();
      const titleUr = (topic.title.ur || '').toLowerCase();
      const titleAr = (topic.title.ar || '').toLowerCase();
      const summaryEn = topic.summary.en.toLowerCase();
      const tags = (topic.tags || []).join(' ').toLowerCase();

      return (
        titleEn.includes(query) ||
        titleUr.includes(query) ||
        titleAr.includes(query) ||
        summaryEn.includes(query) ||
        tags.includes(query)
      );
    });
  }, [searchQuery, selectedCategory, selectedStrength, selectedStatus]);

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
            {language === 'ur'
              ? 'علمی موضوعات'
              : language === 'ar'
              ? 'المواضيع العلمية'
              : 'Knowledge Topics'}
          </Text>
          <Text
            style={[
              styles.subtitle,
              { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {filteredTopics.length}{' '}
            {language === 'ur'
              ? 'تحقیقات قرآنی آیات اور صحیح احادیث کے ساتھ'
              : 'topics mapped to verified Quranic ayat & authentic Hadith'}
          </Text>
        </View>
      </View>

      {/* Search Input */}
      <View style={styles.searchContainer}>
        <View
          style={[
            styles.searchBar,
            {
              backgroundColor: activeTheme.surface,
              borderColor: activeTheme.border,
              flexDirection: isRTL ? 'row-reverse' : 'row',
            },
          ]}
        >
          <Search size={18} color={activeTheme.textMuted} style={styles.searchIcon} />
          <TextInput
            style={[
              styles.searchInput,
              {
                color: activeTheme.text,
                textAlign: isRTL ? 'right' : 'left',
              },
            ]}
            placeholder={
              language === 'ur'
                ? 'موضوع، سائنسی حقیقت، یا کلیدی الفاظ تلاش کریں...'
                : language === 'ar'
                ? 'ابحث عن موضوع أو اكتشاف علمي...'
                : 'Search topic, empirical discovery, or keywords...'
            }
            placeholderTextColor={activeTheme.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <X size={16} color={activeTheme.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Horizontal Category Filter Chips */}
      <View style={styles.filtersWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[
            styles.filtersContent,
            { flexDirection: isRTL ? 'row-reverse' : 'row' },
          ]}
        >
          {/* All Domains chip */}
          <TouchableOpacity
            onPress={() => setSelectedCategory('all')}
            style={[
              styles.categoryChip,
              {
                backgroundColor:
                  selectedCategory === 'all'
                    ? activeTheme.brandGreen
                    : activeTheme.surface,
                borderColor:
                  selectedCategory === 'all'
                    ? activeTheme.brandGreen
                    : activeTheme.border,
              },
            ]}
          >
            <Text
              style={[
                styles.categoryChipText,
                {
                  color: selectedCategory === 'all' ? '#FFFFFF' : activeTheme.text,
                  fontFamily: selectedCategory === 'all' ? FONTS.sansSemibold : FONTS.sans,
                },
              ]}
            >
              {language === 'ur'
                ? `تمام شعبہ جات (${categoryCounts.all || 0})`
                : `All Domains (${categoryCounts.all || 0})`}
            </Text>
          </TouchableOpacity>

          {/* Dynamic Categories from JSON */}
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] || 0;
            const label = cat.title[language] || cat.title.en;

            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setSelectedCategory(cat.id)}
                style={[
                  styles.categoryChip,
                  {
                    backgroundColor: isSelected
                      ? activeTheme.brandGreen
                      : activeTheme.surface,
                    borderColor: isSelected
                      ? activeTheme.brandGreen
                      : activeTheme.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.categoryChipText,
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

      {/* Secondary Filter: Correlation Tiers */}
      <View style={styles.secondaryFilterWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[
            styles.secondaryFilterContent,
            { flexDirection: isRTL ? 'row-reverse' : 'row' },
          ]}
        >
          <Text style={[styles.filterGroupLabel, { color: activeTheme.textMuted }]}>
            {language === 'ur' ? 'تطابق:' : 'Correlation:'}
          </Text>

          {(['all', 'explicit', 'indicative', 'debated'] as const).map((tier) => {
            const isSelected = selectedStrength === tier;
            const label =
              tier === 'all'
                ? t.allTiers
                : tier === 'explicit'
                ? t.explicit
                : tier === 'indicative'
                ? t.indicative
                : t.debated;

            return (
              <TouchableOpacity
                key={tier}
                onPress={() => setSelectedStrength(tier)}
                style={[
                  styles.secondaryChip,
                  {
                    backgroundColor: isSelected ? activeTheme.surfaceElevated : 'transparent',
                    borderColor: isSelected ? activeTheme.border : 'transparent',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.secondaryChipText,
                    {
                      color: isSelected ? activeTheme.brandGreen : activeTheme.textMuted,
                      fontFamily: isSelected ? FONTS.sansSemibold : FONTS.sans,
                    },
                  ]}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Topics List */}
      <FlatList
        data={filteredTopics}
        keyExtractor={(item) => item.slug}
        contentContainerStyle={styles.listContent}
        initialNumToRender={10}
        maxToRenderPerBatch={12}
        ListHeaderComponent={
          <ScreenHeroBanner
            imageSource={BANNER_IMAGES['topics-banner']}
            badgeText={`${allTopics.length} Peer-Reviewed Studies`}
            title={language === 'ur' ? 'سائنسی و قرآنی موضوعات' : 'Science & Quran Studies'}
            subtitle={
              language === 'ur'
                ? 'قرآنی آیات اور مستند احادیث کا جدید سائنسی حقائق کے ساتھ تحقیقی مطالعہ۔'
                : 'Verified Quranic ayat and authentic Hadith correlated with empirical science.'
            }
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: activeTheme.textMuted }]}>
              {language === 'ur'
                ? 'اس معیار کے مطابق کوئی موضوع نہیں ملا۔'
                : 'No topics match the selected filters.'}
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <TopicCard
            topic={item}
            categoryMeta={categoryMap.get(item.category)}
            onPress={() => navigation.navigate('TopicDetail', { slug: item.slug })}
          />
        )}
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
    lineHeight: 18,
  },
  searchContainer: {
    paddingHorizontal: 18,
    marginVertical: 8,
  },
  searchBar: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: FONTS.sans,
    height: '100%',
    padding: 0,
  },
  filtersWrapper: {
    marginBottom: 6,
  },
  filtersContent: {
    paddingHorizontal: 18,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryChipText: {
    fontSize: 12,
  },
  secondaryFilterWrapper: {
    marginBottom: 10,
    paddingVertical: 2,
  },
  secondaryFilterContent: {
    paddingHorizontal: 18,
    alignItems: 'center',
    gap: 8,
  },
  filterGroupLabel: {
    fontSize: 11.5,
    fontFamily: FONTS.sansSemibold,
    marginRight: 2,
  },
  secondaryChip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  secondaryChipText: {
    fontSize: 11.5,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 110,
  },
  emptyContainer: {
    paddingVertical: 48,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
  },
});
