import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import * as Clipboard from 'expo-clipboard';
import * as Sharing from 'expo-sharing';
import { File, Paths } from 'expo-file-system';
import { useSettings } from '../store/useSettings';
import { useBookmarks } from '../store/useBookmarks';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { getStrings, isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { getAyah, getSurah, getTopicBySlug } from '../lib/dataLoader';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  FileText,
  Trash2,
  Download,
  Upload,
  ChevronRight,
  Sparkles,
} from 'lucide-react-native';

export const BookmarksScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();
  const {
    ayat,
    topics,
    notes,
    toggleBookmarkAyah,
    toggleBookmarkTopic,
    deleteNote,
    exportBackup,
    importBackup,
    clearAllUserData,
  } = useBookmarks();

  const [activeTab, setActiveTab] = useState<'ayat' | 'topics' | 'notes'>('ayat');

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

  // Backup Export
  const handleExport = async () => {
    try {
      const json = exportBackup();
      const file = new File(Paths.cache, `aafaq_user_backup_${Date.now()}.json`);
      file.create();
      file.write(json);

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(file.uri, {
          mimeType: 'application/json',
          dialogTitle: 'Export Aafaq User Backup',
        });
      } else {
        await Clipboard.setStringAsync(json);
        Alert.alert('Backup Copied', 'Your bookmarks & notes have been copied to clipboard.');
      }
    } catch {
      Alert.alert('Export Failed', 'Could not export backup data.');
    }
  };

  // Backup Import from Clipboard
  const handleImport = async () => {
    try {
      const text = await Clipboard.getStringAsync();
      if (!text || !text.trim().startsWith('{')) {
        Alert.alert(
          'Clipboard Empty or Invalid',
          'Please copy your JSON backup data to the clipboard, then tap Import.'
        );
        return;
      }

      Alert.alert('Confirm Import', 'This will restore bookmarks and notes from your clipboard.', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Restore',
          onPress: () => {
            const success = importBackup(text);
            if (success) {
              Alert.alert('Success', 'Backup restored successfully!');
            } else {
              Alert.alert('Import Error', 'The clipboard content was not a valid Aafaq backup.');
            }
          },
        },
      ]);
    } catch {
      Alert.alert('Import Failed', 'Could not read from clipboard.');
    }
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
          {language === 'ur' ? 'محفوظات و نوٹس' : 'Bookmarks & Notes'}
        </Text>

        <View style={styles.backupActions}>
          <TouchableOpacity
            style={[styles.backupBtn, { borderColor: activeTheme.border }]}
            onPress={handleExport}
            accessibilityLabel="Export Backup"
          >
            <Download size={16} color={activeTheme.brandGreen} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.backupBtn, { borderColor: activeTheme.border }]}
            onPress={handleImport}
            accessibilityLabel="Import Backup"
          >
            <Upload size={16} color={activeTheme.brandGreen} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Segmented Tab Controls */}
      <View
        style={[
          styles.segmentBar,
          {
            backgroundColor: activeTheme.surface,
            borderBottomColor: activeTheme.border,
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.segmentTab,
            activeTab === 'ayat' && { borderBottomColor: activeTheme.brandGreen, borderBottomWidth: 2 },
          ]}
          onPress={() => setActiveTab('ayat')}
        >
          <Text
            style={[
              styles.segmentText,
              {
                color: activeTab === 'ayat' ? activeTheme.brandGreen : activeTheme.textMuted,
                fontFamily: activeTab === 'ayat' ? FONTS.sansSemibold : FONTS.sans,
              },
            ]}
          >
            {language === 'ur' ? `آیات (${ayat.length})` : `Ayat (${ayat.length})`}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.segmentTab,
            activeTab === 'topics' && { borderBottomColor: activeTheme.brandGreen, borderBottomWidth: 2 },
          ]}
          onPress={() => setActiveTab('topics')}
        >
          <Text
            style={[
              styles.segmentText,
              {
                color: activeTab === 'topics' ? activeTheme.brandGreen : activeTheme.textMuted,
                fontFamily: activeTab === 'topics' ? FONTS.sansSemibold : FONTS.sans,
              },
            ]}
          >
            {language === 'ur' ? `موضوعات (${topics.length})` : `Topics (${topics.length})`}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.segmentTab,
            activeTab === 'notes' && { borderBottomColor: activeTheme.brandGreen, borderBottomWidth: 2 },
          ]}
          onPress={() => setActiveTab('notes')}
        >
          <Text
            style={[
              styles.segmentText,
              {
                color: activeTab === 'notes' ? activeTheme.brandGreen : activeTheme.textMuted,
                fontFamily: activeTab === 'notes' ? FONTS.sansSemibold : FONTS.sans,
              },
            ]}
          >
            {language === 'ur' ? `نوٹس (${notes.length})` : `Notes (${notes.length})`}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={[styles.contentContainer, { paddingBottom: Math.max(insets.bottom, 20) + 30 }]}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 'ayat' && (
          <View>
            {ayat.length === 0 ? (
              <View style={styles.emptyBox}>
                <Bookmark size={36} color={activeTheme.textMuted} style={{ marginBottom: 10 }} />
                <Text style={[styles.emptyTitle, { color: activeTheme.text }]}>
                  {language === 'ur' ? 'کوئی آیت محفوظ نہیں کی گئی' : 'No bookmarked ayat yet'}
                </Text>
                <Text style={[styles.emptySubtitle, { color: activeTheme.textMuted }]}>
                  {language === 'ur'
                    ? 'قرآن براؤزر میں تلاوت کے دوران کسی بھی آیت کے بُک مارک آئیکن پر ٹیپ کریں۔'
                    : 'Tap the bookmark icon on any ayah while reading in Quran Browser.'}
                </Text>
              </View>
            ) : (
              ayat.map((item) => {
                const ayahData = getAyah(item.surah, item.ayah);
                const surahMeta = getSurah(item.surah);

                return (
                  <TouchableOpacity
                    key={`${item.surah}:${item.ayah}`}
                    style={[
                      styles.itemCard,
                      { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
                    ]}
                    onPress={() =>
                      navigation.navigate('SurahReader', {
                        surah: item.surah,
                        initialAyah: item.ayah,
                      })
                    }
                  >
                    <View
                      style={[styles.itemHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
                    >
                      <Text style={[styles.itemRef, { color: activeTheme.brandGreen }]}>
                        Surah {surahMeta?.nameTransliterated} {item.surah}:{item.ayah}
                      </Text>
                      <TouchableOpacity
                        onPress={() => toggleBookmarkAyah(item.surah, item.ayah)}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      >
                        <Trash2 size={16} color={activeTheme.textMuted} />
                      </TouchableOpacity>
                    </View>

                    {ayahData && (
                      <View>
                        <Text style={[styles.arabicSnippet, { color: activeTheme.text }]}>
                          {ayahData.arabic}
                        </Text>
                        <Text
                          style={[
                            styles.translationSnippet,
                            { color: activeTheme.textMuted, textAlign: isRTL ? 'right' : 'left' },
                          ]}
                          numberOfLines={2}
                        >
                          {language === 'ur' ? ayahData.translationUr : ayahData.translationEn}
                        </Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })
            )}
          </View>
        )}

        {activeTab === 'topics' && (
          <View>
            {topics.length === 0 ? (
              <View style={styles.emptyBox}>
                <Sparkles size={36} color={activeTheme.textMuted} style={{ marginBottom: 10 }} />
                <Text style={[styles.emptyTitle, { color: activeTheme.text }]}>
                  {language === 'ur' ? 'کوئی موضوع محفوظ نہیں کیا گیا' : 'No saved topics yet'}
                </Text>
                <Text style={[styles.emptySubtitle, { color: activeTheme.textMuted }]}>
                  {language === 'ur'
                    ? 'کسی بھی علمی و سائنسی موضوع کے صفحے پر بُک مارک پر ٹیپ کریں۔'
                    : 'Save any scientific or knowledge investigation for quick access.'}
                </Text>
              </View>
            ) : (
              topics.map((item) => {
                const topic = getTopicBySlug(item.slug);
                if (!topic) return null;

                return (
                  <TouchableOpacity
                    key={item.slug}
                    style={[
                      styles.itemCard,
                      { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
                    ]}
                    onPress={() => navigation.navigate('TopicDetail', { slug: item.slug })}
                  >
                    <View
                      style={[styles.itemHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
                    >
                      <Text style={[styles.itemRef, { color: activeTheme.brandGreen }]}>
                        {topic.category.toUpperCase()}
                      </Text>
                      <TouchableOpacity
                        onPress={() => toggleBookmarkTopic(item.slug)}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      >
                        <Trash2 size={16} color={activeTheme.textMuted} />
                      </TouchableOpacity>
                    </View>

                    <Text style={[styles.topicTitleEn, { color: activeTheme.text }]}>
                      {topic.title.en}
                    </Text>

                    {topic.title.ur && (
                      <Text
                        style={[
                          styles.topicTitleUr,
                          getUrduTextStyle(urduFont, 14),
                          { color: activeTheme.brandGold },
                        ]}
                      >
                        {topic.title.ur}
                      </Text>
                    )}
                  </TouchableOpacity>
                );
              })
            )}
          </View>
        )}

        {activeTab === 'notes' && (
          <View>
            {notes.length === 0 ? (
              <View style={styles.emptyBox}>
                <FileText size={36} color={activeTheme.textMuted} style={{ marginBottom: 10 }} />
                <Text style={[styles.emptyTitle, { color: activeTheme.text }]}>
                  {language === 'ur' ? 'کوئی ذاتی نوٹس موجود نہیں' : 'No personal notes yet'}
                </Text>
                <Text style={[styles.emptySubtitle, { color: activeTheme.textMuted }]}>
                  {language === 'ur'
                    ? 'آیات کے مطالعہ کے دوران اپنے فکری یا تحقیقی نوٹس شامل کریں۔'
                    : 'Add personal study reflections and notes to any Quranic ayah.'}
                </Text>
              </View>
            ) : (
              notes.map((note) => {
                const surahMeta = getSurah(note.surah);

                return (
                  <View
                    key={note.id}
                    style={[
                      styles.itemCard,
                      { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
                    ]}
                  >
                    <View
                      style={[styles.itemHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
                    >
                      <Text style={[styles.itemRef, { color: activeTheme.brandGreen }]}>
                        Surah {surahMeta?.nameTransliterated} {note.surah}:{note.ayah}
                      </Text>
                      <TouchableOpacity
                        onPress={() => deleteNote(note.id)}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      >
                        <Trash2 size={16} color={activeTheme.textMuted} />
                      </TouchableOpacity>
                    </View>

                    <Text style={[styles.noteText, { color: activeTheme.text }]}>
                      {note.text}
                    </Text>

                    <TouchableOpacity
                      style={[styles.jumpBtn, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
                      onPress={() =>
                        navigation.navigate('SurahReader', {
                          surah: note.surah,
                          initialAyah: note.ayah,
                        })
                      }
                    >
                      <Text style={[styles.jumpBtnText, { color: activeTheme.brandGreen }]}>
                        {t.goToAyah}
                      </Text>
                      <ChevronRight size={14} color={activeTheme.brandGreen} />
                    </TouchableOpacity>
                  </View>
                );
              })
            )}
          </View>
        )}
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
    fontSize: 17,
    fontFamily: FONTS.sansSemibold,
    marginHorizontal: 10,
  },
  backupActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backupBtn: {
    width: 34,
    height: 34,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  segmentBar: {
    borderBottomWidth: 1,
  },
  segmentTab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  segmentText: {
    fontSize: 13,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  emptyBox: {
    paddingVertical: 48,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 16,
    fontFamily: FONTS.sansSemibold,
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 13,
    fontFamily: FONTS.sans,
    textAlign: 'center',
    lineHeight: 19,
  },
  itemCard: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  itemHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemRef: {
    fontSize: 12.5,
    fontFamily: FONTS.sansSemibold,
  },
  arabicSnippet: {
    fontSize: 18,
    fontFamily: FONTS.quranArabic,
    lineHeight: 30,
    textAlign: 'right',
    marginBottom: 6,
  },
  translationSnippet: {
    fontSize: 12.5,
    lineHeight: 18,
    fontFamily: FONTS.sans,
  },
  topicTitleEn: {
    fontSize: 15,
    fontFamily: FONTS.sansSemibold,
  },
  topicTitleUr: {
    fontSize: 14,
    marginTop: 2,
  },
  noteText: {
    fontSize: 13.5,
    lineHeight: 20,
    fontFamily: FONTS.sans,
    marginVertical: 4,
  },
  jumpBtn: {
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
  },
  jumpBtnText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
});
