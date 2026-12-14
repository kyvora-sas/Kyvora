import type { Language } from "@/i18n/translations";

/**
 * Textos de la página de resultado del aporte (retorno de Wompi).
 *
 * Los mensajes de error de `/api/donate/status` llegan en español. En español se
 * muestran tal cual (comportamiento original); en inglés se traducen a partir del
 * `code` que la API devuelve, sin modificar la API.
 */
export interface DonationResultCopy {
  dateLocale: string;
  numberLocale: string;
  backToSite: string;
  switchLanguage: { label: string; ariaLabel: string };
  loading: { title: string; text: string };
  errors: {
    missingReference: string;
    verifyFailed: string;
    generic: string;
    byCode: Record<string, string>;
  };
  mismatch: {
    eyebrow: string;
    title: string;
    requestedReference: string;
    retryWithOtherId: string;
    backToSupport: string;
  };
  failure: {
    titleDatabase: string;
    titleDefault: string;
    manualQuestion: string;
    manualPlaceholder: string;
    verifyId: string;
    retry: string;
    contactSupport: string;
  };
  approved: {
    eyebrow: string;
    title: (name: string) => string;
    anonymousName: string;
    text: string;
    reference: string;
    amount: string;
    target: string;
    date: string;
    backHome: string;
    terms: string;
  };
  pending: {
    eyebrow: string;
    title: string;
    text: string;
    reference: string;
    amount: string;
    polling: (attempt: number, max: number) => string;
    pollingPaused: string;
    doNotRepeat: string;
    refresh: string;
    backHome: string;
    syncQuestion: string;
    syncText: string;
    syncPlaceholder: string;
    syncId: string;
  };
  rejected: {
    eyebrow: Record<"DECLINED" | "VOIDED" | "ERROR", string>;
    title: string;
    text: string;
    tryAgain: string;
    backHome: string;
  };
  footer: string;
}

export const donationResultCopy: Record<Language, DonationResultCopy> = {
  es: {
    dateLocale: "es-CO",
    numberLocale: "es-CO",
    backToSite: "Volver a KYVORA",
    switchLanguage: { label: "EN", ariaLabel: "View this result in English" },
    loading: {
      title: "Consultando estado seguro con el servidor...",
      text: "Verificando la firma y confirmación oficial de Wompi Colombia. No recargues la página.",
    },
    errors: {
      missingReference: "No se proporcionó una referencia válida de transacción.",
      verifyFailed: "No fue posible verificar el estado de la transacción en el servidor.",
      generic: "Error al verificar la transacción.",
      // En español se usa el mensaje del servidor, que ya está en español.
      byCode: {},
    },
    mismatch: {
      eyebrow: "Discrepancia de Referencia",
      title: "Identificador no corresponde a la donación",
      requestedReference: "Referencia consultada:",
      retryWithOtherId: "Reintentar con otro ID de Wompi",
      backToSupport: "Volver a Donaciones",
    },
    failure: {
      titleDatabase: "Intermitencia temporal de conexión",
      titleDefault: "No pudimos verificar la transacción",
      manualQuestion: "¿Realizaste el pago y dispones del ID de transacción de Wompi?",
      manualPlaceholder: "ID de Wompi (ej. 12238322-1793154198-31335)",
      verifyId: "Verificar ID",
      retry: "Reintentar verificación",
      contactSupport: "Contactar soporte",
    },
    approved: {
      eyebrow: "Aporte Verificado y Aprobado",
      title: (name) => `¡Gracias por tu apoyo, ${name}!`,
      anonymousName: "Anónimo",
      text: "Tu aporte voluntario ha sido procesado de manera exitosa y ya se encuentra asignado a los recursos del laboratorio.",
      reference: "Referencia:",
      amount: "Importe:",
      target: "Destino:",
      date: "Fecha:",
      backHome: "Volver al portal principal",
      terms: "Condiciones del aporte",
    },
    pending: {
      eyebrow: "Transacción Pendiente de Confirmación",
      title: "Tu pago está siendo procesado",
      text: "Si pagaste con PSE o corresponsal bancario, la entidad financiera puede tardar unos minutos en confirmar el abono. Guardaremos tu referencia y la actualizaremos automáticamente tan pronto Wompi nos notifique.",
      reference: "Referencia:",
      amount: "Importe:",
      polling: (attempt, max) => `Comprobando confirmación oficial... (Intento ${attempt}/${max})`,
      pollingPaused: "Comprobación automática pausada. Pulsa «Actualizar estado» para reintentar.",
      doNotRepeat: "⚠️ Por favor, no repitas el aporte mientras la entidad bancaria o pasarela procesa la transacción.",
      refresh: "Actualizar estado",
      backHome: "Volver al inicio",
      syncQuestion: "¿Completaste el pago en el checkout de Wompi?",
      syncText:
        "Si dispones del ID de transacción de Wompi (indicado en el comprobante en pantalla o en tu panel), puedes ingresarlo para sincronizar la confirmación oficial de forma inmediata:",
      syncPlaceholder: "ID de Wompi (ej. 179315-1234567890-12345)",
      syncId: "Sincronizar ID",
    },
    rejected: {
      eyebrow: {
        DECLINED: "Pago Rechazado",
        VOIDED: "Transacción Cancelada",
        ERROR: "Error en la Transacción",
      },
      title: "No fue posible completar el aporte",
      text: "La entidad bancaria o pasarela no autorizó el cargo. No se ha debitado ningún valor de tu cuenta o el monto fue reintegrado según las políticas de tu banco.",
      tryAgain: "Intentar nuevamente",
      backHome: "Volver al inicio",
    },
    footer: "Wompi Colombia Checkout Seguro",
  },
  en: {
    dateLocale: "en-US",
    numberLocale: "en-US",
    backToSite: "Back to KYVORA",
    switchLanguage: { label: "ES", ariaLabel: "Ver este resultado en español" },
    loading: {
      title: "Checking the secure status with our server...",
      text: "Verifying Wompi Colombia's signature and official confirmation. Please don't reload the page.",
    },
    errors: {
      missingReference: "No valid transaction reference was provided.",
      verifyFailed: "We couldn't verify the transaction status on the server.",
      generic: "Error verifying the transaction.",
      byCode: {
        RATE_LIMIT_EXCEEDED: "You've reached the status check limit for now. Please wait a moment and try again.",
        MISSING_QUERY_PARAMETERS: "A transaction reference or ID is required.",
        TRANSACTION_ALREADY_BOUND: "The Wompi transaction ID you entered is already linked to another contribution.",
        REFERENCE_MISMATCH: "The Wompi transaction ID you entered doesn't match the reference being checked.",
        CURRENCY_MISMATCH: "The currency reported by Wompi doesn't match the one recorded for this contribution.",
        AMOUNT_MISMATCH: "The amount reported by Wompi doesn't match the amount recorded on our server.",
        DATABASE_ERROR: "We couldn't verify the transaction because of a temporary database connection issue.",
        REFERENCE_NOT_FOUND: "Transaction not found in our system.",
        TRANSACTION_NOT_FOUND: "Transaction not found in our system.",
        INTERNAL_SERVER_ERROR: "There was an error checking the transaction status.",
      },
    },
    mismatch: {
      eyebrow: "Reference Mismatch",
      title: "This ID doesn't match the contribution",
      requestedReference: "Reference checked:",
      retryWithOtherId: "Try another Wompi ID",
      backToSupport: "Back to Support",
    },
    failure: {
      titleDatabase: "Temporary connection issue",
      titleDefault: "We couldn't verify the transaction",
      manualQuestion: "Did you complete the payment and have the Wompi transaction ID?",
      manualPlaceholder: "Wompi ID (e.g. 12238322-1793154198-31335)",
      verifyId: "Verify ID",
      retry: "Retry verification",
      contactSupport: "Contact support",
    },
    approved: {
      eyebrow: "Contribution Verified and Approved",
      title: (name) => `Thank you for your support, ${name}!`,
      anonymousName: "Anonymous",
      text: "Your voluntary contribution was processed successfully and has been allocated to the lab's resources.",
      reference: "Reference:",
      amount: "Amount:",
      target: "Destination:",
      date: "Date:",
      backHome: "Back to the main site",
      terms: "Contribution terms",
    },
    pending: {
      eyebrow: "Transaction Pending Confirmation",
      title: "Your payment is being processed",
      text: "If you paid with PSE or through a banking agent, the financial institution may take a few minutes to confirm the payment. We'll keep your reference and update it automatically as soon as Wompi notifies us.",
      reference: "Reference:",
      amount: "Amount:",
      polling: (attempt, max) => `Checking official confirmation... (Attempt ${attempt}/${max})`,
      pollingPaused: "Automatic checking paused. Press “Refresh status” to try again.",
      doNotRepeat: "⚠️ Please don't repeat the contribution while the bank or payment gateway processes the transaction.",
      refresh: "Refresh status",
      backHome: "Back to home",
      syncQuestion: "Did you complete the payment in Wompi's checkout?",
      syncText:
        "If you have the Wompi transaction ID (shown on the on-screen receipt or in your dashboard), you can enter it to sync the official confirmation right away:",
      syncPlaceholder: "Wompi ID (e.g. 179315-1234567890-12345)",
      syncId: "Sync ID",
    },
    rejected: {
      eyebrow: {
        DECLINED: "Payment Declined",
        VOIDED: "Transaction Voided",
        ERROR: "Transaction Error",
      },
      title: "We couldn't complete the contribution",
      text: "The bank or payment gateway didn't authorize the charge. No amount was debited from your account, or it was refunded according to your bank's policies.",
      tryAgain: "Try again",
      backHome: "Back to home",
    },
    footer: "Wompi Colombia Secure Checkout",
  },
};

/** Clave de sesión con el idioma en que se inició el aporte (se lee al volver de Wompi). */
export const DONATION_LANG_SESSION_KEY = "kyvora_donation_lang";
