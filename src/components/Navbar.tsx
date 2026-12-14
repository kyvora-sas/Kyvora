"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeDollarSign,
  BookOpen,
  FlaskConical,
  HeartHandshake,
  House,
  Layers,
  Menu,
  MessageCircle,
  MessageSquare,
  Scale,
  Sparkles,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import KyvoraLogo from "@/components/brand/KyvoraLogo";
import { whatsappHref } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
import { KYVORA_DURATION, KYVORA_EASE } from "@/lib/motion";
import { MAIN_ROUTE_KEYS, type MainRouteKey } from "@/i18n/routes";

const NAV_ICONS: Record<MainRouteKey, LucideIcon> = {
  home: House,
  services: Layers,
  lab: FlaskConical,
  pricing: BadgeDollarSign,
  about: Users,
  resources: BookOpen,
  support: HeartHandshake,
  contact: MessageSquare,
};

/** Enlaces de la barra de escritorio: Inicio vive en el logo y Contacto es el botón principal. */
const DESKTOP_KEYS: MainRouteKey[] = ["services", "lab", "pricing", "about", "resources", "support"];

export default function Navbar() {
  const { t, copy, href, language } = useLanguage();
  const pathname = usePathname() || "/";
  const prefersReduced = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeDrawerBtnRef = useRef<HTMLButtonElement>(null);

  const isActive = useCallback(
    (key: MainRouteKey) => {
      const target = href(key);
      if (key === "home") return pathname === target;
      return pathname === target || pathname.startsWith(`${target}/`);
    },
    [href, pathname]
  );

  const closeMenu = useCallback((restoreFocus = true) => {
    setIsOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 12;
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Bloquea el scroll del documento y lleva el foco al diálogo mientras está abierto
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => closeDrawerBtnRef.current?.focus());
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Escape y trampa de foco en el menú móvil
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeMenu]);

  // Cierra el menú si el ancho pasa a escritorio
  useEffect(() => {
    if (!isOpen) return;
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (media.matches) setIsOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [isOpen]);

  const contactActive = isActive("contact");

  return (
    <>
      <a href="#contenido-principal" className="skip-link">
        {t.nav.skipLink}
      </a>

      <header
        className={`fixed top-0 left-0 w-full z-40 transition-[background-color,border-color,box-shadow,padding] duration-300 ${
          scrolled
            ? "bg-[#080B12]/92 backdrop-blur-xl border-b border-[#252D3A] py-2.5 shadow-2xl shadow-black/40"
            : "bg-[#080B12]/70 backdrop-blur-md py-3.5 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 min-[360px]:px-5 sm:px-6 flex items-center justify-between gap-3">
          <Link
            href={href("home")}
            className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B85FF] rounded-lg p-1 shrink-0"
            aria-label={`KYVORA — ${copy.pages.home.label}`}
            aria-current={isActive("home") ? "page" : undefined}
          >
            <KyvoraLogo
              variant="lockup"
              size="md"
              className="transition-transform group-hover:scale-[1.01] max-[359px]:gap-2 max-[359px]:[&>svg]:h-5 max-[359px]:[&>span]:text-sm max-[359px]:[&>span]:tracking-[0.16em]"
            />
          </Link>

          {/* Navegación de escritorio */}
          <nav className="hidden lg:block" aria-label={t.nav.navigationLabel}>
            <ul className="flex items-center gap-1 xl:gap-1.5 text-sm font-medium">
              {DESKTOP_KEYS.map((key) => {
                const active = isActive(key);
                return (
                  <li key={key}>
                    <Link
                      href={href(key)}
                      aria-current={active ? "page" : undefined}
                      className={`relative inline-flex items-center px-2.5 xl:px-3 py-2 rounded-lg whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B85FF] ${
                        active
                          ? "text-white bg-white/[0.06]"
                          : "text-[#9AA5B8] hover:text-white hover:bg-white/[0.04]"
                      }`}
                    >
                      {copy.pages[key].label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute left-3 right-3 -bottom-[3px] h-[2px] rounded-full bg-gradient-to-r from-[#1677FF] to-[#5CA8FF]"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <LanguageToggle />
            <Link
              href={href("contact")}
              aria-current={contactActive ? "page" : undefined}
              className="px-4 py-2.5 bg-[#1677FF] hover:bg-[#2B85FF] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors shadow-lg shadow-[#1677FF]/25 flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B12] focus-visible:ring-[#2B85FF]"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.nav.startProject}</span>
            </Link>
          </div>

          {/* Controles móviles */}
          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <LanguageToggle />
            <button
              ref={triggerRef}
              type="button"
              onClick={() => (isOpen ? closeMenu() : setIsOpen(true))}
              className="inline-flex items-center justify-center w-11 h-11 text-[#AFC4E8] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B85FF] rounded-xl border border-[#252D3A] bg-[#0D121D]/90"
              aria-expanded={isOpen}
              aria-controls="kyvora-mobile-menu"
              aria-label={isOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            >
              {isOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil: hoja a pantalla completa con accesos grandes a cada página */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="kyvora-mobile-menu"
            ref={drawerRef}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: KYVORA_DURATION.fast, ease: KYVORA_EASE.standard }}
            className="fixed inset-0 z-50 lg:hidden bg-[#080B12]/[0.985] backdrop-blur-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-labelledby="kyvora-mobile-menu-title"
          >
            <div className="flex items-center justify-between gap-3 px-4 min-[360px]:px-5 py-3.5 border-b border-[#252D3A]">
              <div className="flex items-center gap-3">
                <KyvoraLogo variant="mark" size="sm" />
                <span
                  id="kyvora-mobile-menu-title"
                  className="text-xs font-mono uppercase tracking-[0.18em] text-[#AFC4E8]"
                >
                  {copy.nav.menuTitle}
                </span>
              </div>
              <button
                ref={closeDrawerBtnRef}
                type="button"
                onClick={() => closeMenu()}
                aria-label={copy.nav.closeMenu}
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#252D3A] bg-[#0D121D] text-[#AFC4E8] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B85FF]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <motion.nav
              aria-label={t.nav.mobileNavTitle}
              className="flex-1 overflow-y-auto overscroll-contain px-4 min-[360px]:px-5 py-5"
              initial={prefersReduced ? false : { y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: KYVORA_DURATION.base, ease: KYVORA_EASE.standard, delay: 0.04 }}
            >
              <ul className="grid grid-cols-2 gap-2.5">
                {MAIN_ROUTE_KEYS.map((key) => {
                  const Icon = NAV_ICONS[key];
                  const active = isActive(key);
                  const page = copy.pages[key];
                  return (
                    <li key={key} className={key === "contact" ? "col-span-2" : undefined}>
                      <Link
                        href={href(key)}
                        onClick={() => closeMenu(false)}
                        aria-current={active ? "page" : undefined}
                        className={`group h-full min-h-[96px] flex flex-col justify-between gap-3 rounded-2xl border p-3.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B85FF] ${
                          active
                            ? "border-[#1677FF]/70 bg-[#1677FF]/[0.12]"
                            : key === "contact"
                              ? "border-[#1677FF]/40 bg-[#141B2B] hover:border-[#1677FF]/70"
                              : "border-[#252D3A] bg-[#0D121D] hover:border-[#2B85FF]/50"
                        }`}
                      >
                        <span className="flex items-center justify-between">
                          <span
                            className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border ${
                              active
                                ? "border-[#1677FF]/60 bg-[#1677FF]/20 text-white"
                                : "border-[#252D3A] bg-[#141B2B] text-[#5CA8FF]"
                            }`}
                          >
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <ArrowUpRight
                            className="w-4 h-4 text-[#9AA5B8] group-hover:text-white transition-colors"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="space-y-0.5">
                          <span className="block font-display text-[15px] font-bold text-white leading-tight">
                            {page.label}
                          </span>
                          <span className="block text-[11.5px] leading-snug text-[#9AA5B8]">
                            {page.blurb}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>

            <div className="border-t border-[#252D3A] px-4 min-[360px]:px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] space-y-3 bg-[#0A0E16]">
              <a
                href={whatsappHref(language)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] rounded-xl bg-[#1677FF] hover:bg-[#2B85FF] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0E16] focus-visible:ring-[#5CA8FF]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{copy.nav.talkOnWhatsApp}</span>
              </a>
              <div className="flex items-center justify-between gap-3 text-xs font-mono text-[#9AA5B8]">
                <Link
                  href={href("legalTerms")}
                  onClick={() => closeMenu(false)}
                  className="inline-flex items-center gap-1.5 min-h-[36px] hover:text-white transition-colors"
                >
                  <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                  {copy.nav.legalShortcut}
                </Link>
                <span>{t.nav.operatingFrom}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
