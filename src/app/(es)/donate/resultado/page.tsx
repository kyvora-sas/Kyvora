import { Suspense } from "react";
import { RefreshCw } from "lucide-react";
import DonationResult from "@/components/donate/DonationResult";
import DonationLanguageRedirect from "@/components/donate/DonationLanguageRedirect";

/**
 * Destino de retorno de Wompi (`buildWompiReturnUrl` en src/lib/wompi.ts).
 * Si el aporte se inició en inglés, `DonationLanguageRedirect` lleva al visitante a
 * /en/support/result conservando la consulta (`reference`, `id`).
 */
export default function DonationResultPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center text-white">
          <RefreshCw className="w-8 h-8 animate-spin text-[var(--color-accent-cyan)]" />
        </div>
      }
    >
      <DonationLanguageRedirect />
      <DonationResult />
    </Suspense>
  );
}
