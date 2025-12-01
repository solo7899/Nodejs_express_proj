import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import translations from '../i18n/translations';

const LanguageContext = createContext(null);
const SUPPORT_LANGS = ['en', 'fa'];

const getInitialLanguage = () => {
  if (typeof window === 'undefined') return 'en';

  const stored = window.localStorage.getItem('language');
  if (stored && SUPPORT_LANGS.includes(stored)) {
    return stored;
  }
  const browserLang = window.navigator.language?.split('-')[0];
  if (browserLang && SUPPORT_LANGS.includes(browserLang)) {
    return browserLang;
  }
  return 'en';
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => getInitialLanguage());

  useEffect(() => {
    window.localStorage.setItem('language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
  }, [language]);

  const t = useMemo(
    () => (key, replacements = {}) => {
      const keys = key.split('.');
      let value = keys.reduce((acc, current) => acc?.[current], translations[language]) ?? key;

      if (typeof value === 'string') {
        Object.entries(replacements).forEach(([token, replacement]) => {
          value = value.replace(new RegExp(`{{${token}}}`, 'g'), replacement);
        });
      }

      return value;
    },
    [language]
  );

  const switchLanguage = (newLang) => {
    if (SUPPORT_LANGS.includes(newLang)) {
      setLanguage(newLang);
    }
  };

  const value = useMemo(
    () => ({
      language,
      direction: language === 'fa' ? 'rtl' : 'ltr',
      switchLanguage,
      t,
    }),
    [language, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

