import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { Language } from "@/i18n/translations";
import { siteCopy } from "@/i18n/site-copy";
import { LEGAL_ROUTE_KEYS, ROUTES, type MainRouteKey, type RouteKey } from "@/i18n/routes";

const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "KYVORA — Tecnología con intención / Technology with intent",
};

/** `hreflang` de una ruta: ambos idiomas más `x-default` hacia el español. */
export function languageAlternates(key: RouteKey): Record<string, string> {
  return {
    es: ROUTES[key].es,
    en: ROUTES[key].en,
    "x-default": ROUTES[key].es,
  };
}

/** Metadatos base de cada layout raíz (uno por idioma). */
export function buildRootMetadata(lang: Language): Metadata {
  const copy = siteCopy[lang];
  const home = copy.pages.home;

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: home.title,
      template: "%s | KYVORA",
    },
    description: home.description,
    keywords:
      lang === "es"
        ? [
            "KYVORA",
            "KYVORA Studio",
            "KYVORA Lab",
            "Desarrollo web Colombia",
            "Desarrollo de software a la medida Colombia",
            "Aplicaciones web Next.js Colombia",
            "Automatización e Inteligencia Artificial",
            "Estudio tecnológico Valle del Cauca",
            "QuakeNet",
            "Pulso",
            "VoiceTranslate",
          ]
        : [
            "KYVORA",
            "KYVORA Studio",
            "KYVORA Lab",
            "Web development Colombia",
            "Custom software development Colombia",
            "Next.js web applications",
            "AI automation",
            "Technology studio Colombia",
            "QuakeNet",
            "Pulso",
            "VoiceTranslate",
          ],
    authors: [{ name: "KYVORA", url: siteConfig.url }],
    creator: "KYVORA",
    publisher: "KYVORA",
    openGraph: {
      siteName: "KYVORA",
      locale: copy.ogLocale,
      alternateLocale: [lang === "es" ? siteCopy.en.ogLocale : siteCopy.es.ogLocale],
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/twitter-image"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

/** Metadatos de una página principal: título, descripción, canonical y `hreflang`. */
export function buildPageMetadata(lang: Language, key: MainRouteKey): Metadata {
  const page = siteCopy[lang].pages[key];
  const path = ROUTES[key][lang];
  // La portada usa el título completo; el resto aplica la plantilla `%s | KYVORA`.
  const title = key === "home" ? { absolute: page.title } : page.title;
  const socialTitle = key === "home" ? page.title : `${page.title} | KYVORA`;

  return {
    title,
    description: page.description,
    alternates: {
      canonical: path,
      languages: languageAlternates(key),
    },
    openGraph: {
      title: socialTitle,
      description: page.description,
      url: path,
      siteName: "KYVORA",
      locale: siteCopy[lang].ogLocale,
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: page.description,
      images: ["/twitter-image"],
    },
  };
}

type LegalRouteKey = (typeof LEGAL_ROUTE_KEYS)[number];

/** Título, descripción y Open Graph de un apartado legal (el canonical lo declara cada página). */
export function legalPageMetadata(lang: Language, key: LegalRouteKey): Metadata {
  const legal = siteCopy[lang].legal[key];
  return {
    title: legal.title,
    description: legal.description,
    openGraph: {
      title: `${legal.title} | KYVORA`,
      description: legal.description,
      url: ROUTES[key][lang],
      siteName: "KYVORA",
      locale: siteCopy[lang].ogLocale,
      type: "article",
      images: [OG_IMAGE],
    },
  };
}

/** Datos estructurados schema.org compartidos por ambos idiomas. */
export function buildJsonLd(lang: Language) {
  const description = siteCopy[lang].pages.home.description;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: "KYVORA",
        description,
        inLanguage: ["es-CO", "en"],
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
      },
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: "KYVORA",
        url: siteConfig.url,
        logo: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/icon.svg`,
        },
        description,
        email: siteConfig.contacts.email,
        sameAs: [siteConfig.contacts.githubUrl, siteConfig.contacts.instagramUrl],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: siteConfig.contacts.whatsappNumber,
          email: siteConfig.contacts.email,
          contactType: "customer service",
          areaServed: ["CO", "Valle del Cauca"],
          availableLanguage: ["Spanish", "English"],
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.url}/#service`,
        name: "KYVORA Studio",
        url: siteConfig.url,
        description,
        priceRange: "$$",
        areaServed: [
          { "@type": "Country", name: "Colombia" },
          { "@type": "AdministrativeArea", name: "Valle del Cauca" },
        ],
        address: {
          "@type": "PostalAddress",
          addressRegion: "Valle del Cauca",
          addressCountry: "CO",
        },
        provider: {
          "@id": `${siteConfig.url}/#organization`,
        },
      },
    ],
  };
}
