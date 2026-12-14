import type { Metadata } from "next";
import PqrsContent from "@/components/legal/PqrsContent";
import { languageAlternates, legalPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...legalPageMetadata("en", "legalPqrs"),
  alternates: {
    canonical: "/en/legal/pqrs",
    languages: languageAlternates("legalPqrs"),
  },
};

export default function LegalPqrsPageEn() {
  return <PqrsContent />;
}
