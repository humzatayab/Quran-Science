import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  Modal,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useSettings } from '../store/useSettings';
import { usePrayerNotifications } from '../store/usePrayerNotifications';
import { POPULAR_CITIES, parse24HourTo12Hour } from '../lib/prayerTimes';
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
  Clock,
  Compass,
  MapPin,
  Plus,
  Edit2,
  ChevronRight,
  X,
  Volume2,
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

  const {
    enabled: prayerNotificationsEnabled,
    selectedCity,
    calculationMode,
    manualTimes,
    fajrEnabled,
    dhuhrEnabled,
    asrEnabled,
    maghribEnabled,
    ishaEnabled,
    setCity,
    setCalculationMode,
    setManualPrayerTime,
    resetToDefaultTimes,
    toggleAllNotifications,
    togglePrayer,
  } = usePrayerNotifications();

  // Time editing modal state
  type PrayerKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
  const [editingPrayer, setEditingPrayer] = useState<PrayerKey | null>(null);
  const [editHour, setEditHour] = useState<number>(5);
  const [editMinute, setEditMinute] = useState<number>(30);
  const [cityModalVisible, setCityModalVisible] = useState(false);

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

  const handlePrayerMasterToggle = async (val: boolean) => {
    const success = await toggleAllNotifications(val);
    if (!success && val) {
      Alert.alert(
        'Permission Needed',
        'Notification permission is required to deliver Azan and Namaz reminders at precise prayer times.'
      );
    }
  };

  const openTimeEditor = (prayer: PrayerKey) => {
    const timeStr = manualTimes[prayer] || '05:30';
    const [h, m] = timeStr.split(':').map((s) => parseInt(s, 10));
    setEditHour(isNaN(h) ? 5 : h);
    setEditMinute(isNaN(m) ? 0 : m);
    setEditingPrayer(prayer);
  };

  const saveEditedTime = () => {
    if (editingPrayer) {
      const hh = editHour.toString().padStart(2, '0');
      const mm = editMinute.toString().padStart(2, '0');
      setManualPrayerTime(editingPrayer, `${hh}:${mm}`);
      setEditingPrayer(null);
    }
  };

  const adjustHour = (delta: number) => {
    setEditHour((prev) => (prev + delta + 24) % 24);
  };

  const adjustMinute = (delta: number) => {
    setEditMinute((prev) => (prev + delta + 60) % 60);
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
            resetToDefaultTimes();
          },
        },
      ]
    );
  };

  const PRAYER_NAMES: Record<PrayerKey, { en: string; ur: string }> = {
    fajr: { en: 'Fajr (Dawn)', ur: 'فجر' },
    dhuhr: { en: 'Dhuhr (Noon)', ur: 'ظہر' },
    asr: { en: 'Asr (Afternoon)', ur: 'عصر' },
    maghrib: { en: 'Maghrib (Sunset)', ur: 'مغرب' },
    isha: { en: 'Isha (Night)', ur: 'عشاء' },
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
        contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, 24) + 60 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Section: Namaz Timings & Azan Notifications */}
        <View style={styles.sectionBlock}>
          <View style={styles.sectionHeaderRow}>
            <Clock size={16} color={activeTheme.brandGreen} />
            <Text style={[styles.sectionLabel, { color: activeTheme.textMuted }]}>
              {language === 'ur' ? 'نماز کے اوقات اور اذان یاد دہانی' : 'Namaz Timings & Azan Alerts'}
            </Text>
          </View>

          <View
            style={[
              styles.cardBox,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
          >
            {/* Master Notification Switch */}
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
                  {language === 'ur' ? 'نماز اور اذان کی اطلاع حاصل کریں' : 'Enable Namaz & Azan Alerts'}
                </Text>
                <Text style={[styles.switchSublabel, { color: activeTheme.textMuted }]}>
                  {prayerNotificationsEnabled
                    ? 'Active • High-priority alert at every prayer time'
                    : 'Off • Tap to get notified when it is time to pray'}
                </Text>
              </View>
              <Switch
                value={prayerNotificationsEnabled}
                onValueChange={handlePrayerMasterToggle}
                thumbColor="#FFFFFF"
                trackColor={{ false: activeTheme.border, true: activeTheme.brandGreen }}
              />
            </View>

            {/* Calculation Mode Radio */}
            <View style={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 6 }}>
              <Text style={[styles.subSectionTitle, { color: activeTheme.text }]}>
                {language === 'ur' ? 'اوقات کے تعین کا طریقہ:' : 'Calculation Method:'}
              </Text>
            </View>

            {/* Option 1: Default Astronomical Mode */}
            <TouchableOpacity
              style={[
                styles.radioRow,
                {
                  borderBottomColor: activeTheme.border,
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                  backgroundColor:
                    calculationMode === 'default' ? `${activeTheme.brandGreen}10` : 'transparent',
                },
              ]}
              onPress={() => setCalculationMode('default')}
            >
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={[styles.radioLabel, { color: activeTheme.text, fontFamily: FONTS.sansBold }]}>
                    Default (Astronomical Calculation)
                  </Text>
                </View>
                <Text style={[styles.switchSublabel, { color: activeTheme.textMuted, marginTop: 2 }]}>
                  Automatic solar declination across all 365 days (Lahore, Karachi, Islamabad Hanafi standard)
                </Text>
              </View>
              {calculationMode === 'default' && <Check size={18} color={activeTheme.brandGreen} />}
            </TouchableOpacity>

            {/* City Selector (if Default mode) */}
            {calculationMode === 'default' && (
              <TouchableOpacity
                style={[
                  styles.citySelectorRow,
                  {
                    borderBottomColor: activeTheme.border,
                    backgroundColor: activeTheme.surfaceElevated,
                  },
                ]}
                onPress={() => setCityModalVisible(true)}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <MapPin size={16} color={activeTheme.brandGreen} />
                  <Text style={[styles.cityText, { color: activeTheme.text }]}>
                    Selected City: <Text style={{ fontFamily: FONTS.sansBold }}>{selectedCity.nameEn} ({selectedCity.nameUr})</Text>
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Text style={[styles.changeText, { color: activeTheme.brandGreen }]}>Change</Text>
                  <ChevronRight size={14} color={activeTheme.brandGreen} />
                </View>
              </TouchableOpacity>
            )}

            {/* Option 2: Manual Custom Mode */}
            <TouchableOpacity
              style={[
                styles.radioRow,
                {
                  borderBottomColor: activeTheme.border,
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                  backgroundColor:
                    calculationMode === 'manual' ? `${activeTheme.brandGreen}10` : 'transparent',
                },
              ]}
              onPress={() => setCalculationMode('manual')}
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.radioLabel, { color: activeTheme.text, fontFamily: FONTS.sansBold }]}>
                  Manual Custom Timings
                </Text>
                <Text style={[styles.switchSublabel, { color: activeTheme.textMuted, marginTop: 2 }]}>
                  Set custom exact times for international locations or your local mosque
                </Text>
              </View>
              {calculationMode === 'manual' && <Check size={18} color={activeTheme.brandGreen} />}
            </TouchableOpacity>

            {/* Manual Prayer Times Schedule Editor */}
            <View style={{ padding: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <Text style={[styles.scheduleHeading, { color: activeTheme.brandGold }]}>
                  {calculationMode === 'manual' ? 'Custom Prayer Timings:' : 'Active Prayer Timings:'}
                </Text>
                {calculationMode === 'manual' && (
                  <TouchableOpacity onPress={resetToDefaultTimes}>
                    <Text style={[styles.resetManualLink, { color: activeTheme.brandGreen }]}>
                      Reset to Standard
                    </Text>
                  </TouchableOpacity>
                )}
              </View>

              {(['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as const).map((pk) => {
                const time24 = manualTimes[pk];
                const time12 = parse24HourTo12Hour(time24);
                const isEnabled =
                  pk === 'fajr'
                    ? fajrEnabled
                    : pk === 'dhuhr'
                    ? dhuhrEnabled
                    : pk === 'asr'
                    ? asrEnabled
                    : pk === 'maghrib'
                    ? maghribEnabled
                    : ishaEnabled;

                return (
                  <View
                    key={pk}
                    style={[
                      styles.prayerTimeItemRow,
                      {
                        backgroundColor: activeTheme.surfaceElevated,
                        borderColor: activeTheme.border,
                      },
                    ]}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.prayerItemName, { color: activeTheme.text }]}>
                        {PRAYER_NAMES[pk].en}{' '}
                        <Text style={[styles.prayerItemNameUr, getUrduTextStyle(urduFont, 14), { color: activeTheme.brandGreen }]}>
                          ({PRAYER_NAMES[pk].ur})
                        </Text>
                      </Text>
                      <Text style={[styles.prayerItemTime, { color: activeTheme.brandGold }]}>
                        {time12} ({time24})
                      </Text>
                    </View>

                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                      <TouchableOpacity
                        style={[
                          styles.editTimeBtn,
                          {
                            backgroundColor: activeTheme.surface,
                            borderColor: activeTheme.brandGreen,
                          },
                        ]}
                        onPress={() => openTimeEditor(pk)}
                      >
                        <Edit2 size={12} color={activeTheme.brandGreen} />
                        <Text style={[styles.editTimeText, { color: activeTheme.brandGreen }]}>
                          Adjust
                        </Text>
                      </TouchableOpacity>

                      <Switch
                        value={isEnabled}
                        onValueChange={() => togglePrayer(pk)}
                        thumbColor="#FFFFFF"
                        trackColor={{ false: activeTheme.border, true: activeTheme.brandGreen }}
                      />
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        </View>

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

      {/* Time Adjustment Modal */}
      {editingPrayer && (
        <Modal
          visible={true}
          transparent
          animationType="fade"
          onRequestClose={() => setEditingPrayer(null)}
        >
          <View style={styles.modalBackdrop}>
            <View
              style={[
                styles.timeModalCard,
                { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
              ]}
            >
              <View style={styles.timeModalHeader}>
                <Text style={[styles.timeModalTitle, { color: activeTheme.text }]}>
                  Adjust {PRAYER_NAMES[editingPrayer].en} Time
                </Text>
                <TouchableOpacity onPress={() => setEditingPrayer(null)}>
                  <X size={20} color={activeTheme.textMuted} />
                </TouchableOpacity>
              </View>

              <Text style={[styles.timeModalDesc, { color: activeTheme.textMuted }]}>
                Set the precise time when you want to receive the notification alert:
              </Text>

              {/* Time Stepper Display */}
              <View
                style={[
                  styles.timeDisplayBox,
                  { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.brandGreen },
                ]}
              >
                <Text style={[styles.timeDisplayMain, { color: activeTheme.brandGold }]}>
                  {parse24HourTo12Hour(
                    `${editHour.toString().padStart(2, '0')}:${editMinute.toString().padStart(2, '0')}`
                  )}
                </Text>
                <Text style={[styles.timeDisplay24h, { color: activeTheme.textMuted }]}>
                  24h Format: {editHour.toString().padStart(2, '0')}:{editMinute.toString().padStart(2, '0')}
                </Text>
              </View>

              {/* Stepper Controls */}
              <View style={styles.steppersContainer}>
                {/* Hours */}
                <View style={styles.stepperGroup}>
                  <Text style={[styles.stepperLabel, { color: activeTheme.textMuted }]}>Hour</Text>
                  <View style={styles.stepperRow}>
                    <TouchableOpacity
                      style={[styles.stepperBtn, { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border }]}
                      onPress={() => adjustHour(-1)}
                    >
                      <Text style={[styles.stepperBtnText, { color: activeTheme.text }]}>-1</Text>
                    </TouchableOpacity>
                    <Text style={[styles.stepperVal, { color: activeTheme.text }]}>
                      {editHour.toString().padStart(2, '0')}
                    </Text>
                    <TouchableOpacity
                      style={[styles.stepperBtn, { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border }]}
                      onPress={() => adjustHour(1)}
                    >
                      <Text style={[styles.stepperBtnText, { color: activeTheme.text }]}>+1</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Minutes */}
                <View style={styles.stepperGroup}>
                  <Text style={[styles.stepperLabel, { color: activeTheme.textMuted }]}>Minute</Text>
                  <View style={styles.stepperRow}>
                    <TouchableOpacity
                      style={[styles.stepperBtn, { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border }]}
                      onPress={() => adjustMinute(-5)}
                    >
                      <Text style={[styles.stepperBtnText, { color: activeTheme.text }]}>-5m</Text>
                    </TouchableOpacity>
                    <Text style={[styles.stepperVal, { color: activeTheme.text }]}>
                      {editMinute.toString().padStart(2, '0')}
                    </Text>
                    <TouchableOpacity
                      style={[styles.stepperBtn, { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border }]}
                      onPress={() => adjustMinute(5)}
                    >
                      <Text style={[styles.stepperBtnText, { color: activeTheme.text }]}>+5m</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              {/* Save & Cancel */}
              <View style={styles.modalActionRow}>
                <TouchableOpacity
                  style={[styles.cancelModalBtn, { borderColor: activeTheme.border }]}
                  onPress={() => setEditingPrayer(null)}
                >
                  <Text style={[styles.cancelModalText, { color: activeTheme.textMuted }]}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.saveModalBtn, { backgroundColor: activeTheme.brandGreen }]}
                  onPress={saveEditedTime}
                >
                  <Text style={styles.saveModalText}>Save Time</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}

      {/* City Selection Modal */}
      <Modal
        visible={cityModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setCityModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View
            style={[
              styles.cityModalCard,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
          >
            <View style={styles.cityModalHeader}>
              <Text style={[styles.cityModalTitle, { color: activeTheme.text }]}>
                Select City for Astronomical Times
              </Text>
              <TouchableOpacity onPress={() => setCityModalVisible(false)}>
                <X size={20} color={activeTheme.textMuted} />
              </TouchableOpacity>
            </View>

            <ScrollView style={{ maxHeight: 380 }}>
              {POPULAR_CITIES.map((c) => {
                const isSelected = selectedCity.nameEn === c.nameEn;
                return (
                  <TouchableOpacity
                    key={c.nameEn}
                    style={[
                      styles.cityItemRow,
                      {
                        borderBottomColor: activeTheme.border,
                        backgroundColor: isSelected ? `${activeTheme.brandGreen}15` : 'transparent',
                      },
                    ]}
                    onPress={() => {
                      setCity(c);
                      setCityModalVisible(false);
                    }}
                  >
                    <View>
                      <Text style={[styles.cityNameText, { color: activeTheme.text }]}>
                        {c.nameEn} ({c.nameUr})
                      </Text>
                      <Text style={[styles.cityCoordText, { color: activeTheme.textMuted }]}>
                        Lat: {c.lat.toFixed(2)}°, Lon: {c.lng.toFixed(2)}°
                      </Text>
                    </View>
                    {isSelected && <Check size={18} color={activeTheme.brandGreen} />}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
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
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  sectionLabel: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  subSectionTitle: {
    fontSize: 13,
    fontFamily: FONTS.sansSemibold,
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
  citySelectorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderBottomWidth: 1,
  },
  cityText: {
    fontSize: 13,
    fontFamily: FONTS.sans,
  },
  changeText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  scheduleHeading: {
    fontSize: 12,
    fontFamily: FONTS.sansBold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  resetManualLink: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  prayerTimeItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
  },
  prayerItemName: {
    fontSize: 13.5,
    fontFamily: FONTS.sansSemibold,
  },
  prayerItemNameUr: {
    fontSize: 14,
  },
  prayerItemTime: {
    fontSize: 13,
    fontFamily: FONTS.sansBold,
    marginTop: 2,
  },
  editTimeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
  },
  editTimeText: {
    fontSize: 11,
    fontFamily: FONTS.sansSemibold,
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
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    padding: 20,
  },
  timeModalCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 18,
  },
  timeModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  timeModalTitle: {
    fontSize: 16,
    fontFamily: FONTS.sansBold,
  },
  timeModalDesc: {
    fontSize: 12,
    fontFamily: FONTS.sans,
    marginBottom: 14,
  },
  timeDisplayBox: {
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    marginBottom: 16,
  },
  timeDisplayMain: {
    fontSize: 26,
    fontFamily: FONTS.sansBold,
    letterSpacing: 1,
  },
  timeDisplay24h: {
    fontSize: 11,
    fontFamily: FONTS.sans,
    marginTop: 4,
  },
  steppersContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 18,
  },
  stepperGroup: {
    alignItems: 'center',
  },
  stepperLabel: {
    fontSize: 11,
    fontFamily: FONTS.sansSemibold,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  stepperBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  stepperBtnText: {
    fontSize: 12,
    fontFamily: FONTS.sansBold,
  },
  stepperVal: {
    fontSize: 18,
    fontFamily: FONTS.sansBold,
    minWidth: 28,
    textAlign: 'center',
  },
  modalActionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  cancelModalBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  cancelModalText: {
    fontSize: 13,
    fontFamily: FONTS.sansSemibold,
  },
  saveModalBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  saveModalText: {
    fontSize: 13,
    fontFamily: FONTS.sansBold,
    color: '#FFFFFF',
  },
  cityModalCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 18,
    maxHeight: '75%',
  },
  cityModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cityModalTitle: {
    fontSize: 15,
    fontFamily: FONTS.sansBold,
  },
  cityItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
  },
  cityNameText: {
    fontSize: 14,
    fontFamily: FONTS.sansSemibold,
  },
  cityCoordText: {
    fontSize: 11,
    marginTop: 2,
  },
});
