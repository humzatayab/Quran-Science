import React from 'react';
import { ShieldCheck, Scale, BookOpen, CheckCircle } from 'lucide-react';

export const Methodology: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-200">
      <div className="pb-4 border-b border-border-light dark:border-border-dark space-y-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Academic &amp; Exegetical Principles</span>
        </div>
        <h1 className="text-3xl font-extrabold text-text-light dark:text-text-dark">
          Research Methodology &amp; Interpretation Standards
        </h1>
        <p className="text-sm text-text-mutedLight dark:text-text-mutedDark">
          How topics, scientific citations, translations, and correlation strengths are evaluated and categorized.
        </p>
      </div>

      {/* Purpose */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-text-light dark:text-text-dark flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-brand-green dark:text-emerald-400" />
          <span>Core Objective</span>
        </h2>
        <p className="text-sm text-text-light dark:text-text-dark leading-relaxed">
          The purpose of this educational project is to demonstrate the profound harmony between demonstrable natural phenomena and the descriptions found in the Quran and authentic Prophetic traditions (Sunnah).
        </p>
        <p className="text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
          The app strictly rejects pseudoscience, apologetic overreaching, and forced interpretations. The Quran is fundamentally a book of divine signs (<em>ayat</em>) and spiritual guidance, not a technical science manual. Therefore, we use clear phrases such as <strong>"Ayat related to this topic"</strong> rather than making dogmatic claims that a 7th-century verse was meant to provide mathematical equations.
        </p>
      </section>

      {/* Interpretation Labels */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-text-light dark:text-text-dark flex items-center gap-2">
          <Scale className="w-5 h-5 text-brand-gold" />
          <span>Understanding Interpretation Strength Labels</span>
        </h2>
        <p className="text-sm text-text-mutedLight dark:text-text-mutedDark">
          Every topic is transparently tagged with one of three correlation tiers:
        </p>

        <div className="space-y-3">
          <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/50 dark:bg-emerald-950/20 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-300">
                1. Explicit Correlation (صریح / قطعی الدلالة)
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-emerald-950/80 dark:text-emerald-200/80">
              The Arabic wording and grammar directly describe the specific physical phenomenon without requiring linguistic stretching (e.g., the expansion of the heavens in 51:47, the water origin of living organisms in 21:30, or the distinct morphological stages of embryology in 23:14).
            </p>
          </div>

          <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/50 dark:bg-amber-950/20 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-600" />
              <h3 className="text-sm font-bold text-amber-900 dark:text-amber-300">
                2. Indicative Correlation (اشارہ / ظنی الدلالة)
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-amber-950/80 dark:text-amber-200/80">
              The verse describes an observable phenomenon using rich, poetic Arabic terminology that strongly harmonizes with modern scientific models, but also admits general metaphorical or classical interpretations (e.g., the deep roots and pegs of mountains in 78:6-7, or iron being sent down in 57:25).
            </p>
          </div>

          <div className="p-4 rounded-xl border border-blue-200 dark:border-blue-800/60 bg-blue-50/50 dark:bg-blue-950/20 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <h3 className="text-sm font-bold text-blue-900 dark:text-blue-300">
                3. Debated / Interpretive (مختلف فیہ)
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-blue-950/80 dark:text-blue-200/80">
              Topics where classical exegetes and modern Muslim scholars hold varying viewpoints, or where scientific theories are working hypotheses rather than settled empirical laws. In all such cases, a detailed <strong>Scholarly Note</strong> is prominently featured.
            </p>
          </div>
        </div>
      </section>

      {/* Dataset Sources */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-text-light dark:text-text-dark flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-brand-green dark:text-emerald-400" />
          <span>Source Verification Standards</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-2">
            <h3 className="font-bold text-sm text-text-light dark:text-text-dark">Quranic Text &amp; Translations</h3>
            <ul className="space-y-1 text-text-mutedLight dark:text-text-mutedDark">
              <li>• <strong>Arabic:</strong> Verified Tanzil.net Uthmani script corpus.</li>
              <li>• <strong>English:</strong> Sahih International.</li>
              <li>• <strong>Urdu:</strong> Fateh Muhammad Jalandhry &amp; Abul A'la Maududi.</li>
              <li>• Verified via automated referential check script.</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark space-y-2">
            <h3 className="font-bold text-sm text-text-light dark:text-text-dark">Hadith &amp; Scientific Data</h3>
            <ul className="space-y-1 text-text-mutedLight dark:text-text-mutedDark">
              <li>• <strong>Hadith:</strong> Authentic collections (Sahih al-Bukhari, Sahih Muslim) with explicit verification and grading.</li>
              <li>• <strong>Science:</strong> Peer-reviewed publications, university textbooks, NASA, and recognized research bodies.</li>
              <li>• Includes name of researcher/institution, discovery year, and academic citation.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Evidence Types & Multidisciplinary Epistemology */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-text-light dark:text-text-dark flex items-center gap-2">
          <Scale className="w-5 h-5 text-brand-green dark:text-emerald-400" />
          <span>Evidence Categories &amp; Multidisciplinary Scope</span>
        </h2>
        <p className="text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
          As Aafaq expands beyond natural science to encompass the full spectrum of Quranic and Prophetic knowledge, topics are tagged with an <strong>evidenceType</strong> reflecting their domain:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark space-y-1">
            <span className="font-bold text-brand-green dark:text-emerald-400">1. Scientific Evidence</span>
            <p className="text-text-mutedLight dark:text-text-mutedDark">
              Empirical physics, cosmology, biology, geology, and medicine verified through observational or experimental consensus.
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark space-y-1">
            <span className="font-bold text-amber-600 dark:text-amber-400">2. Historical &amp; Archaeological Evidence</span>
            <p className="text-text-mutedLight dark:text-text-mutedDark">
              Historical and archaeological topics (e.g. the Great Dam of Ma'rib, the Byzantine-Sasanian conflict) are evaluated using epigraphic inscriptions, excavations, and historiographical sources rather than laboratory science.
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark space-y-1">
            <span className="font-bold text-purple-600 dark:text-purple-400">3. Mathematical Evidence</span>
            <p className="text-text-mutedLight dark:text-text-mutedDark">
              Rigorous calendar calculations (synodic lunar months), astronomical reckoning, and structural fractional distributions.
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark space-y-1">
            <span className="font-bold text-rose-600 dark:text-rose-400">4. Public Health &amp; Lifestyle</span>
            <p className="text-text-mutedLight dark:text-text-mutedDark">
              Preventative health protocols (quarantine principles, oral hygiene) rooted in authentic Hadith. Accompanied by mandatory educational medical disclaimers.
            </p>
          </div>
        </div>
      </section>

      {/* Hadith-Only Topics & Academic Transparency */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-text-light dark:text-text-dark flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-brand-gold" />
          <span>Hadith-Only Topics &amp; Scientific Boundaries</span>
        </h2>
        <p className="text-sm text-text-mutedLight dark:text-text-mutedDark leading-relaxed">
          Where a knowledge topic is grounded exclusively in the authentic Sunnah (such as quarantine instructions or miswak usage), the platform transparently classifies it as a Hadith-focused topic without artificially attaching unrelated Quranic verses. We state plainly what the text commands as practical guidance without making anachronistic claims of modern germ theory or molecular biology.
        </p>
      </section>
    </div>
  );
};
