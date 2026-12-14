import type { Metadata } from "next";
import CookiesContent from "@/components/legal/CookiesContent";
import { languageAlternates, legalPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...legalPageMetadata("en", "legalCookies"),
  alternates: {
    canonical: "/en/legal/cookies",
    languages: languageAlternates("legalCookies"),
  },
};

export default function LegalCookiesPageEn() {
  return <CookiesContent />;
}
