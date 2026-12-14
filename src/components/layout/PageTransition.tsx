"use client";

import { useEffect } from "react";

/**
 * `true` a partir de la primera página montada. Persiste entre navegaciones del
 * cliente porque el módulo no se recarga; se reinicia con cada carga completa.
 */
let hasMountedOnce = false;

/**
 * Transición ligera entre páginas (solo CSS). No se aplica en la carga inicial
 * para no retrasar el LCP; solo en navegaciones internas, cuando `template.tsx`
 * vuelve a montar el contenido. Se desactiva con `prefers-reduced-motion`.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const animate = hasMountedOnce;

  useEffect(() => {
    hasMountedOnce = true;
  }, []);

  return <div className={`${animate ? "page-enter " : ""}flex-1 flex flex-col`}>{children}</div>;
}
