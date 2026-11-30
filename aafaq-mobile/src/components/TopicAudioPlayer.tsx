import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import * as Clipboard from 'expo-clipboard';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import audioScriptsData from '../data/topic-audio-scripts.json';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  FileText,
  Headphones,
  Check,
  Copy,
  X,
  Sparkles,
} from 'lucide-react-native';

export const TOPIC_AUDIO_MAP: Record<string, any> = {
  'gravity-sky-without-pillars': require('../../assets/audio/gravity-sky-without-pillars.mp3'),
  'expanding-universe': require('../../assets/audio/expanding-universe.mp3'),
  'big-bang-smoke-separation': require('../../assets/audio/big-bang-smoke-separation.mp3'),
  'water-cycle': require('../../assets/audio/water-cycle.mp3'),
  'mountains-as-stabilizers': require('../../assets/audio/mountains-as-stabilizers.mp3'),
  'embryo-development-stages': require('../../assets/audio/embryo-development-stages.mp3'),
  'iron-sent-down': require('../../assets/audio/iron-sent-down.mp3'),
  'barrier-between-seas': require('../../assets/audio/barrier-between-seas.mp3'),
  'orbits-sun-moon': require('../../assets/audio/orbits-sun-moon.mp3'),
  'honey-bee-and-healing': require('../../assets/audio/honey-bee-and-healing.mp3'),
  'deep-ocean-internal-waves': require('../../assets/audio/deep-ocean-internal-waves.mp3'),
  'skin-pain-receptors': require('../../assets/audio/skin-pain-receptors.mp3'),
  'prefrontal-cortex-lying': require('../../assets/audio/prefrontal-cortex-lying.mp3'),
  'protected-atmosphere-ceiling': require('../../assets/audio/protected-atmosphere-ceiling.mp3'),
  'pairs-in-all-creation': require('../../assets/audio/pairs-in-all-creation.mp3'),
  'aquatic-origin-of-life': require('../../assets/audio/aquatic-origin-of-life.mp3'),
  'plague-quarantine': require('../../assets/audio/plague-quarantine.mp3'),
  'maarib-dam-saba': require('../../assets/audio/maarib-dam-saba.mp3'),
  'roman-byzantine-victory': require('../../assets/audio/roman-byzantine-victory.mp3'),
  'stars-celestial-navigation': require('../../assets/audio/stars-celestial-navigation.mp3'),
  'plants-seeds-germination': require('../../assets/audio/plants-seeds-germination.mp3'),
  'auditory-before-visual-development': require('../../assets/audio/auditory-before-visual-development.mp3'),
  'sleep-rest-circadian': require('../../assets/audio/sleep-rest-circadian.mp3'),
  'miswak-oral-hygiene': require('../../assets/audio/miswak-oral-hygiene.mp3'),
  'lunar-calendar-twelve-months': require('../../assets/audio/lunar-calendar-twelve-months.mp3'),
  'inheritance-mathematical-fractions': require('../../assets/audio/inheritance-mathematical-fractions.mp3'),
  'ecological-balance-mizan': require('../../assets/audio/ecological-balance-mizan.mp3'),
  'cumulonimbus-layers-clouds': require('../../assets/audio/cumulonimbus-layers-clouds.mp3'),
};

interface TopicAudioPlayerProps {
  topicId: string;
  topicTitleEn?: string;
  topicTitleUr?: string;
}

const formatSeconds = (seconds: number): string => {
  if (isNaN(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const TopicAudioPlayer: React.FC<TopicAudioPlayerProps> = ({
  topicId,
  topicTitleEn,
  topicTitleUr,
}) => {
  const { theme, urduFont } = useSettings();
  const [showScriptModal, setShowScriptModal] = useState(false);
  const [scriptTab, setScriptTab] = useState<'ur' | 'roman' | 'en'>('ur');
  const [copied, setCopied] = useState(false);

  const activeTheme: ThemeColors =
    theme === 'sepia'
      ? SEPIA_THEME
      : theme === 'dark'
      ? DARK_THEME
      : LIGHT_THEME;

  const audioAsset = TOPIC_AUDIO_MAP[topicId] || null;
  const scriptData = useMemo(() => {
    return (audioScriptsData.topics as any[]).find((t) => t.id === topicId) || null;
  }, [topicId]);

  const player = useAudioPlayer(audioAsset, { updateInterval: 250 });
  const status = useAudioPlayerStatus(player);

  const isPlaying = status.playing;
  const currentTime = status.currentTime || 0;
  const duration = status.duration || 0;
  const progressRatio = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;

  const handlePlayPause = () => {
    if (!audioAsset) return;
    if (isPlaying) {
      player.pause();
    } else {
      player.play();
    }
  };

  const handleSeekDelta = (deltaSeconds: number) => {
    if (!audioAsset) return;
    const target = Math.max(0, Math.min(duration, currentTime + deltaSeconds));
    player.seekTo(target);
  };

  const handleCopyScript = async () => {
    if (!scriptData) return;
    const text =
      scriptTab === 'ur'
        ? scriptData.urdu
        : scriptTab === 'roman'
        ? scriptData.romanUrdu
        : scriptData.english;
    await Clipboard.setStringAsync(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!audioAsset && !scriptData) {
    return null;
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: activeTheme.surface,
          borderColor: activeTheme.border,
        },
      ]}
    >
      {/* Top Header Badge */}
      <View style={styles.headerRow}>
        <View style={styles.badgeLeft}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: `${activeTheme.brandGreen}20` },
            ]}
          >
            <Headphones size={16} color={activeTheme.brandGreen} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.playerBadgeText, { color: activeTheme.brandGreen }]}>
              SCIENTIFIC STORY NARRATION
            </Text>
            <Text
              style={[styles.playerTitle, { color: activeTheme.text }]}
              numberOfLines={1}
            >
              {topicTitleEn || 'Audio Research Exploration'}
            </Text>
          </View>
        </View>

        {scriptData && (
          <TouchableOpacity
            style={[
              styles.scriptButton,
              {
                backgroundColor: activeTheme.surfaceElevated,
                borderColor: activeTheme.border,
              },
            ]}
            onPress={() => setShowScriptModal(true)}
          >
            <FileText size={13} color={activeTheme.brandGold} />
            <Text style={[styles.scriptButtonText, { color: activeTheme.brandGold }]}>
              Script
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Progress Track */}
      <View style={styles.progressContainer}>
        <View style={[styles.trackBg, { backgroundColor: activeTheme.border }]}>
          <View
            style={[
              styles.trackFill,
              {
                backgroundColor: activeTheme.brandGreen,
                width: `${Math.round(progressRatio * 100)}%`,
              },
            ]}
          />
        </View>
        <View style={styles.timeRow}>
          <Text style={[styles.timeText, { color: activeTheme.textMuted }]}>
            {formatSeconds(currentTime)}
          </Text>
          <Text style={[styles.timeText, { color: activeTheme.textMuted }]}>
            {formatSeconds(duration)}
          </Text>
        </View>
      </View>

      {/* Controls Row */}
      <View style={styles.controlsRow}>
        {/* Skip Back 10s */}
        <TouchableOpacity
          style={styles.seekButton}
          onPress={() => handleSeekDelta(-10)}
          accessibilityLabel="Rewind 10 seconds"
        >
          <RotateCcw size={18} color={activeTheme.text} />
          <Text style={[styles.seekText, { color: activeTheme.textMuted }]}>10s</Text>
        </TouchableOpacity>

        {/* Play/Pause Button */}
        <TouchableOpacity
          style={[
            styles.playButton,
            { backgroundColor: activeTheme.brandGreen },
          ]}
          onPress={handlePlayPause}
          accessibilityLabel={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <Pause size={22} color="#FFFFFF" fill="#FFFFFF" />
          ) : (
            <Play size={22} color="#FFFFFF" fill="#FFFFFF" style={{ marginLeft: 3 }} />
          )}
        </TouchableOpacity>

        {/* Skip Forward 10s */}
        <TouchableOpacity
          style={styles.seekButton}
          onPress={() => handleSeekDelta(10)}
          accessibilityLabel="Forward 10 seconds"
        >
          <RotateCw size={18} color={activeTheme.text} />
          <Text style={[styles.seekText, { color: activeTheme.textMuted }]}>10s</Text>
        </TouchableOpacity>
      </View>

      {/* Narration Script Modal */}
      {scriptData && (
        <Modal
          visible={showScriptModal}
          animationType="slide"
          transparent
          onRequestClose={() => setShowScriptModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View
              style={[
                styles.modalCard,
                {
                  backgroundColor: activeTheme.surface,
                  borderColor: activeTheme.border,
                },
              ]}
            >
              {/* Modal Header */}
              <View
                style={[
                  styles.modalHeader,
                  { borderBottomColor: activeTheme.border },
                ]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={[styles.modalTitle, { color: activeTheme.text }]}>
                    Spoken Narration Script
                  </Text>
                  <Text style={[styles.modalSubtitle, { color: activeTheme.textMuted }]}>
                    Full transcript in Urdu, Roman Urdu & English
                  </Text>
                </View>

                <TouchableOpacity
                  style={[
                    styles.closeBtn,
                    { backgroundColor: activeTheme.surfaceElevated },
                  ]}
                  onPress={() => setShowScriptModal(false)}
                >
                  <X size={18} color={activeTheme.text} />
                </TouchableOpacity>
              </View>

              {/* Language Switcher & Copy */}
              <View style={styles.modalToolbar}>
                <View
                  style={[
                    styles.tabGroup,
                    { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
                  ]}
                >
                  <TouchableOpacity
                    style={[
                      styles.tabBtn,
                      scriptTab === 'ur' && { backgroundColor: activeTheme.brandGreen },
                    ]}
                    onPress={() => setScriptTab('ur')}
                  >
                    <Text
                      style={[
                        styles.tabBtnText,
                        { color: scriptTab === 'ur' ? '#FFFFFF' : activeTheme.textMuted },
                      ]}
                    >
                      اردو
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.tabBtn,
                      scriptTab === 'roman' && { backgroundColor: activeTheme.brandGreen },
                    ]}
                    onPress={() => setScriptTab('roman')}
                  >
                    <Text
                      style={[
                        styles.tabBtnText,
                        { color: scriptTab === 'roman' ? '#FFFFFF' : activeTheme.textMuted },
                      ]}
                    >
                      Roman Urdu
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.tabBtn,
                      scriptTab === 'en' && { backgroundColor: activeTheme.brandGreen },
                    ]}
                    onPress={() => setScriptTab('en')}
                  >
                    <Text
                      style={[
                        styles.tabBtnText,
                        { color: scriptTab === 'en' ? '#FFFFFF' : activeTheme.textMuted },
                      ]}
                    >
                      English
                    </Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  style={[
                    styles.copyBtn,
                    { borderColor: activeTheme.border, backgroundColor: activeTheme.surfaceElevated },
                  ]}
                  onPress={handleCopyScript}
                >
                  {copied ? (
                    <>
                      <Check size={14} color={activeTheme.brandGreen} />
                      <Text style={[styles.copyBtnText, { color: activeTheme.brandGreen }]}>
                        Copied
                      </Text>
                    </>
                  ) : (
                    <>
                      <Copy size={14} color={activeTheme.textMuted} />
                      <Text style={[styles.copyBtnText, { color: activeTheme.textMuted }]}>
                        Copy
                      </Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>

              {/* Script Body Text */}
              <ScrollView
                style={styles.modalScroll}
                contentContainerStyle={{ paddingBottom: 24 }}
                showsVerticalScrollIndicator={false}
              >
                {scriptTab === 'ur' && (
                  <Text
                    style={[
                      styles.scriptUrduText,
                      getUrduTextStyle(urduFont, 16),
                      { color: activeTheme.text },
                    ]}
                  >
                    {scriptData.urdu}
                  </Text>
                )}

                {scriptTab === 'roman' && (
                  <Text
                    style={[
                      styles.scriptRomanText,
                      { color: activeTheme.text },
                    ]}
                  >
                    {scriptData.romanUrdu}
                  </Text>
                )}

                {scriptTab === 'en' && (
                  <Text
                    style={[
                      styles.scriptEnglishText,
                      { color: activeTheme.text },
                    ]}
                  >
                    {scriptData.english}
                  </Text>
                )}
              </ScrollView>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    marginVertical: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  badgeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    marginRight: 10,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playerBadgeText: {
    fontSize: 10.5,
    fontFamily: FONTS.sansSemibold,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  playerTitle: {
    fontSize: 13.5,
    fontFamily: FONTS.sansBold,
    marginTop: 2,
  },
  scriptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
  },
  scriptButtonText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  progressContainer: {
    marginVertical: 4,
  },
  trackBg: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    width: '100%',
  },
  trackFill: {
    height: '100%',
    borderRadius: 3,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  timeText: {
    fontSize: 11,
    fontFamily: FONTS.sans,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 28,
    marginTop: 8,
  },
  seekButton: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  seekText: {
    fontSize: 10,
    fontFamily: FONTS.sansSemibold,
    marginTop: 2,
  },
  playButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    maxHeight: '80%',
    paddingHorizontal: 18,
    paddingTop: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 16,
    fontFamily: FONTS.sansBold,
  },
  modalSubtitle: {
    fontSize: 12,
    fontFamily: FONTS.sans,
    marginTop: 2,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalToolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  tabGroup: {
    flexDirection: 'row',
    padding: 3,
    borderRadius: 10,
    borderWidth: 1,
    gap: 4,
  },
  tabBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 7,
  },
  tabBtnText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
  },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  copyBtnText: {
    fontSize: 11,
    fontFamily: FONTS.sansMedium,
  },
  modalScroll: {
    marginTop: 4,
  },
  scriptUrduText: {
    fontSize: 16,
    textAlign: 'right',
  },
  scriptRomanText: {
    fontSize: 14,
    fontFamily: FONTS.sans,
    lineHeight: 24,
  },
  scriptEnglishText: {
    fontSize: 14,
    fontFamily: FONTS.sans,
    lineHeight: 22,
  },
});
