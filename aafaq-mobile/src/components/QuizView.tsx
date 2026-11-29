import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';
import { QuizQuestion } from '../types';
import { useSettings } from '../store/useSettings';
import { LIGHT_THEME, DARK_THEME, SEPIA_THEME, ThemeColors } from '../theme/colors';
import { isRTLLanguage } from '../i18n';
import { FONTS, getUrduTextStyle } from '../theme/typography';
import { CheckCircle2, XCircle, Award, RotateCcw, ChevronRight, HelpCircle } from 'lucide-react-native';

export interface QuizViewProps {
  questions: QuizQuestion[];
}

export const QuizView: React.FC<QuizViewProps> = ({ questions }) => {
  const { theme, language, urduFont, hapticsEnabled } = useSettings();
  const isRTL = isRTLLanguage(language);

  const activeTheme: ThemeColors =
    theme === 'sepia'
      ? SEPIA_THEME
      : theme === 'dark'
      ? DARK_THEME
      : LIGHT_THEME;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  if (!questions || questions.length === 0) {
    return null;
  }

  const currentQ = questions[currentIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;

    setSelectedOption(index);
    setIsAnswered(true);

    const isCorrect = index === currentQ.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      if (hapticsEnabled) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } else {
      if (hapticsEnabled) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsCompleted(false);
  };

  // Completion summary screen
  if (isCompleted) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <View
        style={[
          styles.container,
          styles.resultCard,
          { backgroundColor: activeTheme.surfaceElevated, borderColor: activeTheme.border },
        ]}
      >
        <Award size={44} color={activeTheme.brandGold} style={{ marginBottom: 12 }} />
        <Text style={[styles.resultTitle, { color: activeTheme.text }]}>
          {language === 'ur' ? 'کوئز مکمل ہوا!' : 'Quiz Complete!'}
        </Text>
        <Text style={[styles.scoreText, { color: activeTheme.brandGreen }]}>
          {score} / {questions.length} ({percentage}%)
        </Text>
        <Text style={[styles.resultSubtitle, { color: activeTheme.textMuted }]}>
          {percentage === 100
            ? language === 'ur'
              ? 'شاندار! آپ نے تمام سوالات کے درست جواب دیے۔'
              : 'Outstanding! You mastered all scientific & theological concepts.'
            : percentage >= 66
            ? language === 'ur'
              ? 'بہترین کوشش! آپ کے اکثر جوابات درست ہیں۔'
              : 'Great effort! You grasped the core concepts well.'
            : language === 'ur'
              ? 'دوبارہ کوشش کریں اور مطالعہ کو غور سے پڑھیں۔'
              : 'Good start. Review the study details and try again.'}
        </Text>

        <TouchableOpacity
          style={[styles.restartBtn, { backgroundColor: activeTheme.brandGreen }]}
          onPress={handleRestart}
          activeOpacity={0.8}
        >
          <RotateCcw size={16} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.restartBtnText}>
            {language === 'ur' ? 'دوبارہ کوئز دیں' : 'Retake Quiz'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const questionText = currentQ.question[language] || currentQ.question.en;
  const explanationText = currentQ.explanation[language] || currentQ.explanation.en;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: activeTheme.surface, borderColor: activeTheme.border },
      ]}
    >
      {/* Quiz Header: Counter & Progress */}
      <View style={[styles.quizHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
        <View style={styles.badgeRow}>
          <HelpCircle size={15} color={activeTheme.brandGold} />
          <Text style={[styles.counterText, { color: activeTheme.brandGold }]}>
            {language === 'ur'
              ? `سوال ${currentIndex + 1} از ${questions.length}`
              : `Question ${currentIndex + 1} of ${questions.length}`}
          </Text>
        </View>
        <Text style={[styles.scoreProgress, { color: activeTheme.textMuted }]}>
          {language === 'ur' ? `اسکور: ${score}` : `Score: ${score}`}
        </Text>
      </View>

      {/* Question Text */}
      <Text
        style={[
          styles.questionTitle,
          language === 'ur' && getUrduTextStyle(urduFont, 16),
          {
            color: activeTheme.text,
            textAlign: isRTL ? 'right' : 'left',
            fontFamily: FONTS.sansSemibold,
          },
        ]}
      >
        {questionText}
      </Text>

      {/* Options List */}
      <View style={styles.optionsList}>
        {currentQ.options.map((opt, idx) => {
          const optText = opt[language] || opt.en;
          const isSelected = selectedOption === idx;
          const isCorrect = idx === currentQ.correctIndex;

          let btnBg = activeTheme.surfaceElevated;
          let btnBorder = activeTheme.border;
          let textColor = activeTheme.text;

          if (isAnswered) {
            if (isCorrect) {
              btnBg = 'rgba(16, 185, 129, 0.15)';
              btnBorder = '#10B981';
              textColor = '#10B981';
            } else if (isSelected) {
              btnBg = 'rgba(239, 68, 68, 0.15)';
              btnBorder = '#EF4444';
              textColor = '#EF4444';
            }
          }

          const optionLetter = String.fromCharCode(65 + idx);

          return (
            <TouchableOpacity
              key={idx}
              activeOpacity={0.7}
              disabled={isAnswered}
              style={[
                styles.optionBtn,
                {
                  backgroundColor: btnBg,
                  borderColor: btnBorder,
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                },
              ]}
              onPress={() => handleSelectOption(idx)}
            >
              <View
                style={[
                  styles.optionLetterBox,
                  {
                    backgroundColor: isAnswered && isCorrect ? '#10B981' : activeTheme.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.optionLetterText,
                    { color: isAnswered && isCorrect ? '#FFFFFF' : activeTheme.text },
                  ]}
                >
                  {optionLetter}
                </Text>
              </View>

              <Text
                style={[
                  styles.optionText,
                  language === 'ur' && getUrduTextStyle(urduFont, 13),
                  {
                    color: textColor,
                    textAlign: isRTL ? 'right' : 'left',
                    fontFamily: FONTS.sans,
                  },
                ]}
              >
                {optText}
              </Text>

              {isAnswered && (
                <View style={{ marginLeft: 8 }}>
                  {isCorrect ? (
                    <CheckCircle2 size={18} color="#10B981" />
                  ) : isSelected ? (
                    <XCircle size={18} color="#EF4444" />
                  ) : null}
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Explanation Box when Answered */}
      {isAnswered && (
        <View
          style={[
            styles.explanationBox,
            {
              backgroundColor: activeTheme.surfaceElevated,
              borderColor: activeTheme.border,
            },
          ]}
        >
          <Text style={[styles.explanationLabel, { color: activeTheme.brandGold }]}>
            {language === 'ur' ? 'سائنسی و قرآنی وضاحت:' : 'Explanation:'}
          </Text>
          <Text
            style={[
              styles.explanationText,
              language === 'ur' && getUrduTextStyle(urduFont, 12.5),
              {
                color: activeTheme.text,
                textAlign: isRTL ? 'right' : 'left',
                fontFamily: FONTS.sans,
              },
            ]}
          >
            {explanationText}
          </Text>

          <TouchableOpacity
            style={[styles.nextBtn, { backgroundColor: activeTheme.brandGreen }]}
            onPress={handleNext}
            activeOpacity={0.8}
          >
            <Text style={styles.nextBtnText}>
              {currentIndex < questions.length - 1
                ? language === 'ur'
                  ? 'اگلا سوال'
                  : 'Next Question'
                : language === 'ur'
                ? 'نتائج دیکھیں'
                : 'See Results'}
            </Text>
            <ChevronRight size={16} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginVertical: 14,
  },
  quizHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  counterText: {
    fontSize: 12,
    fontFamily: FONTS.sansSemibold,
    textTransform: 'uppercase',
  },
  scoreProgress: {
    fontSize: 12,
    fontFamily: FONTS.sans,
  },
  questionTitle: {
    fontSize: 15.5,
    lineHeight: 22,
    marginBottom: 14,
  },
  optionsList: {
    gap: 9,
  },
  optionBtn: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  optionLetterBox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  optionLetterText: {
    fontSize: 11,
    fontFamily: FONTS.sansSemibold,
  },
  optionText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  explanationBox: {
    marginTop: 14,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  explanationLabel: {
    fontSize: 11.5,
    fontFamily: FONTS.sansSemibold,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  explanationText: {
    fontSize: 12.5,
    lineHeight: 18,
    marginBottom: 12,
  },
  nextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    gap: 4,
  },
  nextBtnText: {
    color: '#FFFFFF',
    fontFamily: FONTS.sansSemibold,
    fontSize: 13,
  },
  resultCard: {
    alignItems: 'center',
    paddingVertical: 28,
  },
  resultTitle: {
    fontSize: 20,
    fontFamily: FONTS.sansSemibold,
    marginBottom: 6,
  },
  scoreText: {
    fontSize: 24,
    fontFamily: FONTS.sansSemibold,
    marginBottom: 8,
  },
  resultSubtitle: {
    fontSize: 13,
    fontFamily: FONTS.sans,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  restartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 12,
  },
  restartBtnText: {
    color: '#FFFFFF',
    fontFamily: FONTS.sansSemibold,
    fontSize: 13,
  },
});
