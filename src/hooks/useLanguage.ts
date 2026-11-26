import { useState, useCallback } from 'react';

type Language = 'en' | 'mr';

const STORAGE_KEY = 'presspulse-language';

function getInitialLanguage(): Language {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'en' || stored === 'mr') return stored;
  return 'en';
}

export function useLanguage(): [Language, (lang: Language) => void, () => void] {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next: Language = prev === 'en' ? 'mr' : 'en';
      localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  return [language, setLanguage, toggleLanguage];
}
