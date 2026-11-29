import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useColorScheme } from 'react-native';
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
  Scale,
  BookOpen,
  Sparkles,
  Award,
  AlertTriangle,
} from 'lucide-react-native';

export const MethodologyScreen: React.FC = () => {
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

  const RULES = [
    {
      num: 1,
      titleEn: 'Revelation Precedes Speculation',
      titleUr: 'وحیِ الٰہی کو فوقیت',
      descEn:
        'Scripture text is never stretched or twisted to fit tentative modern theories. The Arabic linguistic reality of the Quran is preserved without forced reinterpretation.',
      descUr:
        'قرآنی آیات کے لغوی مفہوم کو زبردستی جدید سائنسی نظریات کے تابع نہیں کیا جاتا بلکہ وحی کے حقیقی کلمات کا احترام لازم ہے۔',
    },
    {
      num: 2,
      titleEn: 'Book of Guidance, Not a Textbook',
      titleUr: 'کتابِ ہدایت، نہ کہ سائنس کی نصابی کتاب',
      descEn:
        'The Quran is a divine book of signs (Ayat) and guidance (Hidayah), not an academic treatise on physics, cosmology, or embryology.',
      descUr:
        'قرآن مجید نشانیاں اور رہنمائی فراہم کرتا ہے، اس کا مقصد کائنات کے مظاہر کے ذریعے خالق کی معرفت دلانا ہے۔',
    },
    {
      num: 3,
      titleEn: 'Three-Tier Epistemic Correlation',
      titleUr: 'تین درجاتی علمی تطابق',
      descEn:
        'Every investigation is classified transparently into Explicit (صریح تطابق), Indicative (اشارتاً تطابق), or Debated (اختلافی و لغوی تنوع).',
      descUr:
        'ہر سائنسی و قرآنی مطالعے کو صریح، اشارتاً، یا اختلافی زمرے میں غیر جانبدارانہ درجہ بندی کے ساتھ پیش کیا گیا ہے۔',
    },
    {
      num: 4,
      titleEn: 'Scientific Paradigms Shift; Truth Abides',
      titleUr: 'سائنسی نظریات بدلتے ہیں، حق برقرار رہتا ہے',
      descEn:
        'Empirical theories undergo paradigm shifts and falsification; divine revelation remains absolute and transcendent.',
      descUr:
        'تجرباتی سائنس میں مسلسل ترامیم ہوتی رہتی ہیں جبکہ کلامِ الٰہی ابدی سچائی ہے۔',
    },
    {
      num: 5,
      titleEn: 'Strict Hadith Rigor (Sahih & Hasan Only)',
      titleUr: 'مستند احادیث کی سختی سے پابندی',
      descEn:
        'Only verified prophetic traditions from Sahih al-Bukhari, Sahih Muslim, and recognized Sunan collections with authentic chains are included.',
      descUr:
        'صرف صحیح اور حسن احادیث کا حوالہ شامل کیا گیا ہے جن کی سند پر ائمہِ حدیث کا اتفاق ہے۔',
    },
    {
      num: 6,
      titleEn: 'Distinct Historical & Archaeological Standards',
      titleUr: 'تاریخی و آثارِ قدیمہ کے لیے علیحدہ معیار',
      descEn:
        'Historical and archaeological topics are judged by verifiable archaeological discoveries and historical sources, not laboratory experiments.',
      descUr:
        'تاریخی اقوام اور آثارِ قدیمہ کے موضوعات کا فیصلہ تاریخی شواہد اور زمینی دریافتوں کی بنیاد پر ہوتا ہے، نہ کہ لیبارٹری سائنس سے۔',
    },
    {
      num: 7,
      titleEn: 'Public Health Disclaimer',
      titleUr: 'طبی و صحتی احتیاطی تدابیر',
      descEn:
        'Prophetic lifestyle and wellness traditions are educational and historical insights, never substitutes for professional medical diagnosis.',
      descUr:
        'طبِ نبوی اور طرزِ زندگی کے ارشادات خالصتاً علمی و فکری معلومات ہیں، یہ کسی بھی طرح مستند ڈاکٹر کے مشورے کا نعم البدل نہیں۔',
    },
  ];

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
          {language === 'ur' ? 'علمی و تحقیقی منہج' : 'Research Methodology'}
        </Text>

        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, 24) + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Intro Banner */}
        <View
          style={[
            styles.bannerCard,
            { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
          ]}
        >
          <ShieldCheck size={32} color={activeTheme.brandGreen} style={{ marginBottom: 10 }} />
          <Text style={[styles.bannerTitle, { color: activeTheme.text }]}>
            {language === 'ur'
              ? 'آفاق کا فکری و تحقیقی منشور'
              : 'The 7 Epistemic Pillars of Aafaq'}
          </Text>
          <Text style={[styles.bannerDesc, { color: activeTheme.textMuted }]}>
            {language === 'ur'
              ? 'قرآن کریم اور جدید سائنس کے درمیان تقابل کو مکمل علمی ایمانداری، لغوی دیانت اور تعصب سے پاک نقطہ نظر کے ساتھ پیش کرنے کے بنیادی اصول۔'
              : 'Our commitment to scholarly honesty, linguistic rigor, and verifiable empirical standards without apologetics or overreach.'}
          </Text>
        </View>

        {/* 7 Rules Cards */}
        {RULES.map((rule) => (
          <View
            key={rule.num}
            style={[
              styles.ruleCard,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
          >
            <View style={[styles.ruleHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View
                style={[
                  styles.ruleNumberCircle,
                  {
                    backgroundColor: activeTheme.surfaceElevated,
                    borderColor: activeTheme.border,
                  },
                ]}
              >
                <Text style={[styles.ruleNumberText, { color: activeTheme.brandGreen }]}>
                  {rule.num}
                </Text>
              </View>

              <View style={{ flex: 1, marginHorizontal: 12 }}>
                <Text
                  style={[
                    styles.ruleTitleEn,
                    { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                  ]}
                >
                  {rule.titleEn}
                </Text>
                {rule.titleUr && (
                  <Text
                    style={[
                      styles.ruleTitleUr,
                      getUrduTextStyle(urduFont, 14),
                      {
                        color: activeTheme.brandGold,
                        textAlign: isRTL ? 'right' : 'left',
                        marginTop: 2,
                      },
                    ]}
                  >
                    {rule.titleUr}
                  </Text>
                )}
              </View>
            </View>

            <Text
              style={[
                styles.ruleDesc,
                { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
              ]}
            >
              {language === 'ur' ? rule.descUr : rule.descEn}
            </Text>
          </View>
        ))}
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
    marginBottom: 18,
  },
  bannerTitle: {
    fontSize: 18,
    fontFamily: FONTS.sansSemibold,
    marginBottom: 6,
  },
  bannerDesc: {
    fontSize: 13,
    lineHeight: 19,
    fontFamily: FONTS.sans,
  },
  ruleCard: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
  },
  ruleHeader: {
    alignItems: 'center',
    marginBottom: 8,
  },
  ruleNumberCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ruleNumberText: {
    fontSize: 14,
    fontFamily: FONTS.sansSemibold,
  },
  ruleTitleEn: {
    fontSize: 15,
    fontFamily: FONTS.sansSemibold,
  },
  ruleTitleUr: {
    fontSize: 14,
  },
  ruleDesc: {
    fontSize: 12.5,
    lineHeight: 18,
    fontFamily: FONTS.sans,
  },
});
