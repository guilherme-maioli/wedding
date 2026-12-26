"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { getT, LOCALES, type Locale } from "@/lib/i18n";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
  showModal: boolean;
  /** False until the saved language has been read from the browser. */
  ready: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("pt-BR");
  const [showModal, setShowModal] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("locale") as Locale | null;
    if (saved && LOCALES.includes(saved)) {
      setLocaleState(saved);
    } else {
      setShowModal(true);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function setLocale(l: Locale) {
    localStorage.setItem("locale", l);
    setLocaleState(l);
    setShowModal(false);
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: getT(locale), showModal, ready }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
