import type { Metadata } from "next";
import PersonalDataContent from "@/components/legal/PersonalDataContent";
import { languageAlternates, legalPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...legalPageMetadata("en", "legalPersonalData"),
  alternates: {
    canonical: "/en/legal/personal-data",
    languages: languageAlternates("legalPersonalData"),
  },
};

export default function LegalPersonalDataPageEn() {
  return <PersonalDataContent />;
}
