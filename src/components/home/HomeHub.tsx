"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BadgeDollarSign,
  BookOpen,
  FlaskConical,
  HeartHandshake,
  Layers,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Container } from "@/components/ui";
import { MotionItem, MotionReveal, MotionStagger } from "@/components/motion/MotionPrimitives";
import type { MainRouteKey } from "@/i18n/routes";

interface HubEntry {
  key: MainRouteKey;
  icon: LucideIcon;
  /** Las dos áreas principales ocupan más espacio en escritorio. */
  featured?: boolean;
}

const ENTRIES: HubEntry[] = [
  { key: "services", icon: Layers, featured: true },
  { key: "lab", icon: FlaskConical, featured: true },
  { key: "pricing", icon: BadgeDollarSign },
  { key: "about", icon: Users },
  { key: "resources", icon: BookOpen },
  { key: "support", icon: HeartHandshake },
];

/** Mapa de navegación de la portada: sustituye el recorrido largo por accesos directos. */
export default function HomeHub() {
  const { copy, href } = useLanguage();

  return (
    <section aria-labelledby="home-hub-heading" className="relative bg-[#080B12] py-16 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#252D3A] to-transparent"
      />
      <Container>
        <MotionReveal className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#5CA8FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1677FF]" aria-hidden="true" />
              {copy.home.hubEyebrow}
            </span>
            <h2
              id="home-hub-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            >
              {copy.home.hubTitle}
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#9AA5B8] font-light leading-relaxed">
            {copy.home.hubSubtitle}
          </p>
        </MotionReveal>

        <MotionStagger className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {ENTRIES.map(({ key, icon: Icon, featured }) => {
            const page = copy.pages[key];
            return (
              <MotionItem key={key} className={featured ? "col-span-2" : "col-span-1"}>
                <Link
                  href={href(key)}
                  className={`group relative h-full flex flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-[#252D3A] bg-[#0D121D] p-4 sm:p-6 transition-colors duration-300 hover:border-[#2B85FF]/55 hover:bg-[#101726] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B85FF] ${
                    featured ? "min-h-[150px] sm:min-h-[200px]" : "min-h-[150px] sm:min-h-[180px]"
                  }`}
                >
                  {featured && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(22,119,255,0.18),transparent_70%)] transition-transform duration-500 group-hover:scale-110"
                    />
                  )}
                  <span className="relative flex items-start justify-between">
                    <span className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl border border-[#252D3A] bg-[#141B2B] text-[#5CA8FF] transition-colors group-hover:border-[#2B85FF]/50 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-[#9AA5B8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="relative space-y-1.5">
                    <span
                      className={`block font-display font-bold tracking-tight text-white ${
                        featured ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
                      }`}
                    >
                      {page.label}
                    </span>
                    <span className="block text-xs sm:text-sm leading-snug text-[#9AA5B8] font-light">
                      {page.blurb}
                    </span>
                  </span>
                </Link>
              </MotionItem>
            );
          })}
        </MotionStagger>
      </Container>
    </section>
  );
}
