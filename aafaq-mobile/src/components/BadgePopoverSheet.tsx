import React from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, TouchableOpacity, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME } from '../theme/colors';
import { Annotation } from '../types';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { BadgePill } from './BadgePill';
import { X, ArrowRight, BookOpen, Sparkles } from 'lucide-react-native';

interface BadgePopoverSheetProps {
  visible: boolean;
  onClose: () => void;
  surahNumber: number;
  surahName: string;
  annotations: Annotation[];
}

export const BadgePopoverSheet: React.FC<BadgePopoverSheetProps> = ({
  visible,
  onClose,
  surahNumber,
  surahName,
  annotations,
}) => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();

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

  const handleGoToAyah = (ayahNum: number) => {
    onClose();
    navigation.navigate('SurahReader', { surah: surahNumber, initialAyah: ayahNum });
  };

  const handleReadTopic = (topicSlug: string) => {
    onClose();
    navigation.navigate('TopicDetail', { slug: topicSlug });
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View
          style={[
            styles.sheetContainer,
            {
              backgroundColor: activeTheme.surface,
              borderColor: activeTheme.border,
              paddingBottom: Math.max(insets.bottom, 20),
            },
          ]}
        >
          {/* Header */}
          <View style={[styles.header, { borderBottomColor: activeTheme.border, flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <View>
              <Text style={[styles.title, { color: activeTheme.text }]}>
                {surahName} • {annotations.length} {language === 'ur' ? 'مقامات' : 'Annotations'}
              </Text>
            </View>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <X size={20} color={activeTheme.textMuted} />
            </TouchableOpacity>
          </View>

          {/* List of Annotations */}
          <ScrollView contentContainerStyle={styles.scrollList} showsVerticalScrollIndicator={false}>
            {annotations.map((ann) => {
              const annTitle = (ann.title as any)[language] || ann.title.en;
              const annSummary = ann.summary ? (ann.summary as any)[language] || ann.summary.en : '';
              const isScience = ann.type === 'science';
              const topicSlug = ann.sourceNote;

              return (
                <View
                  key={ann.id}
                  style={[
                    styles.itemCard,
                    {
                      backgroundColor: activeTheme.surfaceElevated,
                      borderColor: activeTheme.border,
                    },
                  ]}
                >
                  <View style={[styles.itemHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                    <BadgePill type={ann.type} size="sm" />
                    <Text style={[styles.ayahRefText, { color: activeTheme.textMuted }]}>
                      {t.ayah} {ann.ayahStart}
                      {ann.ayahEnd && ann.ayahEnd !== ann.ayahStart ? `–${ann.ayahEnd}` : ''}
                    </Text>
                  </View>

                  <Text
                    style={[
                      styles.itemTitle,
                      { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                      language === 'ur' ? getUrduTextStyle(urduFont, 16) : undefined,
                    ]}
                  >
                    {annTitle}
                  </Text>

                  {annSummary ? (
                    <Text
                      style={[
                        styles.itemSummary,
                        { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
                        language === 'ur' ? getUrduTextStyle(urduFont, 13) : undefined,
                      ]}
                    >
                      {annSummary}
                    </Text>
                  ) : null}

                  {/* Actions */}
                  <View style={[styles.actionsRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                    <TouchableOpacity
                      style={[styles.actionBtn, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}
                      onPress={() => handleGoToAyah(ann.ayahStart)}
                    >
                      <BookOpen size={14} color={activeTheme.brandGreen} />
                      <Text style={[styles.actionBtnText, { color: activeTheme.brandGreen }]}>{t.goToAyah}</Text>
                    </TouchableOpacity>

                    {isScience && topicSlug ? (
                      <TouchableOpacity
                        style={[styles.actionBtn, { backgroundColor: activeTheme.brandGoldMuted, borderColor: 'transparent' }]}
                        onPress={() => handleReadTopic(topicSlug)}
                      >
                        <Sparkles size={14} color={activeTheme.brandGold} />
                        <Text style={[styles.actionBtnText, { color: activeTheme.brandGold }]}>{t.readStudy}</Text>
                      </TouchableOpacity>
                    ) : null}
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    maxHeight: '85%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 16,
    fontFamily: FONTS.sansSemibold,
  },
  closeBtn: {
    padding: 6,
  },
  scrollList: {
    padding: 18,
    gap: 12,
  },
  itemCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    gap: 8,
  },
  itemHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ayahRefText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  itemTitle: {
    fontSize: 16,
    fontFamily: FONTS.sansSemibold,
    lineHeight: 22,
  },
  itemSummary: {
    fontSize: 13,
    lineHeight: 19,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
  },
  actionBtnText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
});
