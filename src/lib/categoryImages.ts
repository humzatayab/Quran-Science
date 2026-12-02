export const CATEGORY_IMAGE_MAP: Record<string, string> = {
  physics: '/images/categories/cosmos.png',
  astronomy: '/images/categories/cosmos.png',
  'earth-science': '/images/categories/earth-oceans.png',
  oceanography: '/images/categories/earth-oceans.png',
  biology: '/images/categories/human-body.png',
  medicine: '/images/categories/human-body.png',
  environment: '/images/categories/nature-creation.png',
  'health-lifestyle': '/images/categories/health-lifestyle.png',
  history: '/images/categories/history-archaeology.png',
  'math-time': '/images/categories/math-time-balance.png',
  technology: '/images/categories/math-time-balance.png',
  'real-life': '/images/categories/health-lifestyle.png',
  'marriage-family': '/images/categories/nature-creation.png',
  'hadith-studies': '/images/characters/open-quran-glow.png',
  'study-ilm': '/images/characters/muslim-scholar-student.png',
};

export function getCategoryImage(categoryId: string): string {
  return CATEGORY_IMAGE_MAP[categoryId] || '/images/banners/topics-banner.png';
}
