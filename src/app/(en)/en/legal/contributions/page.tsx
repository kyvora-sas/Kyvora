import type { Metadata } from "next";
import DonateLegalContent from "@/components/legal/DonateLegalContent";
import { languageAlternates, legalPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...legalPageMetadata("en", "legalDonate"),
  alternates: {
    canonical: "/en/legal/contributions",
    languages: languageAlternates("legalDonate"),
  },
};

export default function LegalContributionsPageEn() {
  return <DonateLegalContent />;
}
