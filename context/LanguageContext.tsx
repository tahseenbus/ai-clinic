"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Locale, translations } from "@/data/translations";

interface LanguageContextProps {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (key: keyof typeof translations.ar) => string;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ar");
  const [isMounted, setIsMounted] = useState(false);

  // Sync with localStorage on mount
  useEffect(() => {
    const savedLocale = localStorage.getItem("balsam_locale") as Locale;
    if (savedLocale === "ar" || savedLocale === "en") {
      setLocaleState(savedLocale);
    }
    setIsMounted(true);
  }, []);

  // Sync document attributes on language change
  useEffect(() => {
    if (!isMounted) return;
    const dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = locale;
    localStorage.setItem("balsam_locale", locale);
    document.cookie = `balsam_locale=${locale}; path=/; max-age=31536000; SameSite=Lax`;
  }, [locale, isMounted]);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
  };

  const toggleLocale = () => {
    setLocaleState((prev) => (prev === "ar" ? "en" : "ar"));
  };

  const t = (key: keyof typeof translations.ar): string => {
    const translationSet = translations[locale] || translations.ar;
    return (translationSet[key] as string) || (translations.ar[key] as string) || String(key);
  };

  const isRtl = locale === "ar";

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
