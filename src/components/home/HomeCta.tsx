"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Container } from "@/components/ui";
import { MotionReveal } from "@/components/motion/MotionPrimitives";

/** Cierre de la portada: una sola invitación clara a conversar o revisar precios. */
export default function HomeCta() {
  const { copy, href } = useLanguage();

  return (
    <section aria-labelledby="home-cta-heading" className="bg-[#080B12] pb-20 md:pb-28">
      <Container>
        <MotionReveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-[#1677FF]/30 bg-[#0D121D] px-6 py-10 sm:px-10 sm:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -bottom-32 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(22,119,255,0.22),transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-full w-1/2 tech-grid-pattern opacity-20"
            />
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <h2
                  id="home-cta-heading"
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
                >
                  {copy.home.ctaTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#AFC4E8] font-light leading-relaxed">
                  {copy.home.ctaText}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  href={href("contact")}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1677FF] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-[0_0_24px_rgba(22,119,255,0.3)] transition-colors hover:bg-[#2B85FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D121D] focus-visible:ring-[#2B85FF]"
                >
                  {copy.home.ctaPrimary}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={href("pricing")}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#252D3A] bg-[#080B12]/70 px-6 py-3.5 text-sm font-mono uppercase tracking-wider text-white transition-colors hover:border-[#5CA8FF]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B85FF]"
                >
                  {copy.home.ctaSecondary}
                </Link>
              </div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
