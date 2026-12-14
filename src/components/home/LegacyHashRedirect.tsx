"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { LEGACY_HASH_ROUTES, routePath } from "@/i18n/routes";

/**
 * Compatibilidad con enlaces de la antigua portada de una sola página
 * (`/#contacto`, `/?service=...#contacto`, `/#precios`...). Los fragmentos no llegan
 * al servidor, así que la redirección se resuelve aquí, sin alterar el historial.
 */
export default function LegacyHashRedirect() {
  const router = useRouter();
  const { language } = useLanguage();

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    const legacy = LEGACY_HASH_ROUTES[hash];
    if (!legacy || legacy.key === "home") return;

    const search = legacy.key === "contact" ? window.location.search : "";
    const target = `${routePath(legacy.key, language)}${search}${legacy.hash ? `#${legacy.hash}` : ""}`;
    router.replace(target);
  }, [language, router]);

  return null;
}
