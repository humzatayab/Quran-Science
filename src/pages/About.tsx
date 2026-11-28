import React from 'react';
import { BookOpen, ShieldCheck, Sparkles, Compass, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../config';

export const About: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-200">
      <div className="pb-4 border-b border-border-light dark:border-border-dark space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center border border-brand-gold/40 shadow-sm overflow-hidden">
            <img src="/logo-app.png" alt="Aafaq Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-text-light dark:text-text-dark">
              About {APP_CONFIG.name} ({APP_CONFIG.nameArabic})
            </h1>
            <p className="text-xs sm:text-sm text-brand-green dark:text-emerald-400 font-medium">
              {APP_CONFIG.tagline.en} • {APP_CONFIG.tagline.ur}
            </p>
          </div>
        </div>
      </div>

      {/* Quran 41:53 Inspiration Banner */}
      <section className="p-5 sm:p-7 rounded-3xl border border-brand-green/20 bg-gradient-to-br from-brand-green/5 via-surface-light to-surface-light dark:from-brand-green/10 dark:via-surface-dark dark:to-surface-dark space-y-4 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-brand-gold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Foundational Scripture &amp; Inspiration</span>
          <span className="font-mono text-[11px] text-text-mutedLight dark:text-text-mutedDark">
            [Surah {APP_CONFIG.inspirationAyah.surah}:{APP_CONFIG.inspirationAyah.ayah} — {APP_CONFIG.inspirationAyah.surahNameEn}]
          </span>
        </div>

        {/* Quranic Arabic Verse */}
        <div className="p-4 sm:p-5 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark text-center shadow-xs">
          <p className="font-arabic text-lg sm:text-2xl text-text-light dark:text-text-dark leading-loose" dir="rtl">
            سَنُرِيهِمْ ءَايَٰتِنَا فِى ٱلْءَافَاقِ وَفِىٓ أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ ٱلْحَقُّ ۗ أَوَلَمْ يَكْفِ بِرَبِّكَ أَنَّهُۥ عَلَىٰ كُلِّ شَىْءٍۢ شَهِيدٌ ﴿٥٣﴾
          </p>
        </div>

        {/* English Translation */}
        <div className="space-y-1 text-xs sm:text-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark">
            English (Sahih International)
          </span>
          <p className="text-text-light dark:text-text-dark italic leading-relaxed">
            "We will show them Our signs in the horizons and within themselves until it becomes clear to them that it is the truth. But is it not sufficient concerning your Lord that He is, over all things, a Witness?"
          </p>
        </div>

        {/* Urdu Translation */}
        <div className="space-y-1 text-xs sm:text-sm pt-1" dir="rtl">
          <span className="text-[10px] font-bold uppercase tracking-wider text-text-mutedLight dark:text-text-mutedDark">
            اردو ترجمہ (فتح محمد جالندھری)
          </span>
          <p className="font-urdu text-brand-green dark:text-emerald-400 font-medium">
            "ہم عنقریب ان کو اطراف (عالم) میں بھی اور خود ان کی ذات میں بھی اپنی نشانیاں دکھائیں گے یہاں تک کہ ان پر ظاہر ہوجائے گا کہ (قرآن) حق ہے۔ کیا تم کو یہ کافی نہیں کہ تمہارا پروردگار ہر چیز سے خبردار ہے"
          </p>
        </div>
      </section>

      <div className="prose dark:prose-invert max-w-none text-sm space-y-4 text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
        <p>
          <strong>{APP_CONFIG.name} ({APP_CONFIG.nameArabic})</strong> takes its name directly from the Quranic term <em>Al-Aafaq</em> (ٱلْءَافَاق) — meaning the horizons of the physical cosmos, celestial phenomena, and the boundless natural world.
        </p>

        <p>
          Engineered with an uncompromising offline-first philosophy, every ayah cited is dynamically resolved from verified digital archives (Tanzil.net), accompanied by authentic Hadith collections (with strict grading), and paired with documented scientific literature citations from bodies like NASA and peer-reviewed journals.
        </p>

        <div className="flex flex-col items-center justify-center py-6 my-4 p-6 rounded-3xl bg-surfaceElevated-light/50 dark:bg-surfaceElevated-dark/50 border border-border-light dark:border-border-dark text-center not-prose">
          <img src="/logo-vertical-dark.png" alt="Aafaq Brand Lockup" className="h-28 hidden dark:block object-contain" />
          <img src="/logo-vertical-light.png" alt="Aafaq Brand Lockup" className="h-28 block dark:hidden object-contain" />
          <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark mt-3 font-mono font-semibold tracking-wider uppercase">
            Official Brand Mark &amp; Identity
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark space-y-3 not-prose my-6 shadow-sm">
          <h3 className="font-bold text-base text-text-light dark:text-text-dark">App Pillars</h3>
          <ul className="space-y-2.5 text-xs">
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
              <span><strong>100% Offline PWA</strong> — Operates seamlessly in airplanes, off-grid locations, and without cellular network.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Compass className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <span><strong>Guided Learning Paths</strong> — Structured curricula across Cosmos, Human Physiology, Earth Sciences, and Nature.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <BookOpen className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
              <span><strong>Academic Exegesis</strong> — Clear transparency separating established empirical laws, accepted theories, and active research.</span>
            </li>
          </ul>
        </div>

        {/* Official Instagram Community Card */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-[#E1306C]/10 via-surface-light to-[#F77737]/10 dark:from-[#E1306C]/20 dark:via-surface-dark dark:to-[#F77737]/20 border border-[#E1306C]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 not-prose my-6 shadow-sm">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#E1306C] font-bold text-sm">
              <Instagram className="w-5 h-5" />
              <span>Connect on Instagram</span>
            </div>
            <p className="text-xs text-text-mutedLight dark:text-text-mutedDark">
              Follow our official account for daily visual reflections, tafsir excerpts, and discoveries.
            </p>
          </div>

          <a
            href={APP_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#E1306C] to-[#C13584] text-white text-xs sm:text-sm font-bold shadow-md hover:opacity-95 transition-all shrink-0 active:scale-95"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow @aafaq.app</span>
          </a>
        </div>

        <p>
          For full documentation on topic selection and scientific classification tiers, please explore our{' '}
          <Link to="/methodology" className="text-brand-green dark:text-emerald-400 font-semibold underline">
            Methodology &amp; Standards
          </Link>{' '}
          page.
        </p>
      </div>
    </div>
  );
};
