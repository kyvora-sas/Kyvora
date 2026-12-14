import type { Metadata } from "next";
import ContractContent from "@/components/legal/ContractContent";
import { languageAlternates, legalPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...legalPageMetadata("en", "legalContracting"),
  alternates: {
    canonical: "/en/legal/contracting",
    languages: languageAlternates("legalContracting"),
  },
};

export default function LegalContractingPageEn() {
  return <ContractContent />;
}
