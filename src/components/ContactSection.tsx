"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { MessageCircle, Mail, CheckCircle2, AlertCircle, Send, ArrowUpRight, LoaderCircle } from "lucide-react";
import { GithubIcon, InstagramIcon } from "@/components/SocialIcons";
import { siteConfig, whatsappHref } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { Container } from "@/components/ui";
import { KineticHeadline, MotionReveal } from "@/components/motion/MotionPrimitives";
import {
  getSelectedContactServiceServerSnapshot,
  getSelectedContactServiceSnapshot,
  setSelectedContactService,
  subscribeContactService,
  type ContactServiceOption,
} from "@/lib/service-selection";

const DESCRIPTION_MAX = 3000;

type FormStatus = "idle" | "loading" | "success" | "error";

const inputClass =
  "w-full min-h-[48px] bg-[#080B12] border border-[#252D3A] rounded-xl px-3.5 py-3 text-base sm:text-sm text-white placeholder-[#8F9BB3]/60 transition-colors focus:border-[#1677FF] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/30 disabled:opacity-60";

const labelClass = "block text-xs font-mono uppercase tracking-[0.12em] text-[#AFC4E8]";

export default function ContactSection({
  headingLevel = "h2",
}: {
  /** "h1" cuando la sección encabeza su propia página. */
  headingLevel?: "h1" | "h2";
} = {}) {
  const isPageHeading = headingLevel === "h1";
  const { t, copy, lp, language } = useLanguage();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [descriptionLength, setDescriptionLength] = useState(0);
  const statusRef = useRef<HTMLDivElement>(null);
  const selectedService = useSyncExternalStore(
    subscribeContactService,
    getSelectedContactServiceSnapshot,
    getSelectedContactServiceServerSnapshot
  );

  const messageForCode = (code: unknown, httpStatus: number): string => {
    switch (code) {
      case "EMAIL_NOT_CONFIGURED":
        return copy.contact.errorNotConfigured;
      case "DELIVERY_FAILED":
        return copy.contact.errorDelivery;
      case "RATE_LIMITED":
        return copy.contact.errorRateLimited;
      case "CONSENT_REQUIRED":
        return t.contact.form.errorRequiredTerms;
      case "VALIDATION":
        return copy.contact.errorValidation;
      default:
        if (httpStatus === 429) return copy.contact.errorRateLimited;
        if (httpStatus === 503) return copy.contact.errorNotConfigured;
        return copy.contact.errorDelivery;
    }
  };

  const showError = (message: string) => {
    setStatus("error");
    setErrorMessage(message);
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const payload = {
      nombre: formData.get("nombre"),
      email: formData.get("email"),
      tipoProyecto: formData.get("tipoProyecto"),
      descripcion: formData.get("descripcion"),
      presupuesto: formData.get("presupuesto"),
      website_hp: formData.get("website_hp"), // Trampa anti-spam (honeypot)
      aceptaPolitica: formData.get("aceptaPolitica") === "on",
    };

    if (!payload.aceptaPolitica) {
      showError(t.contact.form.errorRequiredTerms);
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    let response: Response;
    try {
      response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      showError(copy.contact.errorNetwork);
      return;
    }

    let result: { success?: unknown; code?: unknown } | null = null;
    try {
      result = await response.json();
    } catch {
      result = null;
    }

    // Solo se confirma el envío si el servidor lo reporta explícitamente como entregado.
    if (response.ok && result?.success === true) {
      setStatus("success");
      form.reset();
      setDescriptionLength(0);
      setSelectedContactService("");
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }

    showError(messageForCode(result?.code, response.status));
  };

  const isLoading = status === "loading";

  return (
    <section
      id="contacto"
      aria-labelledby="contact-heading"
      className="relative py-16 md:py-24 bg-[#080B12] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(22,119,255,0.12),transparent_70%)]"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-x-14 lg:gap-y-10">
          {/* Encabezado y canales rápidos */}
          <div className="lg:col-span-5 space-y-8">
            <MotionReveal immediate={isPageHeading} className="space-y-4">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono tracking-[0.18em] uppercase text-[#5CA8FF]">
                <span className="w-2 h-2 rounded-full bg-[#1677FF]" aria-hidden="true" />
                <span>{t.contact.badge}</span>
              </div>
              <KineticHeadline
                as={headingLevel}
                immediate={isPageHeading}
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.05]"
              >
                <span id="contact-heading">{t.contact.title}</span>
              </KineticHeadline>
              <p className="text-[#AFC4E8] text-base sm:text-lg font-light leading-relaxed">
                {t.contact.subtitle}
              </p>
            </MotionReveal>

            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#9AA5B8]">
                {copy.contact.quickTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <a
                  href={whatsappHref(language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-4 min-h-[64px] transition-colors hover:border-emerald-400/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-white">WhatsApp</span>
                    <span className="block text-xs text-[#9AA5B8] truncate">
                      {siteConfig.contacts.whatsappNumber} · {copy.contact.whatsappHint}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#9AA5B8] group-hover:text-white" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${siteConfig.contacts.email}`}
                  className="group flex items-center gap-3.5 rounded-2xl border border-[#252D3A] bg-[#0D121D] p-4 min-h-[64px] transition-colors hover:border-[#1677FF]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B85FF]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1677FF]/15 text-[#5CA8FF]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-white">Email</span>
                    <span className="block text-xs text-[#9AA5B8] truncate">
                      {siteConfig.contacts.email} · {copy.contact.emailHint}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#9AA5B8] group-hover:text-white" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2">
            <div className="rounded-3xl border border-[#252D3A] bg-[#0D121D]/90 p-5 sm:p-8 shadow-2xl shadow-black/50">
              {status === "success" ? (
                <div
                  ref={statusRef}
                  tabIndex={-1}
                  role="status"
                  className="py-10 sm:py-14 text-center space-y-6 focus:outline-none"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                      {t.contact.form.successTitle}
                    </h3>
                    <p className="text-[#9AA5B8] text-sm max-w-md mx-auto leading-relaxed">
                      {t.contact.form.successDesc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="min-h-[44px] px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-mono uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B85FF]"
                  >
                    {t.contact.form.newMsgBtn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate aria-busy={isLoading}>
                  {/* Honeypot: oculto para personas, visible para bots */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website_hp">{copy.contact.honeypotLabel}</label>
                    <input type="text" id="website_hp" name="website_hp" tabIndex={-1} autoComplete="off" />
                  </div>

                  <p className="text-xs text-[#9AA5B8]">{copy.contact.requiredHint}</p>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="nombre" className={labelClass}>
                        {t.contact.form.nameLabel}
                      </label>
                      <input
                        required
                        id="nombre"
                        name="nombre"
                        type="text"
                        autoComplete="name"
                        maxLength={100}
                        placeholder={t.contact.form.namePlaceholder}
                        disabled={isLoading}
                        className={inputClass}
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className={labelClass}>
                        {t.contact.form.emailLabel}
                      </label>
                      <input
                        required
                        id="email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        maxLength={120}
                        placeholder={t.contact.form.emailPlaceholder}
                        disabled={isLoading}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="tipoProyecto" className={labelClass}>
                        {t.contact.form.serviceLabel}
                      </label>
                      <select
                        required
                        id="tipoProyecto"
                        name="tipoProyecto"
                        disabled={isLoading}
                        value={selectedService}
                        onChange={(e) => setSelectedContactService(e.target.value as ContactServiceOption)}
                        className={`${inputClass} cursor-pointer`}
                      >
                        <option value="" disabled>
                          {t.contact.form.serviceDefaultOption}
                        </option>
                        {t.contact.form.serviceOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="presupuesto" className={labelClass}>
                        {t.contact.form.budgetLabel}
                      </label>
                      <input
                        id="presupuesto"
                        name="presupuesto"
                        type="text"
                        maxLength={80}
                        placeholder={t.contact.form.budgetPlaceholder}
                        disabled={isLoading}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-3">
                      <label htmlFor="descripcion" className={labelClass}>
                        {t.contact.form.descLabel}
                      </label>
                      <span className="text-[11px] font-mono text-[#8F9BB3]" aria-hidden="true">
                        {descriptionLength}/{DESCRIPTION_MAX}
                      </span>
                    </div>
                    <textarea
                      required
                      id="descripcion"
                      name="descripcion"
                      rows={5}
                      maxLength={DESCRIPTION_MAX}
                      placeholder={t.contact.form.descPlaceholder}
                      disabled={isLoading}
                      onChange={(e) => setDescriptionLength(e.target.value.length)}
                      className={`${inputClass} resize-y min-h-[140px]`}
                    />
                  </div>

                  {/* Autorización de tratamiento de datos (Ley 1581 de 2012) */}
                  <div className="flex items-start gap-3 rounded-xl border border-[#252D3A] bg-[#080B12]/70 p-3.5">
                    <input
                      required
                      type="checkbox"
                      id="aceptaPolitica"
                      name="aceptaPolitica"
                      disabled={isLoading}
                      className="mt-0.5 h-5 w-5 shrink-0 rounded border-white/20 bg-[#080B12] accent-[#1677FF] cursor-pointer"
                    />
                    <label htmlFor="aceptaPolitica" className="text-xs text-[#9AA5B8] leading-relaxed cursor-pointer font-light">
                      {t.contact.form.termsLabel}{" "}
                      <Link
                        href={lp("/legal/datos-personales")}
                        target="_blank"
                        className="text-[#5CA8FF] underline underline-offset-2"
                      >
                        {t.contact.form.termsLinkText}
                      </Link>
                    </label>
                  </div>

                  <div aria-live="assertive">
                    {status === "error" && (
                      <div
                        ref={statusRef}
                        tabIndex={-1}
                        role="alert"
                        className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 space-y-3 focus:outline-none"
                      >
                        <p className="flex items-start gap-3 text-sm text-red-300">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{errorMessage}</span>
                        </p>
                        <div className="flex flex-wrap items-center gap-2 pl-7 text-xs">
                          <span className="text-[#AFC4E8]">{copy.contact.fallbackPrompt}</span>
                          <a
                            href={whatsappHref(language)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 px-2.5 py-1.5 text-emerald-300 hover:text-white"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            WhatsApp
                          </a>
                          <a
                            href={`mailto:${siteConfig.contacts.email}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#252D3A] px-2.5 py-1.5 text-[#AFC4E8] hover:text-white"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            {siteConfig.contacts.email}
                          </a>
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full sm:w-auto min-h-[52px] px-8 py-4 bg-[#1677FF] hover:bg-[#2B85FF] text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-colors shadow-xl shadow-[#1677FF]/25 flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-wait focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D121D] focus-visible:ring-[#2B85FF]"
                  >
                    {isLoading ? (
                      <LoaderCircle className="w-4 h-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Send className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{isLoading ? t.contact.form.loadingBtn : t.contact.form.submitBtn}</span>
                  </button>
                  <span className="sr-only" aria-live="polite">
                    {isLoading ? copy.contact.sendingLive : ""}
                  </span>
                </form>
              )}
            </div>
          </div>

          {/* Qué pasa después + redes */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 space-y-6">
            <div className="rounded-3xl border border-[#252D3A] bg-[#0D121D]/60 p-5 sm:p-6">
              <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-[#9AA5B8] mb-4">
                {copy.contact.nextStepsTitle}
              </h2>
              <ol className="space-y-4">
                {copy.contact.nextSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-3.5">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#1677FF]/50 bg-[#1677FF]/10 text-xs font-mono text-[#5CA8FF]">
                      {index + 1}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">{step.title}</span>
                      <span className="block text-xs text-[#9AA5B8] leading-relaxed">{step.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap gap-2.5 text-xs font-mono">
              <a
                href={siteConfig.contacts.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#252D3A] bg-[#0D121D] px-3.5 text-[#AFC4E8] hover:text-white hover:border-[#2B85FF]/50 transition-colors"
              >
                <GithubIcon className="h-4 w-4" />
                github.com/Kyvora-org
              </a>
              <a
                href={siteConfig.contacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#252D3A] bg-[#0D121D] px-3.5 text-[#AFC4E8] hover:text-white hover:border-[#2B85FF]/50 transition-colors"
              >
                <InstagramIcon className="h-4 w-4" />
                {siteConfig.contacts.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
