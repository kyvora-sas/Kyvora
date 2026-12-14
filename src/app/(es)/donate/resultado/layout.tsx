import type { Metadata } from "next";

/** Página de retorno de Wompi: depende de cada transacción, no debe indexarse. */
export const metadata: Metadata = {
  title: "Resultado del aporte",
  robots: { index: false, follow: false },
};

export default function DonationResultLayout({ children }: { children: React.ReactNode }) {
  return children;
}
