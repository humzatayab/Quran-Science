import { STRINGS, LanguageCode, UIStrings } from './strings';

export * from './strings';

export function isRTLLanguage(lang: LanguageCode): boolean {
  return lang === 'ur' || lang === 'ar';
}

export function getStrings(lang: LanguageCode): UIStrings {
  return STRINGS[lang] || STRINGS.en;
}
