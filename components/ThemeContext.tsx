'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language, Theme } from '@/lib/types';
import { dictionary } from '@/lib/data';

interface ThemeContextType {
  language: Language;
  theme: Theme;
  toggleLanguage: () => void;
  toggleTheme: () => void;
  t: typeof dictionary.en;
  isRtl: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('ar');
  const [theme, setTheme] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const savedLang = localStorage.getItem('portfolio_lang') as Language | null;
      const savedTheme = localStorage.getItem('portfolio_theme') as Theme | null;

      if (savedLang === 'en' || savedLang === 'ar') setLanguage(savedLang);
      if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme);
      setMounted(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    localStorage.setItem('portfolio_lang', language);
  }, [language, mounted]);

  useEffect(() => {
    if (!mounted) return;
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    }
    localStorage.setItem('portfolio_theme', theme);
  }, [theme, mounted]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const t = dictionary[language];
  const isRtl = language === 'ar';

  return (
    <ThemeContext.Provider
      value={{
        language,
        theme,
        toggleLanguage,
        toggleTheme,
        t,
        isRtl,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function usePortfolioTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('usePortfolioTheme must be used within ThemeProvider');
  }
  return context;
}
