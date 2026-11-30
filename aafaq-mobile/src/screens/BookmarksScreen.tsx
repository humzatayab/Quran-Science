import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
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
import { getAyah, getSurah, getTopicBySlug, getDuaBySlug } from '../lib/dataLoader';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  FileText,
  Trash2,
  ChevronRight,
  Sparkles,
  Folder,
  FolderPlus,
  HeartHandshake,
  Check,
} from 'lucide-react-native';

export const BookmarksScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const systemScheme = useColorScheme();
  const { theme, language, urduFont } = useSettings();
  const {
    ayat,
    topics,
    duas,
    folders,
    notes,
    toggleBookmarkAyah,
    toggleBookmarkTopic,
    toggleBookmarkDua,
    createFolder,
    moveAyahToFolder,
    deleteNote,
    exportBackup,
    importBackup,
    clearAllUserData,
  } = useBookmarks();

  const [activeTab, setActiveTab] = useState<'ayat' | 'duas' | 'topics' | 'notes'>('ayat');
  const [selectedFolder, setSelectedFolder] = useState<string>('All');
  const [folderModalVisible, setFolderModalVisible] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [moveAyahTarget, setMoveAyahTarget] = useState<{ surah: number; ayah: number } | null>(null);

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
      const success = importBackup(text);
      if (success) {
        Alert.alert('Import Succeeded', 'Your bookmarks and notes have been restored successfully.');
      } else {
        Alert.alert('Import Failed', 'The clipboard content is not valid Aafaq backup data.');
      }
    } catch {
      Alert.alert('Import Failed', 'An error occurred while restoring data.');
    }
  };

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;
    createFolder(newFolderName.trim());
    setSelectedFolder(newFolderName.trim());
    setNewFolderName('');
    setFolderModalVisible(false);
  };

  const filteredAyat =
    selectedFolder === 'All'
      ? ayat
      : ayat.filter((a) => (a.folder || 'General') === selectedFolder);

  return (
    <View style={[styles.container, { backgroundColor: activeTheme.bg, paddingTop: insets.top }]}>
      {/* Top Header */}
      <View
        style={[
          styles.header,
          {
            flexDirection: isRTL ? 'row-reverse' : 'row',
            borderBottomColor: activeTheme.border,
            backgroundColor: activeTheme.surface,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          accessibilityLabel="Back"
        >
          {isRTL ? (
            <ArrowRight size={20} color={activeTheme.text} />
          ) : (
            <ArrowLeft size={20} color={activeTheme.text} />
          )}
        </TouchableOpacity>

        <Text
          style={[
            styles.headerTitle,
            { color: activeTheme.text, textAlign: isRTL ? 'right' : 'left' },
          ]}
        >
          {t.bookmarksTitle}
        </Text>

        <View style={styles.backupActions}>
          <TouchableOpacity
            style={[
              styles.backupBtn,
              { backgroundColor: activeTheme.bg, borderColor: activeTheme.border },
            ]}
            onPress={handleExport}
            accessibilityLabel="Export Backup"
          >
            <Text style={{ fontSize: 11, fontFamily: FONTS.sansMedium, color: activeTheme.brandGreen }}>
              Export
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.backupBtn,
              { backgroundColor: activeTheme.bg, borderColor: activeTheme.border },
            ]}
            onPress={handleImport}
            accessibilityLabel="Import Backup"
          >
            <Text style={{ fontSize: 11, fontFamily: FONTS.sansMedium, color: activeTheme.brandGold }}>
              Import
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Segment Tabs */}
      <View
        style={[
          styles.segmentBar,
          {
            flexDirection: isRTL ? 'row-reverse' : 'row',
            borderBottomColor: activeTheme.border,
            backgroundColor: activeTheme.surface,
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
            activeTab === 'duas' && { borderBottomColor: activeTheme.brandGreen, borderBottomWidth: 2 },
          ]}
          onPress={() => setActiveTab('duas')}
        >
          <Text
            style={[
              styles.segmentText,
              {
                color: activeTab === 'duas' ? activeTheme.brandGreen : activeTheme.textMuted,
                fontFamily: activeTab === 'duas' ? FONTS.sansSemibold : FONTS.sans,
              },
            ]}
          >
            {language === 'ur' ? `دعائیں (${(duas || []).length})` : `Duas (${(duas || []).length})`}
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

      {/* Folder Chips Filter for Ayat */}
      {activeTab === 'ayat' && (
        <View style={[styles.foldersBar, { backgroundColor: activeTheme.surface, borderBottomColor: activeTheme.border }]}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.foldersScroll}>
            <TouchableOpacity
              style={[
                styles.folderChip,
                {
                  backgroundColor: selectedFolder === 'All' ? activeTheme.brandGreen : activeTheme.bg,
                  borderColor: selectedFolder === 'All' ? activeTheme.brandGreen : activeTheme.border,
                },
              ]}
              onPress={() => setSelectedFolder('All')}
            >
              <Text
                style={[
                  styles.folderChipText,
                  { color: selectedFolder === 'All' ? '#FFFFFF' : activeTheme.text },
                ]}
              >
                All Folders
              </Text>
            </TouchableOpacity>

            {folders.map((fName) => {
              const isSelected = selectedFolder === fName;
              const count = ayat.filter((a) => (a.folder || 'General') === fName).length;
              return (
                <TouchableOpacity
                  key={fName}
                  style={[
                    styles.folderChip,
                    {
                      backgroundColor: isSelected ? activeTheme.brandGreen : activeTheme.bg,
                      borderColor: isSelected ? activeTheme.brandGreen : activeTheme.border,
                    },
                  ]}
                  onPress={() => setSelectedFolder(fName)}
                >
                  <Folder size={12} color={isSelected ? '#FFFFFF' : activeTheme.brandGold} style={{ marginRight: 4 }} />
                  <Text
                    style={[
                      styles.folderChipText,
                      { color: isSelected ? '#FFFFFF' : activeTheme.text },
                    ]}
                  >
                    {fName} ({count})
                  </Text>
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity
              style={[
                styles.folderChip,
                styles.newFolderBtn,
                { borderColor: activeTheme.brandGreen, backgroundColor: activeTheme.brandGreenMuted },
              ]}
              onPress={() => setFolderModalVisible(true)}
            >
              <FolderPlus size={13} color={activeTheme.brandGreen} style={{ marginRight: 4 }} />
              <Text style={[styles.folderChipText, { color: activeTheme.brandGreen }]}>+ New Folder</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      )}

      {/* Main Content Area */}
      <ScrollView
        contentContainerStyle={[styles.contentContainer, { paddingBottom: Math.max(insets.bottom, 20) + 30 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* AYAT TAB */}
        {activeTab === 'ayat' && (
          <View>
            {filteredAyat.length === 0 ? (
              <View style={styles.emptyBox}>
                <Bookmark size={36} color={activeTheme.textMuted} style={{ marginBottom: 10 }} />
                <Text style={[styles.emptyTitle, { color: activeTheme.text }]}>
                  {language === 'ur' ? 'کوئی آیت محفوظ نہیں کی گئی' : 'No bookmarked ayat in this folder'}
                </Text>
                <Text style={[styles.emptySubtitle, { color: activeTheme.textMuted }]}>
                  {language === 'ur'
                    ? 'قرآن براؤزر میں تلاوت کے دوران کسی بھی آیت کے بُک مارک آئیکن پر ٹیپ کریں۔'
                    : 'Tap the bookmark icon on any ayah while reading in Quran Browser.'}
                </Text>
              </View>
            ) : (
              filteredAyat.map((item) => {
                const ayahData = getAyah(item.surah, item.ayah);
                const surahMeta = getSurah(item.surah);
                const currentFolder = item.folder || 'General';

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
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <Text style={[styles.itemRef, { color: activeTheme.brandGreen }]}>
                          Surah {surahMeta?.nameTransliterated} {item.surah}:{item.ayah}
                        </Text>
                        <TouchableOpacity
                          style={[styles.folderPill, { backgroundColor: activeTheme.bg, borderColor: activeTheme.border }]}
                          onPress={() => setMoveAyahTarget({ surah: item.surah, ayah: item.ayah })}
                        >
                          <Folder size={11} color={activeTheme.brandGold} />
                          <Text style={[styles.folderPillText, { color: activeTheme.textMuted }]}>
                            {currentFolder}
                          </Text>
                        </TouchableOpacity>
                      </View>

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

        {/* DUAS TAB */}
        {activeTab === 'duas' && (
          <View>
            {(duas || []).length === 0 ? (
              <View style={styles.emptyBox}>
                <HeartHandshake size={36} color={activeTheme.textMuted} style={{ marginBottom: 10 }} />
                <Text style={[styles.emptyTitle, { color: activeTheme.text }]}>
                  {language === 'ur' ? 'کوئی دعا محفوظ نہیں کی گئی' : 'No saved Duas yet'}
                </Text>
                <Text style={[styles.emptySubtitle, { color: activeTheme.textMuted }]}>
                  {language === 'ur'
                    ? 'مسنون اور قرآنی دعاؤں کے سیکشن میں جا کر کسی بھی دعا کو محفوظ کریں۔'
                    : 'Explore Authentic Islamic Duas and tap the bookmark icon to save them here.'}
                </Text>
                <TouchableOpacity
                  style={[styles.jumpExploreBtn, { backgroundColor: activeTheme.brandGreen }]}
                  onPress={() => navigation.navigate('Duas')}
                >
                  <Text style={{ color: '#FFFFFF', fontFamily: FONTS.sansSemibold, fontSize: 13 }}>
                    Browse Duas Catalog
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              (duas || []).map((item) => {
                const dua = getDuaBySlug(item.slug);
                if (!dua) return null;

                return (
                  <TouchableOpacity
                    key={item.slug}
                    style={[
                      styles.itemCard,
                      { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
                    ]}
                    onPress={() => navigation.navigate('DuaDetail', { slug: item.slug })}
                  >
                    <View
                      style={[styles.itemHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
                    >
                      <View style={[styles.badgeSmall, { backgroundColor: activeTheme.brandGreenMuted }]}>
                        <Text style={{ fontSize: 10, fontFamily: FONTS.sansMedium, color: activeTheme.brandGreen }}>
                          {dua.category.toUpperCase()}
                        </Text>
                      </View>

                      <TouchableOpacity
                        onPress={() => toggleBookmarkDua(item.slug)}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      >
                        <Trash2 size={16} color={activeTheme.textMuted} />
                      </TouchableOpacity>
                    </View>

                    <Text style={[styles.duaTitleEn, { color: activeTheme.text }]}>
                      {dua.title.en}
                    </Text>
                    <Text
                      style={[
                        styles.duaTitleUr,
                        getUrduTextStyle(urduFont, 16),
                        { color: activeTheme.brandGreen, lineHeight: 28 },
                      ]}
                    >
                      {dua.title.ur}
                    </Text>

                    <Text style={[styles.arabicSnippet, { color: activeTheme.text, marginTop: 4 }]} numberOfLines={2}>
                      {dua.arabic}
                    </Text>

                    <Text style={[styles.translationSnippet, { color: activeTheme.textMuted }]} numberOfLines={2}>
                      "{dua.translation.en}"
                    </Text>
                  </TouchableOpacity>
                );
              })
            )}
          </View>
        )}

        {/* TOPICS TAB */}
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

        {/* NOTES TAB */}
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

      {/* Create New Folder Modal */}
      <Modal
        visible={folderModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setFolderModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
            <Text style={[styles.modalTitle, { color: activeTheme.text }]}>Create New Folder</Text>
            <Text style={[styles.modalSubtitle, { color: activeTheme.textMuted }]}>
              Organize your saved Quranic ayat by theme, research, or personal goals.
            </Text>

            <TextInput
              style={[
                styles.modalInput,
                {
                  backgroundColor: activeTheme.bg,
                  borderColor: activeTheme.border,
                  color: activeTheme.text,
                },
              ]}
              placeholder="e.g. Science Reflections, Morning Azkar..."
              placeholderTextColor={activeTheme.textMuted}
              value={newFolderName}
              onChangeText={setNewFolderName}
              autoFocus
            />

            <View style={styles.modalBtnRow}>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: activeTheme.bg, borderColor: activeTheme.border }]}
                onPress={() => {
                  setNewFolderName('');
                  setFolderModalVisible(false);
                }}
              >
                <Text style={{ color: activeTheme.text, fontFamily: FONTS.sansMedium }}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: activeTheme.brandGreen }]}
                onPress={handleCreateFolder}
              >
                <Text style={{ color: '#FFFFFF', fontFamily: FONTS.sansSemibold }}>Create Folder</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Move Ayah to Folder Modal */}
      <Modal
        visible={!!moveAyahTarget}
        transparent
        animationType="fade"
        onRequestClose={() => setMoveAyahTarget(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { backgroundColor: activeTheme.surface, borderColor: activeTheme.border }]}>
            <Text style={[styles.modalTitle, { color: activeTheme.text }]}>Select Folder for Ayah</Text>
            <Text style={[styles.modalSubtitle, { color: activeTheme.textMuted }]}>
              Choose which folder to file Ayah {moveAyahTarget?.surah}:{moveAyahTarget?.ayah} into:
            </Text>

            <ScrollView style={{ maxHeight: 220, marginVertical: 10 }}>
              {folders.map((fName) => (
                <TouchableOpacity
                  key={fName}
                  style={[styles.folderOption, { borderColor: activeTheme.border }]}
                  onPress={() => {
                    if (moveAyahTarget) {
                      moveAyahToFolder(moveAyahTarget.surah, moveAyahTarget.ayah, fName);
                      setMoveAyahTarget(null);
                    }
                  }}
                >
                  <Folder size={16} color={activeTheme.brandGold} />
                  <Text style={[styles.folderOptionText, { color: activeTheme.text }]}>{fName}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity
              style={[styles.modalBtn, { backgroundColor: activeTheme.bg, borderColor: activeTheme.border }]}
              onPress={() => setMoveAyahTarget(null)}
            >
              <Text style={{ color: activeTheme.text, fontFamily: FONTS.sansMedium, textAlign: 'center' }}>
                Cancel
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
    paddingHorizontal: 10,
    paddingVertical: 6,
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
    fontSize: 12,
  },
  foldersBar: {
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  foldersScroll: {
    paddingHorizontal: 14,
    gap: 8,
    alignItems: 'center',
  },
  folderChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  folderChipText: {
    fontSize: 11,
    fontFamily: FONTS.sansMedium,
  },
  newFolderBtn: {
    borderStyle: 'dashed',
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
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 13,
    fontFamily: FONTS.sans,
    textAlign: 'center',
    lineHeight: 19,
  },
  jumpExploreBtn: {
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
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
  folderPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  folderPillText: {
    fontSize: 10,
    fontFamily: FONTS.sansMedium,
  },
  badgeSmall: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  duaTitleEn: {
    fontSize: 15,
    fontFamily: FONTS.sansBold,
  },
  duaTitleUr: {
    fontSize: 15,
    textAlign: 'right',
    marginTop: 2,
  },
  arabicSnippet: {
    fontSize: 17,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalBox: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    gap: 10,
  },
  modalTitle: {
    fontSize: 17,
    fontFamily: FONTS.sansBold,
  },
  modalSubtitle: {
    fontSize: 12.5,
    fontFamily: FONTS.sansRegular,
    lineHeight: 18,
  },
  modalInput: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    marginTop: 6,
  },
  modalBtnRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 10,
  },
  modalBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  folderOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  folderOptionText: {
    fontSize: 14,
    fontFamily: FONTS.sansMedium,
  },
});
