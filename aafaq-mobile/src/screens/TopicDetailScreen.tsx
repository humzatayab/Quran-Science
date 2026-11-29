import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { getTopicBySlug, getCategories } from '../lib/dataLoader';
import { ResolvedTopic, ObjectionItem, TafsirSnippet, TopicHadithRef } from '../types';
import { HealthDisclaimer } from '../components/HealthDisclaimer';
import { AyahCard } from '../components/AyahCard';
import { QuizView } from '../components/QuizView';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Sparkles,
  ChevronDown,
  ChevronUp,
  FileText,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Share2,
} from 'lucide-react-native';

const CATEGORY_COLORS: Record<string, string> = {
  physics: '#10B981',
  astronomy: '#3B82F6',
  biology: '#F59E0B',
  'earth-science': '#14B8A6',
  medicine: '#F43F5E',
  oceanography: '#06B6D4',
  history: '#8B5CF6',
  environment: '#84CC16',
  'health-lifestyle': '#10B981',
  'math-time': '#6366F1',
  technology: '#EC4899',
};

export const TopicDetailScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'TopicDetail'>>();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();

  const slug = route.params?.slug || '';
  const topic: ResolvedTopic | undefined = useMemo(() => getTopicBySlug(slug), [slug]);

  const [expandedObjection, setExpandedObjection] = useState<number | null>(null);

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

  if (!topic) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: activeTheme.bg, paddingTop: insets.top, justifyContent: 'center', alignItems: 'center' },
        ]}
      >
        <Text style={{ color: activeTheme.text, fontSize: 16 }}>Topic not found.</Text>
        <TouchableOpacity
          style={[styles.backBtn, { marginTop: 16 }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={{ color: activeTheme.brandGreen }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const categoryColor = CATEGORY_COLORS[topic.category] || activeTheme.brandGreen;
  const isHealthTopic = topic.category === 'health-lifestyle' || !!topic.medicalDisclaimer;

  const ayatCount = topic.ayat?.length || 0;
  const hadithCount = topic.hadith?.length || 0;
  const isHadithOnly = ayatCount === 0 && hadithCount > 0;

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
          {topic.title[language] || topic.title.en}
        </Text>

        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.contentContainer, { paddingBottom: Math.max(insets.bottom, 24) + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Badges & Category Header */}
        <View style={[styles.badgesRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          {/* Category Pill */}
          <View
            style={[
              styles.categoryPill,
              { backgroundColor: `${categoryColor}18`, borderColor: `${categoryColor}40` },
            ]}
          >
            <View style={[styles.categoryDot, { backgroundColor: categoryColor }]} />
            <Text style={[styles.categoryText, { color: categoryColor }]}>
              {topic.category.toUpperCase()}
            </Text>
          </View>

          {/* Evidence Type */}
          {topic.evidenceType && (
            <View
              style={[
                styles.tagPill,
                { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
              ]}
            >
              <Text style={[styles.tagPillText, { color: activeTheme.textMuted }]}>
                {topic.evidenceType}
              </Text>
            </View>
          )}

          {/* Correlation Tier */}
          <View
            style={[
              styles.tagPill,
              { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
            ]}
          >
            <Text style={[styles.tagPillText, { color: activeTheme.brandGold }]}>
              {topic.interpretationStrength === 'explicit'
                ? t.explicit
                : topic.interpretationStrength === 'debated'
                ? t.debated
                : t.indicative}
            </Text>
          </View>
        </View>

        {/* Titles */}
        <Text
          style={[
            styles.mainTitleEn,
            { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
          ]}
        >
          {topic.title.en}
        </Text>

        {topic.title.ur && (
          <Text
            style={[
              styles.mainTitleUr,
              getUrduTextStyle(urduFont, 20),
              {
                color: activeTheme.brandGold,
                textAlign: isRTL ? 'right' : 'left',
                marginTop: 6,
              },
            ]}
          >
            {topic.title.ur}
          </Text>
        )}

        {topic.title.ar && (
          <Text
            style={[
              styles.mainTitleAr,
              {
                color: activeTheme.textMuted,
                textAlign: isRTL ? 'right' : 'left',
              },
            ]}
          >
            {topic.title.ar}
          </Text>
        )}

        {/* Summary Description */}
        <View
          style={[
            styles.summaryCard,
            { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
          ]}
        >
          <Text
            style={[
              styles.summaryText,
              { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {topic.summary.en}
          </Text>
          {topic.summary.ur && (
            <Text
              style={[
                styles.summaryUrduText,
                getUrduTextStyle(urduFont, 14),
                {
                  color: activeTheme.textMuted,
                  textAlign: isRTL ? 'right' : 'left',
                  marginTop: 10,
                },
              ]}
            >
              {topic.summary.ur}
            </Text>
          )}
        </View>

        {/* Health Disclaimer if applicable */}
        {isHealthTopic && <HealthDisclaimer />}

        {/* 1. Scientific Background & Empirical Mechanism */}
        <View style={styles.section}>
          <View style={[styles.sectionHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <Sparkles size={18} color={activeTheme.brandGreen} />
            <Text
              style={[
                styles.sectionTitle,
                { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
              ]}
            >
              {t.scientificExplanation}
            </Text>
          </View>

          <View
            style={[
              styles.sectionCard,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
          >
            <Text
              style={[
                styles.bodyText,
                { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
              ]}
            >
              {topic.scienceExplanation.en}
            </Text>

            {topic.scienceExplanation.ur && (
              <View
                style={[
                  styles.urduBox,
                  { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
                ]}
              >
                <Text
                  style={[
                    styles.urduBoxTitle,
                    { color: activeTheme.brandGold, textAlign: isRTL ? 'right' : 'left' },
                  ]}
                >
                  سائنسی تصریح و پس منظر (Urdu Scientific Summary)
                </Text>
                <Text
                  style={[
                    styles.urduBoxText,
                    getUrduTextStyle(urduFont, 14),
                    { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                  ]}
                >
                  {topic.scienceExplanation.ur}
                </Text>
              </View>
            )}

            {topic.confidenceNotes && (
              <View
                style={[
                  styles.confidenceBox,
                  { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
                ]}
              >
                <Text style={[styles.confidenceLabel, { color: activeTheme.textMuted }]}>
                  {language === 'ur' ? 'سائنسی دائرہ کار و حدود:' : 'Scope & Boundaries:'}
                </Text>
                <Text style={[styles.confidenceText, { color: activeTheme.text }]}>
                  {(topic.confidenceNotes as any)[language] || topic.confidenceNotes.en}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* 2. Empirical Discoveries & Timeline */}
        {topic.discovery && topic.discovery.length > 0 && (
          <View style={styles.section}>
            <View style={[styles.sectionHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <Calendar size={18} color={activeTheme.brandGreen} />
              <Text
                style={[
                  styles.sectionTitle,
                  { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                ]}
              >
                {t.discoveryTimeline}
              </Text>
            </View>

            {topic.discovery.map((item, idx) => (
              <View
                key={idx}
                style={[
                  styles.timelineCard,
                  { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
                ]}
              >
                <View
                  style={[styles.timelineHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
                >
                  <Text style={[styles.scientistName, { color: activeTheme.text }]}>
                    {item.scientist}
                  </Text>
                  <View
                    style={[
                      styles.yearPill,
                      {
                        backgroundColor: activeTheme.surfaceElevated,
                        borderColor: activeTheme.border,
                      },
                    ]}
                  >
                    <Text style={[styles.yearText, { color: activeTheme.brandGreen }]}>
                      {item.year}
                    </Text>
                  </View>
                </View>

                {item.institution && (
                  <Text
                    style={[
                      styles.institutionText,
                      { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
                    ]}
                  >
                    {item.institution}
                  </Text>
                )}

                <Text
                  style={[
                    styles.discoveryDesc,
                    { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                  ]}
                >
                  {item.description.en}
                </Text>

                {item.description.ur && (
                  <Text
                    style={[
                      styles.discoveryDescUrdu,
                      getUrduTextStyle(urduFont, 13),
                      {
                        color: activeTheme.textMuted,
                        textAlign: isRTL ? 'right' : 'left',
                        marginTop: 6,
                      },
                    ]}
                  >
                    {item.description.ur}
                  </Text>
                )}

                <View
                  style={[styles.citationRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
                >
                  <FileText size={13} color={activeTheme.brandGold} />
                  <Text
                    style={[styles.citationText, { color: activeTheme.brandGold }]}
                    numberOfLines={1}
                  >
                    {item.sourceTitle}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* 3. Verified Quranic Scripture References */}
        {topic.ayat && topic.ayat.length > 0 && (
          <View style={styles.section}>
            <View style={[styles.sectionHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <BookOpen size={18} color={activeTheme.brandGreen} />
              <Text
                style={[
                  styles.sectionTitle,
                  { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                ]}
              >
                {t.scriptureReferences} ({topic.ayat.length})
              </Text>
            </View>

            {topic.ayat.map((ayahRef, idx) => (
              <View key={idx} style={styles.ayahItemWrapper}>
                <AyahCard
                  surah={ayahRef.surah}
                  ayah={ayahRef.ayah}
                  arabic={ayahRef.arabic}
                  translationEn={ayahRef.translationEn}
                  translationUr={ayahRef.translationUr}
                  surahNameEnglish={ayahRef.surahNameEnglish}
                  surahNameArabic={ayahRef.surahNameArabic}
                />

                {/* Relevance explanation & In-Context Button */}
                <View
                  style={[
                    styles.relevanceBox,
                    {
                      backgroundColor: activeTheme.surfaceElevated,
                      borderColor: activeTheme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.relevanceText,
                      { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                    ]}
                  >
                    {(ayahRef.relevance as any)[language] || ayahRef.relevance.en}
                  </Text>

                  <TouchableOpacity
                    style={[
                      styles.readInContextBtn,
                      {
                        backgroundColor: activeTheme.surface,
                        borderColor: activeTheme.brandGreen,
                        flexDirection: isRTL ? 'row-reverse' : 'row',
                      },
                    ]}
                    onPress={() =>
                      navigation.navigate('SurahReader', {
                        surah: ayahRef.surah,
                        initialAyah: ayahRef.ayah,
                        fromTopicSlug: topic.slug,
                      })
                    }
                  >
                    <Text style={[styles.readInContextText, { color: activeTheme.brandGreen }]}>
                      {t.readInContext}
                    </Text>
                    {isRTL ? (
                      <ArrowLeft size={14} color={activeTheme.brandGreen} style={{ marginRight: 6 }} />
                    ) : (
                      <ArrowRight size={14} color={activeTheme.brandGreen} style={{ marginLeft: 6 }} />
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* 4. Authentic Hadith Section */}
        {topic.hadith && topic.hadith.length > 0 && (
          <View style={styles.section}>
            <View style={[styles.sectionHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <BookOpen size={18} color={activeTheme.brandGreen} />
              <Text
                style={[
                  styles.sectionTitle,
                  { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                ]}
              >
                {t.authenticHadith} ({topic.hadith.length})
              </Text>
            </View>

            {topic.hadith.map((h, idx) => (
              <View
                key={idx}
                style={[
                  styles.hadithCard,
                  { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
                ]}
              >
                <View
                  style={[styles.hadithHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
                >
                  <Text style={[styles.hadithCollection, { color: activeTheme.brandGreen }]}>
                    {h.collection} #{h.hadithNumber}
                  </Text>
                  <View
                    style={[
                      styles.gradePill,
                      {
                        backgroundColor:
                          h.grade === 'Sahih' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                        borderColor: h.grade === 'Sahih' ? '#10B981' : '#F59E0B',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.gradeText,
                        { color: h.grade === 'Sahih' ? '#10B981' : '#F59E0B' },
                      ]}
                    >
                      {h.grade}
                    </Text>
                  </View>
                </View>

                {h.arabicText && (
                  <Text style={[styles.hadithArabic, { color: activeTheme.text }]}>
                    {h.arabicText}
                  </Text>
                )}

                {h.englishText && (
                  <Text
                    style={[
                      styles.hadithTranslationEn,
                      { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                    ]}
                  >
                    "{h.englishText}"
                  </Text>
                )}

                {h.urduText && (
                  <Text
                    style={[
                      styles.hadithTranslationUr,
                      getUrduTextStyle(urduFont, 14),
                      {
                        color: activeTheme.textMuted,
                        textAlign: isRTL ? 'right' : 'left',
                        marginTop: 6,
                      },
                    ]}
                  >
                    "{h.urduText}"
                  </Text>
                )}

                {h.relevance && (
                  <View
                    style={[
                      styles.hadithRelevance,
                      {
                        backgroundColor: activeTheme.surfaceElevated,
                        borderColor: activeTheme.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.hadithRelevanceText,
                        { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                      ]}
                    >
                      {(h.relevance as any)[language] || h.relevance.en}
                    </Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* 5. Epistemic Objections & Alternative Views Accordion */}
        {topic.objections && topic.objections.length > 0 && (
          <View style={styles.section}>
            <View style={[styles.sectionHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <ShieldCheck size={18} color={activeTheme.brandGreen} />
              <Text
                style={[
                  styles.sectionTitle,
                  { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                ]}
              >
                {t.objectionsTitle}
              </Text>
            </View>

            {topic.objections.map((obj, idx) => {
              const isOpen = expandedObjection === idx;
              const qText = obj.question[language] || obj.question.en;
              const ansText = obj.response[language] || obj.response.en;

              return (
                <View
                  key={idx}
                  style={[
                    styles.objectionCard,
                    { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
                  ]}
                >
                  <TouchableOpacity
                    style={[
                      styles.objectionQuestionRow,
                      { flexDirection: isRTL ? 'row-reverse' : 'row' },
                    ]}
                    onPress={() => setExpandedObjection(isOpen ? null : idx)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.objectionQuestionText,
                        language === 'ur' && getUrduTextStyle(urduFont, 14),
                        {
                          color: activeTheme.text,
                          textAlign: isRTL ? 'right' : 'left',
                          flex: 1,
                          fontFamily: FONTS.sansSemibold,
                        },
                      ]}
                    >
                      {qText}
                    </Text>
                    {isOpen ? (
                      <ChevronUp size={18} color={activeTheme.brandGreen} />
                    ) : (
                      <ChevronDown size={18} color={activeTheme.textMuted} />
                    )}
                  </TouchableOpacity>

                  {isOpen && (
                    <View
                      style={[
                        styles.objectionAnswerBox,
                        {
                          backgroundColor: activeTheme.surfaceElevated,
                          borderTopColor: activeTheme.border,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.objectionAnswerText,
                          language === 'ur' && getUrduTextStyle(urduFont, 13),
                          {
                            color: activeTheme.text,
                            textAlign: isRTL ? 'right' : 'left',
                            fontFamily: FONTS.sans,
                          },
                        ]}
                      >
                        {ansText}
                      </Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}

        {/* 6. Classical Tafsir Notes */}
        {topic.tafsirSnippets && topic.tafsirSnippets.length > 0 && (
          <View style={styles.section}>
            <View style={[styles.sectionHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <BookOpen size={18} color={activeTheme.brandGreen} />
              <Text
                style={[
                  styles.sectionTitle,
                  { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                ]}
              >
                {t.tafsirNotes}
              </Text>
            </View>

            {topic.tafsirSnippets.map((snip, idx) => (
              <View
                key={idx}
                style={[
                  styles.tafsirCard,
                  { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
                ]}
              >
                <View
                  style={[styles.tafsirHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
                >
                  <Text style={[styles.scholarName, { color: activeTheme.brandGold }]}>
                    {snip.scholar}
                  </Text>
                  <Text style={[styles.tafsirRef, { color: activeTheme.textMuted }]}>
                    Surah {snip.surah}:{snip.ayah}
                  </Text>
                </View>

                <Text
                  style={[
                    styles.tafsirQuote,
                    language === 'ur' && getUrduTextStyle(urduFont, 13.5),
                    {
                      color: activeTheme.text,
                      textAlign: isRTL ? 'right' : 'left',
                      fontFamily: FONTS.sans,
                    },
                  ]}
                >
                  "{snip.text[language] || snip.text.en}"
                </Text>

                <Text
                  style={[
                    styles.tafsirSource,
                    { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
                  ]}
                >
                  — {snip.sourceTitle}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* 7. Interactive Quiz Section */}
        {topic.quiz && topic.quiz.length > 0 && (
          <View style={styles.section}>
            <View style={[styles.sectionHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <Sparkles size={18} color={activeTheme.brandGold} />
              <Text
                style={[
                  styles.sectionTitle,
                  { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                ]}
              >
                {t.takeQuiz}
              </Text>
            </View>

            <QuizView questions={topic.quiz} />
          </View>
        )}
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
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  badgesRow: {
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  categoryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  categoryText: {
    fontSize: 11,
    fontFamily: FONTS.sansSemibold,
  },
  tagPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  tagPillText: {
    fontSize: 11,
    fontFamily: FONTS.sansSemibold,
  },
  mainTitleEn: {
    fontSize: 22,
    fontFamily: FONTS.sansSemibold,
    lineHeight: 28,
  },
  mainTitleUr: {
    fontSize: 20,
  },
  mainTitleAr: {
    fontSize: 17,
    fontFamily: FONTS.arabicSerif,
    marginTop: 4,
  },
  summaryCard: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginVertical: 12,
  },
  summaryText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: FONTS.sans,
  },
  summaryUrduText: {
    fontSize: 14,
  },
  section: {
    marginTop: 20,
  },
  sectionHeader: {
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: FONTS.sansSemibold,
  },
  sectionCard: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 21,
    fontFamily: FONTS.sans,
  },
  urduBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  urduBoxTitle: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
    marginBottom: 6,
  },
  urduBoxText: {
    fontSize: 14,
  },
  confidenceBox: {
    marginTop: 10,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  confidenceLabel: {
    fontSize: 11,
    fontFamily: FONTS.sansSemibold,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  confidenceText: {
    fontSize: 12.5,
    fontFamily: FONTS.sans,
  },
  timelineCard: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  timelineHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scientistName: {
    fontSize: 15,
    fontFamily: FONTS.sansSemibold,
  },
  yearPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 1,
  },
  yearText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  institutionText: {
    fontSize: 12,
    fontFamily: FONTS.sans,
    marginTop: 2,
    marginBottom: 6,
  },
  discoveryDesc: {
    fontSize: 13,
    lineHeight: 19,
    fontFamily: FONTS.sans,
  },
  discoveryDescUrdu: {
    fontSize: 13,
  },
  citationRow: {
    marginTop: 8,
    alignItems: 'center',
    gap: 6,
  },
  citationText: {
    fontSize: 11.5,
    fontFamily: FONTS.sansSemibold,
  },
  ayahItemWrapper: {
    marginBottom: 16,
  },
  relevanceBox: {
    marginTop: -4,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    borderWidth: 1,
    borderTopWidth: 0,
    padding: 12,
  },
  relevanceText: {
    fontSize: 12.5,
    lineHeight: 18,
    fontFamily: FONTS.sans,
  },
  readInContextBtn: {
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    alignSelf: 'flex-start',
    alignItems: 'center',
  },
  readInContextText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  hadithCard: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
  },
  hadithHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  hadithCollection: {
    fontSize: 13,
    fontFamily: FONTS.sansSemibold,
  },
  gradePill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  gradeText: {
    fontSize: 11,
    fontFamily: FONTS.sansSemibold,
  },
  hadithArabic: {
    fontSize: 19,
    fontFamily: FONTS.arabicSerif,
    lineHeight: 32,
    textAlign: 'right',
    marginBottom: 8,
  },
  hadithTranslationEn: {
    fontSize: 13,
    lineHeight: 19,
    fontStyle: 'italic',
    fontFamily: FONTS.sans,
  },
  hadithTranslationUr: {
    fontSize: 14,
  },
  hadithRelevance: {
    marginTop: 10,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  hadithRelevanceText: {
    fontSize: 12,
    fontFamily: FONTS.sans,
    lineHeight: 17,
  },
  objectionCard: {
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
    overflow: 'hidden',
  },
  objectionQuestionRow: {
    padding: 14,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  objectionQuestionText: {
    fontSize: 13.5,
    lineHeight: 19,
  },
  objectionAnswerBox: {
    padding: 14,
    borderTopWidth: 1,
  },
  objectionAnswerText: {
    fontSize: 13,
    lineHeight: 19,
  },
  tafsirCard: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  tafsirHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  scholarName: {
    fontSize: 14,
    fontFamily: FONTS.sansSemibold,
  },
  tafsirRef: {
    fontSize: 12,
    fontFamily: FONTS.sans,
  },
  tafsirQuote: {
    fontSize: 13,
    lineHeight: 19,
    fontStyle: 'italic',
  },
  tafsirSource: {
    fontSize: 11.5,
    fontFamily: FONTS.sans,
    marginTop: 6,
  },
});
