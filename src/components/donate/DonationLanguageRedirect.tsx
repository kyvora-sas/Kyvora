"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { routePath } from "@/i18n/routes";
import { DONATION_LANG_SESSION_KEY } from "@/i18n/donation-result-copy";

/**
 * Wompi siempre devuelve al visitante a /donate/resultado (la URL de retorno no
 * cambia). Si el aporte se inició desde la versión en inglés, `DonateSection`
 * guardó el idioma en sessionStorage; aquí se redirige a /en/support/result con
 * la misma consulta. No interviene en la verificación del pago.
 */
export default function DonationLanguageRedirect() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    let startedInEnglish = false;
    try {
      startedInEnglish = sessionStorage.getItem(DONATION_LANG_SESSION_KEY) === "en";
    } catch {
      // Almacenamiento no disponible: se mantiene la versión en español.
    }
    if (!startedInEnglish) return;
    const query = searchParams.toString();
    router.replace(`${routePath("donationResult", "en")}${query ? `?${query}` : ""}`);
  }, [router, searchParams]);

  return null;
}
