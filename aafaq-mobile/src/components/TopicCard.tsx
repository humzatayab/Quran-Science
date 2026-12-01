import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Topic, CategoryMeta } from '../types';
import { TOPIC_IMAGES } from '../lib/imageAssets';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { BookOpen, Calendar, ArrowRight, ArrowLeft, Sparkles, ShieldCheck } from 'lucide-react-native';

export interface TopicCardProps {
  topic: Topic;
  categoryMeta?: CategoryMeta;
  onPress: () => void;
}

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

const CORRELATION_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  explicit: {
    bg: 'rgba(16, 185, 129, 0.12)',
    text: '#10B981',
    border: 'rgba(16, 185, 129, 0.3)',
  },
  indicative: {
    bg: 'rgba(245, 158, 11, 0.12)',
    text: '#F59E0B',
    border: 'rgba(245, 158, 11, 0.3)',
  },
  debated: {
    bg: 'rgba(139, 92, 246, 0.12)',
    text: '#8B5CF6',
    border: 'rgba(139, 92, 246, 0.3)',
  },
};

const SCIENCE_STATUS_LABELS: Record<string, { en: string; ur: string }> = {
  established: { en: 'Established', ur: 'مسلّمہ سائنسی حقیقت' },
  'accepted-theory': { en: 'Accepted Theory', ur: 'مقبول سائنسی نظریہ' },
  'active-research': { en: 'Active Research', ur: 'زیرِ تحقیق سائنسی موضوع' },
};

export const TopicCard: React.FC<TopicCardProps> = ({ topic, categoryMeta, onPress }) => {
  const { theme, language, urduFont } = useSettings();

  const activeTheme: ThemeColors =
    theme === 'sepia'
      ? SEPIA_THEME
      : theme === 'dark'
      ? DARK_THEME
      : LIGHT_THEME;

  const t = getStrings(language);
  const isRTL = isRTLLanguage(language);

  const categoryColor = CATEGORY_COLORS[topic.category] || activeTheme.brandGreen;
  const correlation = CORRELATION_COLORS[topic.interpretationStrength] || CORRELATION_COLORS.indicative;
  const statusInfo = SCIENCE_STATUS_LABELS[topic.scienceStatus] || SCIENCE_STATUS_LABELS.established;

  const categoryTitle =
    categoryMeta?.title[language] ||
    categoryMeta?.title.en ||
    topic.category.toUpperCase();

  const ayatCount = topic.ayat?.length || 0;
  const hadithCount = topic.hadith?.length || 0;
  const isHadithOnly = ayatCount === 0 && hadithCount > 0;

  // Milestone year from first discovery
  const milestoneYear = topic.discovery?.[0]?.year;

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
      onPress={onPress}
    >
      {TOPIC_IMAGES[topic.slug] && (
        <Image
          source={TOPIC_IMAGES[topic.slug]}
          style={styles.topicThumb}
          resizeMode="cover"
        />
      )}
      <View style={styles.cardInner}>
      {/* Top Header Row: Category Tag, Evidence Type, and Badges */}
      <View style={[styles.headerRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <View style={[styles.tagsContainer, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          {/* Category Pill */}
          <View
            style={[
              styles.categoryPill,
              {
                backgroundColor: `${categoryColor}18`,
                borderColor: `${categoryColor}40`,
              },
            ]}
          >
            <View style={[styles.categoryDot, { backgroundColor: categoryColor }]} />
            <Text
              style={[
                styles.categoryText,
                { color: categoryColor },
                language === 'ur' && getUrduTextStyle(urduFont, 11),
              ]}
              numberOfLines={1}
            >
              {categoryTitle}
            </Text>
          </View>

          {/* Evidence Type Tag (if present) */}
          {topic.evidenceType && (
            <View
              style={[
                styles.evidenceTag,
                {
                  backgroundColor: activeTheme.surfaceElevated,
                  borderColor: activeTheme.border,
                },
              ]}
            >
              <Text style={[styles.evidenceText, { color: activeTheme.textMuted }]}>
                {topic.evidenceType}
              </Text>
            </View>
          )}
        </View>

        {/* Correlation Badge */}
        <View
          style={[
            styles.correlationBadge,
            {
              backgroundColor: correlation.bg,
              borderColor: correlation.border,
            },
          ]}
        >
          <Text style={[styles.correlationText, { color: correlation.text }]}>
            {topic.interpretationStrength === 'explicit'
              ? t.explicit
              : topic.interpretationStrength === 'debated'
              ? t.debated
              : t.indicative}
          </Text>
        </View>
      </View>

      {/* Main Title Section */}
      <View style={styles.titleSection}>
        {/* English Title */}
        <Text
          style={[
            styles.titleEn,
            { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
          ]}
        >
          {topic.title.en}
        </Text>

        {/* Urdu Title (Generous line height, no glyph clipping) */}
        {topic.title.ur && (
          <Text
            style={[
              styles.titleUr,
              getUrduTextStyle(urduFont, 16),
              {
                color: activeTheme.brandGold,
                textAlign: isRTL ? 'right' : 'left',
                marginTop: 4,
              },
            ]}
          >
            {topic.title.ur}
          </Text>
        )}

        {/* Arabic Title */}
        {topic.title.ar && (
          <Text
            style={[
              styles.titleAr,
              {
                color: activeTheme.textMuted,
                textAlign: isRTL ? 'right' : 'left',
              },
            ]}
          >
            {topic.title.ar}
          </Text>
        )}
      </View>

      {/* Summary Snippet */}
      <Text
        style={[
          styles.summary,
          {
            color: activeTheme.textMuted,
            textAlign: isRTL ? 'right' : 'left',
          },
        ]}
        numberOfLines={3}
      >
        {topic.summary.en}
      </Text>

      {/* Footer Info Row */}
      <View
        style={[
          styles.footerRow,
          {
            borderTopColor: activeTheme.border,
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        {/* Scripture / Evidence Count */}
        <View style={[styles.metaItems, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          {isHadithOnly ? (
            <View style={[styles.metaItem, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <BookOpen size={14} color={activeTheme.brandGreen} />
              <Text style={[styles.metaText, { color: activeTheme.textMuted }]}>
                {hadithCount} {hadithCount === 1 ? t.hadith : t.hadiths}
              </Text>
            </View>
          ) : (
            <View style={[styles.metaItem, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <BookOpen size={14} color={activeTheme.brandGreen} />
              <Text style={[styles.metaText, { color: activeTheme.textMuted }]}>
                {ayatCount} {ayatCount === 1 ? t.ayah : t.ayat}
                {hadithCount > 0 ? ` • ${hadithCount} ${t.hadith}` : ''}
              </Text>
            </View>
          )}

          {milestoneYear && (
            <View style={[styles.metaItem, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <Calendar size={13} color={activeTheme.textMuted} />
              <Text style={[styles.metaText, { color: activeTheme.textMuted }]}>
                {milestoneYear}
              </Text>
            </View>
          )}
        </View>

        {/* Read Topic Button */}
        <View style={[styles.readBtn, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          <Text style={[styles.readBtnText, { color: activeTheme.brandGreen }]}>
            {t.readTopic}
          </Text>
          {isRTL ? (
            <ArrowLeft size={14} color={activeTheme.brandGreen} style={{ marginRight: 4 }} />
          ) : (
            <ArrowRight size={14} color={activeTheme.brandGreen} style={{ marginLeft: 4 }} />
          )}
        </View>
      </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 12,
  },
  topicThumb: {
    width: '100%',
    height: 132,
    backgroundColor: '#09120F',
  },
  cardInner: {
    padding: 16,
  },
  headerRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  tagsContainer: {
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  categoryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
  categoryText: {
    fontSize: 11,
    fontFamily: FONTS.sansSemibold,
  },
  evidenceTag: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  evidenceText: {
    fontSize: 10,
    textTransform: 'uppercase',
    fontFamily: FONTS.sansSemibold,
  },
  correlationBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    borderWidth: 1,
  },
  correlationText: {
    fontSize: 11,
    fontFamily: FONTS.sansSemibold,
  },
  titleSection: {
    marginBottom: 8,
  },
  titleEn: {
    fontSize: 17,
    fontFamily: FONTS.sansSemibold,
    lineHeight: 22,
  },
  titleUr: {
    fontSize: 16,
  },
  titleAr: {
    fontSize: 15,
    fontFamily: FONTS.arabicSerif,
    marginTop: 2,
  },
  summary: {
    fontSize: 13,
    lineHeight: 19,
    fontFamily: FONTS.sans,
    marginBottom: 12,
  },
  footerRow: {
    paddingTop: 10,
    borderTopWidth: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaItems: {
    alignItems: 'center',
    gap: 12,
  },
  metaItem: {
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    fontFamily: FONTS.sans,
  },
  readBtn: {
    alignItems: 'center',
  },
  readBtnText: {
    fontSize: 12.5,
    fontFamily: FONTS.sansSemibold,
  },
});
