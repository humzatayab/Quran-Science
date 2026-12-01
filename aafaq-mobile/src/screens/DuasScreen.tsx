import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Image,
  useColorScheme,
} from 'react-native';
import { ScreenHeroBanner } from '../components/ScreenHeroBanner';
import { BANNER_IMAGES, DUA_IMAGES } from '../lib/imageAssets';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { getAllDuas } from '../lib/dataLoader';
import { DuaItem } from '../types';
import { useSettings } from '../store/useSettings';
import { useBookmarks } from '../store/useBookmarks';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME } from '../theme/colors';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { HeartHandshake, Search, Bookmark, ChevronRight, X, ArrowLeft } from 'lucide-react-native';

const CATEGORIES = [
  { id: 'all', labelEn: 'All Duas', labelUr: 'تمام دعائیں' },
  { id: 'daily', labelEn: 'Daily Routine', labelUr: 'روزمرہ' },
  { id: 'travel', labelEn: 'Travel & Safety', labelUr: 'سفر' },
  { id: 'forgiveness', labelEn: 'Forgiveness', labelUr: 'استغفار' },
  { id: 'protection', labelEn: 'Protection', labelUr: 'حفاظت' },
  { id: 'healing', labelEn: 'Health & Healing', labelUr: 'شفا' },
  { id: 'quranic', labelEn: 'Quranic Prayers', labelUr: 'قرآنی دعائیں' },
  { id: 'morning-evening', labelEn: 'Morning & Evening', labelUr: 'صبح و شام' },
];

export const DuasScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();
  const { isDuaBookmarked, toggleDuaBookmark } = useBookmarks();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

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

  const allDuas = useMemo(() => getAllDuas(), []);

  const filteredDuas = useMemo(() => {
    let list = allDuas;
    if (selectedCategory !== 'all') {
      list = list.filter((d) => d.category === selectedCategory);
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (d) =>
          d.title.en.toLowerCase().includes(q) ||
          d.title.ur.includes(q) ||
          d.title.romanUr.toLowerCase().includes(q) ||
          d.arabic.includes(q) ||
          d.translation.en.toLowerCase().includes(q) ||
          (d.translation.romanUr && d.translation.romanUr.toLowerCase().includes(q))
      );
    }
    return list;
  }, [allDuas, selectedCategory, searchQuery]);

  const renderDuaCard = ({ item }: { item: DuaItem }) => {
    const isSaved = isDuaBookmarked ? isDuaBookmarked(item.id) : false;

    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border, overflow: 'hidden', padding: 0 }]}
        activeOpacity={0.7}
        onPress={() => navigation.navigate('DuaDetail', { slug: item.slug })}
      >
        {DUA_IMAGES[item.category] && (
          <Image
            source={DUA_IMAGES[item.category]}
            style={{ width: '100%', height: 112, backgroundColor: '#09120F' }}
            resizeMode="cover"
          />
        )}
        <View style={{ padding: 16 }}>
        {/* Card Header */}
        <View style={styles.cardHeader}>
          <View style={styles.badgeRow}>
            <View style={[styles.catBadge, { backgroundColor: 'rgba(31, 92, 77, 0.12)' }]}>
              <Text style={[styles.catBadgeText, { color: activeTheme.brandGreen }]}>
                {item.category.toUpperCase()}
              </Text>
            </View>
            <View style={[styles.sourceBadge, { backgroundColor: 'rgba(0,0,0,0.04)' }]}>
              <Text style={[styles.sourceBadgeText, { color: activeTheme.textMuted }]}>
                {item.source.type}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.bookmarkBtn}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            onPress={() => toggleDuaBookmark && toggleDuaBookmark(item as any)}
          >
            <Bookmark
              size={18}
              color={isSaved ? activeTheme.brandGold : activeTheme.textMuted}
              fill={isSaved ? activeTheme.brandGold : 'none'}
            />
          </TouchableOpacity>
        </View>

        {/* Titles */}
        <Text style={[styles.titleEn, { color: activeTheme.text }]}>{item.title.en}</Text>
        <Text
          style={[
            styles.titleUr,
            getUrduTextStyle(urduFont, 16),
            { color: activeTheme.brandGreen, lineHeight: 28 },
          ]}
        >
          {item.title.ur}
        </Text>
        <Text style={[styles.titleRoman, { color: activeTheme.brandGold }]}>
          {item.title.romanUr}
        </Text>

        {/* Arabic Box */}
        <View style={[styles.arabicBox, { backgroundColor: activeTheme.surfaceElevated }]}>
          <Text style={[styles.arabicText, { color: activeTheme.text }]} numberOfLines={2}>
            {item.arabic}
          </Text>
        </View>

        {/* Roman Urdu translation snippet */}
        <Text style={[styles.translationSnippet, { color: activeTheme.textMuted }]} numberOfLines={2}>
          "{item.translation.romanUr || item.translation.en}"
        </Text>

        {/* Card Footer */}
        <View style={[styles.cardFooter, { borderTopColor: activeTheme.border }]}>
          <Text style={[styles.refText, { color: activeTheme.textMuted }]} numberOfLines={1}>
            {item.source.collection}
          </Text>
          <View style={styles.readMoreRow}>
            <Text style={[styles.readMoreText, { color: activeTheme.brandGreen }]}>View Dua</Text>
            <ChevronRight size={14} color={activeTheme.brandGreen} />
          </View>
        </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top }]}>
      {/* Top Header */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <ArrowLeft size={22} color={activeTheme.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleBox}>
          <View style={styles.headerTitleRow}>
            <HeartHandshake size={20} color={activeTheme.brandGreen} />
            <Text style={[styles.headerTitle, { color: activeTheme.text }]}>Authentic Islamic Duas</Text>
          </View>
          <Text style={[styles.headerSubtitle, { color: activeTheme.textMuted }]}>
            54 Masnoon &amp; Quranic Supplications
          </Text>
        </View>
      </View>

      {/* Search Input Bar */}
      <View style={styles.searchContainer}>
        <View
          style={[
            styles.searchBar,
            { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
          ]}
        >
          <Search size={18} color={activeTheme.brandGold} />
          <TextInput
            style={[styles.searchInput, { color: activeTheme.text }]}
            placeholder="Search by name, Safar, Khana, Neend, Arabic..."
            placeholderTextColor={activeTheme.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <X size={16} color={activeTheme.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Horizontal Category Chips */}
      <View style={styles.categoryScrollWrap}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContent}
          data={CATEGORIES}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const isSelected = selectedCategory === item.id;
            return (
              <TouchableOpacity
                style={[
                  styles.catChip,
                  {
                    backgroundColor: isSelected ? activeTheme.brandGreen : activeTheme.surface,
                    borderColor: isSelected ? activeTheme.brandGreen : activeTheme.border,
                  },
                ]}
                onPress={() => setSelectedCategory(item.id)}
              >
                <Text
                  style={[
                    styles.catChipText,
                    {
                      color: isSelected ? '#FFFFFF' : activeTheme.text,
                      fontFamily: isSelected ? FONTS.sansSemibold : FONTS.sansRegular,
                    },
                  ]}
                >
                  {language === 'ur' ? item.labelUr : item.labelEn}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* Duas List */}
      <FlatList
        data={filteredDuas}
        keyExtractor={(item) => item.id}
        renderItem={renderDuaCard}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <ScreenHeroBanner
            imageSource={BANNER_IMAGES['duas-banner']}
            badgeText={`${allDuas.length} Authentic Supplications`}
            title="Authentic Islamic Duas"
            urduTitle="مسنون اور قرآنی دعائیں"
            subtitle="Verified daily supplications with Arabic, Roman Urdu, Urdu & English translations."
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={[styles.emptyTitle, { color: activeTheme.text }]}>No Duas Found</Text>
            <Text style={[styles.emptySubtitle, { color: activeTheme.textMuted }]}>
              Try searching for another keyword like "Safar", "Bimari", or "Maafi".
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    padding: 6,
    marginRight: 8,
  },
  headerTitleBox: {
    flex: 1,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: FONTS.sansSemibold,
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
  },
  categoryScrollWrap: {
    marginBottom: 8,
  },
  categoryContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  catChipText: {
    fontSize: 12,
  },
  listContent: {
    padding: 16,
    gap: 14,
    paddingBottom: 40,
  },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  catBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  catBadgeText: {
    fontSize: 10,
    fontFamily: FONTS.sansSemibold,
  },
  sourceBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  sourceBadgeText: {
    fontSize: 10,
  },
  bookmarkBtn: {
    padding: 4,
  },
  titleEn: {
    fontSize: 15,
    fontFamily: FONTS.sansSemibold,
    lineHeight: 20,
  },
  titleUr: {
    fontSize: 15,
    marginTop: 2,
    textAlign: 'right',
  },
  titleRoman: {
    fontSize: 12,
    fontStyle: 'italic',
    marginTop: 2,
    marginBottom: 8,
  },
  arabicBox: {
    padding: 12,
    borderRadius: 12,
    marginVertical: 8,
  },
  arabicText: {
    fontFamily: FONTS.arabicHafs,
    fontSize: 17,
    textAlign: 'center',
    lineHeight: 32,
  },
  translationSnippet: {
    fontSize: 12,
    fontStyle: 'italic',
    lineHeight: 18,
    marginBottom: 10,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
  },
  refText: {
    fontSize: 11,
    maxWidth: '70%',
  },
  readMoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  readMoreText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  emptyBox: {
    padding: 40,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 16,
    fontFamily: FONTS.sansSemibold,
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 12,
    textAlign: 'center',
  },
});
