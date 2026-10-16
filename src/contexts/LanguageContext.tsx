'use client';

import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { t as translate } from '@/lib/i18n';
import { Language } from '@/types/database';

interface LanguageContextType {
  language: Language;
  t: (key: string) => string;
  isLoading: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
  language: Language;
}

export function LanguageProvider({ children, language }: LanguageProviderProps) {
  const t = (key: string) => translate(key, language);

  // The root layout renders <html lang="fi">; keep it in sync for /en and /sv (screen readers, translation tools).
  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
  }, [language]);

  const value = {
    language,
    t,
    isLoading: false,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export function useTranslation() {
  const { t } = useLanguage();
  return { t };
}