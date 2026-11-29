import React from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, TouchableOpacity, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME } from '../theme/colors';
import { ANNOTATION_CONFIGS } from '../lib/linkIndex';
import { AnnotationType } from '../types';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { BadgePill } from './BadgePill';
import { X } from 'lucide-react-native';

interface BadgeGuideSheetProps {
  visible: boolean;
  onClose: () => void;
}

export const BadgeGuideSheet: React.FC<BadgeGuideSheetProps> = ({ visible, onClose }) => {
  const insets = useSafeAreaInsets();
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
  const types = Object.keys(ANNOTATION_CONFIGS) as AnnotationType[];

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
            <Text style={[styles.title, { color: activeTheme.text }]}>{t.badgeGuide}</Text>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <X size={20} color={activeTheme.textMuted} />
            </TouchableOpacity>
          </View>

          {/* Body */}
          <ScrollView contentContainerStyle={styles.scrollList} showsVerticalScrollIndicator={false}>
            {types.map((type) => {
              const cfg = ANNOTATION_CONFIGS[type];
              const desc = (cfg.description as any)[language] || cfg.description.en;
              return (
                <View
                  key={type}
                  style={[
                    styles.itemBox,
                    {
                      backgroundColor: activeTheme.surfaceElevated,
                      borderColor: activeTheme.border,
                    },
                  ]}
                >
                  <View style={[styles.pillRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                    <BadgePill type={type} size="md" />
                  </View>
                  <Text
                    style={[
                      styles.itemDesc,
                      { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
                      language === 'ur' ? getUrduTextStyle(urduFont, 14) : undefined,
                    ]}
                  >
                    {desc}
                  </Text>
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
    fontSize: 17,
    fontFamily: FONTS.sansSemibold,
  },
  closeBtn: {
    padding: 6,
  },
  scrollList: {
    padding: 18,
    gap: 12,
  },
  itemBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    gap: 8,
  },
  pillRow: {
    alignItems: 'center',
  },
  itemDesc: {
    fontSize: 13,
    lineHeight: 20,
  },
});
