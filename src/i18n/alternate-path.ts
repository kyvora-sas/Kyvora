import type { Language } from "@/i18n/translations";
import { findRouteKey, routePath } from "@/i18n/routes";
import { isResourcesPath, resolveAlternateRecursosPath } from "@/content/recursos/helpers";

/**
 * Ruta equivalente de `pathname` en `target`. Cubre las páginas principales,
 * los apartados legales y los artículos de recursos (con slugs traducidos).
 * Si no hay equivalente conocido, lleva a la portada del idioma destino.
 */
export function getAlternateLanguagePath(pathname: string, target: Language): string {
  const match = findRouteKey(pathname);
  if (match) {
    return routePath(match.key, target);
  }
  if (isResourcesPath(pathname)) {
    return resolveAlternateRecursosPath(pathname, target);
  }
  return routePath("home", target);
}
