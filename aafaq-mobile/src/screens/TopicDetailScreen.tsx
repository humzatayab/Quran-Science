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
import { TopicAudioPlayer } from '../components/TopicAudioPlayer';
import { UrduExplanationDropdown } from '../components/UrduExplanationDropdown';
import { ScreenHeroBanner } from '../components/ScreenHeroBanner';
import { TOPIC_IMAGES } from '../lib/imageAssets';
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
  Compass,
  Layers,
  HelpCircle,
  Award,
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
        contentContainerStyle={[styles.contentContainer, { paddingBottom: Math.max(insets.bottom, 24) + 60 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Topic Artwork Banner */}
        <ScreenHeroBanner
          imageSource={TOPIC_IMAGES[topic.slug]}
          badgeText={topic.category.replace('-', ' ').toUpperCase()}
          title={topic.title.en}
          urduTitle={topic.title.ur}
        />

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
              getUrduTextStyle(urduFont, 22),
              {
                color: activeTheme.brandGreen,
                textAlign: isRTL ? 'right' : 'left',
                marginTop: 6,
                lineHeight: 38,
              },
            ]}
          >
            {topic.title.ur}
          </Text>
        )}

        {topic.title.ar && (
          <View style={styles.arabicTitleBadge}>
            <View style={[styles.goldDot, { backgroundColor: activeTheme.brandGold }]} />
            <Text
              style={[
                styles.mainTitleAr,
                { color: activeTheme.brandGold },
              ]}
            >
              {topic.title.ar}
            </Text>
          </View>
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
                getUrduTextStyle(urduFont, 15),
                {
                  color: activeTheme.textMuted,
                  textAlign: isRTL ? 'right' : 'left',
                  marginTop: 10,
                  lineHeight: 28,
                },
              ]}
            >
              {topic.summary.ur}
            </Text>
          )}
        </View>

        {/* Health Disclaimer if applicable */}
        {isHealthTopic && <HealthDisclaimer />}

        {/* Interactive Story Audio Player */}
        <TopicAudioPlayer
          topicId={topic.id}
          topicTitleEn={topic.title.en}
          topicTitleUr={topic.title.ur}
        />

        {/* ========================================================================= */}
        {/* STEP 1: Scientific Background & Empirical Mechanism                       */}
        {/* ========================================================================= */}
        <View style={styles.section}>
          <View style={[styles.stepBanner, { backgroundColor: `${activeTheme.brandGreen}12`, borderColor: activeTheme.brandGreen }]}>
            <View style={[styles.stepNumberBadge, { backgroundColor: activeTheme.brandGreen }]}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.stepBannerTitle, { color: activeTheme.brandGreen }]}>
                STEP 1: EMPIRICAL SCIENCE & MECHANISM
              </Text>
              <Text
                style={[
                  styles.stepBannerSubtitleUr,
                  getUrduTextStyle(urduFont, 14),
                  { color: activeTheme.text },
                ]}
              >
                سائنسی پس منظر اور مشاہداتی نظام
              </Text>
            </View>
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

            {/* Dedicated High-Legibility Urdu Scientific Explanation */}
            {topic.scienceExplanation.ur && (
              <View
                style={[
                  styles.urduBox,
                  { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
                ]}
              >
                <View style={styles.urduBoxHeader}>
                  <View style={[styles.greenDot, { backgroundColor: activeTheme.brandGreen }]} />
                  <Text
                    style={[
                      styles.urduBoxTitle,
                      { color: activeTheme.brandGreen, textAlign: isRTL ? 'right' : 'left' },
                    ]}
                  >
                    سائنسی تصریح و پس منظر (Urdu Scientific Summary)
                  </Text>
                </View>

                <Text
                  style={[
                    styles.urduBoxText,
                    getUrduTextStyle(urduFont, 15),
                    { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left', lineHeight: 32 },
                  ]}
                >
                  {topic.scienceExplanation.ur}
                </Text>
              </View>
            )}

            {/* Easy Explanation Dropdown (Roman Urdu, Aasan Urdu, English) */}
            <UrduExplanationDropdown topicSlug={topic.slug} />

            {/* Scientific Boundaries and Limits */}
            {topic.confidenceNotes && (
              <View
                style={[
                  styles.confidenceBox,
                  { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
                ]}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <ShieldCheck size={14} color={activeTheme.brandGold} />
                  <Text style={[styles.confidenceLabel, { color: activeTheme.brandGold }]}>
                    {language === 'ur' ? 'سائنسی دائرہ کار و حدود:' : 'Scope & Boundaries (تحقیقی حدود):'}
                  </Text>
                </View>
                <Text style={[styles.confidenceText, { color: activeTheme.text }]}>
                  {(topic.confidenceNotes as any)[language] || topic.confidenceNotes.en}
                </Text>
                {topic.confidenceNotes.ur && (
                  <Text
                    style={[
                      styles.confidenceTextUrdu,
                      getUrduTextStyle(urduFont, 13),
                      { color: activeTheme.textMuted, marginTop: 4, lineHeight: 24 },
                    ]}
                  >
                    {topic.confidenceNotes.ur}
                  </Text>
                )}
              </View>
            )}
          </View>
        </View>

        {/* ========================================================================= */}
        {/* STEP 2: Empirical Discoveries & Timeline Milestones                       */}
        {/* ========================================================================= */}
        {topic.discovery && topic.discovery.length > 0 && (
          <View style={styles.section}>
            <View style={[styles.stepBanner, { backgroundColor: 'rgba(59, 130, 246, 0.1)', borderColor: '#3B82F6' }]}>
              <View style={[styles.stepNumberBadge, { backgroundColor: '#3B82F6' }]}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.stepBannerTitle, { color: '#3B82F6' }]}>
                  STEP 2: DISCOVERY TIMELINE & HISTORICAL RECORD
                </Text>
                <Text
                  style={[
                    styles.stepBannerSubtitleUr,
                    getUrduTextStyle(urduFont, 14),
                    { color: activeTheme.text },
                  ]}
                >
                  سائنسی دریافت کے تاریخی سنگ میل
                </Text>
              </View>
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
                      getUrduTextStyle(urduFont, 14),
                      {
                        color: activeTheme.textMuted,
                        textAlign: isRTL ? 'right' : 'left',
                        marginTop: 8,
                        lineHeight: 26,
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

        {/* ========================================================================= */}
        {/* STEP 3: Verified Scripture References (Quran & Hadith)                    */}
        {/* ========================================================================= */}
        <View style={styles.section}>
          <View style={[styles.stepBanner, { backgroundColor: `${activeTheme.brandGold}15`, borderColor: activeTheme.brandGold }]}>
            <View style={[styles.stepNumberBadge, { backgroundColor: activeTheme.brandGold }]}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.stepBannerTitle, { color: activeTheme.brandGold }]}>
                STEP 3: VERIFIED SCRIPTURAL REFERENCES
              </Text>
              <Text
                style={[
                  styles.stepBannerSubtitleUr,
                  getUrduTextStyle(urduFont, 14),
                  { color: activeTheme.text },
                ]}
              >
                قرآنی آیات اور صحیح احادیثِ نبویہ
              </Text>
            </View>
          </View>

          {/* Quranic Ayat */}
          {topic.ayat && topic.ayat.length > 0 && (
            <View style={{ marginBottom: 12 }}>
              <View style={[styles.subSectionHeading, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <BookOpen size={16} color={activeTheme.brandGreen} />
                <Text style={[styles.subSectionTitleText, { color: activeTheme.text }]}>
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

          {/* Authentic Hadith */}
          {topic.hadith && topic.hadith.length > 0 && (
            <View style={{ marginTop: 8 }}>
              <View style={[styles.subSectionHeading, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <BookOpen size={16} color={activeTheme.brandGold} />
                <Text style={[styles.subSectionTitleText, { color: activeTheme.text }]}>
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
                          lineHeight: 26,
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
        </View>

        {/* ========================================================================= */}
        {/* STEP 4: Classical Tafsir Synthesis, Boundaries & Objections               */}
        {/* ========================================================================= */}
        <View style={styles.section}>
          <View style={[styles.stepBanner, { backgroundColor: 'rgba(139, 92, 246, 0.1)', borderColor: '#8B5CF6' }]}>
            <View style={[styles.stepNumberBadge, { backgroundColor: '#8B5CF6' }]}>
              <Text style={styles.stepNumberText}>4</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.stepBannerTitle, { color: '#8B5CF6' }]}>
                STEP 4: SCHOLARLY TAFSIR & EPISTEMIC HARMONY
              </Text>
              <Text
                style={[
                  styles.stepBannerSubtitleUr,
                  getUrduTextStyle(urduFont, 14),
                  { color: activeTheme.text },
                ]}
              >
                کلاسیکی تفاسیر اور علمی تحقیق
              </Text>
            </View>
          </View>

          {/* Classical Tafsir Notes */}
          {topic.tafsirSnippets && topic.tafsirSnippets.length > 0 && (
            <View style={{ marginBottom: 16 }}>
              <View style={[styles.subSectionHeading, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <BookOpen size={16} color={activeTheme.brandGreen} />
                <Text style={[styles.subSectionTitleText, { color: activeTheme.text }]}>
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
                      language === 'ur' && getUrduTextStyle(urduFont, 14),
                      {
                        color: activeTheme.text,
                        textAlign: isRTL ? 'right' : 'left',
                        fontFamily: FONTS.sans,
                        lineHeight: 26,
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

          {/* Epistemic Objections & Alternative Views Accordion */}
          {topic.objections && topic.objections.length > 0 && (
            <View style={{ marginBottom: 16 }}>
              <View style={[styles.subSectionHeading, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <ShieldCheck size={16} color={activeTheme.brandGreen} />
                <Text style={[styles.subSectionTitleText, { color: activeTheme.text }]}>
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
                            language === 'ur' && getUrduTextStyle(urduFont, 14),
                            {
                              color: activeTheme.text,
                              textAlign: isRTL ? 'right' : 'left',
                              fontFamily: FONTS.sans,
                              lineHeight: 24,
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

          {/* Interactive Quiz Section */}
          {topic.quiz && topic.quiz.length > 0 && (
            <View style={{ marginTop: 8 }}>
              <View style={[styles.subSectionHeading, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <Sparkles size={16} color={activeTheme.brandGold} />
                <Text style={[styles.subSectionTitleText, { color: activeTheme.text }]}>
                  {t.takeQuiz}
                </Text>
              </View>

              <QuizView questions={topic.quiz} />
            </View>
          )}
        </View>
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
    fontFamily: FONTS.sansMedium,
  },
  mainTitleEn: {
    fontSize: 22,
    fontFamily: FONTS.sansBold,
    lineHeight: 28,
  },
  mainTitleUr: {
    fontSize: 22,
  },
  arabicTitleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  goldDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  mainTitleAr: {
    fontSize: 16,
    fontFamily: FONTS.quranArabic,
  },
  summaryCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginTop: 14,
  },
  summaryText: {
    fontSize: 13.5,
    fontFamily: FONTS.sans,
    lineHeight: 21,
  },
  summaryUrduText: {
    fontSize: 14,
  },
  section: {
    marginTop: 22,
  },
  stepBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1.5,
    marginBottom: 12,
  },
  stepNumberBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    fontSize: 14,
    fontFamily: FONTS.sansBold,
    color: '#FFFFFF',
  },
  stepBannerTitle: {
    fontSize: 11,
    fontFamily: FONTS.sansBold,
    letterSpacing: 0.5,
  },
  stepBannerSubtitleUr: {
    fontSize: 14,
    marginTop: 2,
  },
  subSectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
    marginTop: 6,
  },
  subSectionTitleText: {
    fontSize: 14,
    fontFamily: FONTS.sansBold,
  },
  sectionCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
  },
  bodyText: {
    fontSize: 13.5,
    fontFamily: FONTS.sans,
    lineHeight: 21,
  },
  urduBox: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    marginTop: 14,
  },
  urduBoxHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  urduBoxTitle: {
    fontSize: 12,
    fontFamily: FONTS.sansBold,
  },
  urduBoxText: {
    fontSize: 15,
  },
  confidenceBox: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 12,
    marginTop: 14,
  },
  confidenceLabel: {
    fontSize: 11,
    fontFamily: FONTS.sansBold,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  confidenceText: {
    fontSize: 12.5,
    fontFamily: FONTS.sans,
    lineHeight: 19,
    marginTop: 4,
  },
  confidenceTextUrdu: {
    fontSize: 13,
  },
  timelineCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
  },
  timelineHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  scientistName: {
    fontSize: 14,
    fontFamily: FONTS.sansBold,
  },
  yearPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  yearText: {
    fontSize: 11,
    fontFamily: FONTS.sansSemibold,
  },
  institutionText: {
    fontSize: 11.5,
    fontFamily: FONTS.sans,
    marginBottom: 6,
  },
  discoveryDesc: {
    fontSize: 13,
    fontFamily: FONTS.sans,
    lineHeight: 20,
  },
  discoveryDescUrdu: {
    fontSize: 14,
  },
  citationRow: {
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },
  citationText: {
    fontSize: 11,
    fontFamily: FONTS.sansMedium,
  },
  ayahItemWrapper: {
    marginBottom: 14,
  },
  relevanceBox: {
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    borderWidth: 1,
    borderTopWidth: 0,
    padding: 12,
    marginTop: -4,
  },
  relevanceText: {
    fontSize: 12.5,
    fontFamily: FONTS.sans,
    lineHeight: 19,
    marginBottom: 8,
  },
  readInContextBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  readInContextText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  hadithCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
  },
  hadithHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  hadithCollection: {
    fontSize: 13,
    fontFamily: FONTS.sansBold,
  },
  gradePill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  gradeText: {
    fontSize: 10.5,
    fontFamily: FONTS.sansSemibold,
  },
  hadithArabic: {
    fontSize: 16,
    fontFamily: FONTS.quranArabic,
    textAlign: 'right',
    lineHeight: 28,
    marginBottom: 8,
  },
  hadithTranslationEn: {
    fontSize: 13,
    fontFamily: FONTS.sans,
    lineHeight: 20,
  },
  hadithTranslationUr: {
    fontSize: 14,
  },
  hadithRelevance: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 8,
    marginTop: 8,
  },
  hadithRelevanceText: {
    fontSize: 11.5,
    fontFamily: FONTS.sans,
    lineHeight: 18,
  },
  objectionCard: {
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
    overflow: 'hidden',
  },
  objectionQuestionRow: {
    padding: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  objectionQuestionText: {
    fontSize: 13,
    lineHeight: 19,
  },
  objectionAnswerBox: {
    padding: 12,
    borderTopWidth: 1,
  },
  objectionAnswerText: {
    fontSize: 12.5,
    lineHeight: 20,
  },
  tafsirCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    marginBottom: 8,
  },
  tafsirHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  scholarName: {
    fontSize: 13,
    fontFamily: FONTS.sansBold,
  },
  tafsirRef: {
    fontSize: 11,
    fontFamily: FONTS.sans,
  },
  tafsirQuote: {
    fontSize: 13,
    fontStyle: 'italic',
  },
  tafsirSource: {
    fontSize: 11,
    fontFamily: FONTS.sansMedium,
    marginTop: 6,
  },
});
