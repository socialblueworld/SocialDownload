import en from './en.json';
import hi from './hi.json';
import gu from './gu.json';

export type Language = 'en' | 'hi' | 'gu';

export const translations = {
  en,
  hi,
  gu,
};

export function getTranslation(lang: Language = 'en') {
  return translations[lang] || translations.en;
}
