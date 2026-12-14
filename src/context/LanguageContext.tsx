"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { Language, Translations, translations } from "@/i18n/translations";
import { siteCopy, type SiteCopy } from "@/i18n/site-copy";
import { localizePath, routePath, type RouteKey } from "@/i18n/routes";
import { getAlternateLanguagePath } from "@/i18n/alternate-path";

interface LanguageContextType {
  language: Language;
  /** Cambia de idioma navegando a la ruta equivalente del otro idioma. */
  setLanguage: (lang: Language) => void;
  t: Translations;
  /** Textos de la estructura multipágina (navegación, SEO, rediseños). */
  copy: SiteCopy;
  /** Traduce una ruta histórica en español (`/legal/pqrs`, `/#contacto`) al idioma actual. */
  lp: (path: string) => string;
  /** Ruta de una página principal en el idioma actual. */
  href: (key: RouteKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

/**
 * El idioma lo decide la ruta en el servidor (`/` español, `/en` inglés), por lo
 * que el HTML llega ya traducido y con `<html lang>` correcto. Aquí no se lee
 * `localStorage` ni el idioma del navegador: eso provocaba contenido distinto
 * entre servidor y cliente.
 */
export function LanguageProvider({
  language,
  children,
}: {
  language: Language;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    try {
      localStorage.setItem("kyvora_lang", language);
    } catch {
      // Almacenamiento no disponible (modo privado o restricciones del navegador)
    }
  }, [language]);

  const setLanguage = useCallback(
    (target: Language) => {
      if (target === language) return;
      const destination = getAlternateLanguagePath(pathname || "/", target);
      // Cada idioma tiene su propio layout raíz: Next.js hace una carga completa al cruzarlos.
      router.push(destination);
    },
    [language, pathname, router]
  );

  const value = useMemo<LanguageContextType>(
    () => ({
      language,
      setLanguage,
      t: translations[language],
      copy: siteCopy[language],
      lp: (path: string) => localizePath(path, language),
      href: (key: RouteKey) => routePath(key, language),
    }),
    [language, setLanguage]
  );

  return (
    <MotionConfig reducedMotion="user">
      <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
    </MotionConfig>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
