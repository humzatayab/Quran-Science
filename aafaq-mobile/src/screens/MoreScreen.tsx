import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME } from '../theme/colors';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS } from '../theme/typography';
import { Bookmark, Compass, Settings, Info, BookOpenCheck, ChevronRight, HeartHandshake, Scale, Map } from 'lucide-react-native';

export const MoreScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme, language } = useSettings();

  const activeTheme =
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

  const menuItems = [
    { title: 'Deen Learning Roadmap (دین سیکھنے کا راستہ)', icon: Map, route: 'Roadmap' as const },
    { title: 'Ikhtilafi Masail & Tahqeeq (12 Studies)', icon: Scale, route: 'Ikhtilaf' as const },
    { title: 'Authentic Duas (54 مسنون دعائیں)', icon: HeartHandshake, route: 'Duas' as const },
    { title: t.learningPaths, icon: Compass, route: 'LearningPaths' as const },
    { title: t.bookmarksTitle, icon: Bookmark, route: 'Bookmarks' as const },
    { title: t.methodologyTitle, icon: BookOpenCheck, route: 'Methodology' as const },
    { title: t.settingsTitle, icon: Settings, route: 'Settings' as const },
    { title: t.aboutTitle, icon: Info, route: 'About' as const },
  ];

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top }]}>
      <View style={[styles.header, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <Text style={[styles.title, { color: activeTheme.text }]}>{t.tabMore}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {menuItems.map((item, index) => {
          const IconComp = item.icon;
          return (
            <TouchableOpacity
              key={index}
              style={[styles.menuItem, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}
              onPress={() => navigation.navigate(item.route)}
            >
              <View style={[styles.itemRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <View style={[styles.iconBox, { backgroundColor: activeTheme.brandGreenMuted }]}>
                  <IconComp size={20} color={activeTheme.brandGreen} />
                </View>
                <Text style={[styles.itemTitle, { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' }]}>
                  {item.title}
                </Text>
                <ChevronRight size={18} color={activeTheme.textMuted} />
              </View>
            </TouchableOpacity>
          );
        })}

        <View style={styles.footerNote}>
          <Text style={[styles.footerText, { color: activeTheme.textMuted }]}>{t.worksOffline}</Text>
          <Text style={[styles.footerSubText, { color: activeTheme.textMuted }]}>{t.appVersion}</Text>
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
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  title: {
    fontSize: 24,
    fontFamily: FONTS.sansSemibold,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 110,
    gap: 10,
  },
  menuItem: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
  },
  itemRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  itemTitle: {
    flex: 1,
    fontSize: 15,
    fontFamily: FONTS.sansSemibold,
  },
  footerNote: {
    marginTop: 30,
    alignItems: 'center',
    gap: 4,
  },
  footerText: {
    fontSize: 12,
  },
  footerSubText: {
    fontSize: 11,
  },
});
