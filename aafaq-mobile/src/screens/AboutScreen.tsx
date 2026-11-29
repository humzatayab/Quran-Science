import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Image,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Heart,
  Mail,
  ExternalLink,
  BookOpen,
  Sparkles,
  Layers,
} from 'lucide-react-native';

export const AboutScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();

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

  const handleSendFeedback = () => {
    Linking.openURL('mailto:feedback@aafaq.app?subject=Aafaq%20Mobile%20Feedback');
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
        >
          {language === 'ur' ? 'آفاق کے بارے میں' : 'About Aafaq'}
        </Text>

        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, 24) + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Brand Banner */}
        <View style={styles.brandHero}>
          <Image
            source={require('../../assets/icon.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={[styles.brandTitle, { color: activeTheme.text }]}>Aafaq • آفاق</Text>
          <Text style={[styles.brandTagline, { color: activeTheme.brandGold }]}>
            Quran × Knowledge Reference
          </Text>
          <Text style={[styles.brandVersion, { color: activeTheme.textMuted }]}>
            Version 1.0.0 (Native Android)
          </Text>
        </View>

        {/* 100% Offline & Privacy Section */}
        <View
          style={[
            styles.cardBlock,
            { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
          ]}
        >
          <View style={[styles.cardHeaderRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <ShieldCheck size={20} color={activeTheme.brandGreen} />
            <Text style={[styles.cardHeading, { color: activeTheme.text }]}>
              {language === 'ur' ? 'رازداری اور آف لائن ضمانت' : '100% Offline & Private'}
            </Text>
          </View>
          <Text style={[styles.cardBody, { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' }]}>
            {language === 'ur'
              ? 'آفاق مکمل طور پر آف لائن کام کرتی ہے۔ اس ایپ میں کوئی اشتہارات، بیرونی ٹریکنگ یا تجزیاتی کوڈ شامل نہیں ہے۔ تمام ڈیٹا، بُک مارکس اور نوٹس آپ کے اپنے فون میں محفوظ رہتے ہیں۔'
              : 'Aafaq is engineered from the ground up to operate completely offline. There are zero ads, zero trackers, zero analytics, and zero runtime network dependencies. Your bookmarks and notes never leave your device.'}
          </Text>
        </View>

        {/* Verified Data Sources */}
        <View
          style={[
            styles.cardBlock,
            { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
          ]}
        >
          <View style={[styles.cardHeaderRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <BookOpen size={20} color={activeTheme.brandGreen} />
            <Text style={[styles.cardHeading, { color: activeTheme.text }]}>
              {language === 'ur' ? 'مستند مآخذ و مراجع' : 'Verified Data Sources'}
            </Text>
          </View>

          <View style={styles.sourcesList}>
            <Text style={[styles.sourceItem, { color: activeTheme.text }]}>
              • <Text style={{ fontFamily: FONTS.sansSemibold }}>Tanzil.net:</Text> Verified
              Uthmanic Arabic Quran text with end-of-ayah markers.
            </Text>
            <Text style={[styles.sourceItem, { color: activeTheme.text }]}>
              • <Text style={{ fontFamily: FONTS.sansSemibold }}>Sahih International:</Text> English
              translation.
            </Text>
            <Text style={[styles.sourceItem, { color: activeTheme.text }]}>
              • <Text style={{ fontFamily: FONTS.sansSemibold }}>Fateh Muhammad Jalandhry:</Text>{' '}
              Urdu translation.
            </Text>
            <Text style={[styles.sourceItem, { color: activeTheme.text }]}>
              • <Text style={{ fontFamily: FONTS.sansSemibold }}>Authentic Hadith:</Text> Sahih
              al-Bukhari, Sahih Muslim, and verified Sunan collections.
            </Text>
            <Text style={[styles.sourceItem, { color: activeTheme.text }]}>
              • <Text style={{ fontFamily: FONTS.sansSemibold }}>Scientific Discoveries:</Text> Peer-reviewed
              journals (Nature, Science, Astrophysical Journal, NASA archives).
            </Text>
          </View>
        </View>

        {/* Open Font Licenses */}
        <View
          style={[
            styles.cardBlock,
            { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
          ]}
        >
          <View style={[styles.cardHeaderRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <Layers size={20} color={activeTheme.brandGreen} />
            <Text style={[styles.cardHeading, { color: activeTheme.text }]}>
              {language === 'ur' ? 'اوپن سورس فونٹس کے اجازت نامے' : 'Open Font Licenses'}
            </Text>
          </View>
          <Text style={[styles.cardBody, { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' }]}>
            All bundled typefaces are distributed under permissive open licenses (SIL Open Font
            License 1.1 or Apache 2.0):
          </Text>
          <View style={[styles.sourcesList, { marginTop: 6 }]}>
            <Text style={[styles.sourceItem, { color: activeTheme.textMuted }]}>
              • UthmanicHafs (King Fahd Complex / Tanzil.net)
            </Text>
            <Text style={[styles.sourceItem, { color: activeTheme.textMuted }]}>
              • Noto Nastaliq Urdu & Noto Sans Arabic (Google LLC / SIL OFL)
            </Text>
            <Text style={[styles.sourceItem, { color: activeTheme.textMuted }]}>
              • Jameel Noori Nastaleeq (CRULP / Open License)
            </Text>
            <Text style={[styles.sourceItem, { color: activeTheme.textMuted }]}>
              • Amiri Regular & Bold (Khaled Hosny / SIL OFL)
            </Text>
            <Text style={[styles.sourceItem, { color: activeTheme.textMuted }]}>
              • Inter Regular & SemiBold (Rasmus Andersson / SIL OFL)
            </Text>
          </View>
        </View>

        {/* Contact & Feedback */}
        <TouchableOpacity
          style={[
            styles.feedbackBtn,
            { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
          ]}
          onPress={handleSendFeedback}
        >
          <Mail size={18} color={activeTheme.brandGreen} style={{ marginRight: 8 }} />
          <Text style={[styles.feedbackBtnText, { color: activeTheme.brandGreen }]}>
            {language === 'ur' ? 'رائے یا غلطی کی اطلاع دیں' : 'Report an Error / Send Feedback'}
          </Text>
        </TouchableOpacity>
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
  brandHero: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  logoImage: {
    width: 72,
    height: 72,
    borderRadius: 18,
    marginBottom: 12,
  },
  brandTitle: {
    fontSize: 22,
    fontFamily: FONTS.sansSemibold,
    letterSpacing: 0.5,
  },
  brandTagline: {
    fontSize: 14,
    fontFamily: FONTS.sansSemibold,
    marginTop: 4,
  },
  brandVersion: {
    fontSize: 12,
    fontFamily: FONTS.sans,
    marginTop: 4,
  },
  cardBlock: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 14,
  },
  cardHeaderRow: {
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  cardHeading: {
    fontSize: 15,
    fontFamily: FONTS.sansSemibold,
  },
  cardBody: {
    fontSize: 13,
    lineHeight: 19,
    fontFamily: FONTS.sans,
  },
  sourcesList: {
    gap: 6,
  },
  sourceItem: {
    fontSize: 12.5,
    lineHeight: 18,
    fontFamily: FONTS.sans,
  },
  feedbackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 10,
  },
  feedbackBtnText: {
    fontSize: 14,
    fontFamily: FONTS.sansSemibold,
  },
});
