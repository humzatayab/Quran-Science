import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import * as MediaLibrary from 'expo-media-library';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS } from '../theme/typography';
import {
  ShareCardView,
  CardAspectRatio,
  CardThemeMode,
  CardTranslationLang,
} from './ShareCardView';
import { X, Download, Share2, Copy, Link, Check } from 'lucide-react-native';

export interface ShareModalSheetProps {
  visible: boolean;
  onClose: () => void;
  surah: number;
  ayah: number;
  arabic: string;
  translationEn?: string;
  translationUr?: string;
  surahNameEnglish: string;
  topicTitle?: string;
}

export const ShareModalSheet: React.FC<ShareModalSheetProps> = ({
  visible,
  onClose,
  surah,
  ayah,
  arabic,
  translationEn,
  translationUr,
  surahNameEnglish,
  topicTitle,
}) => {
  const insets = useSafeAreaInsets();
  const systemScheme = useColorScheme();
  const { theme, language, hapticsEnabled } = useSettings();

  const cardRef = useRef<any>(null);

  const [aspectRatio, setAspectRatio] = useState<CardAspectRatio>('square');
  const [cardTheme, setCardTheme] = useState<CardThemeMode>(
    theme === 'sepia' ? 'sepia' : theme === 'light' ? 'light' : 'dark'
  );
  const [transLang, setTransLang] = useState<CardTranslationLang>('en');
  const [isCapturing, setIsCapturing] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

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

  // Capture Image URI
  const captureCardUri = async (): Promise<string | null> => {
    try {
      if (!cardRef.current) return null;
      setIsCapturing(true);

      const uri = await captureRef(cardRef, {
        format: 'png',
        quality: 1,
        result: 'tmpfile',
      });

      return uri;
    } catch {
      Alert.alert('Capture Error', 'Could not render the image card.');
      return null;
    } finally {
      setIsCapturing(false);
    }
  };

  // Download / Save to Gallery
  const handleSaveToGallery = async () => {
    try {
      const uri = await captureCardUri();
      if (!uri) return;

      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status === 'granted') {
        await MediaLibrary.saveToLibraryAsync(uri);
        if (hapticsEnabled) {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        Alert.alert('Saved!', 'Lossless Quran Graphic Card saved to your Photos/Gallery.');
      } else {
        // Fallback to sharing if permission not granted
        await Sharing.shareAsync(uri);
      }
    } catch {
      Alert.alert('Save Failed', 'Could not save image to gallery.');
    }
  };

  // Share Image
  const handleShareImage = async () => {
    try {
      const uri = await captureCardUri();
      if (!uri) return;

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: 'image/png',
          dialogTitle: `Share Surah ${surahNameEnglish} ${surah}:${ayah}`,
        });
      }
    } catch {
      Alert.alert('Share Failed', 'Unable to open share sheet.');
    }
  };

  // Copy Deep Link
  const handleCopyDeepLink = async () => {
    const deepLink = `aafaq://quran/${surah}/${ayah}`;
    await Clipboard.setStringAsync(deepLink);
    if (hapticsEnabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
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
              paddingBottom: Math.max(insets.bottom, 16),
            },
          ]}
        >
          {/* Header */}
          <View style={[styles.header, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <View>
              <Text style={[styles.title, { color: activeTheme.text }]}>Ayah Graphic Card</Text>
              <Text style={[styles.subtitle, { color: activeTheme.textMuted }]}>
                Surah {surah}:{ayah} ({surahNameEnglish})
              </Text>
            </View>

            <TouchableOpacity onPress={onClose} style={styles.closeBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <X size={20} color={activeTheme.textMuted} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            {/* Card Preview Container */}
            <View style={styles.previewWrapper}>
              <ShareCardView
                ref={cardRef}
                surah={surah}
                ayah={ayah}
                arabic={arabic}
                translationEn={translationEn}
                translationUr={translationUr}
                surahNameEnglish={surahNameEnglish}
                topicTitle={topicTitle}
                aspectRatio={aspectRatio}
                theme={cardTheme}
                transLang={transLang}
              />
            </View>

            {/* Customizer Controls */}
            <View style={styles.controlsSection}>
              {/* Aspect Ratio Row */}
              <View style={styles.controlRow}>
                <Text style={[styles.controlLabel, { color: activeTheme.textMuted }]}>Format</Text>
                <View style={styles.segmentedButtons}>
                  {(['square', 'story'] as const).map((ratio) => (
                    <TouchableOpacity
                      key={ratio}
                      style={[
                        styles.segBtn,
                        aspectRatio === ratio && { backgroundColor: activeTheme.brandGreen },
                        { borderColor: activeTheme.border },
                      ]}
                      onPress={() => setAspectRatio(ratio)}
                    >
                      <Text
                        style={[
                          styles.segBtnText,
                          { color: aspectRatio === ratio ? '#FFFFFF' : activeTheme.text },
                        ]}
                      >
                        {ratio === 'square' ? 'Square (1:1)' : 'Story (9:16)'}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Theme Mode Row */}
              <View style={styles.controlRow}>
                <Text style={[styles.controlLabel, { color: activeTheme.textMuted }]}>Theme</Text>
                <View style={styles.segmentedButtons}>
                  {(['dark', 'light', 'sepia'] as const).map((thm) => (
                    <TouchableOpacity
                      key={thm}
                      style={[
                        styles.segBtn,
                        cardTheme === thm && { backgroundColor: activeTheme.brandGreen },
                        { borderColor: activeTheme.border },
                      ]}
                      onPress={() => setCardTheme(thm)}
                    >
                      <Text
                        style={[
                          styles.segBtnText,
                          { color: cardTheme === thm ? '#FFFFFF' : activeTheme.text },
                        ]}
                      >
                        {thm === 'dark' ? 'Dark' : thm === 'light' ? 'Light' : 'Sepia'}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Translation Language Row */}
              <View style={styles.controlRow}>
                <Text style={[styles.controlLabel, { color: activeTheme.textMuted }]}>Translation</Text>
                <View style={styles.segmentedButtons}>
                  {(['en', 'ur', 'both'] as const).map((l) => (
                    <TouchableOpacity
                      key={l}
                      style={[
                        styles.segBtn,
                        transLang === l && { backgroundColor: activeTheme.brandGreen },
                        { borderColor: activeTheme.border },
                      ]}
                      onPress={() => setTransLang(l)}
                    >
                      <Text
                        style={[
                          styles.segBtnText,
                          { color: transLang === l ? '#FFFFFF' : activeTheme.text },
                        ]}
                      >
                        {l === 'en' ? 'English' : l === 'ur' ? 'اردو' : 'Both'}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={[styles.primaryActionBtn, { backgroundColor: activeTheme.brandGreen }]}
                onPress={handleSaveToGallery}
                disabled={isCapturing}
                activeOpacity={0.85}
              >
                {isCapturing ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <>
                    <Download size={18} color="#FFFFFF" />
                    <Text style={styles.primaryActionBtnText}>Download PNG (Lossless)</Text>
                  </>
                )}
              </TouchableOpacity>

              <View style={styles.secondaryActionsRow}>
                <TouchableOpacity
                  style={[
                    styles.secondaryBtn,
                    { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
                  ]}
                  onPress={handleShareImage}
                  disabled={isCapturing}
                >
                  <Share2 size={16} color={activeTheme.brandGreen} />
                  <Text style={[styles.secondaryBtnText, { color: activeTheme.text }]}>Share</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.secondaryBtn,
                    { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
                  ]}
                  onPress={handleCopyDeepLink}
                >
                  {copiedLink ? (
                    <Check size={16} color="#10B981" />
                  ) : (
                    <Link size={16} color={activeTheme.brandGreen} />
                  )}
                  <Text style={[styles.secondaryBtnText, { color: activeTheme.text }]}>
                    {copiedLink ? 'Copied Link' : 'Copy Link'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderBottomWidth: 0,
    maxHeight: '92%',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontFamily: FONTS.sansSemibold,
  },
  subtitle: {
    fontSize: 12.5,
    marginTop: 2,
    fontFamily: FONTS.sans,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  previewWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },
  controlsSection: {
    gap: 12,
    marginVertical: 10,
  },
  controlRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  controlLabel: {
    fontSize: 12.5,
    fontFamily: FONTS.sansSemibold,
  },
  segmentedButtons: {
    flexDirection: 'row',
    gap: 6,
  },
  segBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  segBtnText: {
    fontSize: 11.5,
    fontFamily: FONTS.sansSemibold,
  },
  actionButtons: {
    marginTop: 16,
    gap: 10,
  },
  primaryActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 14,
    gap: 8,
  },
  primaryActionBtnText: {
    color: '#FFFFFF',
    fontFamily: FONTS.sansSemibold,
    fontSize: 14,
  },
  secondaryActionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  secondaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
    gap: 6,
  },
  secondaryBtnText: {
    fontFamily: FONTS.sansSemibold,
    fontSize: 12.5,
  },
});
