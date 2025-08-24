import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translation files
import enTranslation from '../public/locales/en/translation.json';
import deTranslation from '../public/locales/de/translation.json';
import frTranslation from '../public/locales/fr/translation.json';
import esTranslation from '../public/locales/es/translation.json';

i18n.use(initReactI18next).init({
    resources: {
        en: {
            translation: enTranslation,
        },
        de: {
            translation: deTranslation,
        },
        fr: {
            translation: frTranslation,
        },
        es: {
            translation: esTranslation,
        },
    },
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
        escapeValue: false, // React already escapes values
    },
});

export default i18n;
