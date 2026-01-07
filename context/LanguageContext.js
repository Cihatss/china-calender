import { createContext, useContext, useState } from 'react';
import i18n from '../i18n';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [locale, setLocale] = useState(i18n.locale);

    const changeLanguage = (lang) => {
        i18n.locale = lang;
        setLocale(lang);
    };

    // Memoize the translation function so it changes when locale changes
    // This forces consumers to re-render if they rely on 't'
    const t = (key, options) => i18n.t(key, { ...options, locale });

    return (
        <LanguageContext.Provider value={{ locale, changeLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
