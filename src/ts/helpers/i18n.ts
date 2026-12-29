import localization from './Localization';

const REF_LANGUAGE = {
  ar: true,
  de: true,
  en: true,
  es: true,
  fr: true,
  he: true,
  hi: true,
  id: true,
  it: true,
  ja: true,
  ko: true,
  pt: true,
  ru: true,
  tr: true,
  vi: true,
  zh: true,
};

function getBrowserLanguage() {
  const languages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];
  for (let i = 0; i < languages.length; i++) {
    const code = (languages[i] || '').slice(0, 2).toLowerCase();
    if (REF_LANGUAGE[code]) return code;
  }
  return 'en';
}

export const BROWSER_LANGUAGE = getBrowserLanguage();

export default function initializationI18n(userLanguage?: string) {
  const language = userLanguage
    || localStorage.getItem('language')
    || BROWSER_LANGUAGE
    || 'en';
  localization.language = REF_LANGUAGE[language] ? language : 'en';
  localization.updateLangAttribute();
}
