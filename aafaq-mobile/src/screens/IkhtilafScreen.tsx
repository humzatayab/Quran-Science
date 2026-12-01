import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { IKHTILAF_TOPICS } from '../data/ikhtilafTopics';
import { BANNER_IMAGES, IKHTILAF_IMAGES, CHARACTER_IMAGES } from '../lib/imageAssets';
import { ScreenHeroBanner } from '../components/ScreenHeroBanner';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { FONTS } from '../theme/typography';
import { ArrowLeft, ArrowRight, Scale, Clock, CheckCircle2, PlayCircle, BookOpen } from 'lucide-react-native';

export const IkhtilafScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme, language } = useSettings();

  const [langView, setLangView] = useState<'roman' | 'en' | 'ur'>(
    language === 'ur' ? 'ur' : 'roman'
  );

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

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top }]}>
      <View style={[styles.topBar, { borderBottomColor: activeTheme.border }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={20} color={activeTheme.text} />
          <Text style={[styles.backText, { color: activeTheme.text }]}>Ikhtilafi Masail</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom, 16) + 32 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeroBanner
          imageSource={BANNER_IMAGES['ikhtilaf-banner']}
          badgeText={`Ikhtilafi Masail & Tahqeeq • ${IKHTILAF_TOPICS.length} Studies`}
          title={
            langView === 'ur'
              ? 'اختلافی مسائل اور قرآن و حدیث کی روشنی میں تحقیق'
              : langView === 'roman'
              ? 'Ikhtilafi Masail — Quran & Sahih Hadith'
              : 'Fiqhi Ikhtilaf & Evidence-Based Tahqeeq'
          }
          subtitle={
            langView === 'ur'
              ? 'امتِ مسلمہ کے فقہی مسائل کا غیر جانبدارانہ اور 5 مرحلہ وار جائزہ۔'
              : langView === 'roman'
              ? 'Masalik ke darmiyan ikhtilafi masail ko 5 aasan steps mein samjhein — dono taraf ke dalail aur Sahih Hadith se khulasa.'
              : 'An objective, respectful 5-step guide to juristic differences within the Ummah grounded in Quran & Sahih Hadith.'
          }
        >
          <View style={styles.langRow}>
            {(['roman', 'en', 'ur'] as const).map((mode) => (
              <TouchableOpacity
                key={mode}
                onPress={() => setLangView(mode)}
                style={[
                  styles.langPill,
                  {
                    backgroundColor:
                      langView === mode ? '#10B981' : 'rgba(255,255,255,0.12)',
                  },
                ]}
              >
                <Text style={styles.langPillText}>
                  {mode === 'roman' ? 'Roman Urdu' : mode === 'en' ? 'English' : 'اردو'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScreenHeroBanner>

        {IKHTILAF_TOPICS.map((topic) => (
          <TouchableOpacity
            key={topic.slug}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('IkhtilafDetail', { slug: topic.slug })}
            style={[
              styles.card,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
          >
            {IKHTILAF_IMAGES[topic.slug] && (
              <View style={styles.cardImageWrap}>
                <Image
                  source={IKHTILAF_IMAGES[topic.slug]}
                  style={styles.cardImage}
                  resizeMode="cover"
                />
                <View style={styles.cardImageScrim} />
                <View style={styles.cardImageBadges}>
                  <View style={styles.catBadge}>
                    <Scale size={11} color="#FCD34D" />
                    <Text style={styles.catBadgeText}>{topic.category}</Text>
                  </View>
                  <View style={styles.timeBadge}>
                    <Clock size={11} color="#E5E7EB" />
                    <Text style={styles.timeBadgeText}>{topic.readTime}</Text>
                  </View>
                </View>
              </View>
            )}

            <View style={styles.cardBody}>
              <Text style={[styles.cardTitle, { color: activeTheme.text }]}>
                {langView === 'en' ? topic.titleEn : topic.titleRomanUr}
              </Text>
              <Text style={[styles.cardTitleUr, { color: activeTheme.brandGreen }]}>
                {topic.titleUr}
              </Text>
              <Text style={[styles.cardDesc, { color: activeTheme.textMuted }]} numberOfLines={3}>
                {langView === 'ur'
                  ? topic.taglineUr
                  : langView === 'roman'
                  ? topic.taglineRomanUr
                  : topic.taglineEn}
              </Text>

              <View style={styles.metaRow}>
                <View style={[styles.metaChip, { backgroundColor: activeTheme.brandGreenMuted }]}>
                  <CheckCircle2 size={11} color={activeTheme.brandGreen} />
                  <Text style={[styles.metaChipText, { color: activeTheme.brandGreen }]}>
                    {topic.step4.evidences.length} Proofs
                  </Text>
                </View>
                <View style={[styles.metaChip, { backgroundColor: 'rgba(244,63,94,0.12)' }]}>
                  <PlayCircle size={11} color="#F43F5E" />
                  <Text style={[styles.metaChipText, { color: '#F43F5E' }]}>
                    {topic.step3.videos.length} Clips
                  </Text>
                </View>
                <View style={[styles.metaChip, { backgroundColor: 'rgba(59,130,246,0.12)' }]}>
                  <BookOpen size={11} color="#3B82F6" />
                  <Text style={[styles.metaChipText, { color: '#3B82F6' }]}>5 Steps</Text>
                </View>
              </View>

              <View style={[styles.cardFooter, { borderTopColor: activeTheme.border }]}>
                <Text style={[styles.ctaText, { color: activeTheme.brandGreen }]}>
                  {langView === 'en' ? 'Read Step-by-Step Study' : 'Step-by-Step Tahqeeq Parhein'}
                </Text>
                <ArrowRight size={15} color={activeTheme.brandGreen} />
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {/* Respectful Adab Footer */}
        <View
          style={[
            styles.spotStrip,
            { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
          ]}
        >
          <Image
            source={CHARACTER_IMAGES['muslim-praying-salah']}
            style={styles.spotThumb}
            resizeMode="cover"
          />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={[styles.spotTitle, { color: activeTheme.text }]}>
              Respectful &amp; Evidence-Based Tahqeeq
            </Text>
            <Text style={[styles.spotSub, { color: activeTheme.textMuted }]}>
              Har masla Quran, Sahih Hadith aur Charon Imamon ke adab ke saath pesh kiya gaya hai.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  backText: { fontSize: 17, fontFamily: FONTS.sansBold },
  scrollContent: { padding: 16, gap: 14 },
  langRow: { flexDirection: 'row', gap: 8, marginTop: 8 },
  langPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  langPillText: { color: '#FFFFFF', fontSize: 11, fontFamily: FONTS.sansBold },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  cardImageWrap: { height: 150, width: '100%', backgroundColor: '#09120F' },
  cardImage: { width: '100%', height: '100%' },
  cardImageScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(7,13,11,0.35)',
  },
  cardImageBadges: {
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
    backgroundColor: 'rgba(69,26,3,0.8)',
  },
  catBadgeText: { color: '#FCD34D', fontSize: 11, fontFamily: FONTS.sansBold },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  timeBadgeText: { color: '#F3F4F6', fontSize: 11, fontFamily: FONTS.sansSemibold },
  cardBody: { padding: 16, gap: 6 },
  cardTitle: { fontSize: 18, fontFamily: FONTS.sansBold },
  cardTitleUr: { fontSize: 15, fontFamily: FONTS.urduNastaliq, textAlign: 'right', lineHeight: 28 },
  cardDesc: { fontSize: 13, fontFamily: FONTS.sansRegular, lineHeight: 19 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 6 },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  metaChipText: { fontSize: 11, fontFamily: FONTS.sansSemibold },
  cardFooter: {
    marginTop: 10,
    paddingTop: 12,
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ctaText: { fontSize: 13, fontFamily: FONTS.sansBold },
  spotStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  spotThumb: { width: 48, height: 48, borderRadius: 12 },
  spotTitle: { fontSize: 13, fontFamily: FONTS.sansBold },
  spotSub: { fontSize: 11, fontFamily: FONTS.sansRegular, lineHeight: 16 },
});
