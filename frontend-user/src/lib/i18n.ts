import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import HttpApi from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

const isClient = typeof window !== 'undefined';

const initOptions = {
  supportedLngs: ['zh', 'en'],
  fallbackLng: 'zh',
  debug: process.env.NODE_ENV === 'development',
  interpolation: {
    escapeValue: false,
  },
};

if (isClient) {
  i18n
    .use(initReactI18next)
    .use(HttpApi)
    .use(LanguageDetector)
    .init({
      ...initOptions,
      detection: {
        order: ['cookie', 'localStorage', 'navigator', 'htmlTag'],
        caches: ['cookie', 'localStorage'],
      },
    });
} else {
  i18n
    .use(initReactI18next)
    .init(initOptions);
}

export default i18n;