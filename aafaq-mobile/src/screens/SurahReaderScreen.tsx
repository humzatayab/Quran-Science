import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FlashList } from '@shopify/flash-list';
import { RootStackParamList } from '../navigation/types';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { getSurah, getSurahAyat, getRawTopic } from '../lib/dataLoader';
import { getAnnotationsForAyah, getSurahDistinctAnnotationTypes, ANNOTATION_CONFIGS } from '../lib/linkIndex';
import { AyahCard } from '../components/AyahCard';
import { QuickJumpModal } from '../components/QuickJumpModal';
import { ShareModalSheet } from '../components/ShareModalSheet';
import { AyahData, AnnotationType, SurahMeta } from '../types';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  ArrowUpRight,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react-native';

export const SurahReaderScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'SurahReader'>>();
  const systemScheme = useColorScheme();
  const {
    theme,
    language,
    urduFont,
    showEnglishTranslation,
    showUrduTranslation,
  } = useSettings();

  const surahNum = route.params?.surah || 1;
  const initialAyah = route.params?.initialAyah;
  const fromTopicSlug = route.params?.fromTopicSlug;

  const [quickJumpVisible, setQuickJumpVisible] = useState(false);
  const [highlightedAyah, setHighlightedAyah] = useState<number | null>(initialAyah || null);
  const [selectedBadgeFilter, setSelectedBadgeFilter] = useState<AnnotationType | 'all'>('all');
  const [shareAyah, setShareAyah] = useState<AyahData | null>(null);

  const flashListRef = useRef<any>(null);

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

  const surahMeta = useMemo(() => getSurah(surahNum) as SurahMeta, [surahNum]);
  const allAyat = useMemo(() => getSurahAyat(surahNum), [surahNum]);
  const distinctBadgeTypes = useMemo(() => getSurahDistinctAnnotationTypes(surahNum), [surahNum]);

  // Topic reference details if navigated from a topic
  const fromTopic = useMemo(() => {
    if (!fromTopicSlug) return null;
    return getRawTopic(fromTopicSlug);
  }, [fromTopicSlug]);

  // Highlight pulse cleanup
  useEffect(() => {
    if (initialAyah) {
      setHighlightedAyah(initialAyah);
      const timer = setTimeout(() => {
        setHighlightedAyah(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [initialAyah, surahNum]);

  // Auto-scroll to initial ayah with precise two-phase landing
  useEffect(() => {
    if (initialAyah && initialAyah > 1 && allAyat.length >= initialAyah) {
      const scrollTimer = setTimeout(() => {
        try {
          flashListRef.current?.scrollToIndex({
            index: initialAyah - 1,
            animated: true,
            viewPosition: 0.15,
          });
        } catch {
          // Fallback if measurement pending
        }
      }, 250);

      const secondTimer = setTimeout(() => {
        try {
          flashListRef.current?.scrollToIndex({
            index: initialAyah - 1,
            animated: false,
            viewPosition: 0.15,
          });
        } catch {
          // Fallback
        }
      }, 650);

      return () => {
        clearTimeout(scrollTimer);
        clearTimeout(secondTimer);
      };
    }
  }, [initialAyah, allAyat]);

  // Filtered ayat when a badge filter chip is selected
  const displayedAyat = useMemo(() => {
    if (selectedBadgeFilter === 'all') return allAyat;

    return allAyat.filter((a) => {
      const annotations = getAnnotationsForAyah(surahNum, a.ayah);
      return annotations.some((ann) => ann.type === selectedBadgeFilter);
    });
  }, [allAyat, surahNum, selectedBadgeFilter]);

  // Previous and Next surah calculations
  const prevSurah = surahNum > 1 ? getSurah(surahNum - 1) : null;
  const nextSurah = surahNum < 114 ? getSurah(surahNum + 1) : null;

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top }]}>
      {/* Top Header */}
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
          style={styles.headerBtn}
          onPress={() => navigation.goBack()}
          accessibilityLabel="Back"
        >
          {isRTL ? (
            <ArrowRight size={22} color={activeTheme.text} />
          ) : (
            <ArrowLeft size={22} color={activeTheme.text} />
          )}
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text style={[styles.headerTitle, { color: activeTheme.text }]}>
            {surahNum}. {surahMeta?.nameTransliterated}
          </Text>
          <Text style={[styles.headerSubtitle, { color: activeTheme.textMuted }]}>
            {surahMeta?.nameEnglish} • {surahMeta?.totalAyat} {t.versesCount}
          </Text>
        </View>

        <View style={styles.headerRight}>
          <Text style={[styles.headerArabicName, { color: activeTheme.brandGreen }]}>
            {surahMeta?.nameArabic}
          </Text>
          <TouchableOpacity
            style={[
              styles.headerJumpBtn,
              { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
            ]}
            onPress={() => setQuickJumpVisible(true)}
            accessibilityLabel={t.quickJumpTitle}
          >
            <Compass size={18} color={activeTheme.brandGreen} />
          </TouchableOpacity>
        </View>
      </View>

      {/* "Back to Topic" context banner */}
      {fromTopic && (
        <TouchableOpacity
          style={[
            styles.topicBanner,
            {
              backgroundColor: activeTheme.brandGoldMuted,
              borderColor: activeTheme.brandGold,
              flexDirection: isRTL ? 'row-reverse' : 'row',
            },
          ]}
          onPress={() => navigation.navigate('TopicDetail', { slug: fromTopicSlug! })}
        >
          <Sparkles size={16} color={activeTheme.brandGold} style={{ marginHorizontal: 6 }} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.topicBannerLabel, { color: activeTheme.brandGold }]}>
              {language === 'ur' ? 'سائنسی مطالعہ کے سیاق و سباق میں:' : 'Viewing in context of study:'}
            </Text>
            <Text style={[styles.topicBannerTitle, { color: activeTheme.text }]} numberOfLines={1}>
              {language === 'ur' ? fromTopic.title.ur : fromTopic.title.en}
            </Text>
          </View>
          <View style={[styles.backToTopicPill, { backgroundColor: activeTheme.brandGold }]}>
            <Text style={styles.backToTopicText}>
              {language === 'ur' ? 'واپس مطالعہ' : 'Back to Topic'}
            </Text>
          </View>
        </TouchableOpacity>
      )}

      {/* Surah Badges Filter Strip */}
      {distinctBadgeTypes.length > 0 && (
        <View style={[styles.filterStripWrapper, { borderBottomColor: activeTheme.border }]}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[
              styles.filterStripContent,
              { flexDirection: isRTL ? 'row-reverse' : 'row' },
            ]}
          >
            <TouchableOpacity
              onPress={() => setSelectedBadgeFilter('all')}
              style={[
                styles.stripChip,
                {
                  backgroundColor:
                    selectedBadgeFilter === 'all'
                      ? activeTheme.brandGreen
                      : activeTheme.surface,
                  borderColor:
                    selectedBadgeFilter === 'all'
                      ? activeTheme.brandGreen
                      : activeTheme.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.stripChipText,
                  {
                    color: selectedBadgeFilter === 'all' ? '#FFFFFF' : activeTheme.text,
                    fontFamily: selectedBadgeFilter === 'all' ? FONTS.sansSemibold : FONTS.sans,
                  },
                ]}
              >
                {language === 'ur' ? `تمام آیات (${allAyat.length})` : `All Ayat (${allAyat.length})`}
              </Text>
            </TouchableOpacity>

            {distinctBadgeTypes.map((type) => {
              const isSelected = selectedBadgeFilter === type;
              const config = ANNOTATION_CONFIGS[type];
              const count = allAyat.filter((a) =>
                getAnnotationsForAyah(surahNum, a.ayah).some((ann) => ann.type === type)
              ).length;

              const label = language === 'ur' ? config.label.ur : config.label.en;

              return (
                <TouchableOpacity
                  key={type}
                  onPress={() => setSelectedBadgeFilter(isSelected ? 'all' : type)}
                  style={[
                    styles.stripChip,
                    {
                      backgroundColor: isSelected ? config.pillColor : activeTheme.surface,
                      borderColor: isSelected ? config.pillColor : activeTheme.border,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.stripChipDot,
                      { backgroundColor: isSelected ? '#FFFFFF' : config.pillColor },
                    ]}
                  />
                  <Text
                    style={[
                      styles.stripChipText,
                      language === 'ur' && getUrduTextStyle(urduFont, 11),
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
      )}

      {/* Main FlashList of Ayat */}
      <FlashList
        ref={flashListRef}
        data={displayedAyat}
        keyExtractor={(item) => `${surahNum}:${item.ayah}`}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          surahNum !== 1 && surahNum !== 9 ? (
            <View
              style={[
                styles.bismillahBox,
                { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
              ]}
            >
              <Text
                style={[
                  styles.bismillahArabic,
                  { color: activeTheme.brandGreen, fontFamily: FONTS.quranArabic },
                ]}
              >
                بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
              </Text>
              {(showEnglishTranslation || showUrduTranslation) && (
                <View style={styles.bismillahTranslationContainer}>
                  {showEnglishTranslation && (
                    <Text style={[styles.bismillahEn, { color: activeTheme.textMuted }]}>
                      "In the name of Allah, the Entirely Merciful, the Especially Merciful."
                    </Text>
                  )}
                  {showUrduTranslation && (
                    <Text
                      style={[
                        styles.bismillahUr,
                        getUrduTextStyle(urduFont, 14),
                        { color: activeTheme.brandGreen },
                      ]}
                    >
                      "شروع اللہ کا نام لے کر جو بڑا مہربان نہایت رحم والا ہے"
                    </Text>
                  )}
                </View>
              )}
            </View>
          ) : null
        }
        renderItem={({ item }) => {
          const annotations = getAnnotationsForAyah(surahNum, item.ayah);
          const isHighlighted = highlightedAyah === item.ayah;

          return (
            <AyahCard
              surah={surahNum}
              ayah={item.ayah}
              arabic={item.arabic}
              translationEn={item.translationEn}
              translationUr={item.translationUr}
              surahNameEnglish={surahMeta.nameEnglish}
              surahNameArabic={surahMeta.nameArabic}
              annotations={annotations}
              isHighlighted={isHighlighted}
              onOpenTopic={(slug) => navigation.navigate('TopicDetail', { slug })}
              onShareAyah={() => setShareAyah(item)}
            />
          );
        }}
        ListFooterComponent={
          <View style={styles.footerContainer}>
            {/* Surah Navigation Buttons */}
            <View
              style={[
                styles.surahNavRow,
                { flexDirection: isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              {prevSurah ? (
                <TouchableOpacity
                  style={[
                    styles.surahNavBtn,
                    { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
                  ]}
                  onPress={() => navigation.replace('SurahReader', { surah: prevSurah.number })}
                >
                  <ChevronLeft size={18} color={activeTheme.brandGreen} />
                  <View style={{ flex: 1, marginHorizontal: 8 }}>
                    <Text style={[styles.surahNavLabel, { color: activeTheme.textMuted }]}>
                      {language === 'ur' ? 'پچھلی سورت' : 'Previous Surah'}
                    </Text>
                    <Text
                      style={[styles.surahNavName, { color: activeTheme.text }]}
                      numberOfLines={1}
                    >
                      {prevSurah.nameTransliterated}
                    </Text>
                  </View>
                </TouchableOpacity>
              ) : (
                <View style={{ flex: 1 }} />
              )}

              {nextSurah ? (
                <TouchableOpacity
                  style={[
                    styles.surahNavBtn,
                    { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
                  ]}
                  onPress={() => navigation.replace('SurahReader', { surah: nextSurah.number })}
                >
                  <View style={{ flex: 1, marginHorizontal: 8 }}>
                    <Text
                      style={[
                        styles.surahNavLabel,
                        { color: activeTheme.textMuted, textAlign: 'right' },
                      ]}
                    >
                      {language === 'ur' ? 'اگلی سورت' : 'Next Surah'}
                    </Text>
                    <Text
                      style={[styles.surahNavName, { color: activeTheme.text, textAlign: 'right' }]}
                      numberOfLines={1}
                    >
                      {nextSurah.nameTransliterated}
                    </Text>
                  </View>
                  <ChevronRight size={18} color={activeTheme.brandGreen} />
                </TouchableOpacity>
              ) : (
                <View style={{ flex: 1 }} />
              )}
            </View>
          </View>
        }
      />

      {/* Quick Jump Modal */}
      <QuickJumpModal visible={quickJumpVisible} onClose={() => setQuickJumpVisible(false)} />

      {/* Universal Ayah Share Sheet */}
      {shareAyah && (
        <ShareModalSheet
          visible={!!shareAyah}
          onClose={() => setShareAyah(null)}
          surah={surahNum}
          ayah={shareAyah.ayah}
          arabic={shareAyah.arabic}
          translationEn={shareAyah.translationEn}
          translationUr={shareAyah.translationUr}
          surahNameEnglish={surahMeta?.nameEnglish || `Surah ${surahNum}`}
          topicTitle={fromTopic ? (language === 'ur' ? fromTopic.title.ur : fromTopic.title.en) : undefined}
        />
      )}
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
  headerBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleContainer: {
    flex: 1,
    marginHorizontal: 10,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: FONTS.sansSemibold,
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerArabicName: {
    fontSize: 22,
    fontFamily: FONTS.quranArabic,
    marginRight: 4,
  },
  headerJumpBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topicBanner: {
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  topicBannerLabel: {
    fontSize: 10.5,
    fontFamily: FONTS.sansSemibold,
    textTransform: 'uppercase',
  },
  topicBannerTitle: {
    fontSize: 13,
    fontFamily: FONTS.sansSemibold,
    marginTop: 1,
  },
  backToTopicPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    marginLeft: 6,
  },
  backToTopicText: {
    color: '#000000',
    fontFamily: FONTS.sansSemibold,
    fontSize: 11,
  },
  filterStripWrapper: {
    borderBottomWidth: 1,
    paddingVertical: 8,
  },
  filterStripContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  stripChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
    borderWidth: 1,
  },
  stripChipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
  stripChipText: {
    fontSize: 11.5,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 40,
  },
  footerContainer: {
    paddingVertical: 24,
  },
  surahNavRow: {
    gap: 12,
  },
  surahNavBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  surahNavLabel: {
    fontSize: 11,
  },
  surahNavName: {
    fontSize: 13,
    fontFamily: FONTS.sansSemibold,
    marginTop: 2,
  },
  bismillahBox: {
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 16,
  },
  bismillahArabic: {
    fontSize: 24,
    textAlign: 'center',
    lineHeight: 44,
  },
  bismillahTranslationContainer: {
    marginTop: 8,
    alignItems: 'center',
    width: '100%',
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    gap: 4,
  },
  bismillahEn: {
    fontSize: 12,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  bismillahUr: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 24,
  },
});
