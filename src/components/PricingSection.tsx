"use client";

import Link from "next/link";
import { Check, ArrowRight, Info, Minus, ChevronDown, Clock } from "lucide-react";
import { pricingConfig } from "@/config/pricing";
import { useLanguage } from "@/context/LanguageContext";
import { contactHrefForService, triggerContactServiceSelection } from "@/lib/service-selection";
import { Container } from "@/components/ui";
import {
  KineticHeadline,
  MotionItem,
  MotionReveal,
  MotionStagger,
} from "@/components/motion/MotionPrimitives";

/** Entregables visibles antes de desplegar el alcance completo. */
const VISIBLE_DELIVERABLES = 4;

export default function PricingSection({
  headingLevel = "h2",
}: {
  /** "h1" cuando la sección encabeza su propia página. */
  headingLevel?: "h1" | "h2";
} = {}) {
  const isPageHeading = headingLevel === "h1";
  const { t, copy, language, lp, href } = useLanguage();

  return (
    <section
      id="precios"
      aria-labelledby="pricing-heading"
      className="relative py-16 md:py-24 bg-[#080B12] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(22,119,255,0.10),transparent_70%)]"
      />

      <Container className="relative z-10">
        {/* Encabezado */}
        <div className="mb-10 md:mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <MotionReveal immediate={isPageHeading} className="space-y-3">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono tracking-[0.18em] uppercase text-[#5CA8FF]">
              <span className="w-2 h-2 rounded-full bg-[#1677FF]" aria-hidden="true" />
              <span>{t.pricing.badge}</span>
            </div>
            <KineticHeadline
              as={headingLevel}
              immediate={isPageHeading}
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white"
            >
              <span id="pricing-heading">{t.pricing.title}</span>
            </KineticHeadline>
          </MotionReveal>

          <MotionReveal immediate={isPageHeading} delay={0.06} className="lg:max-w-md">
            <p className="text-[#9AA5B8] text-sm sm:text-base font-light leading-relaxed">
              {t.pricing.subtitle}
            </p>
          </MotionReveal>
        </div>

        {/* Planes */}
        <MotionStagger className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 items-stretch">
          {pricingConfig.tiers.map((tier) => {
            const locTier = t.pricing.tiers.find((pt) => pt.id === tier.id);
            const title = locTier?.title || tier.title;
            const badge = locTier?.badge || tier.badge;
            const description = locTier?.description || tier.description;
            const deliveryTime = locTier?.deliveryTimeEstimated || tier.deliveryTimeEstimated;
            const priceNote = locTier?.priceNote || tier.priceNote;
            const deliverables = locTier?.deliverables || tier.deliverables;
            const limitations = locTier?.limitations || tier.limitations;
            const ctaText = locTier?.ctaText || tier.ctaText;
            const isHighlighted = tier.id === "mvp-web-app";
            const visible = deliverables.slice(0, VISIBLE_DELIVERABLES);
            const hidden = deliverables.slice(VISIBLE_DELIVERABLES);

            return (
              <MotionItem key={tier.id} className="flex">
                <article
                  aria-labelledby={`tier-${tier.id}`}
                  className={`relative w-full rounded-3xl p-5 sm:p-7 flex flex-col gap-6 border transition-colors ${
                    isHighlighted
                      ? "bg-[#101828] border-[#1677FF]/60 shadow-[0_0_48px_rgba(22,119,255,0.16)]"
                      : "bg-[#0D121D] border-[#252D3A] hover:border-[#2B85FF]/40"
                  }`}
                >
                  <header className="space-y-3">
                    {badge && (
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.12em] ${
                          isHighlighted
                            ? "bg-[#1677FF]/20 border border-[#1677FF]/40 text-[#8EC1FF]"
                            : "bg-[#141B2B] border border-[#252D3A] text-[#AFC4E8]"
                        }`}
                      >
                        {badge}
                      </span>
                    )}
                    <h3 id={`tier-${tier.id}`} className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {title}
                    </h3>
                    <p className="text-sm text-[#9AA5B8] font-light leading-relaxed">{description}</p>
                  </header>

                  <div className="rounded-2xl bg-[#080B12]/80 border border-[#252D3A] p-4 space-y-2">
                    <p className="text-lg sm:text-xl font-bold text-white font-mono tracking-tight leading-snug">
                      {priceNote}
                    </p>
                    <p className="flex items-center gap-1.5 text-xs font-mono text-[#5CA8FF]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {copy.pricing.referenceWindow}: {deliveryTime}
                      </span>
                    </p>
                  </div>

                  <div className="space-y-3 flex-1">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-white">{copy.pricing.includes}</h4>
                    <ul className="space-y-2.5 text-sm text-[#AFC4E8] font-light">
                      {visible.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#2B85FF] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {(hidden.length > 0 || limitations.length > 0) && (
                      <details className="group/details rounded-xl border border-[#252D3A] bg-[#080B12]/50 open:bg-[#080B12]/80">
                        <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-mono uppercase tracking-wider text-[#AFC4E8] hover:text-white [&::-webkit-details-marker]:hidden">
                          <span className="group-open/details:hidden">{copy.pricing.showMore}</span>
                          <span className="hidden group-open/details:inline">{copy.pricing.showLess}</span>
                          <ChevronDown
                            className="h-4 w-4 transition-transform group-open/details:rotate-180"
                            aria-hidden="true"
                          />
                        </summary>
                        <div className="space-y-4 px-3.5 pb-4 pt-1">
                          {hidden.length > 0 && (
                            <ul className="space-y-2.5 text-sm text-[#AFC4E8] font-light">
                              {hidden.map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                  <Check className="w-4 h-4 text-[#2B85FF] shrink-0 mt-0.5" aria-hidden="true" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {limitations.length > 0 && (
                            <div className="space-y-2.5">
                              <h5 className="text-xs font-mono uppercase tracking-wider text-[#9AA5B8]">
                                {copy.pricing.notIncluded}
                              </h5>
                              <ul className="space-y-2 text-xs text-[#9AA5B8] font-light">
                                {limitations.map((item) => (
                                  <li key={item} className="flex items-start gap-2.5">
                                    <Minus className="w-3.5 h-3.5 text-[#8F9BB3] shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </details>
                    )}
                  </div>

                  <Link
                    href={contactHrefForService(tier.id, language)}
                    onClick={() => triggerContactServiceSelection(tier.id)}
                    className={`w-full min-h-[50px] py-3.5 px-5 rounded-xl font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B85FF] ${
                      isHighlighted
                        ? "bg-[#1677FF] hover:bg-[#2B85FF] text-white shadow-lg shadow-[#1677FF]/25"
                        : "bg-[#141B2B] hover:bg-[#1A2336] text-white border border-[#252D3A] hover:border-[#2B85FF]/50"
                    }`}
                  >
                    <span>{ctaText}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </article>
              </MotionItem>
            );
          })}
        </MotionStagger>

        {/* Guía rápida para elegir */}
        <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          <MotionReveal className="lg:col-span-8">
            <div className="h-full rounded-3xl border border-[#252D3A] bg-[#0D121D] p-5 sm:p-7">
              <h2 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight mb-4">
                {copy.pricing.choosingTitle}
              </h2>
              <dl className="divide-y divide-[#252D3A]">
                {copy.pricing.choosing.map((item) => (
                  <div key={item.question} className="py-3.5 first:pt-0 last:pb-0 grid sm:grid-cols-2 gap-1.5 sm:gap-6">
                    <dt className="text-sm font-medium text-white">{item.question}</dt>
                    <dd className="text-sm text-[#9AA5B8] font-light leading-relaxed">{item.answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.06} className="lg:col-span-4">
            <div className="h-full rounded-3xl border border-[#1677FF]/40 bg-gradient-to-br from-[#12203A] to-[#0D121D] p-5 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <h2 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                  {copy.pricing.unsureTitle}
                </h2>
                <p className="text-sm text-[#AFC4E8] font-light leading-relaxed">{copy.pricing.unsureText}</p>
              </div>
              <Link
                href={href("contact")}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1677FF] hover:bg-[#2B85FF] px-5 text-xs font-semibold uppercase tracking-wider text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5CA8FF]"
              >
                {copy.pricing.unsureCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>
        </div>

        {/* Factores de costo en proyectos a medida */}
        <MotionReveal className="mt-10 md:mt-14">
          <h2 className="font-display text-lg sm:text-xl font-bold text-white mb-4 tracking-tight">
            {t.pricing.scopeFactorsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {t.pricing.scopeFactors.map((factor, idx) => (
              <div key={factor.title} className="rounded-2xl bg-[#0D121D] border border-[#252D3A] p-4 sm:p-5 space-y-1.5">
                <span className="text-[11px] font-mono text-[#2B85FF] uppercase tracking-[0.14em]">0{idx + 1}</span>
                <h3 className="font-semibold text-white text-sm">{factor.title}</h3>
                <p className="text-xs text-[#9AA5B8] font-light leading-relaxed">{factor.description}</p>
              </div>
            ))}
          </div>
        </MotionReveal>

        {/* Nota comercial */}
        <MotionReveal className="mt-6">
          <div className="rounded-2xl bg-[#0D121D]/70 border border-[#252D3A] p-4 sm:p-5 flex items-start gap-3 text-xs text-[#9AA5B8] font-light leading-relaxed">
            <Info className="w-4 h-4 text-[#2B85FF] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-white font-medium">{copy.pricing.noteLabel}:</strong> {t.pricing.disclaimer}{" "}
              <Link href={lp("/legal/contratacion")} className="text-[#5CA8FF] underline underline-offset-2">
                {t.pricing.contractConditionsLink}
              </Link>
              .
            </p>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
