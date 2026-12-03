import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  BookOpen,
  ChevronRight,
} from 'lucide-react';
import { getTopicBySlug } from '../lib/dataLoader';
import { useQuizScores } from '../hooks/useQuizScores';
import { usePathProgress } from '../hooks/usePathProgress';

export const Quiz: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const topic = slug ? getTopicBySlug(slug) : undefined;
  const { recordScore, getTopicBestScore } = useQuizScores();
  const { toggleTopicCompletion, isTopicCompleted } = usePathProgress();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  if (!topic || !topic.quiz || topic.quiz.length === 0) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <h1 className="text-xl font-bold text-text-light dark:text-text-dark">Quiz Not Available</h1>
        <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
          There is currently no quiz registered for this topic.
        </p>
        <button
          onClick={() => navigate(topic ? `/topics/${topic.slug}` : '/topics')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Topic</span>
        </button>
      </div>
    );
  }

  const questions = topic.quiz;
  const currentQ = questions[currentIndex];
  const bestScore = getTopicBestScore(topic.id);

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      const finalScore = selectedOption === currentQ.correctIndex ? score + 1 : score;
      recordScore(topic.id, finalScore, questions.length);
      // Auto-mark topic as completed if score is >= 60%
      if (finalScore / questions.length >= 0.6 && !isTopicCompleted(topic.id)) {
        toggleTopicCompletion(topic.id);
      }
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link
          to={`/topics/${topic.slug}`}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-brand-green dark:hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {topic.title.en}</span>
        </Link>

        {bestScore && (
          <span className="text-xs font-mono font-bold text-brand-gold">
            Best Score: {bestScore.percentage}%
          </span>
        )}
      </div>

      {!showResults ? (
        <div className="space-y-6">
          {/* Progress Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-brand-green dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                <span>Topic Knowledge Check</span>
              </span>
              <span className="font-mono font-bold text-text-mutedLight dark:text-text-mutedDark">
                Question {currentIndex + 1} of {questions.length}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 rounded-full bg-black/5 dark:bg-white/5 overflow-hidden">
              <div
                className="h-full bg-brand-green dark:bg-emerald-400 transition-all duration-300 rounded-full"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <div className="p-6 sm:p-8 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-6 shadow-sm">
            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-text-light dark:text-text-dark leading-snug">
                {currentQ.question.en}
              </h2>

              {currentQ.question.ur && (
                <p className="font-urdu text-base sm:text-lg text-brand-green dark:text-emerald-400 font-medium leading-[2.5]" dir="rtl">
                  {currentQ.question.ur}
                </p>
              )}
            </div>

            {/* Options List */}
            <div className="space-y-3">
              {currentQ.options.map((opt, idx) => {
                let btnStyle =
                  'border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-text-light dark:text-text-dark hover:border-brand-green/60';

                if (isAnswered) {
                  if (idx === currentQ.correctIndex) {
                    btnStyle =
                      'border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-bold';
                  } else if (idx === selectedOption) {
                    btnStyle =
                      'border-rose-500 bg-rose-500/10 text-rose-800 dark:text-rose-300 font-bold';
                  } else {
                    btnStyle = 'opacity-50 border-border-light dark:border-border-dark';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center justify-between gap-3 ${btnStyle}`}
                  >
                    <div className="space-y-1 flex-1">
                      <div>{typeof opt === 'string' ? opt : opt.en}</div>
                      {typeof opt === 'object' && opt !== null && opt.ur && (
                        <div className="font-urdu text-xs text-text-mutedLight dark:text-text-mutedDark leading-[2.3]" dir="rtl">
                          {opt.ur}
                        </div>
                      )}
                    </div>

                    {isAnswered && (
                      <div className="shrink-0">
                        {idx === currentQ.correctIndex ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        ) : idx === selectedOption ? (
                          <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                        ) : null}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation Box (Visible immediately upon answer) */}
            {isAnswered && (
              <div className="p-4 sm:p-5 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-brand-gold/30 space-y-2 animate-in fade-in duration-200">
                <div className="flex items-center gap-1.5 font-bold text-brand-gold text-xs">
                  <HelpCircle className="w-4 h-4" />
                  <span>Explanation &amp; Scholarly Context</span>
                </div>

                <p className="text-xs text-text-light dark:text-text-dark leading-relaxed">
                  {currentQ.explanation.en}
                </p>

                {currentQ.explanation.ur && (
                  <p className="font-urdu text-xs text-text-mutedLight dark:text-text-mutedDark leading-[2.5] pt-1" dir="rtl">
                    {currentQ.explanation.ur}
                  </p>
                )}
              </div>
            )}

            {/* Next / Finish Button */}
            {isAnswered && (
              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-green text-white text-xs sm:text-sm font-bold shadow-md hover:bg-brand-green/90 transition-all active:scale-95"
                >
                  <span>{currentIndex + 1 < questions.length ? 'Next Question' : 'View Results'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Results Card */
        <div className="p-8 sm:p-10 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-center space-y-6 shadow-md animate-in zoom-in-95 duration-200">
          <div className="w-16 h-16 rounded-2xl bg-brand-green/10 dark:bg-brand-green/20 text-brand-green dark:text-emerald-400 mx-auto flex items-center justify-center">
            <Award className="w-8 h-8 text-brand-gold" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-text-light dark:text-text-dark">
              Quiz Completed!
            </h2>
            <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark">
              Topic: {topic.title.en}
            </p>
          </div>

          {/* Score Badge */}
          <div className="p-5 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark inline-block min-w-[200px]">
            <div className="text-3xl sm:text-4xl font-extrabold text-brand-green dark:text-emerald-400 font-mono">
              {score} / {questions.length}
            </div>
            <div className="text-xs font-bold text-brand-gold mt-1">
              Score: {percentage}%
            </div>
          </div>

          <p className="text-xs sm:text-sm text-text-light dark:text-text-dark max-w-md mx-auto leading-relaxed">
            {percentage === 100
              ? 'Masha’Allah! Outstanding mastery of the empirical facts, historical discovery, and Quranic correlations.'
              : percentage >= 60
              ? 'Well done! You have demonstrated solid foundational comprehension of this research topic.'
              : 'Keep exploring! Re-reading the scientific explanation and classical tafsir notes will deepen your understanding.'}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleRestart}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-brand-green text-xs sm:text-sm font-semibold transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry Quiz</span>
            </button>

            <Link
              to={`/topics/${topic.slug}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-brand-green text-white text-xs sm:text-sm font-bold shadow-sm hover:bg-brand-green/90 transition-all"
            >
              <BookOpen className="w-4 h-4" />
              <span>Return to Topic</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
