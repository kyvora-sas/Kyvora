"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Clock, XCircle, ArrowLeft, RefreshCw, ShieldAlert, HeartHandshake } from "lucide-react";
import logoImg from "@/img/logo.png";
import { siteConfig } from "@/config/site";
import { wompiConfig } from "@/config/wompi";
import { parseWompiReturnParams } from "@/lib/wompi-url";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/i18n/translations";
import { routePath } from "@/i18n/routes";
import { DONATION_LANG_SESSION_KEY, donationResultCopy, type DonationResultCopy } from "@/i18n/donation-result-copy";

interface TransactionStatusResponse {
  reference: string;
  status: "APPROVED" | "PENDING" | "DECLINED" | "VOIDED" | "ERROR";
  amountCOP: number;
  currency: string;
  targetTitle: string;
  createdAt: string;
  donorName: string;
}

interface VerificationError {
  message: string;
  code?: string;
  requestedReference?: string;
  actualReference?: string;
}

function buildStatusQuery(reference: string, wompiId: string): string {
  const params = new URLSearchParams();
  if (reference) params.set("reference", reference);
  if (wompiId) params.set("id", wompiId);
  return params.toString();
}

/**
 * Mensaje visible de un error de verificación. En español se conserva el mensaje del
 * servidor (comportamiento original); en inglés se traduce por `code`.
 */
function localizedErrorMessage(
  copy: DonationResultCopy,
  serverMessage: string | undefined,
  code: string | undefined,
  fallback: string
): string {
  const translated = code ? copy.errors.byCode[code] : undefined;
  if (translated) return translated;
  if (Object.keys(copy.errors.byCode).length === 0 && serverMessage) return serverMessage;
  return fallback;
}

/** El título del destino llega en español desde la API; se localiza por su id de configuración. */
function localizedTargetTitle(title: string, language: "es" | "en"): string {
  if (language === "es") return title;
  const target = wompiConfig.targets.find((tg) => tg.title === title);
  const localized = target ? translations.en.donate.targets.find((tg) => tg.id === target.id) : undefined;
  return localized?.title || title;
}

/**
 * Verificación del resultado de un aporte tras el retorno de Wompi. La lógica de
 * consulta a `/api/donate/status` es la original; solo los textos dependen del idioma.
 */
function alternateResultPath(language: "es" | "en"): string {
  return routePath("donationResult", language === "es" ? "en" : "es");
}

export default function DonationResult() {
  const { language } = useLanguage();
  const copy = donationResultCopy[language];
  const homeHref = routePath("home", language);
  const supportHref = routePath("support", language);
  const contactHref = routePath("contact", language);
  const donateTermsHref = routePath("legalDonate", language);
  const searchParams = useSearchParams();
  const { reference: parsedRef, transactionId: parsedId } = parseWompiReturnParams(searchParams);
  const reference = parsedRef || "";
  const initialWompiId = parsedId || "";
  const hasRef = Boolean(reference || initialWompiId);

  const [loading, setLoading] = useState(hasRef);
  const [data, setData] = useState<TransactionStatusResponse | null>(null);
  const [currentWompiId, setCurrentWompiId] = useState(initialWompiId);
  const [manualWompiId, setManualWompiId] = useState("");
  const [pollCount, setPollCount] = useState(0);
  const MAX_POLLS = 5;
  const [error, setError] = useState<VerificationError | null>(
    hasRef ? null : { message: copy.errors.missingReference }
  );

  useEffect(() => {
    if (!hasRef) return;

    let ignore = false;

    const query = buildStatusQuery(reference, initialWompiId);

    fetch(`/api/donate/status?${query}`, { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) {
          const errJson = await res.json().catch(() => ({}));
          const errObj: VerificationError = {
            message: localizedErrorMessage(copy, errJson.error, errJson.code, copy.errors.verifyFailed),
            code: errJson.code,
            requestedReference: errJson.requestedReference,
            actualReference: errJson.actualReference,
          };
          throw errObj;
        }
        return res.json();
      })
      .then((statusData) => {
        if (!ignore) {
          setData(statusData);
          setError(null);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!ignore) {
          if (err && typeof err === "object" && "message" in err) {
            setError(err as VerificationError);
          } else {
            setError({ message: copy.errors.generic });
          }
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
    // `copy` depende solo del idioma del layout, que no cambia durante la vida de la página.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reference, initialWompiId, hasRef]);

  // Actualización automática limitada para transacciones en estado PENDING
  useEffect(() => {
    if (data?.status !== "PENDING" || pollCount >= MAX_POLLS) {
      return;
    }

    const timer = setTimeout(() => {
      const activeId = currentWompiId || initialWompiId;
      const query = buildStatusQuery(reference, activeId);

      fetch(`/api/donate/status?${query}`, { cache: "no-store" })
        .then(async (res) => {
          if (!res.ok) return;
          const statusData = await res.json();
          setData(statusData);
          setPollCount((prev) => prev + 1);
        })
        .catch(() => {
          setPollCount((prev) => prev + 1);
        });
    }, 4000);

    return () => clearTimeout(timer);
  }, [data?.status, pollCount, reference, currentWompiId, initialWompiId]);

  const fetchStatus = (overrideId?: string) => {
    setLoading(true);
    setError(null);
    const activeId = overrideId !== undefined ? overrideId : currentWompiId;
    const query = buildStatusQuery(reference, activeId);

    fetch(`/api/donate/status?${query}`, { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) {
          const errJson = await res.json().catch(() => ({}));
          const errObj: VerificationError = {
            message: localizedErrorMessage(copy, errJson.error, errJson.code, copy.errors.verifyFailed),
            code: errJson.code,
            requestedReference: errJson.requestedReference,
            actualReference: errJson.actualReference,
          };
          throw errObj;
        }
        return res.json();
      })
      .then((statusData) => {
        setData(statusData);
        setError(null);
        if (overrideId) {
          setCurrentWompiId(overrideId);
        }
      })
      .catch((err: unknown) => {
        if (err && typeof err === "object" && "message" in err) {
          setError(err as VerificationError);
        } else {
          setError({ message: copy.errors.generic });
        }
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-[var(--color-accent)] selection:text-white">
      {/* Top Header */}
      <header className="border-b border-white/10 bg-surface/80 backdrop-blur-md px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href={homeHref} className="flex items-center gap-2">
            <Image src={logoImg} alt="KYVORA Logo" width={110} height={36} className="object-contain" priority />
          </Link>
          <div className="flex items-center gap-4">
            <a
              href={`${alternateResultPath(language)}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`}
              hrefLang={language === "es" ? "en" : "es"}
              lang={language === "es" ? "en" : "es"}
              aria-label={copy.switchLanguage.ariaLabel}
              onClick={() => {
                // Respeta la elección manual: evita que la redirección automática devuelva al otro idioma.
                try {
                  sessionStorage.setItem(DONATION_LANG_SESSION_KEY, language === "es" ? "en" : "es");
                } catch {
                  // Almacenamiento no disponible
                }
              }}
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-white/10 px-2.5 text-xs font-mono text-foreground-muted hover:text-white"
            >
              {copy.switchLanguage.label}
            </a>
            <Link
              href={homeHref}
              className="text-xs font-mono uppercase tracking-wider text-foreground-muted hover:text-white flex items-center gap-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.backToSite}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Status Container */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-6 py-16 md:py-24 flex flex-col justify-center">
        {loading ? (
          <div className="bg-surface p-8 md:p-12 rounded-2xl border border-white/10 text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/30 flex items-center justify-center text-[var(--color-accent-cyan)] animate-spin">
              <RefreshCw className="w-8 h-8" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              {copy.loading.title}
            </h1>
            <p className="text-foreground-muted text-sm max-w-md mx-auto">
              {copy.loading.text}
            </p>
          </div>
        ) : error ? (
          error.code === "REFERENCE_MISMATCH" ? (
            <div className="bg-surface p-8 md:p-12 rounded-2xl border border-amber-500/30 text-center space-y-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <ShieldAlert className="w-9 h-9" />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
                  {copy.mismatch.eyebrow}
                </span>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                  {copy.mismatch.title}
                </h1>
              </div>
              <p className="text-foreground-muted text-sm max-w-lg mx-auto leading-relaxed">
                {error.message}
              </p>

              <div className="bg-background/80 p-5 rounded-xl border border-white/5 text-left text-xs sm:text-sm space-y-2 font-mono max-w-lg mx-auto">
                <div className="flex flex-col sm:flex-row justify-between gap-1">
                  <span className="text-foreground-muted">{copy.mismatch.requestedReference}</span>
                  <span className="text-white font-medium">{error.requestedReference || reference}</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
                <button
                  onClick={() => {
                    setError(null);
                    setManualWompiId("");
                    fetchStatus("");
                  }}
                  className="px-6 py-3 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>{copy.mismatch.retryWithOtherId}</span>
                </button>
                <Link
                  href={supportHref}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm transition-colors flex items-center justify-center"
                >
                  <span>{copy.mismatch.backToSupport}</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="bg-surface p-8 md:p-12 rounded-2xl border border-red-500/20 text-center space-y-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                {error.code === "DATABASE_ERROR"
                  ? copy.failure.titleDatabase
                  : copy.failure.titleDefault}
              </h1>
              <p className="text-foreground-muted text-sm max-w-md mx-auto">
                {error.message}
              </p>

              {/* Sincronización manual en caso de error de búsqueda */}
              <div className="mt-4 pt-4 border-t border-white/5 text-left text-xs text-foreground-muted space-y-3 max-w-md mx-auto">
                <p className="font-semibold text-white/90 text-center">
                  {copy.failure.manualQuestion}
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={manualWompiId}
                    onChange={(e) => setManualWompiId(e.target.value.trim())}
                    placeholder={copy.failure.manualPlaceholder}
                    aria-label={copy.failure.manualPlaceholder}
                    className="flex-1 px-3 py-2 bg-background border border-white/10 rounded-lg text-white font-mono text-xs focus:outline-none focus:border-[var(--color-accent)]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (manualWompiId) {
                        fetchStatus(manualWompiId);
                      }
                    }}
                    disabled={!manualWompiId}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
                  >
                    {copy.failure.verifyId}
                  </button>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
                <button
                  onClick={() => fetchStatus()}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>{copy.failure.retry}</span>
                </button>
                <Link
                  href={contactHref}
                  className="px-6 py-3 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white rounded-lg text-sm font-semibold transition-colors flex items-center justify-center"
                >
                  {copy.failure.contactSupport}
                </Link>
              </div>
            </div>
          )
        ) : data?.status === "APPROVED" ? (
          <div className="bg-surface p-8 md:p-12 rounded-2xl border border-emerald-500/30 text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                {copy.approved.eyebrow}
              </span>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
                {copy.approved.title(
                  data.donorName === "Anónimo" ? copy.approved.anonymousName : data.donorName
                )}
              </h1>
            </div>
            <p className="text-foreground-muted text-base max-w-md mx-auto leading-relaxed">
              {copy.approved.text}
            </p>

            <div className="bg-background/80 p-6 rounded-xl border border-white/5 text-left text-sm space-y-3 font-mono">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-foreground-muted">{copy.approved.reference}</span>
                <span className="text-white font-bold">{data.reference}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-foreground-muted">{copy.approved.amount}</span>
                <span className="text-emerald-400 font-bold">${data.amountCOP.toLocaleString(copy.numberLocale)} COP</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-foreground-muted">{copy.approved.target}</span>
                <span className="text-white text-right">{localizedTargetTitle(data.targetTitle, language)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground-muted">{copy.approved.date}</span>
                <span className="text-white">{new Date(data.createdAt).toLocaleString(copy.dateLocale)}</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href={homeHref}
                className="px-8 py-3.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <span>{copy.approved.backHome}</span>
              </Link>
              <Link
                href={donateTermsHref}
                className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-foreground-muted hover:text-white rounded-lg text-sm transition-colors flex items-center justify-center"
              >
                {copy.approved.terms}
              </Link>
            </div>
          </div>
        ) : data?.status === "PENDING" ? (
          <div className="bg-surface p-8 md:p-12 rounded-2xl border border-amber-500/30 text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Clock className="w-9 h-9" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
                {copy.pending.eyebrow}
              </span>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
                {copy.pending.title}
              </h1>
            </div>
            <p className="text-foreground-muted text-sm max-w-md mx-auto leading-relaxed">
              {copy.pending.text}
            </p>

            <div className="bg-background/80 p-5 rounded-xl border border-white/5 text-left text-sm space-y-2 font-mono">
              <div className="flex justify-between">
                <span className="text-foreground-muted">{copy.approved.reference}</span>
                <span className="text-white">{data.reference}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground-muted">{copy.approved.amount}</span>
                <span className="text-white">${data.amountCOP.toLocaleString(copy.numberLocale)} COP</span>
              </div>
            </div>

            {/* Indicador de comprobación automática y advertencia para no repetir el pago */}
            <div className="space-y-3 pt-1">
              {pollCount < MAX_POLLS ? (
                <div className="flex items-center justify-center gap-2 text-xs font-mono text-[var(--color-accent-cyan)] bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 py-1.5 px-3 rounded-full w-fit mx-auto">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>{copy.pending.polling(pollCount + 1, MAX_POLLS)}</span>
                </div>
              ) : (
                <div className="text-xs text-foreground-muted font-mono bg-white/5 py-1 px-3 rounded-full w-fit mx-auto">
                  {copy.pending.pollingPaused}
                </div>
              )}
              <p className="text-amber-400/90 text-xs font-medium bg-amber-500/10 border border-amber-500/20 py-2.5 px-4 rounded-lg max-w-md mx-auto leading-relaxed">
                {copy.pending.doNotRepeat}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={() => fetchStatus()}
                className="px-6 py-3 bg-amber-500 text-black font-semibold rounded-lg text-sm hover:bg-amber-400 transition-colors flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{copy.pending.refresh}</span>
              </button>
              <Link
                href={homeHref}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm transition-colors flex items-center justify-center"
              >
                {copy.pending.backHome}
              </Link>
            </div>

            {/* Sincronización con ID de Wompi para comprobación inmediata */}
            <div className="mt-6 pt-6 border-t border-white/5 text-left text-xs text-foreground-muted space-y-3">
              <p className="font-semibold text-white/90">
                {copy.pending.syncQuestion}
              </p>
              <p>
                {copy.pending.syncText}
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={manualWompiId}
                  onChange={(e) => setManualWompiId(e.target.value.trim())}
                  placeholder={copy.pending.syncPlaceholder}
                  aria-label={copy.pending.syncPlaceholder}
                  className="flex-1 px-3 py-2 bg-background border border-white/10 rounded-lg text-white font-mono text-xs focus:outline-none focus:border-[var(--color-accent)]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (manualWompiId) {
                      fetchStatus(manualWompiId);
                    }
                  }}
                  disabled={!manualWompiId}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
                >
                  {copy.pending.syncId}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-surface p-8 md:p-12 rounded-2xl border border-red-500/30 text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
              <XCircle className="w-9 h-9" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-red-400">
                {copy.rejected.eyebrow[data?.status === "DECLINED" || data?.status === "ERROR" ? data.status : "VOIDED"]}
              </span>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
                {copy.rejected.title}
              </h1>
            </div>
            <p className="text-foreground-muted text-sm max-w-md mx-auto leading-relaxed">
              {copy.rejected.text}
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href={supportHref}
                className="px-6 py-3 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>{copy.rejected.tryAgain}</span>
              </Link>
              <Link
                href={homeHref}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm transition-colors flex items-center justify-center"
              >
                {copy.rejected.backHome}
              </Link>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-foreground-muted font-mono">
        © {new Date().getFullYear()} {siteConfig.name} · {copy.footer}
      </footer>
    </div>
  );
}
