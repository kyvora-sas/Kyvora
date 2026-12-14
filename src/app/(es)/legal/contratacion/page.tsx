import type { Metadata } from "next";
import { languageAlternates } from "@/lib/seo";
import ContractContent from "@/components/legal/ContractContent";

export const metadata: Metadata = {
  title: "Condiciones Generales de Contratación",
  description:
    "Condiciones generales de contratación y prestación de servicios de software, desarrollo web y sistemas a la medida de KYVORA en Colombia.",
  alternates: {
    canonical: "/legal/contratacion",
    languages: languageAlternates("legalContracting"),
  },
};

export default function ContratacionPage() {
  return <ContractContent />;
}
