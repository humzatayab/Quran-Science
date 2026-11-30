import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Image,
  useColorScheme,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSettings } from '../store/useSettings';
import { useLastRead } from '../store/useLastRead';
import { usePrayerNotifications } from '../store/usePrayerNotifications';
import {
  getNextPrayer,
  POPULAR_CITIES,
  CityLocation,
  PrayerTimeItem,
} from '../lib/prayerTimes';
import { getAllDuas } from '../lib/dataLoader';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import {
  Sparkles,
  BookOpen,
  Search,
  Compass,
  ChevronRight,
  Bell,
  BellOff,
  MapPin,
  Clock,
  HeartHandshake,
  BookmarkCheck,
  ChevronDown,
  Volume2,
} from 'lucide-react-native';

export const HomeScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();

  const { lastRead } = useLastRead();
  const {
    enabled: notificationsEnabled,
    selectedCity,
    calculationMode,
    setCity,
    toggleAllNotifications,
    getActivePrayerTimes,
  } = usePrayerNotifications();

  const [cityModalVisible, setCityModalVisible] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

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

  // Update clock every minute
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Calculate active prayer times (automatic or manual)
  const prayerTimes: PrayerTimeItem[] = useMemo(() => {
    return getActivePrayerTimes(currentTime);
  }, [currentTime, getActivePrayerTimes]);

  const nextPrayerInfo = useMemo(() => {
    return getNextPrayer(prayerTimes);
  }, [prayerTimes]);

  const allDuas = useMemo(() => getAllDuas(), []);
  const featuredDua = allDuas[0] || null;

  const handleToggleNotifications = async () => {
    const nextState = !notificationsEnabled;
    const ok = await toggleAllNotifications(nextState);
    if (!ok && nextState) {
      Alert.alert(
        'Permission Required',
        'Please enable notifications in your phone Settings to receive Azan & Namaz reminders.'
      );
    }
  };

  const formatCountdown = (minutes: number) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  };

  const isDarkMode = activeTheme.mode === 'dark';

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom, 16) + 110 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header with App Logo */}
        <View style={[styles.header, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          <View style={styles.logoTitleWrapper}>
            <Image
              source={
                isDarkMode
                  ? require('../../assets/logo-light.png')
                  : require('../../assets/logo-dark.png')
              }
              style={styles.headerLogo}
              resizeMode="contain"
            />
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={[
                styles.iconBtn,
                {
                  backgroundColor: notificationsEnabled
                    ? activeTheme.brandGreenMuted
                    : activeTheme.surface,
                  borderColor: notificationsEnabled ? activeTheme.brandGreen : activeTheme.border,
                },
              ]}
              onPress={handleToggleNotifications}
              accessibilityLabel="Prayer Notifications"
            >
              {notificationsEnabled ? (
                <Bell size={18} color={activeTheme.brandGreen} />
              ) : (
                <BellOff size={18} color={activeTheme.textMuted} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.iconBtn,
                { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
              ]}
              onPress={() => navigation.navigate('SearchModal', { mode: 'global' })}
              accessibilityLabel={t.search}
            >
              <Search size={18} color={activeTheme.brandGold} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Advanced Namaz Reminder & Prayer Times Widget */}
        <View
          style={[
            styles.prayerCard,
            {
              backgroundColor: activeTheme.surface,
              borderColor: activeTheme.border,
            },
          ]}
        >
          {/* Card Header Strip: City, Mode & Countdown */}
          <View style={[styles.prayerTopRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <TouchableOpacity
              style={[
                styles.citySelector,
                { backgroundColor: activeTheme.bg, borderColor: activeTheme.border },
              ]}
              onPress={() => setCityModalVisible(true)}
            >
              <MapPin size={13} color={activeTheme.brandGreen} />
              <Text style={[styles.cityText, { color: activeTheme.text }]} numberOfLines={1}>
                {calculationMode === 'manual'
                  ? 'Custom Schedule'
                  : language === 'ur'
                  ? selectedCity.nameUr
                  : selectedCity.nameEn}
              </Text>
              <ChevronDown size={12} color={activeTheme.textMuted} />
            </TouchableOpacity>

            <View style={[styles.countdownBadge, { backgroundColor: activeTheme.brandGoldMuted }]}>
              <Clock size={12} color={activeTheme.brandGold} />
              <Text style={[styles.countdownText, { color: activeTheme.brandGold }]} numberOfLines={1}>
                {language === 'ur'
                  ? `اگلی نماز: ${nextPrayerInfo.next.nameUr} (${formatCountdown(nextPrayerInfo.minutesUntilNext)})`
                  : `Next: ${nextPrayerInfo.next.nameEn} in ${formatCountdown(nextPrayerInfo.minutesUntilNext)}`}
              </Text>
            </View>
          </View>

          {/* 5 Prayers Time Badges */}
          <View style={styles.prayersRow}>
            {prayerTimes
              .filter((p) => p.id !== 'sunrise')
              .map((p) => {
                const isNext = p.id === nextPrayerInfo.next.id;
                return (
                  <View
                    key={p.id}
                    style={[
                      styles.prayerPill,
                      {
                        backgroundColor: isNext ? activeTheme.brandGreen : activeTheme.bg,
                        borderColor: isNext ? activeTheme.brandGreen : activeTheme.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.prayerPillName,
                        { color: isNext ? '#FFFFFF' : activeTheme.textMuted },
                      ]}
                      numberOfLines={1}
                    >
                      {language === 'ur' ? p.nameUr : p.nameEn}
                    </Text>
                    <Text
                      style={[
                        styles.prayerPillTime,
                        { color: isNext ? '#FFFFFF' : activeTheme.text },
                      ]}
                      numberOfLines={1}
                    >
                      {p.timeStr.replace(' ', '')}
                    </Text>
                  </View>
                );
              })}
          </View>

          {/* Direct In-Widget Notification Toggle Banner */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.notifBanner,
              {
                backgroundColor: notificationsEnabled
                  ? activeTheme.brandGreenMuted
                  : activeTheme.surfaceElevated,
                borderColor: notificationsEnabled ? activeTheme.brandGreen : activeTheme.border,
              },
            ]}
            onPress={handleToggleNotifications}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 }}>
              {notificationsEnabled ? (
                <Bell size={16} color={activeTheme.brandGreen} />
              ) : (
                <BellOff size={16} color={activeTheme.textMuted} />
              )}
              <View style={{ flex: 1 }}>
                <Text
                  style={[
                    styles.notifBannerTitle,
                    {
                      color: notificationsEnabled ? activeTheme.brandGreen : activeTheme.text,
                    },
                  ]}
                  numberOfLines={1}
                >
                  {notificationsEnabled
                    ? language === 'ur'
                      ? 'نماز کی باقاعدہ یاد دہانی فعال ہے'
                      : 'Namaz Reminders Active'
                    : language === 'ur'
                    ? 'نماز کے وقت نوٹیفکیشن حاصل کریں'
                    : 'Get Notified for Every Namaz'}
                </Text>
                <Text style={[styles.notifBannerSub, { color: activeTheme.textMuted }]} numberOfLines={1}>
                  {notificationsEnabled
                    ? language === 'ur'
                      ? 'ہر نماز کے وقت پر الرٹ ملے گا'
                      : 'Timely alert for Fajr, Dhuhr, Asr, Maghrib, Isha'
                    : language === 'ur'
                    ? 'آن کرنے کے لیے یہاں ٹیپ کریں'
                    : 'Tap to turn on daily prayer notifications'}
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.togglePill,
                {
                  backgroundColor: notificationsEnabled ? activeTheme.brandGreen : activeTheme.bg,
                },
              ]}
            >
              <Text
                style={{
                  fontSize: 11,
                  fontFamily: FONTS.sansBold,
                  color: notificationsEnabled ? '#FFFFFF' : activeTheme.textMuted,
                }}
              >
                {notificationsEnabled ? 'ON' : 'OFF'}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Last Read Resume Card */}
        {lastRead && (
          <TouchableOpacity
            style={[
              styles.lastReadCard,
              {
                backgroundColor: activeTheme.surface,
                borderColor: activeTheme.brandGreen,
              },
            ]}
            onPress={() =>
              navigation.navigate('SurahReader', {
                surah: lastRead.surah,
                initialAyah: lastRead.ayah,
              })
            }
          >
            <View style={[styles.lastReadHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 }}>
                <BookmarkCheck size={18} color={activeTheme.brandGreen} />
                <Text style={[styles.lastReadLabel, { color: activeTheme.brandGreen }]} numberOfLines={1}>
                  {language === 'ur' ? 'آخری تلاوت سے جاری رکھیں' : 'Resume Recitation'}
                </Text>
              </View>
              <Text style={[styles.lastReadAyahRef, { color: activeTheme.brandGold }]}>
                {lastRead.surah}:{lastRead.ayah}
              </Text>
            </View>

            <View style={{ marginTop: 6, gap: 2 }}>
              <Text style={[styles.lastReadSurahName, { color: activeTheme.text }]} numberOfLines={1}>
                Surah {lastRead.surahNameTransliterated || lastRead.surahNameEnglish}{' '}
                {lastRead.surahNameArabic && `(${lastRead.surahNameArabic})`}
              </Text>
              {lastRead.arabicSnippet && (
                <Text
                  style={[styles.lastReadSnippet, { color: activeTheme.textMuted }]}
                  numberOfLines={1}
                >
                  {lastRead.arabicSnippet}...
                </Text>
              )}
            </View>

            <View style={[styles.lastReadFooter, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <Text style={[styles.continueText, { color: activeTheme.brandGreen }]}>
                {language === 'ur' ? 'آیت سے شروع کریں ←' : 'Continue from Ayah →'}
              </Text>
              <ChevronRight size={14} color={activeTheme.brandGreen} />
            </View>
          </TouchableOpacity>
        )}

        {/* Hub Navigation Grid (Features) */}
        <View style={styles.sectionHeaderRow}>
          <Text style={[styles.sectionTitle, { color: activeTheme.text }]}>
            {language === 'ur' ? 'مرکزی تحقیقی و دعائیہ شعبے' : 'Core Exploration Hubs'}
          </Text>
        </View>

        <View style={styles.grid}>
          {/* Duas Hub */}
          <TouchableOpacity
            style={[
              styles.gridCard,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
            onPress={() => navigation.navigate('Duas')}
          >
            <View style={[styles.gridIconCircle, { backgroundColor: activeTheme.brandGoldMuted }]}>
              <HeartHandshake size={22} color={activeTheme.brandGold} />
            </View>
            <Text style={[styles.gridTitle, { color: activeTheme.text }]} numberOfLines={1}>
              {language === 'ur' ? 'مسنون دعائیں' : 'Authentic Duas'}
            </Text>
            <Text style={[styles.gridCount, { color: activeTheme.textMuted }]} numberOfLines={1}>
              54 {language === 'ur' ? 'دعائیں مع حکمت' : 'Supplications'}
            </Text>
          </TouchableOpacity>

          {/* Quran Browser */}
          <TouchableOpacity
            style={[
              styles.gridCard,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
            onPress={() => navigation.navigate('MainTabs', { screen: 'QuranTab' })}
          >
            <View style={[styles.gridIconCircle, { backgroundColor: activeTheme.brandGreenMuted }]}>
              <BookOpen size={22} color={activeTheme.brandGreen} />
            </View>
            <Text style={[styles.gridTitle, { color: activeTheme.text }]} numberOfLines={1}>
              {language === 'ur' ? 'قرآن مجید' : 'Quran Browser'}
            </Text>
            <Text style={[styles.gridCount, { color: activeTheme.textMuted }]} numberOfLines={1}>
              114 {t.surah} • 6,236 {language === 'ur' ? 'آیات' : 'Ayat'}
            </Text>
          </TouchableOpacity>

          {/* Scientific Topics */}
          <TouchableOpacity
            style={[
              styles.gridCard,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
            onPress={() => navigation.navigate('MainTabs', { screen: 'TopicsTab' })}
          >
            <View style={[styles.gridIconCircle, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Sparkles size={22} color="#38BDF8" />
            </View>
            <Text style={[styles.gridTitle, { color: activeTheme.text }]} numberOfLines={1}>
              {language === 'ur' ? 'سائنسی حقائق' : 'Science Studies'}
            </Text>
            <Text style={[styles.gridCount, { color: activeTheme.textMuted }]} numberOfLines={1}>
              28 {language === 'ur' ? 'علمی موضوعات' : 'Research Topics'}
            </Text>
          </TouchableOpacity>

          {/* Learning Paths */}
          <TouchableOpacity
            style={[
              styles.gridCard,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
            onPress={() => navigation.navigate('LearningPaths')}
          >
            <View style={[styles.gridIconCircle, { backgroundColor: 'rgba(244, 63, 94, 0.15)' }]}>
              <Compass size={22} color="#F43F5E" />
            </View>
            <Text style={[styles.gridTitle, { color: activeTheme.text }]} numberOfLines={1}>
              {language === 'ur' ? 'تعلیمی راستے' : 'Learning Paths'}
            </Text>
            <Text style={[styles.gridCount, { color: activeTheme.textMuted }]} numberOfLines={1}>
              7 {language === 'ur' ? 'منظم نصاب' : 'Curricula'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Featured Dua Spotlight */}
        {featuredDua && (
          <View
            style={[
              styles.featuredDuaCard,
              {
                backgroundColor: activeTheme.surface,
                borderColor: activeTheme.border,
              },
            ]}
          >
            <View style={[styles.badgeRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={[styles.pill, { backgroundColor: activeTheme.brandGreenMuted }]}>
                <HeartHandshake size={13} color={activeTheme.brandGreen} />
                <Text style={[styles.pillText, { color: activeTheme.brandGreen }]}>
                  {language === 'ur' ? 'روزانہ کی مسنون دعا' : 'Daily Dua Spotlight'}
                </Text>
              </View>
            </View>

            <Text
              style={[
                styles.duaSourceRef,
                { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
              ]}
              numberOfLines={2}
            >
              {featuredDua.source.reference}
            </Text>

            <Text style={[styles.featuredDuaTitle, { color: activeTheme.text }]} numberOfLines={1}>
              {featuredDua.title.en}
            </Text>
            {featuredDua.title.romanUr && (
              <Text style={[styles.featuredDuaRoman, { color: activeTheme.brandGold }]} numberOfLines={1}>
                {featuredDua.title.romanUr}
              </Text>
            )}

            <Text style={[styles.featuredDuaArabic, { color: activeTheme.text }]} numberOfLines={2}>
              {featuredDua.arabic}
            </Text>

            <Text style={[styles.featuredDuaTranslation, { color: activeTheme.textMuted }]} numberOfLines={2}>
              "{featuredDua.translation.en}"
            </Text>

            <TouchableOpacity
              style={[styles.readDuaBtn, { backgroundColor: activeTheme.brandGreen }]}
              onPress={() => navigation.navigate('DuaDetail', { slug: featuredDua.slug })}
            >
              <Text style={styles.readDuaBtnText}>
                {language === 'ur' ? 'مکمل دعا، فضائل و حکمت پڑھیں ←' : 'Read Full Dua & Hikmat →'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Featured Scientific Discovery Card */}
        <View
          style={[
            styles.featuredCard,
            { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
          ]}
        >
          <View style={[styles.badgeRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <View style={[styles.pill, { backgroundColor: activeTheme.brandGoldMuted }]}>
              <Sparkles size={14} color={activeTheme.brandGold} />
              <Text style={[styles.pillText, { color: activeTheme.brandGold }]}>
                {t.scientificExplanation}
              </Text>
            </View>
          </View>

          <Text
            style={[
              styles.featuredTitle,
              { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {language === 'ur'
              ? 'کائنات کا مسلسل پھیلاؤ اور قرآنی بصیرت'
              : 'Cosmic Metric Expansion & Quranic Insight'}
          </Text>

          <Text
            style={[
              styles.featuredDesc,
              { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
              language === 'ur' ? getUrduTextStyle(urduFont, 14) : undefined,
            ]}
          >
            {language === 'ur'
              ? 'سورۂ الذاریات (51:47) میں کائنات کی مستقل وسعت اور ایڈون ہبل کی فلکیاتی مشاہدات کا تقابلی و تحقیقی جائزہ۔'
              : 'Empirical astronomical cosmology demonstrating metric universe expansion correlated with Surah Adh-Dhariyat 51:47.'}
          </Text>

          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: activeTheme.brandGreen }]}
            onPress={() => navigation.navigate('TopicDetail', { slug: 'expanding-universe' })}
          >
            <Text style={styles.actionBtnText}>{t.readTopic}</Text>
            <ChevronRight size={16} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Explore Hub Banner */}
        <TouchableOpacity
          style={[
            styles.exploreBanner,
            { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
          ]}
          onPress={() => navigation.navigate('MainTabs', { screen: 'ExploreTab' })}
        >
          <View style={styles.exploreIconBox}>
            <Compass size={24} color={activeTheme.brandGold} />
          </View>
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <Text
              style={[
                styles.exploreBannerTitle,
                { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
              ]}
              numberOfLines={1}
            >
              {t.tabExplore}
            </Text>
            <Text
              style={[
                styles.exploreBannerDesc,
                { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
              ]}
              numberOfLines={1}
            >
              237 {language === 'ur' ? 'قرآنی انبیاء، قصص اور دعائیں' : 'Thematic annotations across 13 categories'}
            </Text>
          </View>
          <ChevronRight size={20} color={activeTheme.textMuted} />
        </TouchableOpacity>
      </ScrollView>

      {/* City Selection Modal */}
      <Modal
        visible={cityModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCityModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
            <Text style={[styles.modalTitle, { color: activeTheme.text }]}>Select Your City</Text>
            <Text style={[styles.modalSubtitle, { color: activeTheme.textMuted }]}>
              Prayer times are calculated offline based on astronomical solar coordinates (Hanafi standard).
            </Text>

            <ScrollView style={{ maxHeight: 300, marginVertical: 8 }}>
              {POPULAR_CITIES.map((c) => {
                const isSelected = c.nameEn === selectedCity.nameEn;
                return (
                  <TouchableOpacity
                    key={c.nameEn}
                    style={[
                      styles.cityOptionItem,
                      {
                        backgroundColor: isSelected ? activeTheme.brandGreenMuted : 'transparent',
                        borderColor: activeTheme.border,
                      },
                    ]}
                    onPress={() => {
                      setCity(c);
                      setCityModalVisible(false);
                    }}
                  >
                    <View>
                      <Text
                        style={[
                          styles.cityNameEn,
                          {
                            color: isSelected ? activeTheme.brandGreen : activeTheme.text,
                            fontFamily: isSelected ? FONTS.sansBold : FONTS.sansMedium,
                          },
                        ]}
                      >
                        {c.nameEn}
                      </Text>
                      <Text style={[styles.cityNameUr, { color: activeTheme.textMuted }]}>
                        {c.nameUr}
                      </Text>
                    </View>
                    {isSelected && <Text style={{ color: activeTheme.brandGreen, fontSize: 16 }}>✓</Text>}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <TouchableOpacity
              style={[styles.modalCloseBtn, { backgroundColor: activeTheme.bg, borderColor: activeTheme.border }]}
              onPress={() => setCityModalVisible(false)}
            >
              <Text style={{ color: activeTheme.text, fontFamily: FONTS.sansMedium, textAlign: 'center' }}>
                Close
              </Text>
            </TouchableOpacity>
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
  scrollContent: {
    padding: 16,
    gap: 14,
  },
  header: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  logoTitleWrapper: {
    flex: 1,
    marginRight: 8,
  },
  headerLogo: {
    width: 140,
    height: 48,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  prayerCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  prayerTopRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  citySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    flexShrink: 1,
  },
  cityText: {
    fontSize: 12,
    fontFamily: FONTS.sansMedium,
  },
  countdownBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    flexShrink: 1,
  },
  countdownText: {
    fontSize: 11,
    fontFamily: FONTS.sansBold,
  },
  prayersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
  },
  prayerPill: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 10,
    borderWidth: 1,
  },
  prayerPillName: {
    fontSize: 10,
    fontFamily: FONTS.sansMedium,
    marginBottom: 2,
  },
  prayerPillTime: {
    fontSize: 10.5,
    fontFamily: FONTS.sansBold,
  },
  notifBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    gap: 8,
  },
  notifBannerTitle: {
    fontSize: 12,
    fontFamily: FONTS.sansBold,
  },
  notifBannerSub: {
    fontSize: 10.5,
    fontFamily: FONTS.sansRegular,
    marginTop: 1,
  },
  togglePill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  lastReadCard: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 14,
  },
  lastReadHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  lastReadLabel: {
    fontSize: 12.5,
    fontFamily: FONTS.sansBold,
  },
  lastReadAyahRef: {
    fontSize: 13,
    fontFamily: FONTS.sansBold,
  },
  lastReadSurahName: {
    fontSize: 15,
    fontFamily: FONTS.sansBold,
  },
  lastReadSnippet: {
    fontSize: 13,
    fontFamily: FONTS.quranArabic,
    lineHeight: 22,
  },
  lastReadFooter: {
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  continueText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  sectionHeaderRow: {
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: FONTS.sansBold,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridCard: {
    flex: 1,
    minWidth: '47%',
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 4,
  },
  gridIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  gridTitle: {
    fontSize: 14.5,
    fontFamily: FONTS.sansBold,
  },
  gridCount: {
    fontSize: 11.5,
  },
  featuredDuaCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  duaSourceRef: {
    fontSize: 11.5,
    fontFamily: FONTS.sansMedium,
    marginTop: -2,
  },
  featuredDuaTitle: {
    fontSize: 16,
    fontFamily: FONTS.sansBold,
  },
  featuredDuaRoman: {
    fontSize: 12.5,
    fontFamily: FONTS.sansMedium,
    fontStyle: 'italic',
  },
  featuredDuaArabic: {
    fontSize: 18,
    fontFamily: FONTS.arabicBold,
    lineHeight: 32,
    textAlign: 'right',
    marginVertical: 4,
  },
  featuredDuaTranslation: {
    fontSize: 13,
    lineHeight: 19,
  },
  readDuaBtn: {
    marginTop: 6,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  readDuaBtnText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontFamily: FONTS.sansSemibold,
  },
  featuredCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 14,
    gap: 4,
  },
  pillText: {
    fontSize: 11,
    fontFamily: FONTS.sansSemibold,
  },
  featuredTitle: {
    fontSize: 17,
    fontFamily: FONTS.sansSemibold,
    lineHeight: 24,
    marginBottom: 6,
  },
  featuredDesc: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 12,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    gap: 6,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontFamily: FONTS.sansSemibold,
  },
  exploreBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
  },
  exploreIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(184, 150, 75, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exploreBannerTitle: {
    fontSize: 15,
    fontFamily: FONTS.sansSemibold,
  },
  exploreBannerDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalBox: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
  },
  modalTitle: {
    fontSize: 17,
    fontFamily: FONTS.sansBold,
  },
  modalSubtitle: {
    fontSize: 12,
    fontFamily: FONTS.sansRegular,
    marginTop: 4,
    marginBottom: 8,
  },
  cityOptionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  cityNameEn: {
    fontSize: 14,
  },
  cityNameUr: {
    fontSize: 12,
    marginTop: 2,
  },
  modalCloseBtn: {
    marginTop: 10,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
});
