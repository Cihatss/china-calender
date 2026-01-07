import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';
import en from './locales/en.json';
import tr from './locales/tr.json';

const i18n = new I18n({
    en,
    tr,
});

// Default to device locale or English
const deviceLocale = getLocales()[0]?.languageCode;
i18n.locale = deviceLocale && deviceLocale.startsWith('tr') ? 'tr' : 'en';
i18n.enableFallback = true;

export default i18n;
