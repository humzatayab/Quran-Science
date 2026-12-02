import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSettings } from '../store/useSettings';
import { usePathProgress } from '../store/usePathProgress';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { getLearningPath, getTopicBySlug } from '../lib/dataLoader';
import { LearningPath, LearningPathStep, ResolvedTopic } from '../types';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  ChevronRight,
  History,
} from 'lucide-react-native';

const STEP_TYPE_LABELS: Record<string, { label: string; color: string }> = {
  quran: { label: 'QURAN', color: '#10B981' },
  dua: { label: 'DUA', color: '#14B8A6' },
  topic: { label: 'STUDY', color: '#F59E0B' },
  ikhtilaf: { label: 'IKHTILAF', color: '#3B82F6' },
};

export const PathDetailScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'PathDetail'>>();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();
  const { isStepCompleted, toggleStepCompletion, getPathProgress, lastSeen, recordLastSeen } =
    usePathProgress();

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

  const topics: ResolvedTopic[] = useMemo(() => {
    if (!path) return [];
    return path.topicIds
      .map((id) => getTopicBySlug(id))
      .filter((item): item is ResolvedTopic => !!item);
  }, [path]);

  const phaseGroups = useMemo(() => {
    if (!path?.steps || path.steps.length === 0) return [];
    const groups: Array<{
      phaseEn: string;
      phaseUr: string;
      phaseRoman?: string;
      items: Array<{ step: LearningPathStep; globalIndex: number }>;
    }> = [];
    path.steps.forEach((step, idx) => {
      const last = groups[groups.length - 1];
      if (!last || last.phaseEn !== step.phase.en) {
        groups.push({
          phaseEn: step.phase.en,
          phaseUr: step.phase.ur,
          phaseRoman: step.phase.romanUr,
          items: [{ step, globalIndex: idx }],
        });
      } else {
        last.items.push({ step, globalIndex: idx });
      }
    });
    return groups;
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

  const progress = getPathProgress(path);

  const openStep = (step: LearningPathStep) => {
    recordLastSeen({
      pathId: path.id,
      pathTitleEn: path.title.en,
      stepId: step.id,
      stepTitleEn: step.title.en,
      stepType: step.type,
      ref: step.ref,
    });

    if (step.type === 'quran') {
      const [sStr, aStr] = step.ref.split(':');
      navigation.navigate('SurahReader', {
        surah: parseInt(sStr || '1', 10),
        initialAyah: parseInt(aStr || '1', 10),
      });
    } else if (step.type === 'dua') {
      navigation.navigate('DuaDetail', { slug: step.ref });
    } else if (step.type === 'ikhtilaf') {
      navigation.navigate('IkhtilafDetail', { slug: step.ref });
    } else {
      navigation.navigate('TopicDetail', { slug: step.ref });
    }
  };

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
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} accessibilityLabel="Back">
          {isRTL ? <ArrowRight size={22} color={activeTheme.text} /> : <ArrowLeft size={22} color={activeTheme.text} />}
        </TouchableOpacity>

        <Text
          style={[styles.headerTitle, { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' }]}
          numberOfLines={1}
        >
          {path.title[language] || path.title.en}
        </Text>

        <Text style={{ fontSize: 12, fontFamily: FONTS.sansBold, color: activeTheme.brandGreen }}>
          {progress.percent}%
        </Text>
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
          <Text style={[styles.trackTitleEn, { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' }]}>
            {path.title.en}
          </Text>

          {path.title.ur && (
            <Text
              style={[
                styles.trackTitleUr,
                getUrduTextStyle(urduFont, 18),
                { color: activeTheme.brandGold, textAlign: isRTL ? 'right' : 'left', marginTop: 4 },
              ]}
            >
              {path.title.ur}
            </Text>
          )}

          <Text style={[styles.trackDesc, { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' }]}>
            {path.description[language] || path.description.en}
          </Text>

          <View style={[styles.trackMetaRow, { flexDirection: isRTL ? 'row-reverse' : 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
            <View style={[styles.trackCountPill, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
              <Text style={[styles.trackCountText, { color: activeTheme.brandGreen }]}>
                {progress.completed} / {progress.total} {language === 'ur' ? 'مکمل' : 'Steps Completed'}
              </Text>
            </View>
          </View>

          <View style={{ height: 6, borderRadius: 3, backgroundColor: activeTheme.border, marginTop: 12, overflow: 'hidden' }}>
            <View style={{ height: '100%', width: `${progress.percent}%`, backgroundColor: activeTheme.brandGreen, borderRadius: 3 }} />
          </View>
        </View>

        {/* Steps List */}
        <View style={styles.stepsHeader}>
          <Text style={[styles.stepsHeading, { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' }]}>
            {language === 'ur' ? 'مرحلہ وار رہنمائی:' : 'Guided Flow (Check off as you complete):'}
          </Text>
        </View>

        {phaseGroups.length > 0 ? (
          phaseGroups.map((group) => (
            <View key={group.phaseEn} style={{ marginBottom: 18 }}>
              <View
                style={{
                  padding: 12,
                  borderRadius: 12,
                  backgroundColor: activeTheme.brandGreenMuted,
                  borderColor: activeTheme.brandGreen,
                  borderWidth: 1,
                  marginBottom: 10,
                }}
              >
                <Text style={{ fontSize: 13.5, fontFamily: FONTS.sansBold, color: activeTheme.brandGreen }}>
                  {group.phaseEn}
                </Text>
                {group.phaseRoman ? (
                  <Text style={{ fontSize: 11.5, color: activeTheme.textMuted, marginTop: 2 }}>{group.phaseRoman}</Text>
                ) : null}
                <Text style={[getUrduTextStyle(urduFont, 14), { color: activeTheme.brandGreen, textAlign: 'right', marginTop: 2 }]}>
                  {group.phaseUr}
                </Text>
              </View>

              {group.items.map(({ step, globalIndex }) => {
                const completed = isStepCompleted(step.id, step.type === 'topic' ? step.ref : undefined);
                const isLastSeen = lastSeen?.pathId === path.id && lastSeen?.stepId === step.id;
                const badge = STEP_TYPE_LABELS[step.type] || STEP_TYPE_LABELS.topic;

                return (
                  <View
                    key={step.id}
                    style={[
                      styles.stepCard,
                      {
                        backgroundColor: activeTheme.surface,
                        borderColor: completed ? activeTheme.brandGreen : isLastSeen ? activeTheme.brandGold : activeTheme.border,
                      },
                    ]}
                  >
                    <View style={[styles.stepCardRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                      <TouchableOpacity
                        onPress={() => toggleStepCompletion(step.id)}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                        style={{ padding: 2 }}
                      >
                        {completed ? (
                          <CheckCircle2 size={22} color={activeTheme.brandGreen} />
                        ) : (
                          <Circle size={22} color={activeTheme.textMuted} />
                        )}
                      </TouchableOpacity>

                      <TouchableOpacity
                        activeOpacity={0.7}
                        style={{ flex: 1, marginHorizontal: 12 }}
                        onPress={() => openStep(step)}
                      >
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                          <Text style={{ fontSize: 11, fontFamily: FONTS.sansBold, color: activeTheme.textMuted }}>
                            Step {globalIndex + 1}
                          </Text>
                          <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, backgroundColor: `${badge.color}22` }}>
                            <Text style={{ fontSize: 10, fontFamily: FONTS.sansBold, color: badge.color }}>{badge.label}</Text>
                          </View>
                          {isLastSeen && (
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, backgroundColor: activeTheme.brandGoldMuted }}>
                              <History size={10} color={activeTheme.brandGold} />
                              <Text style={{ fontSize: 10, fontFamily: FONTS.sansBold, color: activeTheme.brandGold }}>LAST SEEN</Text>
                            </View>
                          )}
                        </View>

                        <Text style={[styles.stepTopicEn, { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' }]}>
                          {step.title.en}
                        </Text>

                        {step.title.ur ? (
                          <Text
                            style={[
                              styles.stepTopicUr,
                              getUrduTextStyle(urduFont, 14),
                              { color: activeTheme.brandGold, textAlign: isRTL ? 'right' : 'left', marginTop: 2 },
                            ]}
                          >
                            {step.title.ur}
                          </Text>
                        ) : null}

                        <Text style={{ fontSize: 11.5, color: activeTheme.textMuted, marginTop: 4, lineHeight: 16 }}>
                          {step.guidance.romanUr || step.guidance.en}
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity onPress={() => openStep(step)} style={{ padding: 4 }}>
                        {isRTL ? <ArrowLeft size={16} color={activeTheme.textMuted} /> : <ChevronRight size={18} color={activeTheme.textMuted} />}
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              })}
            </View>
          ))
        ) : (
          topics.map((topic, index) => {
            const stepNum = index + 1;
            const ayatCount = topic.ayat?.length || 0;
            const hadithCount = topic.hadith?.length || 0;
            const completed = isStepCompleted(topic.id);

            return (
              <TouchableOpacity
                key={topic.slug}
                activeOpacity={0.7}
                style={[
                  styles.stepCard,
                  {
                    backgroundColor: activeTheme.surface,
                    borderColor: completed ? activeTheme.brandGreen : activeTheme.border,
                  },
                ]}
                onPress={() => {
                  recordLastSeen({
                    pathId: path.id,
                    pathTitleEn: path.title.en,
                    stepId: topic.id,
                    stepTitleEn: topic.title.en,
                    stepType: 'topic',
                    ref: topic.slug,
                  });
                  navigation.navigate('TopicDetail', { slug: topic.slug });
                }}
              >
                <View style={[styles.stepCardRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                  <TouchableOpacity
                    onPress={() => toggleStepCompletion(topic.id)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    {completed ? (
                      <CheckCircle2 size={22} color={activeTheme.brandGreen} />
                    ) : (
                      <View
                        style={[
                          styles.stepCircle,
                          { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
                        ]}
                      >
                        <Text style={[styles.stepNumText, { color: activeTheme.brandGreen }]}>{stepNum}</Text>
                      </View>
                    )}
                  </TouchableOpacity>

                  <View style={{ flex: 1, marginHorizontal: 12 }}>
                    <Text style={[styles.stepTopicEn, { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' }]}>
                      {topic.title.en}
                    </Text>

                    {topic.title.ur && (
                      <Text
                        style={[
                          styles.stepTopicUr,
                          getUrduTextStyle(urduFont, 14),
                          { color: activeTheme.brandGold, textAlign: isRTL ? 'right' : 'left', marginTop: 2 },
                        ]}
                      >
                        {topic.title.ur}
                      </Text>
                    )}

                    <View style={[styles.stepMetaRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                      <Text style={[styles.stepCategory, { color: activeTheme.textMuted }]}>
                        {topic.category.toUpperCase()}
                      </Text>
                      <Text style={[styles.stepCategory, { color: activeTheme.textMuted }]}>•</Text>
                      <Text style={[styles.stepCount, { color: activeTheme.brandGreen }]}>
                        {ayatCount > 0 ? `${ayatCount} ${t.ayat}` : `${hadithCount} ${t.hadith}`}
                      </Text>
                    </View>
                  </View>

                  {isRTL ? <ArrowLeft size={16} color={activeTheme.textMuted} /> : <ChevronRight size={18} color={activeTheme.textMuted} />}
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: { width: 36, height: 36, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { flex: 1, fontSize: 16, fontFamily: FONTS.sansSemibold, marginHorizontal: 10 },
  content: { paddingHorizontal: 16, paddingTop: 16 },
  bannerCard: { padding: 18, borderRadius: 16, borderWidth: 1, marginBottom: 20 },
  trackTitleEn: { fontSize: 20, fontFamily: FONTS.sansSemibold },
  trackTitleUr: { fontSize: 18 },
  trackDesc: { fontSize: 13.5, lineHeight: 20, fontFamily: FONTS.sans, marginTop: 8 },
  trackMetaRow: { marginTop: 14 },
  trackCountPill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, borderWidth: 1 },
  trackCountText: { fontSize: 12, fontFamily: FONTS.sansSemibold },
  stepsHeader: { marginBottom: 10 },
  stepsHeading: { fontSize: 15, fontFamily: FONTS.sansSemibold },
  stepCard: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 10 },
  stepCardRow: { alignItems: 'center' },
  stepCircle: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, justifyContent: 'center', alignItems: 'center' },
  stepNumText: { fontSize: 12.5, fontFamily: FONTS.sansSemibold },
  stepTopicEn: { fontSize: 14.5, fontFamily: FONTS.sansSemibold },
  stepTopicUr: { fontSize: 13.5 },
  stepMetaRow: { alignItems: 'center', gap: 6, marginTop: 4 },
  stepCategory: { fontSize: 11, fontFamily: FONTS.sansSemibold },
  stepCount: { fontSize: 11, fontFamily: FONTS.sansSemibold },
});
