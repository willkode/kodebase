import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslations from './locales/en.json';
import esTranslations from './locales/es.json';
import frTranslations from './locales/fr.json';
import deTranslations from './locales/de.json';
import itTranslations from './locales/it.json';
import ptTranslations from './locales/pt.json';
import nlTranslations from './locales/nl.json';
import plTranslations from './locales/pl.json';
import svTranslations from './locales/sv.json';
import daTranslations from './locales/da.json';
import noTranslations from './locales/no.json';
import csTranslations from './locales/cs.json';
import jaTranslations from './locales/ja.json';
import zhCNTranslations from './locales/zh-CN.json';
import zhTWTranslations from './locales/zh-TW.json';
import koTranslations from './locales/ko.json';
import thTranslations from './locales/th.json';
import viTranslations from './locales/vi.json';
import idTranslations from './locales/id.json';
import arTranslations from './locales/ar.json';
import heTranslations from './locales/he.json';
import trTranslations from './locales/tr.json';
import hiTranslations from './locales/hi.json';

const resources = {
  en: { translation: enTranslations },
  es: { translation: esTranslations },
  fr: { translation: frTranslations },
  de: { translation: deTranslations },
  it: { translation: itTranslations },
  pt: { translation: ptTranslations },
  nl: { translation: nlTranslations },
  pl: { translation: plTranslations },
  sv: { translation: svTranslations },
  da: { translation: daTranslations },
  no: { translation: noTranslations },
  cs: { translation: csTranslations },
  ja: { translation: jaTranslations },
  'zh-CN': { translation: zhCNTranslations },
  'zh-TW': { translation: zhTWTranslations },
  ko: { translation: koTranslations },
  th: { translation: thTranslations },
  vi: { translation: viTranslations },
  id: { translation: idTranslations },
  ar: { translation: arTranslations },
  he: { translation: heTranslations },
  tr: { translation: trTranslations },
  hi: { translation: hiTranslations },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;