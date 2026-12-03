import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  Camera,
  User,
  Calendar,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  useUserProfile,
  calculateAge,
  getAgeGroup,
  getKnowledgeLevel,
  AGE_GROUP_LABELS,
  KNOWLEDGE_LEVEL_LABELS,
  compressAvatarImage,
  DailyPrayersLevel,
  QuranTranslationLevel,
  DuasKnownLevel,
  PrimaryFocusGoal,
} from '../hooks/useUserProfile';
import { buildPersonalizedPath } from '../lib/personalizedPath';

export const ProfileWizardModal: React.FC = () => {
  const navigate = useNavigate();
  const { profile, wizardOpen, closeWizard, updateProfile } = useUserProfile();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState(profile.name);
  const [avatarDataUrl, setAvatarDataUrl] = useState(profile.avatarDataUrl);
  const [dateOfBirth, setDateOfBirth] = useState(profile.dateOfBirth);
  const [dailyPrayers, setDailyPrayers] = useState<DailyPrayersLevel>(profile.dailyPrayers);
  const [quranWithTranslation, setQuranWithTranslation] = useState<QuranTranslationLevel>(
    profile.quranWithTranslation
  );
  const [duasKnown, setDuasKnown] = useState<DuasKnownLevel>(profile.duasKnown);
  const [primaryGoal, setPrimaryGoal] = useState<PrimaryFocusGoal>(profile.primaryGoal);
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    if (wizardOpen) {
      setStep(1);
      setName(profile.name);
      setAvatarDataUrl(profile.avatarDataUrl);
      setDateOfBirth(profile.dateOfBirth);
      setDailyPrayers(profile.dailyPrayers);
      setQuranWithTranslation(profile.quranWithTranslation);
      setDuasKnown(profile.duasKnown);
      setPrimaryGoal(profile.primaryGoal);
      setUploadError('');
    }
  }, [wizardOpen, profile]);

  const draftProfile = useMemo(
    () => ({
      ...profile,
      name: name.trim(),
      avatarDataUrl,
      dateOfBirth,
      dailyPrayers,
      quranWithTranslation,
      duasKnown,
      primaryGoal,
    }),
    [profile, name, avatarDataUrl, dateOfBirth, dailyPrayers, quranWithTranslation, duasKnown, primaryGoal]
  );

  const age = calculateAge(dateOfBirth);
  const ageGroup = getAgeGroup(age);
  const knowledgeLevel = getKnowledgeLevel(draftProfile);
  const previewPath = useMemo(() => buildPersonalizedPath(draftProfile), [draftProfile]);

  if (!wizardOpen) return null;

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    try {
      const compressed = await compressAvatarImage(file);
      setAvatarDataUrl(compressed);
    } catch {
      setUploadError('Could not process image. Please try a JPG or PNG photo.');
    }
  };

  const handleFinish = () => {
    updateProfile({
      name: name.trim() || 'Aafaq Learner',
      avatarDataUrl,
      dateOfBirth,
      dailyPrayers,
      quranWithTranslation,
      duasKnown,
      primaryGoal,
      completedWizard: true,
      bannerDismissed: true,
    });
    closeWizard();
    navigate('/profile');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-2xl p-5 sm:p-7 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-green/10 text-brand-green dark:text-emerald-400 text-[11px] font-bold border border-brand-green/20 mb-1.5">
              <Sparkles className="w-3 h-3" />
              <span>Step {step} of 3 • Personalized Deen Setup</span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-text-light dark:text-text-dark">
              {step === 1
                ? 'Apni Profile Banayein (Local Only)'
                : step === 2
                ? 'Apni Deeni Halat Batayein'
                : 'Aapka Custom Learning Path Tayyar Hai!'}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeWizard}
            className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 text-text-mutedLight dark:text-text-mutedDark"
            aria-label="Close wizard"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-colors ${
                step >= s ? 'bg-brand-green dark:bg-emerald-400' : 'bg-black/10 dark:bg-white/10'
              }`}
            />
          ))}
        </div>

        {/* STEP 1: Name, Avatar, Date of Birth */}
        {step === 1 && (
          <div className="space-y-4">
            {/* Avatar Picker */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-surfaceElevated-light dark:bg-surfaceElevated-dark border border-border-light dark:border-border-dark">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-brand-green/15 border-2 border-brand-green/30 flex items-center justify-center shrink-0">
                {avatarDataUrl ? (
                  <img src={avatarDataUrl} alt="Avatar preview" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-8 h-8 text-brand-green dark:text-emerald-400" />
                )}
              </div>

              <div className="space-y-2 flex-1">
                <p className="text-xs font-bold text-text-light dark:text-text-dark">
                  Profile Picture (Optional)
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-green text-white text-xs font-bold cursor-pointer hover:bg-brand-greenHover transition-colors">
                    <Camera className="w-3.5 h-3.5" />
                    <span>{avatarDataUrl ? 'Change Photo' : 'Upload Photo'}</span>
                    <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
                  </label>
                  {avatarDataUrl && (
                    <button
                      type="button"
                      onClick={() => setAvatarDataUrl('')}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-rose-500/30 text-rose-500 text-xs font-semibold hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>
                {uploadError && <p className="text-[11px] text-rose-500">{uploadError}</p>}
              </div>
            </div>

            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-text-light dark:text-text-dark block">
                Your Name • Aap Ka Naam
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Hamza, Ayesha, Bilal..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-sm text-text-light dark:text-text-dark focus:outline-none focus:border-brand-green"
              />
            </div>

            {/* Date of Birth */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-text-light dark:text-text-dark flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-brand-green" />
                <span>Date of Birth • Tareekh-e-Paidaish (Age Group ke liye)</span>
              </label>
              <input
                type="date"
                value={dateOfBirth}
                max={new Date().toISOString().split('T')[0]}
                onChange={(e) => setDateOfBirth(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light dark:bg-surfaceElevated-dark text-sm text-text-light dark:text-text-dark focus:outline-none focus:border-brand-green"
              />
              {age !== null && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-semibold text-emerald-700 dark:text-emerald-300 mt-1">
                  <span>Age: {age} yrs</span>
                  <span>•</span>
                  <span>Group: {AGE_GROUP_LABELS[ageGroup].romanUr}</span>
                </div>
              )}
            </div>

            <div className="p-3 rounded-xl bg-brand-green/5 border border-brand-green/20 flex items-center gap-2 text-[11px] text-text-mutedLight dark:text-text-mutedDark">
              <ShieldCheck className="w-4 h-4 text-brand-green shrink-0" />
              <span>
                Koi login ya server nahi — aapka naam, photo aur answers sirf aapke apne browser (localStorage) mein save hote hain.
              </span>
            </div>
          </div>
        )}

        {/* STEP 2: Knowledge & Practice Questions */}
        {step === 2 && (
          <div className="space-y-4">
            {/* Q1: Namaz */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-text-light dark:text-text-dark">
                1. Aap rozana kitni Namaz parhte hain?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: '5' as const, label: '5 Waqt Baqaida' },
                  { id: 'some' as const, label: 'Kabhi Kabhi / Koshish' },
                  { id: 'starting' as const, label: 'Abhi Shuru Karni Hai' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDailyPrayers(opt.id)}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-semibold text-left transition-all ${
                      dailyPrayers === opt.id
                        ? 'bg-brand-green text-white border-brand-green'
                        : 'bg-surfaceElevated-light dark:bg-surfaceElevated-dark border-border-light dark:border-border-dark text-text-light dark:text-text-dark'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Q2: Quran Translation */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-text-light dark:text-text-dark">
                2. Kya aap ne Quran tarjume ke sath parha hai?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  { id: 'regular' as const, label: 'Haan, baqaida tarjume se' },
                  { id: 'some' as const, label: 'Kuch Surahs tarjume se' },
                  { id: 'arabic-only' as const, label: 'Sirf Arabic nazra parhi hai' },
                  { id: 'not-yet' as const, label: 'Abhi shuru karna hai' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setQuranWithTranslation(opt.id)}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-semibold text-left transition-all ${
                      quranWithTranslation === opt.id
                        ? 'bg-brand-green text-white border-brand-green'
                        : 'bg-surfaceElevated-light dark:bg-surfaceElevated-dark border-border-light dark:border-border-dark text-text-light dark:text-text-dark'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Q3: Duas */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-text-light dark:text-text-dark">
                3. Masnoon Duas kitni yaad hain?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: 'many' as const, label: 'Kaafi saari yaad hain' },
                  { id: 'few' as const, label: 'Thori bohat yaad hain' },
                  { id: 'basic' as const, label: 'Sirf 2–3 buniyadi duas' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDuasKnown(opt.id)}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-semibold text-left transition-all ${
                      duasKnown === opt.id
                        ? 'bg-brand-green text-white border-brand-green'
                        : 'bg-surfaceElevated-light dark:bg-surfaceElevated-dark border-border-light dark:border-border-dark text-text-light dark:text-text-dark'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Q4: Primary Goal */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-text-light dark:text-text-dark">
                4. Sab se pehle aap kis cheez par focus karna chahte hain?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  { id: 'foundation' as const, label: 'Namaz & Buniyadi Deen' },
                  { id: 'real-life' as const, label: 'Real Life, Ghussa & Akhlaq' },
                  { id: 'marriage-family' as const, label: 'Shadi, Family & Tarbiyat' },
                  { id: 'quran-science' as const, label: 'Quran & Modern Science' },
                  { id: 'ikhtilaf-fiqh' as const, label: 'Ikhtilafi Masail (5-Step Fiqh)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPrimaryGoal(opt.id)}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-semibold text-left transition-all ${
                      primaryGoal === opt.id
                        ? 'bg-brand-green text-white border-brand-green'
                        : 'bg-surfaceElevated-light dark:bg-surfaceElevated-dark border-border-light dark:border-border-dark text-text-light dark:text-text-dark'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Generated Personalized Path Preview */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-brand-green/10 border border-brand-green/30 space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-brand-green/20 border border-brand-green/40 flex items-center justify-center shrink-0">
                  {avatarDataUrl ? (
                    <img src={avatarDataUrl} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-6 h-6 text-brand-green dark:text-emerald-400" />
                  )}
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-text-light dark:text-text-dark">
                    {name.trim() || 'Aafaq Learner'}
                  </h3>
                  <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-green text-white">
                      {AGE_GROUP_LABELS[ageGroup].romanUr}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-gold/20 text-brand-gold border border-brand-gold/30">
                      {KNOWLEDGE_LEVEL_LABELS[knowledgeLevel].en}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-text-mutedLight dark:text-text-mutedDark pt-1">
                {previewPath.description.en}
              </p>
            </div>

            <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
              {(previewPath.steps || []).slice(0, 6).map((s, idx) => (
                <div
                  key={s.id}
                  className="p-3 rounded-xl border border-border-light dark:border-border-dark bg-surfaceElevated-light/70 dark:bg-surfaceElevated-dark/70 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-text-light dark:text-text-dark">
                      Step {idx + 1}: {s.title.en}
                    </p>
                    <p className="text-[11px] text-text-mutedLight dark:text-text-mutedDark">
                      {s.guidance.romanUr || s.guidance.en}
                    </p>
                  </div>
                </div>
              ))}
              {(previewPath.steps?.length || 0) > 6 && (
                <p className="text-[11px] text-center text-brand-green dark:text-emerald-400 font-semibold">
                  + {(previewPath.steps?.length || 0) - 6} more personalized steps inside your Profile Roadmap!
                </p>
              )}
            </div>
          </div>
        )}

        {/* Footer Buttons */}
        <div className="pt-3 border-t border-border-light dark:border-border-dark flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border-light dark:border-border-dark text-xs font-bold text-text-light dark:text-text-dark hover:border-brand-green"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={closeWizard}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-text-mutedLight dark:text-text-mutedDark hover:text-text-light"
            >
              Later
            </button>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-green text-white text-xs font-bold hover:bg-brand-greenHover transition-all"
            >
              <span>Next Step</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-green text-white text-xs font-bold hover:bg-brand-greenHover transition-all shadow-md"
            >
              <span>Save &amp; Open My Path</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
