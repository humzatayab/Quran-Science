import React, { useState } from 'react';
import { Type, Eye, RotateCcw, Palette, Smartphone, Award, Download, Upload, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSettings } from '../hooks/useSettings';
import { usePathProgress } from '../hooks/usePathProgress';
import { useQuizScores } from '../hooks/useQuizScores';
import { getAllTopics } from '../lib/dataLoader';
import { exportFullAafaqBackup, importFullAafaqBackup } from '../lib/fullBackup';
import { ThemeToggle, THEME_CATALOG } from '../components/ThemeToggle';
import { LanguageSelector } from '../components/LanguageSelector';
import { FontSizeControl } from '../components/FontSizeControl';
import { InstallPrompt } from '../components/InstallPrompt';

export const Settings: React.FC = () => {
  const allTopics = getAllTopics();
  const { completedTopics } = usePathProgress();
  const { totalQuizzesTaken, averagePercentage } = useQuizScores();
  const [backupMessage, setBackupMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleFullExport = () => {
    const jsonStr = exportFullAafaqBackup();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aafaq-full-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMessage({
      type: 'ok',
      text: 'Full backup exported! Is file mein aapki Profile, Pic, Paths Progress, Last Seen, Bookmarks, Quiz Scores aur Settings sab shamil hain.',
    });
  };

  const handleFullImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content && importFullAafaqBackup(content)) {
        setBackupMessage({
          type: 'ok',
          text: 'Aapka saara data (Profile, Bookmarks, Path Progress, Last Seen, Quiz Scores aur Settings) successfully restore ho gaya hai!',
        });
      } else {
        setBackupMessage({
          type: 'err',
          text: 'Invalid backup file. Please select a valid Aafaq .json backup file.',
        });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const {
    theme,
    setTheme,
    headerThemes,
    toggleHeaderTheme,
    arabicFontSize,
    translationFontSize,
    urduFont,
    setUrduFont,
    arabicFont,
    setArabicFont,
    showTranslations,
    showUrdu,
    showEnglish,
    setShowTranslations,
    setShowUrdu,
    setShowEnglish,
    fridayModeEnabled,
    setFridayModeEnabled,
    resetDefaults,
  } = useSettings();

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-200">
      <div className="pb-4 border-b border-border-light dark:border-border-dark flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-light dark:text-text-dark">
            Preferences &amp; Display Settings
          </h1>
          <p className="text-xs sm:text-sm text-text-mutedLight dark:text-text-mutedDark mt-1">
            Customization options are automatically saved to your device.
          </p>
        </div>

        <button
          onClick={resetDefaults}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark text-xs font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-text-light hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      {/* Theme & Language */}
      <section className="p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-5">
        <h2 className="text-sm font-bold text-text-light dark:text-text-dark uppercase tracking-wider flex items-center gap-2">
          <Palette className="w-4 h-4 text-brand-green" />
          <span>Appearance &amp; Language</span>
        </h2>

        <div className="space-y-4 py-2 border-b border-border-light dark:border-border-dark">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-sm font-semibold text-text-light dark:text-text-dark">
                Color Themes (6 Available • Pick Any 3 for Header)
              </span>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                Kisi bhi theme par click kar ke apply karein, aur jo 3 themes header mein dikhani hon unhein pin karein.
              </p>
            </div>
            <ThemeToggle />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {THEME_CATALOG.map((item) => {
              const isActive = theme === item.id;
              const isPinned = headerThemes.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => setTheme(item.id)}
                  className={`cursor-pointer p-3.5 rounded-2xl border transition-all space-y-2.5 ${
                    isActive
                      ? 'border-brand-green ring-1 ring-brand-green/40 bg-brand-green/5 dark:bg-brand-green/10'
                      : 'border-border-light dark:border-border-dark bg-surfaceElevated-light/70 dark:bg-surfaceElevated-dark/70 hover:border-brand-green/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-7 h-7 rounded-xl border border-black/10 dark:border-white/15 flex items-center justify-center shadow-xs"
                        style={{ backgroundColor: item.surfacePreview, color: item.accentPreview }}
                      >
                        {item.icon}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-text-light dark:text-text-dark leading-tight">
                          {item.name}
                        </p>
                        <p className="text-[10px] text-text-mutedLight dark:text-text-mutedDark">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Color Swatch Dots */}
                    <div className="flex items-center -space-x-1">
                      <span className="w-3.5 h-3.5 rounded-full border border-white/30" style={{ backgroundColor: item.bgPreview }} />
                      <span className="w-3.5 h-3.5 rounded-full border border-white/30" style={{ backgroundColor: item.accentPreview }} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-border-light/60 dark:border-border-dark/60">
                    <span className={`text-[10px] font-bold ${isActive ? 'text-brand-green dark:text-emerald-400' : 'text-text-mutedLight dark:text-text-mutedDark'}`}>
                      {isActive ? 'Active Theme' : 'Click to Apply'}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleHeaderTheme(item.id);
                      }}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold border transition-colors ${
                        isPinned
                          ? 'bg-brand-green text-white border-brand-green'
                          : 'bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark text-text-mutedLight dark:text-text-mutedDark hover:border-brand-green'
                      }`}
                    >
                      {isPinned ? '✓ In Header' : 'Pin to Header'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
          <div>
            <span className="text-sm font-semibold text-text-light dark:text-text-dark">App Language</span>
            <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
              UI layout and orientation automatically switches direction (RTL / LTR).
            </p>
          </div>
          <LanguageSelector />
        </div>
      </section>

      {/* Typography Controls */}
      <section className="p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-4">
        <h2 className="text-sm font-bold text-text-light dark:text-text-dark uppercase tracking-wider flex items-center gap-2">
          <Type className="w-4 h-4 text-brand-gold" />
          <span>Typography &amp; Text Scale</span>
        </h2>

        <div className="space-y-4 divide-y divide-border-light dark:divide-border-dark">
          <FontSizeControl type="arabic" label="Quranic Arabic Script Size" />
          <div className="pt-4">
            <FontSizeControl type="translation" label="Translations &amp; Notes Text Size" />
          </div>

          {/* Quranic Arabic Font Style Selector (King Fahd Complex / Quran.com) */}
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-sm font-semibold text-text-light dark:text-text-dark">
                Quranic Arabic Script (رسم المصحف)
              </span>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                King Fahd Complex Madinah Mushaf font (as used on Quran.com) with crystal-clear diacritics.
              </p>
            </div>

            <div className="flex items-center gap-1 bg-black/5 dark:bg-white/10 rounded-xl p-1 border border-black/5 dark:border-white/10">
              <button
                onClick={() => setArabicFont('uthmanic')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  arabicFont === 'uthmanic'
                    ? 'bg-white dark:bg-[#1A211D] text-brand-green dark:text-emerald-400 shadow-sm'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                King Fahd (Quran.com)
              </button>
              <button
                onClick={() => setArabicFont('indopak')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  arabicFont === 'indopak'
                    ? 'bg-white dark:bg-[#1A211D] text-brand-green dark:text-emerald-400 shadow-sm'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                IndoPak
              </button>
              <button
                onClick={() => setArabicFont('amiri')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  arabicFont === 'amiri'
                    ? 'bg-white dark:bg-[#1A211D] text-brand-green dark:text-emerald-400 shadow-sm'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                Amiri
              </button>
            </div>
          </div>

          {/* Urdu Font Style Selector */}
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-sm font-semibold text-text-light dark:text-text-dark">
                Urdu Typography Style (رسم الخط)
              </span>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                Choose the script style that is easiest for you to read comfortably.
              </p>
            </div>

            <div className="flex items-center gap-1 bg-black/5 dark:bg-white/10 rounded-xl p-1 border border-black/5 dark:border-white/10">
              <button
                onClick={() => setUrduFont('noto-nastaliq')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  urduFont === 'noto-nastaliq'
                    ? 'bg-white dark:bg-[#1A211D] text-brand-green dark:text-emerald-400 shadow-sm'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                Screen Nastaliq
              </button>
              <button
                onClick={() => setUrduFont('jameel')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  urduFont === 'jameel'
                    ? 'bg-white dark:bg-[#1A211D] text-brand-green dark:text-emerald-400 shadow-sm'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                Jameel Kasheeda
              </button>
              <button
                onClick={() => setUrduFont('clean')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  urduFont === 'clean'
                    ? 'bg-white dark:bg-[#1A211D] text-brand-green dark:text-emerald-400 shadow-sm'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light'
                }`}
              >
                Modern Clean
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Translation Toggles */}
      <section className="p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-4">
        <h2 className="text-sm font-bold text-text-light dark:text-text-dark uppercase tracking-wider flex items-center gap-2">
          <Eye className="w-4 h-4 text-brand-green" />
          <span>Translation Visibility</span>
        </h2>

        <div className="space-y-3">
          <label className="flex items-center justify-between cursor-pointer py-1">
            <span className="text-sm font-medium text-text-light dark:text-text-dark">
              Display Verse Translations
            </span>
            <input
              type="checkbox"
              checked={showTranslations}
              onChange={(e) => setShowTranslations(e.target.checked)}
              className="w-4 h-4 accent-brand-green rounded"
            />
          </label>

          {showTranslations && (
            <div className="pl-4 space-y-2 border-l-2 border-brand-green/30 pt-1">
              <label className="flex items-center justify-between cursor-pointer py-1">
                <span className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                  Show English (Sahih International)
                </span>
                <input
                  type="checkbox"
                  checked={showEnglish}
                  onChange={(e) => setShowEnglish(e.target.checked)}
                  className="w-4 h-4 accent-brand-green rounded"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer py-1">
                <span className="text-xs text-text-mutedLight dark:text-text-mutedDark">
                  Show Urdu (فتح محمد جالندھری / مودودی)
                </span>
                <input
                  type="checkbox"
                  checked={showUrdu}
                  onChange={(e) => setShowUrdu(e.target.checked)}
                  className="w-4 h-4 accent-brand-green rounded"
                />
              </label>
            </div>
          )}

          {/* Jumu'ah (Friday) Special Mode Toggle */}
          <div className="pt-3 mt-3 border-t border-border-light dark:border-border-dark">
            <label className="flex items-center justify-between gap-4 cursor-pointer py-1">
              <div className="space-y-0.5">
                <span className="text-sm font-semibold text-text-light dark:text-text-dark block">
                  Jumu'ah (Friday) Special Mode
                </span>
                <span className="text-xs text-text-mutedLight dark:text-text-mutedDark block">
                  Har Friday ko Home page par Jumu'ah theme, chand animation aur Sunnah checklist dikhayein (Saturday ko khud normal ho jata hai).
                </span>
              </div>
              <input
                type="checkbox"
                checked={fridayModeEnabled !== false}
                onChange={(e) => setFridayModeEnabled(e.target.checked)}
                className="w-5 h-5 accent-brand-green rounded shrink-0"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Full Data Backup & Transfer (Export / Import Everything) */}
      <section className="p-6 rounded-2xl border border-brand-green/35 bg-surface-light dark:bg-surface-dark space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-text-light dark:text-text-dark uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-green dark:text-emerald-400" />
              <span>Full Data Backup &amp; Restore (All Devices)</span>
            </h2>
            <p className="text-xs text-text-mutedLight dark:text-text-mutedDark mt-1">
              Ek hi file mein apna poora data export karein aur kisi bhi doosre phone ya browser mein import kar ke sab wapas le aayein:
              Profile &amp; Pic, Bookmarks, Checked Path Steps, Last Seen, Quiz Scores, aur Settings.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            type="button"
            onClick={handleFullExport}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-green hover:bg-brand-greenHover text-white text-xs sm:text-sm font-bold transition-all shadow-xs"
          >
            <Download className="w-4 h-4" />
            <span>Export Full Backup (.json)</span>
          </button>

          <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark hover:border-brand-green text-xs sm:text-sm font-bold text-text-light dark:text-text-dark transition-all cursor-pointer">
            <Upload className="w-4 h-4 text-brand-gold" />
            <span>Import Full Backup (.json)</span>
            <input type="file" accept=".json" onChange={handleFullImport} className="hidden" />
          </label>
        </div>

        {backupMessage && (
          <div
            className={`p-3 rounded-xl text-xs font-semibold border ${
              backupMessage.type === 'ok'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400'
            }`}
          >
            {backupMessage.text}
          </div>
        )}
      </section>

      {/* PWA & Offline Installation */}
      <section className="p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-4">
        <h2 className="text-sm font-bold text-text-light dark:text-text-dark uppercase tracking-wider flex items-center gap-2">
          <Smartphone className="w-4 h-4 text-brand-green" />
          <span>Offline App &amp; Device Installation</span>
        </h2>
        <InstallPrompt />
      </section>

      {/* My Learning Progress & Offline Stats */}
      <section className="p-6 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-text-light dark:text-text-dark uppercase tracking-wider flex items-center gap-2">
            <Award className="w-4 h-4 text-brand-gold" />
            <span>My Learning Progress</span>
          </h2>

          <Link
            to="/paths"
            className="text-xs font-semibold text-brand-green dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            <span>Learning Paths</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark space-y-1">
            <span className="text-xs text-text-mutedLight dark:text-text-mutedDark">Topics Studied</span>
            <div className="text-2xl font-mono font-extrabold text-brand-green dark:text-emerald-400">
              {completedTopics.length} / {allTopics.length}
            </div>
            <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark">
              {Math.round((completedTopics.length / Math.max(allTopics.length, 1)) * 100)}% of catalog
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark space-y-1">
            <span className="text-xs text-text-mutedLight dark:text-text-mutedDark">Quizzes Taken</span>
            <div className="text-2xl font-mono font-extrabold text-brand-gold">
              {totalQuizzesTaken}
            </div>
            <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark">
              Stored 100% offline
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark space-y-1">
            <span className="text-xs text-text-mutedLight dark:text-text-mutedDark">Average Quiz Score</span>
            <div className="text-2xl font-mono font-extrabold text-text-light dark:text-text-dark">
              {averagePercentage}%
            </div>
            <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark">
              Across all topics
            </p>
          </div>
        </div>
      </section>

      {/* Live Preview Box */}
      <section className="p-6 rounded-2xl border border-brand-green/30 bg-surfaceElevated-light dark:bg-surfaceElevated-dark space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-green dark:text-emerald-400">
          Live Rendering Preview
        </span>

        {/* Minimal Arabic reading box */}
        <div className="p-4 sm:p-5 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-xs">
          <div
            className="text-center font-arabic text-text-light dark:text-text-dark leading-loose"
            style={{ fontSize: `${arabicFontSize}px` }}
            dir="rtl"
          >
            وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ
          </div>
        </div>

        {showTranslations && (
          <div className="space-y-3 text-center pt-2 border-t border-border-light dark:border-border-dark">
            {showEnglish && (
              <p
                className="text-text-light dark:text-text-dark italic font-sans"
                style={{ fontSize: `${translationFontSize}px` }}
              >
                "And the heaven We constructed with strength, and indeed, We are [its] expander." (51:47)
              </p>
            )}
            {showUrdu && (
              <p
                className="font-urdu text-brand-green dark:text-emerald-400 font-medium"
                style={{ fontSize: `${translationFontSize + 2}px` }}
                dir="rtl"
              >
                "اور آسمان کو ہم نے اپنے زور سے بنایا اور بے شک ہم وسعت دینے والے ہیں۔"
              </p>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
