import { Suspense } from "react";
import { RefreshCw } from "lucide-react";
import DonationResult from "@/components/donate/DonationResult";

/** Versión en inglés del resultado del aporte. Misma verificación que /donate/resultado. */
export default function DonationResultPageEn() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center text-white">
          <RefreshCw className="w-8 h-8 animate-spin text-[var(--color-accent-cyan)]" />
        </div>
      }
    >
      <DonationResult />
    </Suspense>
  );
}
