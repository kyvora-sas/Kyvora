import { Space_Grotesk, Inter } from "next/font/google";
import "@/app/globals.css";
import type { Language } from "@/i18n/translations";
import { LanguageProvider } from "@/context/LanguageContext";
import { buildJsonLd } from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Documento HTML compartido por los dos layouts raíz (`app/(es)` y `app/(en)/en`).
 * El atributo `lang` y el contenido se resuelven en el servidor según la ruta.
 * JSON-LD con logo en /icon.svg; el `<` se escapa para evitar inyección en el script.
 */
export default function RootDocument({
  lang,
  children,
}: {
  lang: Language;
  children: React.ReactNode;
}) {
  const jsonLd = buildJsonLd(lang);

  return (
    <html lang={lang} className={`${spaceGrotesk.variable} ${inter.variable} dark`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <LanguageProvider language={lang}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
