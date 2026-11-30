import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { UrduExplainerData, TOPIC_EXPLAINERS } from '../data/topicExplainers';
import { ChevronDown, Sparkles, BookOpen, Copy, Check, Languages } from 'lucide-react-native';

interface UrduExplanationDropdownProps {
  explainer?: UrduExplainerData;
  topicSlug?: string;
}

export const UrduExplanationDropdown: React.FC<UrduExplanationDropdownProps> = ({
  explainer,
  topicSlug,
}) => {
  const { theme, urduFont } = useSettings();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'roman' | 'urdu' | 'english'>('roman');
  const [copied, setCopied] = useState(false);

  const activeTheme: ThemeColors =
    theme === 'sepia'
      ? SEPIA_THEME
      : theme === 'dark'
      ? DARK_THEME
      : LIGHT_THEME;

  const data: UrduExplainerData =
    explainer ||
    (topicSlug && TOPIC_EXPLAINERS[topicSlug]) || {
      romanUrdu:
        'Sada alfaaz me: Is scientific nukte ko aasan zaban me samjhaya gaya hai taake mushkil ilmi alfaaz ke baghair aam qari asani se samajh sakay.',
      easyUrdu:
        'سادہ فہم تشریح: عام فہم اور آسان اردو الفاظ میں اس سائنسی پس منظر کا خلاصہ تاکہ مشکل اصطلاحات کے بغیر ہر قاری اسے باآسانی سمجھ سکے۔',
      english:
        'In plain terms: An accessible conceptual breakdown clarifying the academic Urdu scientific summary into everyday language.',
    };

  const handleCopy = async () => {
    let textToCopy = data.romanUrdu;
    if (activeTab === 'urdu') textToCopy = data.easyUrdu;
    if (activeTab === 'english') textToCopy = data.english;

    await Clipboard.setStringAsync(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isOpen ? activeTheme.surfaceElevated : activeTheme.surface,
          borderColor: isOpen ? activeTheme.brandGreen : activeTheme.border,
        },
      ]}
    >
      {/* Header Button */}
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.headerButton}
        onPress={() => setIsOpen(!isOpen)}
      >
        <View style={styles.headerLeft}>
          <View
            style={[
              styles.iconBox,
              { backgroundColor: `${activeTheme.brandGreen}20` },
            ]}
          >
            <Languages size={18} color={activeTheme.brandGreen} />
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.titleRow}>
              <Text
                style={[
                  styles.headerTitleUr,
                  getUrduTextStyle(urduFont, 15),
                  { color: activeTheme.brandGreen },
                ]}
              >
                آسان فہم تشریح و وضاحت
              </Text>
              <Text style={[styles.headerTitleSub, { color: activeTheme.text }]}>
                (Easy Explainer)
              </Text>
            </View>
            <Text style={[styles.headerSubtitle, { color: activeTheme.textMuted }]}>
              Roman Urdu • آسان اردو • English
            </Text>
          </View>
        </View>

        <ChevronDown
          size={18}
          color={isOpen ? activeTheme.brandGreen : activeTheme.textMuted}
          style={{ transform: [{ rotate: isOpen ? '180deg' : '0deg' }] }}
        />
      </TouchableOpacity>

      {/* Expanded Body */}
      {isOpen && (
        <View style={[styles.body, { borderTopColor: activeTheme.border }]}>
          {/* Tab Switcher & Copy */}
          <View style={styles.toolbar}>
            <View
              style={[
                styles.tabGroup,
                { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
              ]}
            >
              <TouchableOpacity
                style={[
                  styles.tabButton,
                  activeTab === 'roman' && { backgroundColor: activeTheme.brandGreen },
                ]}
                onPress={() => setActiveTab('roman')}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: activeTab === 'roman' ? '#FFFFFF' : activeTheme.textMuted },
                  ]}
                >
                  🇵🇰 Roman Urdu
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.tabButton,
                  activeTab === 'urdu' && { backgroundColor: activeTheme.brandGreen },
                ]}
                onPress={() => setActiveTab('urdu')}
              >
                <Text
                  style={[
                    styles.tabText,
                    activeTab === 'urdu'
                      ? { color: '#FFFFFF' }
                      : { color: activeTheme.textMuted },
                  ]}
                >
                  آسان اردو
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.tabButton,
                  activeTab === 'english' && { backgroundColor: activeTheme.brandGreen },
                ]}
                onPress={() => setActiveTab('english')}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: activeTab === 'english' ? '#FFFFFF' : activeTheme.textMuted },
                  ]}
                >
                  🇬🇧 English
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[
                styles.copyButton,
                { borderColor: activeTheme.border, backgroundColor: activeTheme.surface },
              ]}
              onPress={handleCopy}
            >
              {copied ? (
                <>
                  <Check size={14} color={activeTheme.brandGreen} />
                  <Text style={[styles.copyText, { color: activeTheme.brandGreen }]}>
                    Copied
                  </Text>
                </>
              ) : (
                <>
                  <Copy size={14} color={activeTheme.textMuted} />
                  <Text style={[styles.copyText, { color: activeTheme.textMuted }]}>
                    Copy
                  </Text>
                </>
              )}
            </TouchableOpacity>
          </View>

          {/* Tab Content */}
          <View
            style={[
              styles.contentCard,
              { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
            ]}
          >
            {activeTab === 'roman' && (
              <View style={styles.contentWrap}>
                <View style={styles.contentHeader}>
                  <Sparkles size={14} color={activeTheme.brandGreen} />
                  <Text style={[styles.badgeLabel, { color: activeTheme.brandGreen }]}>
                    Aasan Roman Urdu me Samjhiye:
                  </Text>
                </View>
                <Text style={[styles.romanText, { color: activeTheme.text }]}>
                  {data.romanUrdu}
                </Text>
              </View>
            )}

            {activeTab === 'urdu' && (
              <View style={styles.contentWrap}>
                <View style={[styles.contentHeader, { flexDirection: 'row-reverse' }]}>
                  <BookOpen size={14} color={activeTheme.brandGreen} />
                  <Text
                    style={[
                      styles.badgeLabelUr,
                      getUrduTextStyle(urduFont, 14),
                      { color: activeTheme.brandGreen },
                    ]}
                  >
                    سادہ اور آسان اردو فہم:
                  </Text>
                </View>
                <Text
                  style={[
                    styles.urduText,
                    getUrduTextStyle(urduFont, 15),
                    { color: activeTheme.text },
                  ]}
                >
                  {data.easyUrdu}
                </Text>
              </View>
            )}

            {activeTab === 'english' && (
              <View style={styles.contentWrap}>
                <View style={styles.contentHeader}>
                  <BookOpen size={14} color={activeTheme.brandGreen} />
                  <Text style={[styles.badgeLabel, { color: activeTheme.brandGreen }]}>
                    Plain English Conceptual Breakdown:
                  </Text>
                </View>
                <Text style={[styles.englishText, { color: activeTheme.text }]}>
                  {data.english}
                </Text>
              </View>
            )}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    marginTop: 12,
  },
  headerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    marginRight: 8,
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  headerTitleUr: {
    fontSize: 15,
  },
  headerTitleSub: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  headerSubtitle: {
    fontSize: 11,
    fontFamily: FONTS.sans,
    marginTop: 2,
  },
  body: {
    paddingHorizontal: 14,
    paddingBottom: 14,
    paddingTop: 8,
    borderTopWidth: 1,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    flexWrap: 'wrap',
    gap: 8,
  },
  tabGroup: {
    flexDirection: 'row',
    padding: 3,
    borderRadius: 10,
    borderWidth: 1,
    gap: 4,
  },
  tabButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 7,
  },
  tabText: {
    fontSize: 11.5,
    fontFamily: FONTS.sansSemibold,
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  copyText: {
    fontSize: 11,
    fontFamily: FONTS.sansMedium,
  },
  contentCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
  },
  contentWrap: {
    gap: 8,
  },
  contentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  badgeLabel: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  badgeLabelUr: {
    fontSize: 13,
  },
  romanText: {
    fontSize: 13.5,
    fontFamily: FONTS.sans,
    lineHeight: 22,
  },
  urduText: {
    fontSize: 15,
    textAlign: 'right',
  },
  englishText: {
    fontSize: 13,
    fontFamily: FONTS.sans,
    lineHeight: 20,
  },
});
