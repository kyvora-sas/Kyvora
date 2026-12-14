import type { Metadata } from "next";
import PrivacyContent from "@/components/legal/PrivacyContent";
import { languageAlternates, legalPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...legalPageMetadata("en", "legalPrivacy"),
  alternates: {
    canonical: "/en/legal/privacy",
    languages: languageAlternates("legalPrivacy"),
  },
};

export default function LegalPrivacyPageEn() {
  return <PrivacyContent />;
}
