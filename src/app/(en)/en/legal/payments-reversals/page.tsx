import type { Metadata } from "next";
import PaymentsReversalsContent from "@/components/legal/PaymentsReversalsContent";
import { languageAlternates, legalPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...legalPageMetadata("en", "legalPayments"),
  alternates: {
    canonical: "/en/legal/payments-reversals",
    languages: languageAlternates("legalPayments"),
  },
};

export default function LegalPaymentsReversalsPageEn() {
  return <PaymentsReversalsContent />;
}
