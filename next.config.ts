import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
const isVercelProduction = process.env.VERCEL_ENV === "production";

const cspDirectives = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://checkout.wompi.co https://production.wompi.co https://sandbox.wompi.co",
  "frame-src 'self' https://checkout.wompi.co",
  "form-action 'self' https://checkout.wompi.co",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
  ...(isVercelProduction ? ["upgrade-insecure-requests"] : []),
];

const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: 'camera=(), microphone=(), geolocation=(), payment=(self "https://checkout.wompi.co")',
  },
  {
    key: "Content-Security-Policy",
    value: cspDirectives.join("; "),
  },
];

/**
 * Rutas legales en inglés. Antes el inglés se servía en la misma URL con `?lang=en`;
 * ahora cada idioma tiene su propia ruta renderizada en el servidor.
 */
const legacyLegalEnglishRoutes: Array<[string, string]> = [
  ["/legal/datos-personales", "/en/legal/personal-data"],
  ["/legal/privacidad", "/en/legal/privacy"],
  ["/legal/terminos", "/en/legal/terms"],
  ["/legal/contratacion", "/en/legal/contracting"],
  ["/legal/pagos-reversiones", "/en/legal/payments-reversals"],
  ["/legal/pqrs", "/en/legal/pqrs"],
  ["/legal/cookies", "/en/legal/cookies"],
  ["/legal/donate", "/en/legal/contributions"],
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // Dos layouts raíz (español e inglés): el 404 global no depende de ninguno de ellos.
    globalNotFound: true,
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "kyvora.net.co" }],
        destination: "https://www.kyvora.net.co/:path*",
        permanent: true,
      },
      // Estructura anterior de recursos en inglés
      { source: "/recursos/en", destination: "/en/resources", permanent: true },
      { source: "/recursos/en/:slug", destination: "/en/resources/:slug", permanent: true },
      // Inglés anterior por parámetro de consulta
      {
        source: "/",
        has: [{ type: "query", key: "lang", value: "en" }],
        destination: "/en",
        permanent: true,
      },
      ...legacyLegalEnglishRoutes.map(([source, destination]) => ({
        source,
        has: [{ type: "query" as const, key: "lang", value: "en" }],
        destination,
        permanent: true,
      })),
      // Prefijo explícito del idioma por defecto
      { source: "/es", destination: "/", permanent: true },
      { source: "/es/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
