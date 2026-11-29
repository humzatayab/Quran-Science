export type ThemeMode = 'light' | 'dark' | 'sepia' | 'system';

export interface ThemeColors {
  mode: 'light' | 'dark' | 'sepia';
  bg: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  text: string;
  textMuted: string;
  brandGreen: string;
  brandGreenMuted: string;
  brandGold: string;
  brandGoldMuted: string;
  tabBarBg: string;
  tabBarBorder: string;
  cardShadow: string;
}

export const LIGHT_THEME: ThemeColors = {
  mode: 'light',
  bg: '#FAFAF8',
  surface: '#FFFFFF',
  surfaceElevated: '#F4F4F0',
  border: '#E6E5DF',
  text: '#1A1A1A',
  textMuted: '#65676B',
  brandGreen: '#1F5C4D',
  brandGreenMuted: 'rgba(31, 92, 77, 0.12)',
  brandGold: '#B8964B',
  brandGoldMuted: 'rgba(184, 150, 75, 0.15)',
  tabBarBg: '#FFFFFF',
  tabBarBorder: '#E6E5DF',
  cardShadow: 'rgba(0, 0, 0, 0.04)',
};

export const DARK_THEME: ThemeColors = {
  mode: 'dark',
  bg: '#121614',
  surface: '#1A211D',
  surfaceElevated: '#222B26',
  border: '#2A3630',
  text: '#EAEAEA',
  textMuted: '#9BA39E',
  brandGreen: '#2B7A66',
  brandGreenMuted: 'rgba(43, 122, 102, 0.15)',
  brandGold: '#C9A95C',
  brandGoldMuted: 'rgba(201, 169, 92, 0.15)',
  tabBarBg: '#151D18',
  tabBarBorder: '#26342B',
  cardShadow: 'rgba(0, 0, 0, 0.3)',
};

export const SEPIA_THEME: ThemeColors = {
  mode: 'sepia',
  bg: '#F6F1E7',
  surface: '#EDE5D4',
  surfaceElevated: '#E4DAC5',
  border: '#DDD1BD',
  text: '#3D3328',
  textMuted: '#706050',
  brandGreen: '#215A4B',
  brandGreenMuted: 'rgba(33, 90, 75, 0.12)',
  brandGold: '#A9833B',
  brandGoldMuted: 'rgba(169, 131, 59, 0.15)',
  tabBarBg: '#EDE5D4',
  tabBarBorder: '#DDD1BD',
  cardShadow: 'rgba(61, 51, 40, 0.08)',
};

export interface BadgeColorDef {
  text: string;
  bg: string;
  border: string;
}

export const BADGE_COLORS: Record<string, BadgeColorDef> = {
  science: {
    text: '#B8964B',
    bg: 'rgba(184, 150, 75, 0.15)',
    border: 'rgba(184, 150, 75, 0.35)',
  },
  prophet: {
    text: '#6366F1',
    bg: 'rgba(99, 102, 241, 0.15)',
    border: 'rgba(99, 102, 241, 0.35)',
  },
  event: {
    text: '#F97316',
    bg: 'rgba(249, 115, 22, 0.15)',
    border: 'rgba(249, 115, 22, 0.35)',
  },
  dua: {
    text: '#10B981',
    bg: 'rgba(16, 185, 129, 0.15)',
    border: 'rgba(16, 185, 129, 0.35)',
  },
  sajdah: {
    text: '#8B5CF6',
    bg: 'rgba(139, 92, 246, 0.15)',
    border: 'rgba(139, 92, 246, 0.35)',
  },
  law: {
    text: '#14B8A6',
    bg: 'rgba(20, 184, 166, 0.15)',
    border: 'rgba(20, 184, 166, 0.35)',
  },
  virtue: {
    text: '#F43F5E',
    bg: 'rgba(244, 63, 94, 0.15)',
    border: 'rgba(244, 63, 94, 0.35)',
  },
  story: {
    text: '#3B82F6',
    bg: 'rgba(59, 130, 246, 0.15)',
    border: 'rgba(59, 130, 246, 0.35)',
  },
  parable: {
    text: '#06B6D4',
    bg: 'rgba(6, 182, 212, 0.15)',
    border: 'rgba(6, 182, 212, 0.35)',
  },
  akhirat: {
    text: '#EF4444',
    bg: 'rgba(239, 68, 68, 0.15)',
    border: 'rgba(239, 68, 68, 0.35)',
  },
  'nature-sign': {
    text: '#059669',
    bg: 'rgba(5, 150, 105, 0.15)',
    border: 'rgba(5, 150, 105, 0.35)',
  },
  'makki-madani': {
    text: '#64748B',
    bg: 'rgba(100, 116, 139, 0.15)',
    border: 'rgba(100, 116, 139, 0.35)',
  },
};
