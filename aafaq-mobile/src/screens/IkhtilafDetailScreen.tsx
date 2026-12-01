import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Linking,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { getIkhtilafTopicBySlug } from '../data/ikhtilafTopics';
import { IKHTILAF_IMAGES } from '../lib/imageAssets';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { FONTS } from '../theme/typography';
import { ArrowLeft, Scale, CheckCircle2, PlayCircle, ExternalLink, BookOpen, Award } from 'lucide-react-native';

const STEPS = [
  { num: 1, titleRoman: 'Ta’aruf', titleEn: 'What & Who' },
  { num: 2, titleRoman: 'Dalail', titleEn: 'Both Sides' },
  { num: 3, titleRoman: 'Videos', titleEn: 'Video Clips' },
  { num: 4, titleRoman: 'Tahqeeq', titleEn: 'Quran & Hadith' },
  { num: 5, titleRoman: 'Khulasa', titleEn: 'Verdict' },
];

export const IkhtilafDetailScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'IkhtilafDetail'>>();
  const systemScheme = useColorScheme();
  const { theme, language } = useSettings();

  const topic = getIkhtilafTopicBySlug(route.params.slug);
  const [langMode, setLangMode] = useState<'roman' | 'en' | 'ur'>(
    language === 'ur' ? 'ur' : 'roman'
  );
  const [activeStep, setActiveStep] = useState<number>(1);
  const [viewAll, setViewAll] = useState<boolean>(false);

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

  if (!topic) {
    return (
      <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top, justifyContent: 'center', alignItems: 'center', padding: 24 }]}>
        <Scale size={40} color={activeTheme.brandGreen} />
        <Text style={[styles.title, { color: activeTheme.text, marginTop: 12 }]}>Topic Not Found</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 14 }}>
          <Text style={{ color: activeTheme.brandGreen, fontFamily: FONTS.sansBold }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const showStep = (n: number) => viewAll || activeStep === n;

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top }]}>
      <View style={[styles.topBar, { borderBottomColor: activeTheme.border }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={20} color={activeTheme.text} />
          <Text style={[styles.backText, { color: activeTheme.text }]} numberOfLines={1}>
            {langMode === 'en' ? topic.titleEn : topic.titleRomanUr}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setViewAll(!viewAll)}
          style={[
            styles.modeBtn,
            {
              backgroundColor: viewAll ? activeTheme.brandGreenMuted : activeTheme.surface,
              borderColor: viewAll ? activeTheme.brandGreen : activeTheme.border,
            },
          ]}
        >
          <Text style={{ fontSize: 11, fontFamily: FONTS.sansBold, color: viewAll ? activeTheme.brandGreen : activeTheme.textMuted }}>
            {viewAll ? 'Step Mode' : 'View All'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom, 16) + 32 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Artwork Card */}
        <View style={[styles.heroCard, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
          {IKHTILAF_IMAGES[topic.slug] && (
            <View style={styles.heroImgWrap}>
              <Image source={IKHTILAF_IMAGES[topic.slug]} style={styles.heroImg} resizeMode="cover" />
              <View style={styles.heroImgScrim} />
              <View style={styles.heroBadges}>
                <View style={styles.catBadge}>
                  <Scale size={12} color="#FCD34D" />
                  <Text style={styles.catBadgeText}>{topic.category}</Text>
                </View>
                <Text style={styles.readTime}>{topic.readTime} • 5 Steps</Text>
              </View>
            </View>
          )}
          <View style={styles.heroBody}>
            <Text style={[styles.title, { color: activeTheme.text }]}>
              {langMode === 'en' ? topic.titleEn : topic.titleRomanUr}
            </Text>
            <Text style={[styles.titleUr, { color: activeTheme.brandGreen }]}>{topic.titleUr}</Text>
            <Text style={[styles.tagline, { color: activeTheme.textMuted }]}>
              {langMode === 'ur' ? topic.taglineUr : langMode === 'roman' ? topic.taglineRomanUr : topic.taglineEn}
            </Text>

            <View style={styles.langRow}>
              {(['roman', 'en', 'ur'] as const).map((m) => (
                <TouchableOpacity
                  key={m}
                  onPress={() => setLangMode(m)}
                  style={[
                    styles.langPill,
                    {
                      backgroundColor: langMode === m ? activeTheme.brandGreen : activeTheme.bg,
                      borderColor: activeTheme.border,
                    },
                  ]}
                >
                  <Text style={{ fontSize: 11, fontFamily: FONTS.sansBold, color: langMode === m ? '#FFF' : activeTheme.textMuted }}>
                    {m === 'roman' ? 'Roman Urdu' : m === 'en' ? 'English' : 'اردو'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Step Tabs */}
        {!viewAll && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.stepsRow}>
            {STEPS.map((s) => {
              const active = activeStep === s.num;
              return (
                <TouchableOpacity
                  key={s.num}
                  onPress={() => setActiveStep(s.num)}
                  style={[
                    styles.stepTab,
                    {
                      backgroundColor: active ? activeTheme.brandGreen : activeTheme.surface,
                      borderColor: active ? activeTheme.brandGreen : activeTheme.border,
                    },
                  ]}
                >
                  <Text style={{ fontSize: 10, fontFamily: FONTS.sansBold, color: active ? 'rgba(255,255,255,0.8)' : activeTheme.textMuted }}>
                    STEP {s.num}
                  </Text>
                  <Text style={{ fontSize: 12, fontFamily: FONTS.sansBold, color: active ? '#FFF' : activeTheme.text }}>
                    {langMode === 'en' ? s.titleEn : s.titleRoman}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}

        {/* STEP 1 */}
        {showStep(1) && (
          <View style={[styles.sectionCard, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
            <Text style={[styles.sectionTitle, { color: activeTheme.brandGreen }]}>
              Step 1 — {langMode === 'en' ? 'What Is This Issue & Who Practices It?' : 'Masla Kya Hai aur Kaun Karta Hai?'}
            </Text>
            <Text style={[styles.bodyText, { color: activeTheme.text }]}>
              {langMode === 'ur' ? topic.step1.definitionUr : langMode === 'roman' ? topic.step1.definitionRomanUr : topic.step1.definitionEn}
            </Text>
            {topic.step1.groups.map((grp, idx) => (
              <View key={idx} style={[styles.subCard, { backgroundColor: activeTheme.bg, borderColor: activeTheme.border }]}>
                <Text style={[styles.subCardTitle, { color: activeTheme.brandGold }]}>{grp.group}</Text>
                <Text style={[styles.subCardText, { color: activeTheme.textMuted }]}>
                  {langMode === 'ur' ? grp.descriptionUr : langMode === 'roman' ? grp.descriptionRomanUr : grp.descriptionEn}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* STEP 2 */}
        {showStep(2) && (
          <View style={[styles.sectionCard, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
            <Text style={[styles.sectionTitle, { color: activeTheme.brandGreen }]}>
              Step 2 — {langMode === 'en' ? 'Arguments From Both Sides' : 'Dono Taraf Ke Dalail'}
            </Text>
            {topic.step2.whyYesArguments.map((arg, idx) => (
              <View key={`y-${idx}`} style={[styles.subCard, { backgroundColor: activeTheme.bg, borderColor: activeTheme.border }]}>
                <Text style={[styles.subCardTitle, { color: activeTheme.brandGreen }]}>
                  {langMode === 'en' ? arg.titleEn : arg.titleRomanUr} ({arg.reference})
                </Text>
                <Text style={[styles.subCardText, { color: activeTheme.textMuted }]}>
                  {langMode === 'ur' ? arg.summaryUr : langMode === 'roman' ? arg.summaryRomanUr : arg.summaryEn}
                </Text>
              </View>
            ))}
            {topic.step2.whyNotArguments.map((arg, idx) => (
              <View key={`n-${idx}`} style={[styles.subCard, { backgroundColor: activeTheme.bg, borderColor: activeTheme.border }]}>
                <Text style={[styles.subCardTitle, { color: activeTheme.brandGold }]}>
                  {langMode === 'en' ? arg.titleEn : arg.titleRomanUr} ({arg.reference})
                </Text>
                <Text style={[styles.subCardText, { color: activeTheme.textMuted }]}>
                  {langMode === 'ur' ? arg.summaryUr : langMode === 'roman' ? arg.summaryRomanUr : arg.summaryEn}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* STEP 3 */}
        {showStep(3) && (
          <View style={[styles.sectionCard, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
            <Text style={[styles.sectionTitle, { color: activeTheme.brandGreen }]}>
              Step 3 — Scholar Video Clips
            </Text>
            {topic.step3.videos.map((v, idx) => (
              <TouchableOpacity
                key={idx}
                onPress={() => Linking.openURL(v.youtubeUrl)}
                style={[styles.subCard, { backgroundColor: activeTheme.bg, borderColor: activeTheme.border, flexDirection: 'row', alignItems: 'center', gap: 10 }]}
              >
                <PlayCircle size={22} color="#F43F5E" />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.subCardTitle, { color: activeTheme.text }]}>{v.speaker}</Text>
                  <Text style={[styles.subCardText, { color: activeTheme.textMuted }]} numberOfLines={2}>
                    {v.title}
                  </Text>
                </View>
                <ExternalLink size={16} color={activeTheme.brandGreen} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* STEP 4 */}
        {showStep(4) && (
          <View style={[styles.sectionCard, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
            <Text style={[styles.sectionTitle, { color: activeTheme.brandGreen }]}>
              Step 4 — Quran &amp; Sahih Hadith Tahqeeq
            </Text>
            {topic.step4.evidences.map((ev, idx) => (
              <View key={idx} style={[styles.subCard, { backgroundColor: activeTheme.bg, borderColor: activeTheme.border }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <BookOpen size={14} color={activeTheme.brandGold} />
                  <Text style={[styles.subCardTitle, { color: activeTheme.brandGold }]}>
                    {ev.source} ({ev.type})
                  </Text>
                </View>
                {!!ev.arabic && <Text style={[styles.arabicText, { color: activeTheme.text }]}>{ev.arabic}</Text>}
                <Text style={[styles.subCardText, { color: activeTheme.textMuted }]}>
                  {langMode === 'ur' ? ev.translationUr : langMode === 'roman' ? ev.translationRomanUr : ev.translationEn}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* STEP 5 */}
        {showStep(5) && (
          <View style={[styles.sectionCard, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
            <Text style={[styles.sectionTitle, { color: activeTheme.brandGreen }]}>
              Step 5 — {langMode === 'en' ? 'Balanced Conclusion & Verdicts' : 'Khulasa aur Ulama ki Rai'}
            </Text>
            <View style={[styles.subCard, { backgroundColor: activeTheme.brandGreenMuted, borderColor: activeTheme.brandGreen }]}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <CheckCircle2 size={15} color={activeTheme.brandGreen} />
                <Text style={[styles.subCardTitle, { color: activeTheme.brandGreen }]}>Final Summary</Text>
              </View>
              <Text style={[styles.bodyText, { color: activeTheme.text }]}>
                {langMode === 'ur' ? topic.step5.conclusionUr : langMode === 'roman' ? topic.step5.conclusionRomanUr : topic.step5.conclusionEn}
              </Text>
            </View>
            {topic.step5.scholars.map((sc, idx) => (
              <View key={idx} style={[styles.subCard, { backgroundColor: activeTheme.bg, borderColor: activeTheme.border }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Award size={14} color={activeTheme.brandGold} />
                  <Text style={[styles.subCardTitle, { color: activeTheme.text }]}>{sc.scholar}</Text>
                </View>
                <Text style={[styles.subCardText, { color: activeTheme.textMuted }]}>
                  {langMode === 'ur' ? sc.stanceUr : langMode === 'roman' ? sc.stanceRomanUr : sc.stanceEn}
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    gap: 10,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  backText: { fontSize: 16, fontFamily: FONTS.sansBold, flex: 1 },
  modeBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, borderWidth: 1 },
  scrollContent: { padding: 16, gap: 14 },
  heroCard: { borderRadius: 20, borderWidth: 1, overflow: 'hidden' },
  heroImgWrap: { height: 180, width: '100%', backgroundColor: '#09120F' },
  heroImg: { width: '100%', height: '100%' },
  heroImgScrim: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(7,13,11,0.4)' },
  heroBadges: {
    position: 'absolute',
    bottom: 10,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  catBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(69,26,3,0.82)',
  },
  catBadgeText: { color: '#FCD34D', fontSize: 11, fontFamily: FONTS.sansBold },
  readTime: { color: '#F3F4F6', fontSize: 11, fontFamily: FONTS.sansSemibold },
  heroBody: { padding: 16, gap: 6 },
  title: { fontSize: 20, fontFamily: FONTS.sansBold },
  titleUr: { fontSize: 16, fontFamily: FONTS.urduNastaliq, textAlign: 'right', lineHeight: 30 },
  tagline: { fontSize: 13, fontFamily: FONTS.sansRegular, lineHeight: 19 },
  langRow: { flexDirection: 'row', gap: 8, marginTop: 8 },
  langPill: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, borderWidth: 1 },
  stepsRow: { gap: 8, paddingVertical: 2 },
  stepTab: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    minWidth: 108,
  },
  sectionCard: { borderRadius: 18, borderWidth: 1, padding: 16, gap: 12 },
  sectionTitle: { fontSize: 15, fontFamily: FONTS.sansBold },
  bodyText: { fontSize: 13, fontFamily: FONTS.sansRegular, lineHeight: 20 },
  subCard: { borderRadius: 14, borderWidth: 1, padding: 12, gap: 5 },
  subCardTitle: { fontSize: 13, fontFamily: FONTS.sansBold },
  subCardText: { fontSize: 12, fontFamily: FONTS.sansRegular, lineHeight: 18 },
  arabicText: { fontFamily: FONTS.arabicHafs, fontSize: 16, textAlign: 'right', lineHeight: 30, marginVertical: 4 },
});
