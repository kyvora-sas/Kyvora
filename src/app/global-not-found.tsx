import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import KyvoraLogo from "@/components/brand/KyvoraLogo";
import { siteCopy } from "@/i18n/site-copy";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "404 — KYVORA",
  description: "La página solicitada no existe. / The requested page does not exist.",
  robots: { index: false, follow: true },
};

/**
 * 404 para URLs que no coinciden con ninguna ruta. Con dos layouts raíz (uno por
 * idioma) no hay un layout único desde el que componerla, así que es bilingüe.
 */
export default function GlobalNotFound() {
  const es = siteCopy.es.notFound;
  const en = siteCopy.en.notFound;

  return (
    <html lang="es" className="dark">
      <body className="min-h-screen bg-[#080B12] text-white font-sans antialiased flex items-center justify-center px-6">
        <main className="w-full max-w-lg text-center space-y-8 py-16">
          <Link href="/" className="inline-flex justify-center" aria-label="KYVORA">
            <KyvoraLogo variant="lockup" size="md" />
          </Link>
          <p className="font-mono text-sm tracking-[0.3em] text-[#5CA8FF]">404</p>
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight">{es.title}</h1>
              <p className="text-[#9AA5B8]">{es.text}</p>
            </div>
            <div className="space-y-2" lang="en">
              <p className="text-xl font-semibold text-[#AFC4E8]">{en.title}</p>
              <p className="text-[#9AA5B8] text-sm">{en.text}</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#1677FF] px-6 text-sm font-semibold text-white hover:bg-[#2B85FF]"
            >
              {es.cta}
            </Link>
            <Link
              href="/en"
              lang="en"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#252D3A] px-6 text-sm font-semibold text-[#AFC4E8] hover:text-white"
            >
              {en.cta}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
