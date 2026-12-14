import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getPublishedArticles } from "@/content/recursos/helpers";
import { getResourcePath } from "@/content/recursos/types";
import { LANGUAGES, LEGAL_ROUTE_KEYS, MAIN_ROUTE_KEYS, ROUTES, type RouteKey } from "@/i18n/routes";

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

function absolute(path: string): string {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}

function priorityFor(key: RouteKey): number {
  if (key === "home") return 1.0;
  if (key === "services" || key === "pricing" || key === "contact") return 0.9;
  if (key === "lab" || key === "about" || key === "resources") return 0.85;
  if (key === "support") return 0.7;
  return 0.5; // apartados legales
}

function frequencyFor(key: RouteKey): ChangeFrequency {
  if (key === "home" || key === "resources" || key === "lab") return "weekly";
  return "monthly";
}

/**
 * Sitemap bilingüe: cada URL declara su alternativa en el otro idioma (`hreflang`),
 * coherente con los metadatos `alternates.languages` de cada página.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const keys: RouteKey[] = [...MAIN_ROUTE_KEYS, ...LEGAL_ROUTE_KEYS];

  const pageEntries: MetadataRoute.Sitemap = keys.flatMap((key) =>
    LANGUAGES.map((lang) => ({
      url: absolute(ROUTES[key][lang]),
      lastModified: now,
      changeFrequency: frequencyFor(key),
      priority: priorityFor(key),
      alternates: {
        languages: {
          es: absolute(ROUTES[key].es),
          en: absolute(ROUTES[key].en),
        },
      },
    }))
  );

  const articleEntries: MetadataRoute.Sitemap = getPublishedArticles().flatMap((article) => {
    const lastModified = new Date(`${article.updatedAt}T12:00:00Z`);
    const languages = {
      es: absolute(getResourcePath("es", article.es.slug)),
      en: absolute(getResourcePath("en", article.en.slug)),
    };
    return LANGUAGES.map((lang) => ({
      url: languages[lang],
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
      alternates: { languages },
    }));
  });

  return [...pageEntries, ...articleEntries];
}
