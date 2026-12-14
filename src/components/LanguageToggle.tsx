"use client";

import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getAlternateLanguagePath } from "@/i18n/alternate-path";
import type { Language } from "@/i18n/translations";

/**
 * Selector de idioma basado en enlaces reales: cada idioma tiene su propia URL
 * renderizada en el servidor, así que funciona sin JavaScript y es rastreable.
 */
export default function LanguageToggle({ className = "" }: { className?: string }) {
  const { language } = useLanguage();
  const pathname = usePathname() || "/";

  const options: Array<{ lang: Language; label: string; aria: string }> = [
    { lang: "es", label: "ES", aria: "Ver en español" },
    { lang: "en", label: "EN", aria: "View in English" },
  ];

  return (
    <div
      role="group"
      aria-label="Selector de idioma / Language selector"
      className={`inline-flex items-center gap-0.5 p-0.5 min-[360px]:p-1 rounded-xl bg-[#0D121D]/90 border border-[rgba(175,196,232,0.14)] backdrop-blur-md font-mono text-xs ${className}`}
    >
      <div className="hidden min-[360px]:flex pl-1.5 pr-0.5 items-center">
        <Globe className="w-3.5 h-3.5 text-[#2B85FF]" aria-hidden="true" />
      </div>

      {options.map((option) => {
        const isCurrent = option.lang === language;
        const href = isCurrent ? pathname : getAlternateLanguagePath(pathname, option.lang);
        return (
          <a
            key={option.lang}
            href={href}
            hrefLang={option.lang}
            lang={option.lang}
            aria-current={isCurrent ? "true" : undefined}
            aria-label={option.aria}
            onClick={(event) => {
              if (isCurrent) event.preventDefault();
            }}
            className={`inline-flex items-center justify-center min-w-[36px] min-h-[36px] sm:min-h-[30px] px-2 rounded-lg font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B85FF] ${
              isCurrent
                ? "bg-[#1677FF]/20 text-white border border-[#1677FF]/55 shadow-sm"
                : "text-[#8F9BB3] hover:text-white border border-transparent"
            }`}
          >
            {option.label}
          </a>
        );
      })}
    </div>
  );
}
