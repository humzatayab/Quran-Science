import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  FlatList,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSettings } from '../store/useSettings';
import { useBookmarks } from '../store/useBookmarks';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { searchQuran, searchGlobal, AyahSearchResult, GlobalSearchResults } from '../lib/searchEngine';
import searchKeywordsData from '../data/search-keywords.json';
import { BadgePill } from '../components/BadgePill';
import {
  Search,
  X,
  Clock,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Sparkles,
  ChevronRight,
  Trash2,
} from 'lucide-react-native';

export const SearchModalScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'SearchModal'>>();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();
  const { searchHistory, addSearchQuery, clearSearchHistory } = useBookmarks();

  const [mode, setMode] = useState<'quran' | 'global'>(route.params?.mode || 'global');
  const [query, setQuery] = useState(route.params?.initialQuery || '');
  const [quranResults, setQuranResults] = useState<AyahSearchResult[]>([]);
  const [globalResults, setGlobalResults] = useState<GlobalSearchResults>({
    ayat: [],
    topics: [],
    annotations: [],
  });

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

  // Debounced search runner
  useEffect(() => {
    const clean = query.trim();
    if (!clean) {
      setQuranResults([]);
      setGlobalResults({ ayat: [], topics: [], annotations: [] });
      return;
    }

    const timer = setTimeout(() => {
      addSearchQuery(clean);
      if (mode === 'quran') {
        const res = searchQuran(clean);
        setQuranResults(res);
      } else {
        const res = searchGlobal(clean);
        setGlobalResults(res);
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [query, mode]);

  const handleSelectKeyword = (keywordQuery: string) => {
    setQuery(keywordQuery);
  };

  const handleSelectAyah = (surah: number, ayah: number) => {
    navigation.navigate('SurahReader', { surah, initialAyah: ayah });
  };

  const hasQuery = query.trim().length > 0;

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top }]}>
      {/* Header with Search Input */}
      <View
        style={[
          styles.headerBar,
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

        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor: activeTheme.surfaceElevated,
              borderColor: activeTheme.border,
              flexDirection: isRTL ? 'row-reverse' : 'row',
            },
          ]}
        >
          <Search size={18} color={activeTheme.textMuted} style={{ marginHorizontal: 8 }} />
          <TextInput
            style={[
              styles.input,
              { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
            ]}
            placeholder={
              mode === 'quran'
                ? language === 'ur'
                  ? 'قرآن مجید میں تلاش کریں (عربی، اردو، انگریزی، 12:56)...'
                  : 'Search Quran (Arabic, English, Urdu, 12:56)...'
                : language === 'ur'
                ? 'موضوعات، آیات، سائنسی و تاریخی حقائق...'
                : 'Search topics, ayat, science & history...'
            }
            placeholderTextColor={activeTheme.textMuted}
            value={query}
            onChangeText={setQuery}
            autoFocus
            autoCapitalize="none"
            autoCorrect={false}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <X size={16} color={activeTheme.textMuted} style={{ marginHorizontal: 8 }} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Mode Switcher Tabs */}
      <View
        style={[
          styles.modeBar,
          {
            backgroundColor: activeTheme.surface,
            borderBottomColor: activeTheme.border,
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.modeTab,
            mode === 'global' && { borderBottomColor: activeTheme.brandGreen, borderBottomWidth: 2 },
          ]}
          onPress={() => setMode('global')}
        >
          <Text
            style={[
              styles.modeTabText,
              {
                color: mode === 'global' ? activeTheme.brandGreen : activeTheme.textMuted,
                fontFamily: mode === 'global' ? FONTS.sansSemibold : FONTS.sans,
              },
            ]}
          >
            {language === 'ur' ? 'جامع تلاش (Global)' : 'Global Search'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.modeTab,
            mode === 'quran' && { borderBottomColor: activeTheme.brandGreen, borderBottomWidth: 2 },
          ]}
          onPress={() => setMode('quran')}
        >
          <Text
            style={[
              styles.modeTabText,
              {
                color: mode === 'quran' ? activeTheme.brandGreen : activeTheme.textMuted,
                fontFamily: mode === 'quran' ? FONTS.sansSemibold : FONTS.sans,
              },
            ]}
          >
            {language === 'ur' ? 'قرآنی آیات (Quran)' : 'Quran Text'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content Area */}
      {!hasQuery ? (
        <ScrollView
          contentContainerStyle={[styles.idleContent, { paddingBottom: Math.max(insets.bottom, 20) + 20 }]}
          showsVerticalScrollIndicator={false}
        >
          {/* Quick Keyword Shortcuts */}
          <View style={styles.sectionHeaderRow}>
            <Sparkles size={16} color={activeTheme.brandGold} />
            <Text style={[styles.sectionTitle, { color: activeTheme.text }]}>
              {language === 'ur' ? 'مقبول سائنسی و قرآنی موضوعات' : 'Popular Search Keywords'}
            </Text>
          </View>

          <View
            style={[styles.keywordsWrap, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            {searchKeywordsData.map((kw: any) => {
              const label = kw.label[language] || kw.label.en;
              return (
                <TouchableOpacity
                  key={kw.id}
                  style={[
                    styles.keywordChip,
                    {
                      backgroundColor: activeTheme.surface,
                      borderColor: activeTheme.border,
                    },
                  ]}
                  onPress={() => handleSelectKeyword(kw.query)}
                >
                  <Text
                    style={[
                      styles.keywordText,
                      language === 'ur' && getUrduTextStyle(urduFont, 12),
                      { color: activeTheme.text },
                    ]}
                  >
                    {label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Recent Search History */}
          {searchHistory.length > 0 && (
            <View style={{ marginTop: 24 }}>
              <View
                style={[
                  styles.sectionHeaderRow,
                  { justifyContent: 'space-between', flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                <View style={{ flexDirection: isRTL ? 'row-reverse' : 'row', alignItems: 'center', gap: 6 }}>
                  <Clock size={16} color={activeTheme.textMuted} />
                  <Text style={[styles.sectionTitle, { color: activeTheme.text }]}>
                    {language === 'ur' ? 'حالیہ تلاش' : 'Recent Searches'}
                  </Text>
                </View>
                <TouchableOpacity onPress={clearSearchHistory}>
                  <Text style={{ fontSize: 12, color: activeTheme.textMuted }}>
                    {language === 'ur' ? 'صاف کریں' : 'Clear'}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.historyList}>
                {searchHistory.map((item, idx) => (
                  <TouchableOpacity
                    key={idx}
                    style={[
                      styles.historyItem,
                      {
                        backgroundColor: activeTheme.surface,
                        borderColor: activeTheme.border,
                        flexDirection: isRTL ? 'row-reverse' : 'row',
                      },
                    ]}
                    onPress={() => setQuery(item)}
                  >
                    <Search size={14} color={activeTheme.textMuted} />
                    <Text
                      style={[
                        styles.historyText,
                        { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                      ]}
                    >
                      {item}
                    </Text>
                    <ChevronRight size={14} color={activeTheme.textMuted} />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </ScrollView>
      ) : (
        /* Search Results */
        <ScrollView
          contentContainerStyle={[styles.resultsContainer, { paddingBottom: Math.max(insets.bottom, 20) + 30 }]}
          showsVerticalScrollIndicator={false}
        >
          {mode === 'quran' ? (
            /* Quran Ayat Results */
            <View>
              <Text style={[styles.resultsCount, { color: activeTheme.textMuted }]}>
                {quranResults.length} {language === 'ur' ? 'آیات ملیں' : 'verses found'}
              </Text>

              {quranResults.map((r, idx) => (
                <TouchableOpacity
                  key={`${r.surah}:${r.ayah}_${idx}`}
                  activeOpacity={0.7}
                  style={[
                    styles.resultCard,
                    { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
                  ]}
                  onPress={() => handleSelectAyah(r.surah, r.ayah)}
                >
                  <View
                    style={[styles.resultCardHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
                  >
                    <Text style={[styles.surahRefText, { color: activeTheme.brandGreen }]}>
                      Surah {r.surahNameEnglish} {r.surah}:{r.ayah}
                    </Text>
                    <View
                      style={[
                        styles.matchTag,
                        { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
                      ]}
                    >
                      <Text style={[styles.matchTagText, { color: activeTheme.textMuted }]}>
                        {r.matchedIn}
                      </Text>
                    </View>
                  </View>

                  <Text style={[styles.arabicVerse, { color: activeTheme.text }]}>
                    {r.arabic}
                  </Text>

                  <Text
                    style={[
                      styles.verseTranslation,
                      { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
                    ]}
                    numberOfLines={2}
                  >
                    {language === 'ur' ? r.translationUr : r.translationEn}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            /* Global Results */
            <View>
              {/* Reference Match Banner */}
              {globalResults.referenceMatch && (
                <TouchableOpacity
                  style={[
                    styles.directJumpBanner,
                    {
                      backgroundColor: activeTheme.brandGreenMuted,
                      borderColor: activeTheme.brandGreen,
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                    },
                  ]}
                  onPress={() =>
                    handleSelectAyah(
                      globalResults.referenceMatch!.surah,
                      globalResults.referenceMatch!.ayah
                    )
                  }
                >
                  <BookOpen size={18} color={activeTheme.brandGreen} />
                  <View style={{ flex: 1, marginHorizontal: 10 }}>
                    <Text style={[styles.directJumpLabel, { color: activeTheme.brandGreen }]}>
                      {language === 'ur' ? 'براہِ راست قرآنی حوالہ:' : 'Direct Scripture Reference:'}
                    </Text>
                    <Text style={[styles.directJumpText, { color: activeTheme.text }]}>
                      Surah {globalResults.referenceMatch.surahNameEnglish}{' '}
                      {globalResults.referenceMatch.surah}:{globalResults.referenceMatch.ayah}
                    </Text>
                  </View>
                  <ChevronRight size={18} color={activeTheme.brandGreen} />
                </TouchableOpacity>
              )}

              {/* Topics Matches */}
              {globalResults.topics.length > 0 && (
                <View style={styles.sectionBlock}>
                  <Text style={[styles.sectionHeading, { color: activeTheme.text }]}>
                    {language === 'ur' ? 'موضوعات' : 'Scientific & Knowledge Topics'} (
                    {globalResults.topics.length})
                  </Text>

                  {globalResults.topics.map((t) => (
                    <TouchableOpacity
                      key={t.slug}
                      style={[
                        styles.topicRow,
                        {
                          backgroundColor: activeTheme.surface,
                          borderColor: activeTheme.border,
                          flexDirection: isRTL ? 'row-reverse' : 'row',
                        },
                      ]}
                      onPress={() => navigation.navigate('TopicDetail', { slug: t.slug })}
                    >
                      <Sparkles size={16} color={activeTheme.brandGold} />
                      <View style={{ flex: 1, marginHorizontal: 10 }}>
                        <Text style={[styles.topicRowTitle, { color: activeTheme.text }]}>
                          {t.title.en}
                        </Text>
                        {t.title.ur && (
                          <Text
                            style={[
                              styles.topicRowUrdu,
                              getUrduTextStyle(urduFont, 13),
                              { color: activeTheme.brandGold },
                            ]}
                          >
                            {t.title.ur}
                          </Text>
                        )}
                      </View>
                      <ChevronRight size={16} color={activeTheme.textMuted} />
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              {/* Thematic Annotations */}
              {globalResults.annotations.length > 0 && (
                <View style={styles.sectionBlock}>
                  <Text style={[styles.sectionHeading, { color: activeTheme.text }]}>
                    {language === 'ur' ? 'قرآنی نشانات و ابواب' : 'Thematic Annotations'} (
                    {globalResults.annotations.length})
                  </Text>

                  {globalResults.annotations.map((ann, idx) => (
                    <TouchableOpacity
                      key={`${ann.id}_${idx}`}
                      style={[
                        styles.annotationRow,
                        {
                          backgroundColor: activeTheme.surface,
                          borderColor: activeTheme.border,
                          flexDirection: isRTL ? 'row-reverse' : 'row',
                        },
                      ]}
                      onPress={() => handleSelectAyah(ann.surah, ann.ayahStart)}
                    >
                      <BadgePill type={ann.type} />
                      <View style={{ flex: 1, marginHorizontal: 10 }}>
                        <Text style={[styles.annotationTitle, { color: activeTheme.text }]}>
                          {ann.title.en}
                        </Text>
                        <Text style={[styles.annotationRef, { color: activeTheme.textMuted }]}>
                          Surah {ann.surah}:{ann.ayahStart}
                          {ann.ayahEnd ? `-${ann.ayahEnd}` : ''}
                        </Text>
                      </View>
                      <ChevronRight size={16} color={activeTheme.textMuted} />
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              {/* Quran Ayat Matches */}
              {globalResults.ayat.length > 0 && (
                <View style={styles.sectionBlock}>
                  <Text style={[styles.sectionHeading, { color: activeTheme.text }]}>
                    {language === 'ur' ? 'قرآنی آیات' : 'Quranic Ayat'} ({globalResults.ayat.length})
                  </Text>

                  {globalResults.ayat.slice(0, 10).map((r, idx) => (
                    <TouchableOpacity
                      key={`${r.surah}:${r.ayah}_${idx}`}
                      style={[
                        styles.resultCard,
                        { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
                      ]}
                      onPress={() => handleSelectAyah(r.surah, r.ayah)}
                    >
                      <Text style={[styles.surahRefText, { color: activeTheme.brandGreen }]}>
                        Surah {r.surahNameEnglish} {r.surah}:{r.ayah}
                      </Text>
                      <Text style={[styles.arabicVerse, { color: activeTheme.text }]}>
                        {r.arabic}
                      </Text>
                      <Text
                        style={[
                          styles.verseTranslation,
                          { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
                        ]}
                        numberOfLines={2}
                      >
                        {language === 'ur' ? r.translationUr : r.translationEn}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerBar: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    alignItems: 'center',
    gap: 8,
  },
  backBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputContainer: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontFamily: FONTS.sans,
    padding: 0,
    height: '100%',
  },
  modeBar: {
    borderBottomWidth: 1,
  },
  modeTab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  modeTabText: {
    fontSize: 13,
  },
  idleContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: FONTS.sansSemibold,
  },
  keywordsWrap: {
    flexWrap: 'wrap',
    gap: 8,
  },
  keywordChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 18,
    borderWidth: 1,
  },
  keywordText: {
    fontSize: 12.5,
    fontFamily: FONTS.sans,
  },
  historyList: {
    gap: 8,
  },
  historyItem: {
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    gap: 10,
  },
  historyText: {
    flex: 1,
    fontSize: 13,
    fontFamily: FONTS.sans,
  },
  resultsContainer: {
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  resultsCount: {
    fontSize: 12.5,
    fontFamily: FONTS.sans,
    marginBottom: 10,
  },
  resultCard: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  resultCardHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  surahRefText: {
    fontSize: 12.5,
    fontFamily: FONTS.sansSemibold,
  },
  matchTag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  matchTagText: {
    fontSize: 10,
    textTransform: 'uppercase',
  },
  arabicVerse: {
    fontSize: 20,
    fontFamily: FONTS.quranArabic,
    textAlign: 'right',
    lineHeight: 32,
    marginVertical: 4,
  },
  verseTranslation: {
    fontSize: 12.5,
    lineHeight: 18,
    fontFamily: FONTS.sans,
    marginTop: 4,
  },
  directJumpBanner: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 16,
  },
  directJumpLabel: {
    fontSize: 11,
    fontFamily: FONTS.sansSemibold,
    textTransform: 'uppercase',
  },
  directJumpText: {
    fontSize: 14,
    fontFamily: FONTS.sansSemibold,
    marginTop: 2,
  },
  sectionBlock: {
    marginBottom: 20,
  },
  sectionHeading: {
    fontSize: 15,
    fontFamily: FONTS.sansSemibold,
    marginBottom: 10,
  },
  topicRow: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 8,
  },
  topicRowTitle: {
    fontSize: 14,
    fontFamily: FONTS.sansSemibold,
  },
  topicRowUrdu: {
    fontSize: 13,
  },
  annotationRow: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 8,
  },
  annotationTitle: {
    fontSize: 13.5,
    fontFamily: FONTS.sansSemibold,
  },
  annotationRef: {
    fontSize: 11.5,
    fontFamily: FONTS.sans,
    marginTop: 2,
  },
});
