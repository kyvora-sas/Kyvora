"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HeartHandshake, ShieldCheck, ArrowRight, AlertCircle, Info, Check, LoaderCircle, Lock } from "lucide-react";
import { wompiConfig } from "@/config/wompi";
import { useLanguage } from "@/context/LanguageContext";
import { DONATION_LANG_SESSION_KEY } from "@/i18n/donation-result-copy";
import { Container } from "@/components/ui";
import { KineticHeadline, MotionReveal } from "@/components/motion/MotionPrimitives";

const fieldClass =
  "w-full min-h-[48px] bg-[#080B12] border border-[#252D3A] rounded-xl px-3.5 py-3 text-base sm:text-sm text-white placeholder-[#8F9BB3]/60 transition-colors focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/30";

function StepHeading({ index, title, aside, id }: { index: number; title: string; aside?: string; id: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 id={id} className="flex items-center gap-3 font-display text-base sm:text-lg font-bold text-white">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#1677FF]/50 bg-[#1677FF]/10 text-xs font-mono text-[#5CA8FF]">
          {index}
        </span>
        {title}
      </h2>
      {aside && <span className="text-[11px] font-mono uppercase tracking-wider text-[#8F9BB3]">{aside}</span>}
    </div>
  );
}

export default function DonateSection({
  headingLevel = "h2",
}: {
  /** "h1" cuando la sección encabeza su propia página. */
  headingLevel?: "h1" | "h2";
} = {}) {
  const isPageHeading = headingLevel === "h1";
  const { t, copy, lp, language } = useLanguage();
  const [selectedTarget, setSelectedTarget] = useState<string>("general");
  const [selectedAmount, setSelectedAmount] = useState<number>(50000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [donorName, setDonorName] = useState<string>("");
  const [donorEmail, setDonorEmail] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [summaryVisible, setSummaryVisible] = useState<boolean>(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  const locale = copy.locale;
  const activeTarget = wompiConfig.targets.find((target) => target.id === selectedTarget) || wompiConfig.targets[0];
  const targetLoc = t.donate.targets.find((tg) => tg.id === selectedTarget);
  const activeTargetTitle = targetLoc?.title || activeTarget.title;
  const finalAmountCOP = isCustom ? Number(customAmount) || 0 : selectedAmount;
  const formattedTotal = `$${finalAmountCOP > 0 ? finalAmountCOP.toLocaleString(locale) : "0"} COP`;
  const canSubmit = !loading && finalAmountCOP >= wompiConfig.minAmountCOP;

  // La barra fija móvil se oculta cuando el resumen completo ya está a la vista.
  useEffect(() => {
    const node = summaryRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setSummaryVisible(entry.isIntersecting), {
      threshold: 0.25,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleSelectSuggested = (amount: number) => {
    setIsCustom(false);
    setSelectedAmount(amount);
    setCustomAmount("");
    setErrorMsg(null);
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 9);
    setIsCustom(digits.length > 0);
    setCustomAmount(digits);
    setErrorMsg(null);
  };

  const handleProceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (finalAmountCOP < wompiConfig.minAmountCOP) {
      setErrorMsg(`${t.donate.errorMinAmount} $${wompiConfig.minAmountCOP.toLocaleString(locale)} COP.`);
      return;
    }

    if (finalAmountCOP > wompiConfig.maxAmountCOP) {
      setErrorMsg(`${t.donate.errorMaxAmount} $${wompiConfig.maxAmountCOP.toLocaleString(locale)} COP.`);
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/donate/create-transaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amountCOP: finalAmountCOP,
          targetId: selectedTarget,
          donorName: donorName.trim() || undefined,
          donorEmail: donorEmail.trim() || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || t.donate.errorGeneric);
      }

      if (data.checkoutUrl) {
        // Idioma del aporte, para mostrar el resultado en el mismo idioma al volver de Wompi.
        // No altera la URL de retorno ni el checkout firmado.
        try {
          sessionStorage.setItem(DONATION_LANG_SESSION_KEY, language);
        } catch {
          // Almacenamiento no disponible: el resultado se mostrará en español.
        }
        // Redirigir al Checkout Web oficial de Wompi firmado por nuestro servidor
        window.location.href = data.checkoutUrl;
      } else {
        throw new Error(t.donate.errorGeneric);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : t.donate.errorGeneric;
      setErrorMsg(msg);
      setLoading(false);
    }
  };

  const submitLabel = loading ? t.donate.loadingBtn : t.donate.proceedBtn;

  return (
    <section id="donate" aria-labelledby="donate-heading" className="relative py-16 md:py-24 pb-32 lg:pb-24 bg-[#080B12] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(22,119,255,0.12),transparent_70%)]"
      />

      <Container className="relative z-10">
        {/* Encabezado */}
        <div className="mb-10 md:mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <MotionReveal immediate={isPageHeading} className="space-y-3">
            <div className="flex items-center gap-2.5 text-xs font-mono tracking-[0.18em] uppercase text-[#5CA8FF]">
              <HeartHandshake className="w-4 h-4 text-[#1677FF]" aria-hidden="true" />
              <span>{t.donate.badge}</span>
            </div>
            <KineticHeadline
              as={headingLevel}
              immediate={isPageHeading}
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white"
            >
              <span id="donate-heading">{t.donate.title}</span>
            </KineticHeadline>
          </MotionReveal>
          <MotionReveal immediate={isPageHeading} delay={0.06} className="lg:max-w-md">
            <p className="text-[#9AA5B8] text-sm sm:text-base font-light leading-relaxed">{t.donate.subtitle}</p>
          </MotionReveal>
        </div>

        <form
          id="donate-form"
          onSubmit={handleProceedToPayment}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
        >
          {/* Pasos */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Destino */}
            <fieldset aria-labelledby="donate-target-label" className="rounded-3xl border border-[#252D3A] bg-[#0D121D] p-5 sm:p-6 space-y-4">
              <StepHeading index={1} id="donate-target-label" title={copy.donate.stepDestination} aside={t.donate.step1Badge} />
              <div className="grid sm:grid-cols-2 gap-3">
                {wompiConfig.targets.map((target) => {
                  const isSelected = selectedTarget === target.id;
                  const loc = t.donate.targets.find((tg) => tg.id === target.id);
                  return (
                    <button
                      key={target.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedTarget(target.id)}
                      className={`relative p-4 rounded-2xl text-left border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B85FF] ${
                        isSelected
                          ? "bg-[#1677FF]/[0.10] border-[#1677FF]/70"
                          : "bg-[#080B12] border-[#252D3A] hover:border-[#2B85FF]/40"
                      }`}
                    >
                      <span className="flex items-start justify-between gap-3 mb-1.5">
                        <span className="font-semibold text-sm text-white leading-snug">{loc?.title || target.title}</span>
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            isSelected ? "border-[#1677FF] bg-[#1677FF] text-white" : "border-[#3A4456]"
                          }`}
                        >
                          {isSelected && <Check className="h-3 w-3" />}
                        </span>
                      </span>
                      <span className="block text-xs text-[#9AA5B8] font-light leading-relaxed">
                        {loc?.description || target.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 2. Importe */}
            <fieldset aria-labelledby="donate-amount-label" className="rounded-3xl border border-[#252D3A] bg-[#0D121D] p-5 sm:p-6 space-y-4">
              <StepHeading index={2} id="donate-amount-label" title={copy.donate.stepAmount} aside="COP" />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {wompiConfig.suggestedAmounts.map((opt) => {
                  const isSelected = !isCustom && selectedAmount === opt.amountCOP;
                  return (
                    <button
                      key={opt.amountCOP}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectSuggested(opt.amountCOP)}
                      className={`min-h-[60px] py-3 px-3 rounded-2xl text-center border font-mono font-bold text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B85FF] ${
                        isSelected
                          ? "bg-[#1677FF] text-white border-[#1677FF] shadow-lg shadow-[#1677FF]/25"
                          : "bg-[#080B12] text-[#AFC4E8] border-[#252D3A] hover:border-[#2B85FF]/40 hover:text-white"
                      }`}
                    >
                      <span>${opt.amountCOP.toLocaleString(locale)}</span>
                      {opt.popular && (
                        <span
                          className={`block text-[10px] uppercase tracking-widest font-sans mt-0.5 font-normal ${
                            isSelected ? "text-white/85" : "text-[#5CA8FF]"
                          }`}
                        >
                          {t.donate.popularBadge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div
                className={`flex items-center gap-3 rounded-2xl border bg-[#080B12] px-4 min-h-[56px] transition-colors focus-within:ring-2 focus-within:ring-[#1677FF]/30 ${
                  isCustom ? "border-[#1677FF]" : "border-[#252D3A]"
                }`}
              >
                <label htmlFor="donate-custom-amount" className="text-xs sm:text-sm font-mono text-[#9AA5B8] shrink-0">
                  {t.donate.customAmountLabel}
                </label>
                <span className="font-mono text-[#8F9BB3]" aria-hidden="true">
                  $
                </span>
                <input
                  id="donate-custom-amount"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="30000"
                  value={customAmount}
                  onChange={handleCustomChange}
                  aria-describedby="donate-custom-hint"
                  className="min-w-0 flex-1 bg-transparent py-3 text-base text-white font-mono outline-none placeholder-[#8F9BB3]/50"
                />
              </div>
              <p id="donate-custom-hint" className="text-xs font-mono text-[#8F9BB3]">
                {t.donate.customMinText}
              </p>
            </fieldset>

            {/* 3. Datos opcionales */}
            <fieldset aria-labelledby="donate-donor-label" className="rounded-3xl border border-[#252D3A] bg-[#0D121D] p-5 sm:p-6 space-y-4">
              <StepHeading index={3} id="donate-donor-label" title={copy.donate.stepDonor} aside={copy.donate.optional} />
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="donor-name" className="block text-xs font-mono uppercase tracking-[0.12em] text-[#AFC4E8]">
                    {copy.donate.donorNameLabel}
                  </label>
                  <input
                    id="donor-name"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    placeholder={t.donate.donorNamePlaceholder}
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="donor-email" className="block text-xs font-mono uppercase tracking-[0.12em] text-[#AFC4E8]">
                    {copy.donate.donorEmailLabel}
                  </label>
                  <input
                    id="donor-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    maxLength={120}
                    placeholder={t.donate.donorEmailPlaceholder}
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className={fieldClass}
                  />
                </div>
              </div>
            </fieldset>
          </div>

          {/* Resumen y pago */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              ref={summaryRef}
              className="rounded-3xl border border-[#1677FF]/40 bg-gradient-to-b from-[#101A2E] to-[#0D121D] p-5 sm:p-7 space-y-5 shadow-2xl shadow-black/50"
            >
              <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#9AA5B8]">{copy.donate.summaryTitle}</h2>

              <div className="space-y-1">
                <span className="block text-xs text-[#9AA5B8]">{t.donate.totalLabel}</span>
                <output
                  htmlFor="donate-custom-amount"
                  aria-live="polite"
                  className="block font-mono text-3xl sm:text-4xl font-bold tracking-tight text-white"
                >
                  {formattedTotal}
                </output>
              </div>

              <dl className="space-y-3 text-sm border-y border-[#252D3A] py-4">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#9AA5B8] shrink-0">{t.donate.targetAssignedLabel}</dt>
                  <dd className="text-white text-right font-medium">{activeTargetTitle}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#9AA5B8] shrink-0">{t.donate.gatewayLabel}</dt>
                  <dd className="text-white text-right flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    {t.donate.gatewayName}
                  </dd>
                </div>
              </dl>

              {errorMsg && (
                <div role="alert" className="p-4 rounded-xl bg-red-500/10 border border-red-500/25 text-red-300 text-sm flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={!canSubmit}
                className="w-full min-h-[54px] px-6 bg-[#1677FF] hover:bg-[#2B85FF] text-white font-bold text-sm uppercase tracking-wider rounded-xl transition-colors shadow-xl shadow-[#1677FF]/30 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D121D] focus-visible:ring-[#2B85FF]"
              >
                {loading && <LoaderCircle className="w-4 h-4 animate-spin" aria-hidden="true" />}
                <span>{submitLabel}</span>
                {!loading && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
              </button>

              <p className="flex items-start gap-2 text-xs text-[#9AA5B8] leading-relaxed">
                <Lock className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#5CA8FF]" aria-hidden="true" />
                <span>{copy.donate.secureNote}</span>
              </p>

              <div className="rounded-xl bg-[#080B12]/70 border border-[#252D3A] p-3.5 text-[11px] text-[#9AA5B8] leading-relaxed font-light flex items-start gap-2">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  <strong className="text-[#AFC4E8] font-medium">{copy.donate.legalNoticeLabel}:</strong> {t.donate.legalNotice}{" "}
                  <Link href={lp("/legal/donate")} className="text-[#5CA8FF] underline underline-offset-2">
                    {t.donate.donateConditionsLink}
                  </Link>{" "}
                  {copy.donate.and}{" "}
                  <Link href={lp("/legal/pagos-reversiones")} className="text-[#5CA8FF] underline underline-offset-2">
                    {t.donate.reversalsPolicyLink}
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </form>
      </Container>

      {/* Barra de pago fija en móvil (se oculta cuando el resumen ya es visible) */}
      <div
        aria-hidden={summaryVisible}
        className={`lg:hidden fixed inset-x-0 bottom-0 z-30 border-t border-[#252D3A] bg-[#080B12]/95 backdrop-blur-xl px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 ${
          summaryVisible ? "translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-[#9AA5B8]">
              {copy.donate.stickyTotal}
            </span>
            <span className="block font-mono text-lg font-bold text-white truncate">{formattedTotal}</span>
          </div>
          <button
            type="submit"
            form="donate-form"
            disabled={!canSubmit}
            tabIndex={summaryVisible ? -1 : 0}
            className="min-h-[48px] shrink-0 rounded-xl bg-[#1677FF] hover:bg-[#2B85FF] px-5 text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5CA8FF]"
          >
            {loading ? <LoaderCircle className="w-4 h-4 animate-spin" aria-hidden="true" /> : <Lock className="w-4 h-4" aria-hidden="true" />}
            <span>{copy.donate.stickyCta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
