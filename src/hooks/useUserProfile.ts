import { create } from 'zustand';

const STORAGE_KEY = 'aafaq_user_profile_v1';

export type DailyPrayersLevel = '5' | 'some' | 'starting';
export type QuranTranslationLevel = 'regular' | 'some' | 'arabic-only' | 'not-yet';
export type DuasKnownLevel = 'many' | 'few' | 'basic';
export type PrimaryFocusGoal =
  | 'foundation'
  | 'real-life'
  | 'marriage-family'
  | 'quran-science'
  | 'ikhtilaf-fiqh';

export type AgeGroupId = 'kids' | 'youth' | 'adult' | 'senior';
export type KnowledgeLevelId = 'foundation' | 'growing' | 'deep-study';

export interface UserProfileData {
  name: string;
  avatarDataUrl: string;
  dateOfBirth: string; // YYYY-MM-DD
  dailyPrayers: DailyPrayersLevel;
  quranWithTranslation: QuranTranslationLevel;
  duasKnown: DuasKnownLevel;
  primaryGoal: PrimaryFocusGoal;
  completedWizard: boolean;
  bannerDismissed: boolean;
  updatedAt: number;
}

const DEFAULT_PROFILE: UserProfileData = {
  name: '',
  avatarDataUrl: '',
  dateOfBirth: '',
  dailyPrayers: 'some',
  quranWithTranslation: 'some',
  duasKnown: 'few',
  primaryGoal: 'foundation',
  completedWizard: false,
  bannerDismissed: false,
  updatedAt: 0,
};

function loadInitialProfile(): UserProfileData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
    }
  } catch (e) {
    console.warn('Failed to parse user profile from localStorage', e);
  }
  return DEFAULT_PROFILE;
}

function saveProfile(profile: UserProfileData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.warn('Failed to save user profile to localStorage', e);
  }
}

export function calculateAge(dob: string): number | null {
  if (!dob) return null;
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age >= 0 && age <= 120 ? age : null;
}

export function getAgeGroup(age: number | null): AgeGroupId {
  if (age === null) return 'adult';
  if (age < 13) return 'kids';
  if (age <= 22) return 'youth';
  if (age <= 45) return 'adult';
  return 'senior';
}

export const AGE_GROUP_LABELS: Record<
  AgeGroupId,
  { en: string; ur: string; romanUr: string; range: string }
> = {
  kids: {
    en: 'Young Explorers',
    ur: 'بچے اور نونہال',
    romanUr: 'Bachay (Under 13)',
    range: 'Under 13 yrs',
  },
  youth: {
    en: 'Youth & Students',
    ur: 'نوجوان اور طلبہ',
    romanUr: 'Naujawan / Students (13–22)',
    range: '13–22 yrs',
  },
  adult: {
    en: 'Adults & Family',
    ur: 'بالغ اور عملی زندگی',
    romanUr: 'Adults / Practical Life (23–45)',
    range: '23–45 yrs',
  },
  senior: {
    en: 'Elders & Reflection',
    ur: 'بزرگ اور تدبرِ قرآن',
    romanUr: 'Elders / Deep Reflection (46+)',
    range: '46+ yrs',
  },
};

export function getKnowledgeLevel(p: UserProfileData): KnowledgeLevelId {
  let score = 0;
  if (p.dailyPrayers === '5') score += 2;
  else if (p.dailyPrayers === 'some') score += 1;

  if (p.quranWithTranslation === 'regular') score += 2;
  else if (p.quranWithTranslation === 'some' || p.quranWithTranslation === 'arabic-only') score += 1;

  if (p.duasKnown === 'many') score += 2;
  else if (p.duasKnown === 'few') score += 1;

  if (score >= 5) return 'deep-study';
  if (score >= 3) return 'growing';
  return 'foundation';
}

export const KNOWLEDGE_LEVEL_LABELS: Record<
  KnowledgeLevelId,
  { en: string; ur: string; romanUr: string }
> = {
  foundation: {
    en: 'Foundation Builder',
    ur: 'بنیادی مرحلہ',
    romanUr: 'Buniyadi Seerat & Namaz Level',
  },
  growing: {
    en: 'Growing Seeker',
    ur: 'ترقی پذیر طالبِ علم',
    romanUr: 'Amli Zindagi & Fehm Level',
  },
  'deep-study': {
    en: 'Deep Researcher',
    ur: 'گہرا تحقیقی مطالعہ',
    romanUr: 'Tahqeeq, Ikhtilaf & Science Level',
  },
};

export async function compressAvatarImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable'));
          return;
        }
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

interface UserProfileStore {
  profile: UserProfileData;
  wizardOpen: boolean;
  openWizard: () => void;
  closeWizard: () => void;
  updateProfile: (patch: Partial<UserProfileData>) => void;
  dismissBanner: () => void;
  resetProfile: () => void;
}

export const useUserProfile = create<UserProfileStore>((set, get) => ({
  profile: loadInitialProfile(),
  wizardOpen: false,

  openWizard: () => set({ wizardOpen: true }),
  closeWizard: () => set({ wizardOpen: false }),

  updateProfile: (patch) => {
    const next: UserProfileData = {
      ...get().profile,
      ...patch,
      updatedAt: Date.now(),
    };
    saveProfile(next);
    set({ profile: next });
  },

  dismissBanner: () => {
    const next: UserProfileData = {
      ...get().profile,
      bannerDismissed: true,
      updatedAt: Date.now(),
    };
    saveProfile(next);
    set({ profile: next });
  },

  resetProfile: () => {
    saveProfile(DEFAULT_PROFILE);
    set({ profile: DEFAULT_PROFILE });
  },
}));

export function exportUserProfileBackup(): UserProfileData {
  return useUserProfile.getState().profile;
}

export function importUserProfileBackup(data: unknown): void {
  if (!data || typeof data !== 'object') return;
  const p = data as Partial<UserProfileData>;
  if (typeof p.completedWizard === 'boolean' || typeof p.name === 'string') {
    useUserProfile.getState().updateProfile(p);
  }
}
