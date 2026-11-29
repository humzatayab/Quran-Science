import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { getLearningPath, getTopicBySlug } from '../lib/dataLoader';
import { LearningPath, ResolvedTopic } from '../types';
import { ArrowLeft, ArrowRight, BookOpen, Compass, CheckCircle2, ChevronRight } from 'lucide-react-native';

export const PathDetailScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'PathDetail'>>();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();

  const pathId = route.params?.pathId || '';
  const path: LearningPath | undefined = useMemo(() => getLearningPath(pathId), [pathId]);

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

  // Load all topics in this path
  const topics: ResolvedTopic[] = useMemo(() => {
    if (!path) return [];
    return path.topicIds
      .map((id) => getTopicBySlug(id))
      .filter((t): t is ResolvedTopic => !!t);
  }, [path]);

  if (!path) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: activeTheme.bg, paddingTop: insets.top, justifyContent: 'center', alignItems: 'center' },
        ]}
      >
        <Text style={{ color: activeTheme.text }}>Path not found.</Text>
        <TouchableOpacity style={{ marginTop: 12 }} onPress={() => navigation.goBack()}>
          <Text style={{ color: activeTheme.brandGreen }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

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
          numberOfLines={1}
        >
          {path.title[language] || path.title.en}
        </Text>

        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, 24) + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Track Banner */}
        <View
          style={[
            styles.bannerCard,
            { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
          ]}
        >
          <Text
            style={[
              styles.trackTitleEn,
              { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {path.title.en}
          </Text>

          {path.title.ur && (
            <Text
              style={[
                styles.trackTitleUr,
                getUrduTextStyle(urduFont, 18),
                {
                  color: activeTheme.brandGold,
                  textAlign: isRTL ? 'right' : 'left',
                  marginTop: 4,
                },
              ]}
            >
              {path.title.ur}
            </Text>
          )}

          <Text
            style={[
              styles.trackDesc,
              { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {path.description[language] || path.description.en}
          </Text>

          <View style={[styles.trackMetaRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <View
              style={[
                styles.trackCountPill,
                { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
              ]}
            >
              <Text style={[styles.trackCountText, { color: activeTheme.brandGreen }]}>
                {topics.length} {language === 'ur' ? 'موضوعات' : 'Topics in Track'}
              </Text>
            </View>
          </View>
        </View>

        {/* Steps List */}
        <View style={styles.stepsHeader}>
          <Text
            style={[
              styles.stepsHeading,
              { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {language === 'ur' ? 'مرحلہ وار ٹریک:' : 'Sequential Steps:'}
          </Text>
        </View>

        {topics.map((topic, index) => {
          const stepNum = index + 1;
          const ayatCount = topic.ayat?.length || 0;
          const hadithCount = topic.hadith?.length || 0;

          return (
            <TouchableOpacity
              key={topic.slug}
              activeOpacity={0.7}
              style={[
                styles.stepCard,
                { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
              ]}
              onPress={() => navigation.navigate('TopicDetail', { slug: topic.slug })}
            >
              <View style={[styles.stepCardRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                {/* Step Circle */}
                <View
                  style={[
                    styles.stepCircle,
                    {
                      backgroundColor: activeTheme.surfaceElevated,
                      borderColor: activeTheme.border,
                    },
                  ]}
                >
                  <Text style={[styles.stepNumText, { color: activeTheme.brandGreen }]}>
                    {stepNum}
                  </Text>
                </View>

                {/* Content */}
                <View style={{ flex: 1, marginHorizontal: 12 }}>
                  <Text
                    style={[
                      styles.stepTopicEn,
                      { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                    ]}
                  >
                    {topic.title.en}
                  </Text>

                  {topic.title.ur && (
                    <Text
                      style={[
                        styles.stepTopicUr,
                        getUrduTextStyle(urduFont, 14),
                        {
                          color: activeTheme.brandGold,
                          textAlign: isRTL ? 'right' : 'left',
                          marginTop: 2,
                        },
                      ]}
                    >
                      {topic.title.ur}
                    </Text>
                  )}

                  <View
                    style={[
                      styles.stepMetaRow,
                      { flexDirection: isRTL ? 'row-reverse' : 'row' },
                    ]}
                  >
                    <Text style={[styles.stepCategory, { color: activeTheme.textMuted }]}>
                      {topic.category.toUpperCase()}
                    </Text>
                    <Text style={[styles.stepCategory, { color: activeTheme.textMuted }]}>•</Text>
                    <Text style={[styles.stepCount, { color: activeTheme.brandGreen }]}>
                      {ayatCount > 0 ? `${ayatCount} ${t.ayat}` : `${hadithCount} ${t.hadith}`}
                    </Text>
                  </View>
                </View>

                {isRTL ? (
                  <ArrowLeft size={16} color={activeTheme.textMuted} />
                ) : (
                  <ChevronRight size={18} color={activeTheme.textMuted} />
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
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
    fontSize: 16,
    fontFamily: FONTS.sansSemibold,
    marginHorizontal: 10,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  bannerCard: {
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 20,
  },
  trackTitleEn: {
    fontSize: 20,
    fontFamily: FONTS.sansSemibold,
  },
  trackTitleUr: {
    fontSize: 18,
  },
  trackDesc: {
    fontSize: 13.5,
    lineHeight: 20,
    fontFamily: FONTS.sans,
    marginTop: 8,
  },
  trackMetaRow: {
    marginTop: 14,
  },
  trackCountPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  trackCountText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  stepsHeader: {
    marginBottom: 10,
  },
  stepsHeading: {
    fontSize: 15,
    fontFamily: FONTS.sansSemibold,
  },
  stepCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
  },
  stepCardRow: {
    alignItems: 'center',
  },
  stepCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumText: {
    fontSize: 13,
    fontFamily: FONTS.sansSemibold,
  },
  stepTopicEn: {
    fontSize: 14.5,
    fontFamily: FONTS.sansSemibold,
  },
  stepTopicUr: {
    fontSize: 13.5,
  },
  stepMetaRow: {
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  stepCategory: {
    fontSize: 11,
    fontFamily: FONTS.sansSemibold,
  },
  stepCount: {
    fontSize: 11,
    fontFamily: FONTS.sansSemibold,
  },
});
