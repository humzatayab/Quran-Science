import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Moon,
  Sparkles,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Settings as SettingsIcon,
  BookOpen,
} from 'lucide-react';
import hadithData from '../data/hadith/hadith-data.json';

interface JumuahTask {
  id: string;
  romanUr: string;
  ur: string;
  en: string;
  linkTo?: string;
  linkLabelRoman?: string;
  linkLabelUr?: string;
  linkLabelEn?: string;
}

const JUMUAH_TASKS: JumuahTask[] = [
  {
    id: 'ghusl',
    romanUr: 'Ghusl-e-Jumu\'ah karna (Nahana aur paaki hasil karna)',
    ur: 'جمعہ کے دن غسل کرنا',
    en: 'Take a ritual bath (Ghusl-e-Jumu\'ah)',
    linkTo: '/guides/ghusl',
    linkLabelRoman: 'Ghusl Tariqa',
    linkLabelUr: 'غسل کا طریقہ',
    linkLabelEn: 'Ghusl Guide',
  },
  {
    id: 'nails-fitrah',
    romanUr: 'Nakhun (Nails) katna aur Zair-e-Naaf baal / safai (Fitrah)',
    ur: 'ناخن تراشنا اور صفائی (زیرِ ناف بال وغیرہ)',
    en: 'Trim nails & maintain personal hygiene (Fitrah)',
  },
  {
    id: 'miswak',
    romanUr: 'Miswak / Daant achhi tarah saaf karna',
    ur: 'مسواک کرنا / دانت صاف کرنا',
    en: 'Clean teeth with Miswak',
    linkTo: '/topics/miswak-oral-hygiene',
    linkLabelRoman: 'Miswak Study',
    linkLabelUr: 'مسواک کی فضیلت',
    linkLabelEn: 'Miswak Topic',
  },
  {
    id: 'clothes-itr',
    romanUr: 'Saaf / Behtareen kapde pehnna aur Khushboo (Itr) lagana',
    ur: 'صاف عمدہ لباس پہننا اور خوشبو (عطر) لگانا',
    en: 'Wear clean best clothes & apply perfume (Itr)',
  },
  {
    id: 'surah-kahf',
    romanUr: 'Surah Al-Kahf (Surah 18) ki tilawat karna',
    ur: 'سورۃ الکہف (پارہ 15-16) کی تلاوت کرنا',
    en: 'Recite Surah Al-Kahf (Surah 18)',
    linkTo: '/quran/18',
    linkLabelRoman: 'Surah Kahf Parhein',
    linkLabelUr: 'سورۃ الکہف پڑھیں',
    linkLabelEn: 'Read Surah 18',
  },
  {
    id: 'durood',
    romanUr: 'Kasrat se Nabi Kareem ﷺ par Durood Shareef parhna',
    ur: 'کثرت سے نبی کریم ﷺ پر درودِ پاک پڑھنا',
    en: 'Send abundant Salawat (Durood) upon the Prophet ﷺ',
  },
  {
    id: 'early-khutbah',
    romanUr: 'Masjid jaldi jana aur Khutbah khamoshi aur ghoor se sunna',
    ur: 'مسجد جلدی جانا اور خطبہ خاموشی سے سننا',
    en: 'Go early to the Mosque & listen silently to the Khutbah',
  },
  {
    id: 'dua-hour',
    romanUr: 'Asr aur Maghrib ke darmiyan Qubooliyat ki ghari mein Dua mangna',
    ur: 'عصر تا مغرب قبولیت کی گھڑی میں دعا مانگنا',
    en: 'Make sincere Dua in the hour of acceptance (before Maghrib)',
    linkTo: '/duas',
    linkLabelRoman: 'Masnoon Duas',
    linkLabelUr: 'مسنون دعائیں',
    linkLabelEn: 'Masnoon Duas',
  },
];

interface RawHadith {
  id: string;
  collection: string;
  hadithNumber: number | string;
  grade: string;
  arabicText: string;
  englishText: string;
  urduText: string;
  romanUrduText?: string;
}

const JUMUAH_HADITH_IDS = ['bukhari-883', 'bukhari-935'];

function getTodayDateKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `aafaq_jumuah_checklist_${y}-${m}-${day}`;
}

export const JumuahModeBanner: React.FC = () => {
  const storageKey = getTodayDateKey();
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [collapsed, setCollapsed] = useState(false);
  const [showHadith, setShowHadith] = useState(false);
  const [langMode, setLangMode] = useState<'roman' | 'ur' | 'en'>('roman');

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedIds, storageKey]);

  const toggleTask = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const completedCount = checkedIds.length;
  const totalCount = JUMUAH_TASKS.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  const jumuahHadiths = (hadithData as RawHadith[]).filter((h) =>
    JUMUAH_HADITH_IDS.includes(h.id)
  );

  return (
    <section
      aria-label="Jumu'ah Mubarak Special Checklist"
      className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-amber-500/35 bg-gradient-to-br from-emerald-950/90 via-[#0d2a1f] to-[#1a180d] dark:from-emerald-950/80 dark:via-[#0b231a] dark:to-[#171409] sepia:from-[#1f3b2e] sepia:via-[#162d22] sepia:to-[#292212] text-white shadow-lg p-5 sm:p-7 space-y-5"
    >
      {/* Animated Crescent & Stars Background Accent */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-amber-400/10 blur-2xl" />
        <div className="absolute -bottom-12 -left-10 w-44 h-44 rounded-full bg-emerald-400/10 blur-2xl" />
        <Sparkles className="absolute top-5 right-20 w-4 h-4 text-amber-300/60 animate-pulse" />
        <Sparkles
          className="absolute top-12 right-8 w-3 h-3 text-emerald-300/50 animate-pulse"
          style={{ animationDelay: '700ms' }}
        />
      </div>

      {/* Header Row */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400/25 to-emerald-500/20 border border-amber-400/40 flex items-center justify-center shrink-0 shadow-inner">
            <Moon className="w-6 h-6 text-amber-300 animate-pulse" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/35 text-amber-200 text-[11px] font-bold uppercase tracking-wider">
                Jumu&apos;ah Mubarak • جمعہ مبارک
              </span>
              <span className="text-[11px] font-mono text-emerald-200/80">
                {completedCount}/{totalCount} Sunnahs
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white mt-1">
              {langMode === 'ur'
                ? 'آج جمعہ کے مسنون اعمال کی چیک لسٹ'
                : langMode === 'en'
                ? 'Today\'s Jumu\'ah Sunnah Checklist'
                : 'Aaj Jumu\'ah Ke Masnoon Aamaal Ki Checklist'}
            </h2>
          </div>
        </div>

        {/* Language Switcher & Collapse / Settings Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-full bg-black/30 border border-white/15 p-0.5 text-[11px] font-bold">
            {(['roman', 'ur', 'en'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setLangMode(m)}
                className={`px-2.5 py-1 rounded-full transition-all ${
                  langMode === m
                    ? 'bg-amber-400 text-black shadow-xs'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {m === 'roman' ? 'Roman' : m === 'ur' ? 'اردو' : 'EN'}
              </button>
            ))}
          </div>

          <Link
            to="/settings"
            title="Turn off Jumu'ah Mode in Settings"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white/80 transition-colors"
          >
            <SettingsIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Settings</span>
          </Link>

          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-expanded={!collapsed}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white transition-colors"
          >
            <span>{collapsed ? 'Show' : 'Hide'}</span>
            {collapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative z-10 space-y-1.5">
        <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-300 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Checklist Grid */}
      {!collapsed && (
        <div className="relative z-10 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {JUMUAH_TASKS.map((task) => {
              const isDone = checkedIds.includes(task.id);
              const label =
                langMode === 'ur' ? task.ur : langMode === 'en' ? task.en : task.romanUr;
              const linkLabel =
                langMode === 'ur'
                  ? task.linkLabelUr
                  : langMode === 'en'
                  ? task.linkLabelEn
                  : task.linkLabelRoman;

              return (
                <div
                  key={task.id}
                  className={`flex items-center justify-between gap-2.5 p-3 rounded-xl border transition-all ${
                    isDone
                      ? 'bg-emerald-500/20 border-emerald-400/40'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className="flex items-start gap-2.5 text-left flex-1 min-w-0"
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-amber-300/70 shrink-0 mt-0.5" />
                    )}
                    <span
                      className={`text-xs sm:text-sm leading-snug ${
                        isDone ? 'line-through text-emerald-100/70' : 'text-white font-medium'
                      } ${langMode === 'ur' ? 'font-urdu text-right w-full' : ''}`}
                      dir={langMode === 'ur' ? 'rtl' : 'ltr'}
                    >
                      {label}
                    </span>
                  </button>

                  {task.linkTo && (
                    <Link
                      to={task.linkTo}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-400/20 hover:bg-amber-400 hover:text-black border border-amber-300/35 text-amber-200 text-[11px] font-bold shrink-0 transition-all"
                    >
                      <span>{linkLabel}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {/* Collapsible Sahih Hadith References */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowHadith((s) => !s)}
              className="inline-flex items-center gap-2 text-xs font-bold text-amber-200 hover:text-amber-100 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                {langMode === 'ur'
                  ? 'جمعہ کے فضائل (صحیح بخاری کے حوالے)'
                  : langMode === 'en'
                  ? 'Jumu\'ah Virtues (Sahih al-Bukhari References)'
                  : 'Jumu\'ah Ke Fazail (Sahih Bukhari Ke Hawale)'}
              </span>
              {showHadith ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {showHadith && (
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                {jumuahHadiths.map((h) => (
                  <div
                    key={h.id}
                    className="p-3.5 rounded-xl bg-black/30 border border-white/10 space-y-2"
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold text-amber-300">
                      <span>
                        {h.collection} #{h.hadithNumber}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                        {h.grade}
                      </span>
                    </div>
                    <p
                      className="font-arabic text-sm sm:text-base leading-loose text-white/95 text-right"
                      dir="rtl"
                    >
                      {h.arabicText}
                    </p>
                    <p
                      className={`text-xs text-emerald-100/85 leading-relaxed ${
                        langMode === 'ur' ? 'font-urdu text-right' : ''
                      }`}
                      dir={langMode === 'ur' ? 'rtl' : 'ltr'}
                    >
                      {langMode === 'ur'
                        ? h.urduText
                        : langMode === 'en'
                        ? h.englishText
                        : h.romanUrduText || h.englishText}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
