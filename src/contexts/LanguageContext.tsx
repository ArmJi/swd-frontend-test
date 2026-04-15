'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import '../i18n/config';
import i18n from 'i18next';

interface LanguageContextType {
  language: string;
  changeLanguage: (lang: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'th',
  changeLanguage: () => {},
  t: (key: string) => key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<string>('th');

  useEffect(() => {
    const saved = localStorage.getItem('lang');
    if (saved && (saved === 'th' || saved === 'en')) {
      i18n.changeLanguage(saved);
      setLanguage(saved);
    }
  }, []);

  const changeLanguage = useCallback((lang: string) => {
    i18n.changeLanguage(lang);
    setLanguage(lang);
    localStorage.setItem('lang', lang);
  }, []);

  const t = useCallback((key: string) => {
    return i18n.t(key);
  }, [language]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
