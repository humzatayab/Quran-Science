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
import surahsData from '../data/quran/surahs.json';
import surahBadgesSummary from '../data/surah-badges-summary.json';
import { SurahMeta, AnnotationType, Annotation } from '../types';
import { SurahCard } from '../components/SurahCard';
import { BadgeGuideSheet } from '../components/BadgeGuideSheet';
import { BadgePopoverSheet } from '../components/BadgePopoverSheet';
import { QuickJumpModal } from '../components/QuickJumpModal';
import { ScreenHeroBanner } from '../components/ScreenHeroBanner';
import { BANNER_IMAGES } from '../lib/imageAssets';
import { getSurahAnnotations, ANNOTATION_CONFIGS } from '../lib/linkIndex';
import { Search, X, HelpCircle, Compass, Sparkles } from 'lucide-react-native';

const surahs = surahsData as SurahMeta[];

const FILTER_CATEGORIES: { id: string; type?: AnnotationType; label: { en: string; ur: string } }[] = [
  { id: 'all', label: { en: 'All Surahs', ur: 'تمام سورتیں' } },
  { id: 'science', type: 'science', label: { en: 'Science', ur: 'سائنس' } },
  { id: 'prophet', type: 'prophet', label: { en: 'Prophets', ur: 'انبیاء' } },
  { id: 'story', type: 'story', label: { en: 'Stories', ur: 'واقعات' } },
  { id: 'dua', type: 'dua', label: { en: 'Duas', ur: 'دعائیں' } },
  { id: 'sajdah', type: 'sajdah', label: { en: 'Sajdah', ur: 'سجدۂ تلاوت' } },
  { id: 'event', type: 'event', label: { en: 'Events', ur: 'سیرت و غزوات' } },
  { id: 'law', type: 'law', label: { en: 'Laws', ur: 'احکام و قوانین' } },
  { id: 'virtue', type: 'virtue', label: { en: 'Virtues', ur: 'فضائل' } },
  { id: 'parable', type: 'parable', label: { en: 'Parables', ur: 'امثال و مثالیں' } },
  { id: 'akhirat', type: 'akhirat', label: { en: 'Akhirat', ur: 'آخرت و قیامت' } },
  { id: 'nature-sign', type: 'nature-sign', label: { en: 'Signs of Nature', ur: 'آیات کائنات' } },
];

export const QuranScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [guideVisible, setGuideVisible] = useState(false);
  const [quickJumpVisible, setQuickJumpVisible] = useState(false);
  const [popoverSurah, setPopoverSurah] = useState<{ number: number; name: string } | null>(null);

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

  // Fast precomputed summary map lookup
  const summaryMap = useMemo(() => {
    const map = new Map<number, (typeof surahBadgesSummary)[0]>();
    for (const item of surahBadgesSummary) {
      map.set(item.surah, item);
    }
    return map;
  }, []);

  // Filter surahs based on category chip and search query
  const filteredSurahs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return surahs.filter((surah) => {
      // 1. Category check
      if (selectedCategory !== 'all') {
        const summary = summaryMap.get(surah.number);
        if (!summary || !summary.badgeTypes.includes(selectedCategory)) {
          return false;
        }
      }

      // 2. Search query check
      if (!query) return true;

      // Exact surah number
      if (String(surah.number) === query) return true;

      // Name matches
      const translit = surah.nameTransliterated.toLowerCase();
      const english = surah.nameEnglish.toLowerCase();
      const arabic = surah.nameArabic;

      if (translit.includes(query) || english.includes(query) || arabic.includes(query)) {
        return true;
      }

      // Prophet name search
      const summary = summaryMap.get(surah.number);
      if (summary?.prophetNames && summary.prophetNames.some((p: string) => p.toLowerCase().includes(query))) {
        return true;
      }

      return false;
    });
  }, [searchQuery, selectedCategory, summaryMap]);

  // Handle opening annotations sheet for a given surah
  const handleOpenBadges = (surahNumber: number, surahName: string) => {
    setPopoverSurah({ number: surahNumber, name: surahName });
  };

  const popoverAnnotations: Annotation[] = useMemo(() => {
    if (!popoverSurah) return [];
    return getSurahAnnotations(popoverSurah.number);
  }, [popoverSurah]);

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top }]}>
      {/* Header */}
      <View style={[styles.header, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' }]}>
            {t.tabQuran}
          </Text>
          <Text
            style={[styles.subtitle, { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' }]}
          >
            {t.allSurahs} ({filteredSurahs.length}/114)
          </Text>
        </View>

        {/* Action icons */}
        <View style={[styles.headerActions, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          <TouchableOpacity
            style={[
              styles.iconBtn,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
            onPress={() => setGuideVisible(true)}
            accessibilityLabel="Badge Guide"
          >
            <HelpCircle size={18} color={activeTheme.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.iconBtn,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
            onPress={() => setQuickJumpVisible(true)}
            accessibilityLabel={t.quickJumpTitle}
          >
            <Compass size={18} color={activeTheme.brandGreen} />
          </TouchableOpacity>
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
                ? 'سورت نمبر، نام یا نبی کا نام تلاش کریں...'
                : language === 'ar'
                ? 'ابحث برقم السورة أو اسمها...'
                : 'Search by surah name, number, or prophet...'
            }
            placeholderTextColor={activeTheme.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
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
          {FILTER_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const label = language === 'ur' ? cat.label.ur : cat.label.en;
            const config = cat.type ? ANNOTATION_CONFIGS[cat.type] : null;

            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setSelectedCategory(cat.id)}
                style={[
                  styles.filterChip,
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
                {config && (
                  <View
                    style={[
                      styles.chipDot,
                      {
                        backgroundColor: isSelected ? '#FFFFFF' : config.pillColor,
                      },
                    ]}
                  />
                )}
                <Text
                  style={[
                    styles.chipText,
                    language === 'ur' && getUrduTextStyle(urduFont, 12),
                    {
                      color: isSelected ? '#FFFFFF' : activeTheme.text,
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

      {/* 114 Surahs List */}
      <FlatList
        data={filteredSurahs}
        keyExtractor={(item) => String(item.number)}
        contentContainerStyle={styles.listContent}
        initialNumToRender={12}
        maxToRenderPerBatch={15}
        windowSize={7}
        removeClippedSubviews={true}
        ListHeaderComponent={
          <ScreenHeroBanner
            imageSource={BANNER_IMAGES['quran-banner']}
            badgeText="114 Surahs • 6,236 Ayat"
            title="Quranic Surah Explorer"
            urduTitle="القرآن الکریم — 114 سورتیں"
            subtitle="Verified Uthmani script with Urdu & English translations, badges, and instant Ayah jump."
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: activeTheme.textMuted }]}>
              {language === 'ur' ? 'کوئی سورت نہیں ملی' : 'No surahs match your filter.'}
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const summary = summaryMap.get(item.number);
          return (
            <SurahCard
              surah={item}
              badgeTypes={summary?.badgeTypes as AnnotationType[]}
              totalBadges={summary?.totalBadges}
              prophetNames={summary?.prophetNames}
              onPress={() => navigation.navigate('SurahReader', { surah: item.number })}
              onOpenBadges={() => handleOpenBadges(item.number, item.nameTransliterated)}
            />
          );
        }}
      />

      {/* Floating Quick Jump Button */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: activeTheme.brandGreen }]}
        onPress={() => setQuickJumpVisible(true)}
        activeOpacity={0.85}
      >
        <Compass size={18} color="#FFFFFF" />
        <Text style={styles.fabText}>{t.quickJumpTitle}</Text>
      </TouchableOpacity>

      {/* Badge Popover Bottom Sheet */}
      {popoverSurah && (
        <BadgePopoverSheet
          visible={!!popoverSurah}
          onClose={() => setPopoverSurah(null)}
          surahNumber={popoverSurah.number}
          surahName={popoverSurah.name}
          annotations={popoverAnnotations}
        />
      )}

      {/* Badge Guide Modal */}
      <BadgeGuideSheet visible={guideVisible} onClose={() => setGuideVisible(false)} />

      {/* Quick Jump Modal */}
      <QuickJumpModal visible={quickJumpVisible} onClose={() => setQuickJumpVisible(false)} />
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
  headerActions: {
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
    marginBottom: 10,
  },
  filtersContent: {
    paddingHorizontal: 18,
    gap: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    marginRight: 6,
  },
  chipText: {
    fontSize: 12.5,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 85,
    gap: 12,
  },
  emptyContainer: {
    paddingVertical: 48,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 15,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
    gap: 8,
  },
  fabText: {
    color: '#FFFFFF',
    fontFamily: FONTS.sansSemibold,
    fontSize: 14,
  },
});
