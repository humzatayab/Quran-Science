import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TextInput, TouchableOpacity, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME } from '../theme/colors';
import { parseReference, ParseResult } from '../lib/parseReference';
import surahsData from '../data/quran/surahs.json';
import { SurahMeta } from '../types';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS } from '../theme/typography';
import { X, ArrowRight, BookOpen, AlertCircle } from 'lucide-react-native';

const surahs = surahsData as SurahMeta[];

interface QuickJumpModalProps {
  visible: boolean;
  onClose: () => void;
}

export const QuickJumpModal: React.FC<QuickJumpModalProps> = ({ visible, onClose }) => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme, language } = useSettings();

  const [input, setInput] = useState('');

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

  const parseResult: ParseResult | null = input.trim() ? parseReference(input, surahs) : null;

  const handleNavigate = () => {
    if (parseResult && parseResult.valid) {
      onClose();
      setInput('');
      navigation.navigate('SurahReader', {
        surah: parseResult.surah,
        initialAyah: parseResult.ayahStart,
      });
    }
  };

  const handlePreset = (preset: string) => {
    setInput(preset);
  };

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View
          style={[
            styles.modalBox,
            {
              backgroundColor: activeTheme.surface,
              borderColor: activeTheme.border,
            },
          ]}
        >
          {/* Header */}
          <View style={[styles.header, { borderBottomColor: activeTheme.border, flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <BookOpen size={18} color={activeTheme.brandGreen} />
              <Text style={[styles.title, { color: activeTheme.text }]}>{t.quickJumpTitle}</Text>
            </View>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <X size={20} color={activeTheme.textMuted} />
            </TouchableOpacity>
          </View>

          {/* Input */}
          <View style={styles.body}>
            <TextInput
              style={[
                styles.textInput,
                {
                  backgroundColor: activeTheme.surfaceElevated,
                  borderColor: parseResult && !parseResult.valid ? '#EF4444' : activeTheme.border,
                  color: activeTheme.text,
                  textAlign: isRTL ? 'right' : 'left',
                },
              ]}
              value={input}
              onChangeText={setInput}
              placeholder={t.quickJumpPlaceholder}
              placeholderTextColor={activeTheme.textMuted}
              autoFocus
              returnKeyType="go"
              onSubmitEditing={handleNavigate}
            />

            {/* Validation Feedback */}
            {parseResult && (
              <View style={styles.feedbackBox}>
                {parseResult.valid ? (
                  <View style={[styles.successRow, { backgroundColor: activeTheme.brandGreenMuted }]}>
                    <BookOpen size={16} color={activeTheme.brandGreen} />
                    <Text style={[styles.successText, { color: activeTheme.brandGreen }]}>
                      Surah {parseResult.surahMeta.number}: {parseResult.surahMeta.nameTransliterated} (
                      {parseResult.surahMeta.nameArabic}) • Ayah {parseResult.ayahStart}
                      {parseResult.ayahEnd ? `–${parseResult.ayahEnd}` : ''}
                    </Text>
                  </View>
                ) : (
                  <View style={styles.errorRow}>
                    <AlertCircle size={16} color="#EF4444" />
                    <Text style={styles.errorText}>{parseResult.error}</Text>
                  </View>
                )}
              </View>
            )}

            {/* Example Presets */}
            <View style={styles.presetsBox}>
              <Text style={[styles.presetsTitle, { color: activeTheme.textMuted }]}>Examples:</Text>
              <View style={styles.presetsRow}>
                {['12:56', '2:255', 'yusuf 4', '18:1-10', '۱۲:۵۶'].map((pre) => (
                  <TouchableOpacity
                    key={pre}
                    style={[styles.presetChip, { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border }]}
                    onPress={() => handlePreset(pre)}
                  >
                    <Text style={[styles.presetChipText, { color: activeTheme.text }]}>{pre}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Go Button */}
            <TouchableOpacity
              style={[
                styles.goBtn,
                {
                  backgroundColor: parseResult?.valid ? activeTheme.brandGreen : activeTheme.border,
                  opacity: parseResult?.valid ? 1 : 0.6,
                },
              ]}
              disabled={!parseResult?.valid}
              onPress={handleNavigate}
            >
              <Text style={styles.goBtnText}>{t.goToAyah}</Text>
              <ArrowRight size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'center',
    padding: 20,
  },
  modalBox: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 16,
    fontFamily: FONTS.sansSemibold,
  },
  closeBtn: {
    padding: 4,
  },
  body: {
    padding: 18,
    gap: 12,
  },
  textInput: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 16,
    fontFamily: FONTS.sans,
  },
  feedbackBox: {
    marginTop: 2,
  },
  successRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 10,
    gap: 8,
  },
  successText: {
    fontSize: 13,
    fontFamily: FONTS.sansSemibold,
    flex: 1,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    padding: 10,
    borderRadius: 10,
    gap: 8,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 13,
    flex: 1,
  },
  presetsBox: {
    gap: 6,
    marginTop: 4,
  },
  presetsTitle: {
    fontSize: 12,
  },
  presetsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  presetChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  presetChipText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  goBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 46,
    borderRadius: 12,
    marginTop: 8,
    gap: 6,
  },
  goBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontFamily: FONTS.sansSemibold,
  },
});
