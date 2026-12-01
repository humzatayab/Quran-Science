import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Scale, ArrowRight, BookOpen, Youtube, CheckCircle2, Sparkles, Clock, Globe } from 'lucide-react';
import { IKHTILAF_TOPICS } from '../data/ikhtilafTopics';
import { useSettings } from '../hooks/useSettings';

export const Ikhtilaf: React.FC = () => {
  const { language } = useSettings();
  const [selectedLangView, setSelectedLangView] = useState<'roman' | 'en' | 'ur'>(
    language === 'ur' ? 'ur' : 'roman'
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8 pb-12">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-border-light dark:border-border-dark sepia:border-border-sepia bg-surface-light dark:bg-surface-dark sepia:bg-surface-sepia p-4 sm:p-10 shadow-sm">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-green/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <span className="self-start inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 dark:bg-emerald-500/15 text-brand-green dark:text-emerald-400 text-xs font-bold border border-brand-green/20">
              <Scale className="w-3.5 h-3.5" />
              <span>Ikhtilafi Masail &amp; Tahqeeq</span>
            </span>

            {/* Quick Script View Switcher */}
            <div className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-1 rounded-full border border-border-light dark:border-border-dark bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm p-1 shadow-xs">
              <span className="hidden xs:flex pl-2 pr-1 text-text-mutedLight dark:text-text-mutedDark items-center">
                <Globe className="w-3.5 h-3.5" />
              </span>
              <button
                type="button"
                onClick={() => setSelectedLangView('roman')}
                className={`flex-1 sm:flex-none h-8 px-2.5 sm:px-3.5 rounded-full text-[11px] sm:text-xs font-bold flex items-center justify-center whitespace-nowrap transition-all ${
                  selectedLangView === 'roman'
                    ? 'bg-brand-green text-white shadow-sm'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                Roman Urdu
              </button>
              <button
                type="button"
                onClick={() => setSelectedLangView('en')}
                className={`flex-1 sm:flex-none h-8 px-2.5 sm:px-3.5 rounded-full text-[11px] sm:text-xs font-bold flex items-center justify-center whitespace-nowrap transition-all ${
                  selectedLangView === 'en'
                    ? 'bg-brand-green text-white shadow-sm'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setSelectedLangView('ur')}
                className={`flex-1 sm:flex-none h-8 px-3 sm:px-4 rounded-full text-[11px] sm:text-xs font-bold flex items-center justify-center whitespace-nowrap transition-all ${
                  selectedLangView === 'ur'
                    ? 'bg-brand-green text-white shadow-sm'
                    : 'text-text-mutedLight dark:text-text-mutedDark hover:text-text-light dark:hover:text-text-dark hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <span className="font-urdu leading-none pb-0.5">اردو</span>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-4xl font-bold text-text-light dark:text-text-dark tracking-tight">
              {selectedLangView === 'ur' ? (
                <span className="font-urdu leading-relaxed" dir="rtl">
                  اختلافی مسائل اور قرآن و حدیث کی روشنی میں تحقیق
                </span>
              ) : selectedLangView === 'roman' ? (
                'Ikhtilafi Masail — Quran & Sahih Hadith ki Roshni Mein'
              ) : (
                'Fiqhi Ikhtilaf & Evidence-Based Tahqeeq'
              )}
            </h1>
            <p className="text-sm sm:text-base text-text-mutedLight dark:text-text-mutedDark max-w-3xl leading-relaxed">
              {selectedLangView === 'ur' ? (
                <span className="font-urdu block text-right leading-loose" dir="rtl">
                  امتِ مسلمہ میں جن فقہی مسائل پر اختلاف پایا جاتا ہے، ان کا غیر جانبدارانہ، باادب اور مرحلہ وار جائزہ — دونوں اطراف کے دلائل، علماء کے ویڈیو بیانات اور صحیح بخاری و مسلم کی روشنی میں حتمی خلاصہ۔
                </span>
              ) : selectedLangView === 'roman' ? (
                'Jis masail mein masalik ke darmiyan ikhtilaf hai, un ko step-by-step aasan zuban mein samjhein: masla kya hai, kaun karta hai aur kaun nahi, dono taraf ke dalail, YouTube video clips, aur aakhir mein Quran o Sahih Hadith se verified khulasa.'
              ) : (
                'An objective, respectful, step-by-step guide to juristic differences (Ikhtilaf) within the Ummah — presenting what each school practices, their evidences, verified scholar lectures, and conclusions grounded in the Quran and Sahih Hadith.'
              )}
            </p>
          </div>

          {/* 5-Step Flow Preview Pills */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-2 text-[11px] font-semibold text-text-mutedLight dark:text-text-mutedDark">
            <span className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/5">1. Ta'aruf &amp; Masalik</span>
            <span className="hidden sm:inline">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/5">2. Dono Taraf Ke Dalail</span>
            <span className="hidden sm:inline">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/5">3. Video Clips</span>
            <span className="hidden sm:inline">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/5">4. Quran &amp; Sahih Hadith</span>
            <span className="hidden sm:inline">→</span>
            <span className="px-2.5 py-1 rounded-lg bg-brand-green/10 text-brand-green dark:text-emerald-400">5. Summary &amp; Ulama Verdict</span>
          </div>
        </div>
      </div>

      {/* Topic Cards Grid (3 Cards Per Row on Desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {IKHTILAF_TOPICS.map((topic) => (
          <Link
            key={topic.slug}
            to={`/ikhtilaf/${topic.slug}`}
            className="group relative flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-border-light dark:border-border-dark sepia:border-border-sepia bg-surface-light dark:bg-surface-dark sepia:bg-surface-sepia p-5 sm:p-6 hover:border-brand-green/50 dark:hover:border-emerald-500/50 hover:shadow-xl transition-all duration-200"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/15 text-amber-800 dark:text-amber-300 text-xs font-bold">
                  <Scale className="w-3.5 h-3.5" />
                  <span>{topic.category}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-text-mutedLight dark:text-text-mutedDark font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  {topic.readTime}
                </span>
              </div>

              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-bold text-text-light dark:text-text-dark group-hover:text-brand-green dark:group-hover:text-emerald-400 transition-colors">
                  {selectedLangView === 'en' ? topic.titleEn : topic.titleRomanUr}
                </h2>
                <p className="font-urdu text-lg text-brand-green dark:text-emerald-400 font-bold" dir="rtl">
                  {topic.titleUr}
                </p>
              </div>

              <p
                className={`text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed ${
                  selectedLangView === 'ur' ? 'font-urdu text-right text-base leading-loose' : ''
                }`}
                dir={selectedLangView === 'ur' ? 'rtl' : 'ltr'}
              >
                {selectedLangView === 'ur'
                  ? topic.taglineUr
                  : selectedLangView === 'roman'
                  ? topic.taglineRomanUr
                  : topic.taglineEn}
              </p>

              {/* Quick Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="w-3 h-3" />
                  {topic.step4.evidences.length} Quran &amp; Sahih Hadith Proofs
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-700 dark:text-rose-300">
                  <Youtube className="w-3 h-3" />
                  {topic.step3.videos.length} Scholar Video Clips
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-700 dark:text-blue-300">
                  <BookOpen className="w-3 h-3" />
                  5 Easy Steps
                </span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-border-light dark:border-border-dark flex items-center justify-between text-sm font-bold text-brand-green dark:text-emerald-400">
              <span>{selectedLangView === 'en' ? 'Read Step-by-Step Study' : 'Step-by-Step Tahqeeq Parhein'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>

      {/* Coming Soon Footer Strip */}
      <div className="rounded-2xl border border-dashed border-border-light dark:border-border-dark bg-surfaceElevated-light/40 dark:bg-surfaceElevated-dark/40 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-green/10 text-brand-green dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-text-light dark:text-text-dark">
              Mazeed Ikhtilafi Masail Jald Add Honge
            </h3>
            <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
              Agar aap kisi aur maslay par 5-step tahqeeq chahte hain to humein batayein — woh bhi isi tarah Quran o Sahih Hadith se shamil kiya jayega.
            </p>
          </div>
        </div>
        <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 shrink-0">
          {IKHTILAF_TOPICS.length} Active Studies
        </span>
      </div>
    </div>
  );
};

export default Ikhtilaf;
