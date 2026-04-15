import i18n from 'i18next';
import enTranslation from './locales/en.json';
import thTranslation from './locales/th.json';

if (!i18n.isInitialized) {
  i18n.init({
    resources: {
      en: { translation: enTranslation },
      th: { translation: thTranslation },
    },
    lng: 'th',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    initImmediate: false,
  });
}

export default i18n;
