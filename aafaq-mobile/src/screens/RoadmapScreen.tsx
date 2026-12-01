import React from 'react';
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
import { BANNER_IMAGES, CHARACTER_IMAGES } from '../lib/imageAssets';
import { ScreenHeroBanner } from '../components/ScreenHeroBanner';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { FONTS } from '../theme/typography';
import { ArrowLeft, ArrowRight, Compass, Target, Eye } from 'lucide-react-native';

const ROADMAP_STEPS = [
  {
    step: 1,
    title: 'Quran Ko Samajh Kar Parhna Shuru Karein',
    subtitle: 'Verified Uthmani script ke saath Urdu & English tarjuma aur Surah badges explore karein.',
    cta: 'Open Quran Browser',
    action: (nav: NativeStackNavigationProp<RootStackParamList>) =>
      nav.navigate('MainTabs', { screen: 'QuranTab' }),
  },
  {
    step: 2,
    title: 'Rozmarrah Ki Masnoon Duain Seekhein',
    subtitle: '54 authentic Quranic & Masnoon Duain Arabic, Roman Urdu aur fazail ke saath yaad karein.',
    cta: 'Open Authentic Duas',
    action: (nav: NativeStackNavigationProp<RootStackParamList>) => nav.navigate('Duas'),
  },
  {
    step: 3,
    title: 'Quran Aur Science Ka Ta’alluq Samjhein',
    subtitle: '28 peer-reviewed scientific studies ko Quranic Ayat aur Sahih Hadith ke saath parhein.',
    cta: 'Explore 28 Science Topics',
    action: (nav: NativeStackNavigationProp<RootStackParamList>) =>
      nav.navigate('MainTabs', { screen: 'TopicsTab' }),
  },
  {
    step: 4,
    title: 'Curated Learning Paths Follow Karein',
    subtitle: '7 structured paths (Cosmos, Human Body, Earth, History) step-by-step complete karein.',
    cta: 'Open Learning Paths',
    action: (nav: NativeStackNavigationProp<RootStackParamList>) => nav.navigate('LearningPaths'),
  },
  {
    step: 5,
    title: 'Ikhtilafi Masail Ko Dalail Se Samjhein',
    subtitle: 'Bina ta’assub ke dono taraf ke dalail, Quran & Sahih Hadith aur Ulama ki araa dekhein.',
    cta: 'Explore Ikhtilafi Masail',
    action: (nav: NativeStackNavigationProp<RootStackParamList>) => nav.navigate('Ikhtilaf'),
  },
];

export const RoadmapScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme } = useSettings();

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
          <Text style={[styles.backText, { color: activeTheme.text }]}>Deen Learning Roadmap</Text>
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
          imageSource={BANNER_IMAGES['roadmap-banner']}
          badgeText="Step-by-Step Guide • Aafaq Roadmap"
          title="Deen Seekhne Ka Mukammal Roadmap"
          urduTitle="قرآن، سنت اور سائنسی بصیرت کا منظم تعلیمی سفر"
          subtitle="Agar aap Aafaq par naye hain to in 5 aasan marahil ko follow kar ke apna ilm aur imaan mazboot banayein."
        />

        {/* Mission & Vision Cards */}
        <View style={styles.mvRow}>
          <View style={[styles.mvCard, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
            <View style={[styles.mvIcon, { backgroundColor: activeTheme.brandGreenMuted }]}>
              <Target size={18} color={activeTheme.brandGreen} />
            </View>
            <Text style={[styles.mvTitle, { color: activeTheme.text }]}>Our Mission</Text>
            <Text style={[styles.mvDesc, { color: activeTheme.textMuted }]}>
              Quran aur Sahih Hadith ko aasan Roman Urdu, Urdu aur English mein 100% offline aur verified hawalon ke saath pesh karna.
            </Text>
          </View>

          <View style={[styles.mvCard, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
            <View style={[styles.mvIcon, { backgroundColor: activeTheme.brandGoldMuted }]}>
              <Eye size={18} color={activeTheme.brandGold} />
            </View>
            <Text style={[styles.mvTitle, { color: activeTheme.text }]}>Our Vision</Text>
            <Text style={[styles.mvDesc, { color: activeTheme.textMuted }]}>
              Naujawan nasl ko firqawariyat se hata kar dalail, tehqeeq, aur hikmat ke saath Deen aur Science dono ko samajhne ke qabil banana.
            </Text>
          </View>
        </View>

        {/* 5 Steps */}
        {ROADMAP_STEPS.map((item) => (
          <View
            key={item.step}
            style={[styles.stepCard, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}
          >
            <View style={styles.stepHeader}>
              <View style={[styles.stepNumBox, { backgroundColor: activeTheme.brandGreen }]}>
                <Text style={styles.stepNumText}>{item.step}</Text>
              </View>
              <Text style={[styles.stepTitle, { color: activeTheme.text }]}>{item.title}</Text>
            </View>
            <Text style={[styles.stepSub, { color: activeTheme.textMuted }]}>{item.subtitle}</Text>
            <TouchableOpacity
              onPress={() => item.action(navigation)}
              style={[styles.stepBtn, { backgroundColor: activeTheme.brandGreenMuted }]}
            >
              <Compass size={14} color={activeTheme.brandGreen} />
              <Text style={[styles.stepBtnText, { color: activeTheme.brandGreen }]}>{item.cta}</Text>
              <ArrowRight size={14} color={activeTheme.brandGreen} />
            </TouchableOpacity>
          </View>
        ))}

        {/* Scholar Spot Art */}
        <View style={[styles.spotStrip, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
          <Image
            source={CHARACTER_IMAGES['muslim-scholar-student']}
            style={styles.spotThumb}
            resizeMode="cover"
          />
          <View style={{ flex: 1 }}>
            <Text style={[styles.spotTitle, { color: activeTheme.text }]}>Seek Ilm Step-by-Step</Text>
            <Text style={[styles.spotSub, { color: activeTheme.textMuted }]}>
              Rozana 10 minute Quran, 1 Masnoon Dua aur 1 Science Study parhne ki aadat banayein.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: { paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  backText: { fontSize: 17, fontFamily: FONTS.sansBold },
  scrollContent: { padding: 16, gap: 14 },
  mvRow: { gap: 12 },
  mvCard: { borderRadius: 18, borderWidth: 1, padding: 16, gap: 6 },
  mvIcon: { width: 34, height: 34, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  mvTitle: { fontSize: 16, fontFamily: FONTS.sansBold },
  mvDesc: { fontSize: 12, fontFamily: FONTS.sansRegular, lineHeight: 18 },
  stepCard: { borderRadius: 18, borderWidth: 1, padding: 16, gap: 10 },
  stepHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepNumBox: { width: 28, height: 28, borderRadius: 9, justifyContent: 'center', alignItems: 'center' },
  stepNumText: { color: '#FFF', fontSize: 13, fontFamily: FONTS.sansBold },
  stepTitle: { flex: 1, fontSize: 15, fontFamily: FONTS.sansBold },
  stepSub: { fontSize: 12, fontFamily: FONTS.sansRegular, lineHeight: 18 },
  stepBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 12,
  },
  stepBtnText: { fontSize: 12, fontFamily: FONTS.sansBold },
  spotStrip: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 16, borderWidth: 1 },
  spotThumb: { width: 48, height: 48, borderRadius: 12 },
  spotTitle: { fontSize: 13, fontFamily: FONTS.sansBold },
  spotSub: { fontSize: 11, fontFamily: FONTS.sansRegular, lineHeight: 16 },
});
