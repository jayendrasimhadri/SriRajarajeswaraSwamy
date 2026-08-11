"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { translations, type Language, type Translation } from "@/data/translations";

import { getServerSnapshot, getSnapshot, subscribe, writeLanguage } from "./language-store";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  /** Copy dictionary for the active language. */
  t: Translation;
  /** Picks the right side of a `{ en, te }` pair from the temple data. */
  pick: (value: { en: string; te: string }) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Keep <html lang> honest so screen readers switch pronunciation and
  // browsers offer the right translation prompts.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((next: Language) => writeLanguage(next), []);

  const toggleLanguage = useCallback(
    () => writeLanguage(language === "en" ? "te" : "en"),
    [language],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: translations[language],
      pick: (pair) => pair[language],
    }),
    [language, setLanguage, toggleLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a <LanguageProvider>.");
  }
  return context;
}

