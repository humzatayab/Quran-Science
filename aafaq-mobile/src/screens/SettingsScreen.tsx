import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors, ThemeMode } from '../theme/colors';
import { LanguageCode } from '../i18n/strings';
import { UrduFontKey, FONTS, getUrduTextStyle } from '../theme/typography';
import { getStrings, isRTLLanguage } from '../i18n';
import { scheduleDailyReflection, cancelDailyReflection } from '../lib/notifications';
import {
  ArrowLeft,
  ArrowRight,
  Globe,
  Moon,
  Sun,
  Type,
  Bell,
  Sliders,
  RotateCcw,
  Smartphone,
  Eye,
  Check,
} from 'lucide-react-native';

export const SettingsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const systemScheme = useColorScheme();
  const {
    theme,
    language,
    urduFont,
    arabicFontSize,
    translationFontSize,
    showEnglishTranslation,
    showUrduTranslation,
    hapticsEnabled,
    keepScreenAwake,
    dailyReminderEnabled,
    setTheme,
    setLanguage,
    setUrduFont,
    setArabicFontSize,
    setTranslationFontSize,
    toggleEnglishTranslation,
    toggleUrduTranslation,
    setHapticsEnabled,
    setKeepScreenAwake,
    setDailyReminder,
    resetDefaults,
  } = useSettings();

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

  const handleReminderToggle = async (val: boolean) => {
    if (val) {
      const ok = await scheduleDailyReflection(8, 30);
      if (ok) {
        setDailyReminder(true);
      } else {
        Alert.alert(
          'Permission Needed',
          'Please allow notification permissions in your Android settings to receive daily reflection reminders.'
        );
      }
    } else {
      await cancelDailyReflection();
      setDailyReminder(false);
    }
  };

  const handleReset = () => {
    Alert.alert(
      language === 'ur' ? 'ترتیبات بحال کریں؟' : 'Reset All Settings?',
      language === 'ur'
        ? 'کیا آپ تمام ترتیبات کو اصل حالت میں لانا چاہتے ہیں؟'
        : 'Are you sure you want to restore default font sizes, theme, and preferences?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetDefaults();
          },
        },
      ]
    );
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
          {t.tabMore} • {language === 'ur' ? 'ترتیبات' : 'Settings'}
        </Text>

        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, 24) + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Section 1: Appearance & Theme */}
        <View style={styles.sectionBlock}>
          <Text style={[styles.sectionLabel, { color: activeTheme.textMuted }]}>
            {language === 'ur' ? 'ظاہری ساخت اور تھیم' : 'Appearance & Theme'}
          </Text>

          <View
            style={[
              styles.cardBox,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
          >
            {(['dark', 'light', 'sepia', 'system'] as const).map((thm) => {
              const isSelected = theme === thm;
              const label =
                thm === 'dark'
                  ? 'Dark (رات)'
                  : thm === 'light'
                  ? 'Light (دن)'
                  : thm === 'sepia'
                  ? 'Sepia (کاغذی مطالعہ)'
                  : 'System Default';

              return (
                <TouchableOpacity
                  key={thm}
                  style={[
                    styles.radioRow,
                    {
                      borderBottomColor: activeTheme.border,
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                    },
                  ]}
                  onPress={() => setTheme(thm)}
                >
                  <Text style={[styles.radioLabel, { color: activeTheme.text }]}>{label}</Text>
                  {isSelected && <Check size={18} color={activeTheme.brandGreen} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Section 2: App Language */}
        <View style={styles.sectionBlock}>
          <Text style={[styles.sectionLabel, { color: activeTheme.textMuted }]}>
            {language === 'ur' ? 'ایپ کی زبان' : 'Application Language'}
          </Text>

          <View
            style={[
              styles.cardBox,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
          >
            {[
              { id: 'en' as const, label: 'English' },
              { id: 'ur' as const, label: 'اردو (Urdu)' },
              { id: 'ar' as const, label: 'العربية (Arabic)' },
            ].map((l) => {
              const isSelected = language === l.id;
              return (
                <TouchableOpacity
                  key={l.id}
                  style={[
                    styles.radioRow,
                    {
                      borderBottomColor: activeTheme.border,
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                    },
                  ]}
                  onPress={() => setLanguage(l.id)}
                >
                  <Text style={[styles.radioLabel, { color: activeTheme.text }]}>{l.label}</Text>
                  {isSelected && <Check size={18} color={activeTheme.brandGreen} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Section 3: Urdu Font Typography */}
        <View style={styles.sectionBlock}>
          <Text style={[styles.sectionLabel, { color: activeTheme.textMuted }]}>
            {language === 'ur' ? 'اردو رسم الخط (فونٹ)' : 'Urdu Calligraphy & Font'}
          </Text>

          <View
            style={[
              styles.cardBox,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
          >
            {[
              { id: 'clean' as const, name: 'Noto Sans Arabic (واضح اور جدید)', font: FONTS.urduClean },
              { id: 'noto-nastaliq' as const, name: 'Noto Nastaliq Urdu (خوشخط نستعلیق)', font: FONTS.urduNastaliq },
              { id: 'jameel' as const, name: 'Jameel Noori Nastaleeq (روایتی لاہوری نستعلیق)', font: FONTS.urduKasheeda },
            ].map((f) => {
              const isSelected = urduFont === f.id;
              return (
                <TouchableOpacity
                  key={f.id}
                  style={[
                    styles.radioRow,
                    {
                      borderBottomColor: activeTheme.border,
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                    },
                  ]}
                  onPress={() => setUrduFont(f.id)}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.radioLabel, { color: activeTheme.text }]}>{f.name}</Text>
                    <Text
                      style={[
                        styles.fontPreviewSample,
                        { fontFamily: f.font, color: activeTheme.brandGold },
                      ]}
                    >
                      آفاق: قرآن اور سائنس کا حسین امتزاج
                    </Text>
                  </View>
                  {isSelected && <Check size={18} color={activeTheme.brandGreen} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Section 4: Font Sizing */}
        <View style={styles.sectionBlock}>
          <Text style={[styles.sectionLabel, { color: activeTheme.textMuted }]}>
            {language === 'ur' ? 'فونٹ سائز ایڈجسٹمنٹ' : 'Font Size Adjustments'}
          </Text>

          <View
            style={[
              styles.cardBox,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border, padding: 14 },
            ]}
          >
            {/* Arabic Size */}
            <View style={styles.sizeControlRow}>
              <Text style={[styles.controlText, { color: activeTheme.text }]}>
                {language === 'ur' ? 'عربی قرآنی خط:' : 'Arabic Quran Text:'} ({arabicFontSize}px)
              </Text>
              <View style={styles.stepButtons}>
                {[24, 28, 32, 36, 40].map((sz) => (
                  <TouchableOpacity
                    key={sz}
                    style={[
                      styles.stepBtn,
                      arabicFontSize === sz && { backgroundColor: activeTheme.brandGreen },
                      { borderColor: activeTheme.border },
                    ]}
                    onPress={() => setArabicFontSize(sz)}
                  >
                    <Text
                      style={[
                        styles.stepBtnText,
                        { color: arabicFontSize === sz ? '#FFFFFF' : activeTheme.text },
                      ]}
                    >
                      {sz}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Translation Size */}
            <View style={[styles.sizeControlRow, { marginTop: 16 }]}>
              <Text style={[styles.controlText, { color: activeTheme.text }]}>
                {language === 'ur' ? 'ترجمہ خط:' : 'Translation Text:'} ({translationFontSize}px)
              </Text>
              <View style={styles.stepButtons}>
                {[13, 15, 17, 19].map((sz) => (
                  <TouchableOpacity
                    key={sz}
                    style={[
                      styles.stepBtn,
                      translationFontSize === sz && { backgroundColor: activeTheme.brandGreen },
                      { borderColor: activeTheme.border },
                    ]}
                    onPress={() => setTranslationFontSize(sz)}
                  >
                    <Text
                      style={[
                        styles.stepBtnText,
                        { color: translationFontSize === sz ? '#FFFFFF' : activeTheme.text },
                      ]}
                    >
                      {sz}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* Section 5: Reading Options & Toggles */}
        <View style={styles.sectionBlock}>
          <Text style={[styles.sectionLabel, { color: activeTheme.textMuted }]}>
            {language === 'ur' ? 'مطالعہ اور ترجمہ' : 'Scripture Reading Display'}
          </Text>

          <View
            style={[
              styles.cardBox,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
          >
            <View
              style={[
                styles.switchRow,
                {
                  borderBottomColor: activeTheme.border,
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                },
              ]}
            >
              <Text style={[styles.switchLabel, { color: activeTheme.text }]}>
                {language === 'ur' ? 'انگریزی ترجمہ دکھائیں (Sahih Int)' : 'Show English Translation'}
              </Text>
              <Switch
                value={showEnglishTranslation}
                onValueChange={toggleEnglishTranslation}
                thumbColor="#FFFFFF"
                trackColor={{ false: activeTheme.border, true: activeTheme.brandGreen }}
              />
            </View>

            <View
              style={[
                styles.switchRow,
                {
                  borderBottomColor: activeTheme.border,
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                },
              ]}
            >
              <Text style={[styles.switchLabel, { color: activeTheme.text }]}>
                {language === 'ur' ? 'اردو ترجمہ دکھائیں (جالندھری)' : 'Show Urdu Translation'}
              </Text>
              <Switch
                value={showUrduTranslation}
                onValueChange={toggleUrduTranslation}
                thumbColor="#FFFFFF"
                trackColor={{ false: activeTheme.border, true: activeTheme.brandGreen }}
              />
            </View>

            <View
              style={[
                styles.switchRow,
                {
                  borderBottomColor: activeTheme.border,
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                },
              ]}
            >
              <Text style={[styles.switchLabel, { color: activeTheme.text }]}>
                {language === 'ur' ? 'ہپٹک فیڈ بیک (تلاوت پر ہلکی تھرتھراہٹ)' : 'Haptic Feedback'}
              </Text>
              <Switch
                value={hapticsEnabled}
                onValueChange={setHapticsEnabled}
                thumbColor="#FFFFFF"
                trackColor={{ false: activeTheme.border, true: activeTheme.brandGreen }}
              />
            </View>

            <View
              style={[
                styles.switchRow,
                {
                  borderBottomColor: activeTheme.border,
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                },
              ]}
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.switchLabel, { color: activeTheme.text }]}>
                  {language === 'ur' ? 'روزانہ کی قرآنی یاد دہانی' : 'Daily Quran Reflection Reminder'}
                </Text>
                <Text style={[styles.switchSublabel, { color: activeTheme.textMuted }]}>
                  100% Offline • Scheduled on your device
                </Text>
              </View>
              <Switch
                value={dailyReminderEnabled}
                onValueChange={handleReminderToggle}
                thumbColor="#FFFFFF"
                trackColor={{ false: activeTheme.border, true: activeTheme.brandGreen }}
              />
            </View>
          </View>
        </View>

        {/* Reset Defaults Button */}
        <TouchableOpacity
          style={[
            styles.resetBtn,
            { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
          ]}
          onPress={handleReset}
        >
          <RotateCcw size={16} color={activeTheme.brandGreen} style={{ marginRight: 8 }} />
          <Text style={[styles.resetBtnText, { color: activeTheme.brandGreen }]}>
            {t.resetDefaults}
          </Text>
        </TouchableOpacity>

        {/* Version Footer */}
        <View style={styles.footerNote}>
          <Text style={[styles.versionText, { color: activeTheme.textMuted }]}>
            Aafaq (آفاق) v1.0.0
          </Text>
          <Text style={[styles.offlineText, { color: activeTheme.textMuted }]}>
            100% Offline Reference • Zero Analytics • Zero Ads
          </Text>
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
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sectionBlock: {
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  cardBox: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
  },
  radioRow: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderBottomWidth: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  radioLabel: {
    fontSize: 14,
    fontFamily: FONTS.sans,
  },
  fontPreviewSample: {
    fontSize: 14,
    marginTop: 4,
    lineHeight: 22,
  },
  sizeControlRow: {
    justifyContent: 'space-between',
  },
  controlText: {
    fontSize: 13,
    fontFamily: FONTS.sansSemibold,
    marginBottom: 8,
  },
  stepButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  stepBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  stepBtnText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  switchRow: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  switchLabel: {
    fontSize: 13.5,
    fontFamily: FONTS.sans,
  },
  switchSublabel: {
    fontSize: 11,
    fontFamily: FONTS.sans,
    marginTop: 2,
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginVertical: 10,
  },
  resetBtnText: {
    fontSize: 13,
    fontFamily: FONTS.sansSemibold,
  },
  footerNote: {
    alignItems: 'center',
    paddingVertical: 18,
    gap: 4,
  },
  versionText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  offlineText: {
    fontSize: 11,
    fontFamily: FONTS.sans,
  },
});
