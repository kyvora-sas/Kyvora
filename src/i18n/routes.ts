import type { Language } from "@/i18n/translations";

/**
 * Mapa central de rutas bilingües de KYVORA.
 *
 * El español vive en la raíz (`/servicios`) y el inglés bajo `/en` con slugs
 * propios (`/en/services`). Cada página se renderiza en el servidor en su idioma,
 * por lo que este mapa es la única fuente de verdad para navegación, selector de
 * idioma, metadatos `hreflang` y sitemap.
 */
export const LANGUAGES: readonly Language[] = ["es", "en"] as const;
export const DEFAULT_LANGUAGE: Language = "es";

export const ROUTES = {
  home: { es: "/", en: "/en" },
  services: { es: "/servicios", en: "/en/services" },
  lab: { es: "/laboratorio", en: "/en/lab" },
  pricing: { es: "/precios", en: "/en/pricing" },
  support: { es: "/aportes", en: "/en/support" },
  contact: { es: "/contacto", en: "/en/contact" },
  about: { es: "/nosotros", en: "/en/about" },
  resources: { es: "/recursos", en: "/en/resources" },
  legalPersonalData: { es: "/legal/datos-personales", en: "/en/legal/personal-data" },
  legalPrivacy: { es: "/legal/privacidad", en: "/en/legal/privacy" },
  legalTerms: { es: "/legal/terminos", en: "/en/legal/terms" },
  legalContracting: { es: "/legal/contratacion", en: "/en/legal/contracting" },
  legalPayments: { es: "/legal/pagos-reversiones", en: "/en/legal/payments-reversals" },
  legalPqrs: { es: "/legal/pqrs", en: "/en/legal/pqrs" },
  legalCookies: { es: "/legal/cookies", en: "/en/legal/cookies" },
  legalDonate: { es: "/legal/donate", en: "/en/legal/contributions" },
  /**
   * Resultado del aporte. La URL en español es el retorno fijo de Wompi
   * (`buildWompiReturnUrl` en src/lib/wompi.ts) y no debe cambiar.
   */
  donationResult: { es: "/donate/resultado", en: "/en/support/result" },
} as const satisfies Record<string, Record<Language, string>>;

export type RouteKey = keyof typeof ROUTES;

/** Páginas principales del sitio, en el orden de navegación. */
export const MAIN_ROUTE_KEYS = [
  "home",
  "services",
  "lab",
  "pricing",
  "about",
  "resources",
  "support",
  "contact",
] as const satisfies readonly RouteKey[];

export type MainRouteKey = (typeof MAIN_ROUTE_KEYS)[number];

export const LEGAL_ROUTE_KEYS = [
  "legalPersonalData",
  "legalPrivacy",
  "legalTerms",
  "legalContracting",
  "legalPayments",
  "legalPqrs",
  "legalCookies",
  "legalDonate",
] as const satisfies readonly RouteKey[];

/**
 * Anclas de la antigua portada de una sola página. Se conservan para que los
 * enlaces antiguos (`/#contacto`, `/#precios`...) lleven a la página equivalente.
 */
export const LEGACY_HASH_ROUTES: Record<string, { key: RouteKey; hash?: string }> = {
  servicios: { key: "services" },
  laboratorio: { key: "lab" },
  precios: { key: "pricing" },
  proceso: { key: "about", hash: "proceso" },
  enfoque: { key: "about" },
  donate: { key: "support" },
  contacto: { key: "contact" },
  manifiesto: { key: "home" },
};

export function routePath(key: RouteKey, lang: Language): string {
  return ROUTES[key][lang];
}

function stripTrailingSlash(path: string): string {
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

/** Devuelve la clave de ruta que coincide exactamente con `pathname` en cualquier idioma. */
export function findRouteKey(pathname: string): { key: RouteKey; lang: Language } | null {
  const clean = stripTrailingSlash(pathname);
  for (const key of Object.keys(ROUTES) as RouteKey[]) {
    for (const lang of LANGUAGES) {
      if (ROUTES[key][lang] === clean) {
        return { key, lang };
      }
    }
  }
  return null;
}

export function languageFromPathname(pathname: string | null | undefined): Language {
  if (!pathname) return DEFAULT_LANGUAGE;
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";
}

/**
 * Traduce una ruta escrita con la convención histórica en español
 * (`/legal/pqrs`, `/#contacto`, `#precios`, `/recursos`) a la ruta equivalente
 * del idioma indicado. Las rutas desconocidas se devuelven sin cambios.
 */
export function localizePath(path: string, lang: Language): string {
  if (!path || /^(https?:|mailto:|tel:)/.test(path)) return path;

  const hashIndex = path.indexOf("#");
  const base = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const hash = hashIndex >= 0 ? path.slice(hashIndex + 1) : "";

  if ((base === "" || base === "/") && hash && LEGACY_HASH_ROUTES[hash]) {
    const legacy = LEGACY_HASH_ROUTES[hash];
    const target = routePath(legacy.key, lang);
    return legacy.hash ? `${target}#${legacy.hash}` : target;
  }

  if (base === "") return path; // ancla interna de la misma página

  const queryIndex = base.indexOf("?");
  const pathname = queryIndex >= 0 ? base.slice(0, queryIndex) : base;
  const query = queryIndex >= 0 ? base.slice(queryIndex) : "";

  const match = findRouteKey(pathname);
  if (!match) return path;

  return `${routePath(match.key, lang)}${query}${hash ? `#${hash}` : ""}`;
}

/** Ruta de contacto con el tipo de servicio preseleccionado en el formulario. */
export function contactPathWithService(lang: Language, serviceValue: string): string {
  return `${routePath("contact", lang)}?service=${encodeURIComponent(serviceValue)}`;
}
