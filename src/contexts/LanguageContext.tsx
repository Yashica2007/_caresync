import React, { createContext, useContext, useEffect, useState } from 'react';
import { LANGUAGE_OPTIONS, translate, TranslationKey } from '@/i18n/translations';
import { loadLanguage, saveLanguage } from '@/services/storageService';
import { LanguageCode } from '@/types/caresync';

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: TranslationKey, params?: Record<string, string>) => string;
  speechLang: string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(() => loadLanguage());

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    saveLanguage(lang);
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const speechLang =
    LANGUAGE_OPTIONS.find((item) => item.code === language)?.speechLang ?? 'en-IN';

  const t = (key: TranslationKey, params?: Record<string, string>) =>
    translate(language, key, params);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, speechLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
