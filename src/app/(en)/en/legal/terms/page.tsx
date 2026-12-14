import type { Metadata } from "next";
import TermsContent from "@/components/legal/TermsContent";
import { languageAlternates, legalPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...legalPageMetadata("en", "legalTerms"),
  alternates: {
    canonical: "/en/legal/terms",
    languages: languageAlternates("legalTerms"),
  },
};

export default function LegalTermsPageEn() {
  return <TermsContent />;
}
