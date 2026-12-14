# KYVORA — Errores Conocidos, Limitaciones y Riesgos Residuales

Este documento ofrece un análisis transparente de las condiciones de operación, limitaciones técnicas identificadas y recomendaciones de mitigación para el despliegue del proyecto.

> Última revisión: 2026-12-13, sobre el árbol de trabajo posterior al commit `984540b` (reestructuración multipágina sin commit todavía). Comprobaciones locales ejecutadas ese día en Windows: `tsc --noEmit` sin errores, `eslint` sin problemas, `npm test` con 225 pruebas aprobadas y `npm run build` (webpack) correcto, con 53 páginas generadas. Se revisó el build de producción local con Resend y PostgreSQL anulados. No se verificaron las variables de entorno de Vercel ni los paneles de Wompi y Resend.

---

## 1. Limitaciones Técnicas Identificadas y Mitigadas

### 1.1. Incompatibilidad de Turbopack con Tailwind CSS v4 en Entornos Windows
- **Diagnóstico (Next.js 16.4.3)**: Al compilar con `next build` sobre Windows, el subproceso de Turbopack fallaba al resolver `@tailwindcss/node` a través de `@vercel/turbopack/postcss` por inconsistencias en el manejo de separadores de ruta en `enhanced-resolve`.
- **Mitigación Implementada**: Se configuró explícitamente Webpack (`next build --webpack` y `next dev --webpack`) en `package.json`. Se mantiene tras la actualización a Next.js 16.4.6 (commit `25c4fe4`, 2026-11-18). Con Webpack, el build local del 2026-12-13 compiló correctamente.
- **Pendiente de verificar**: no se ha comprobado si Turbopack sigue fallando en Next.js 16.4.6 sobre Windows. Mientras no se pruebe, conviene mantener `--webpack`.

### 1.2. Generación de Blur Hashes para Imágenes Estáticas
- **Diagnóstico**: Next.js requiere la librería nativa `sharp` para procesar imágenes con `placeholder="blur"` durante la compilación estática.
- **Mitigación Implementada**: `sharp` está declarado en `dependencies` de `package.json`.

### 1.3. Remoción de Iconos de Marcas en Versiones Recientes de Lucide React
- **Diagnóstico**: Las versiones actuales de `lucide-react` eliminaron iconos de marcas como `Github` e `Instagram`.
- **Mitigación Implementada**: Se creó el componente `src/components/SocialIcons.tsx` con SVGs puros, accesibles y compatibles con clases Tailwind (`fill-current`).

---

## 2. Limitaciones de Infraestructura y Riesgos Residuales

### 2.1. Persistencia de Transacciones de Aportes
- **Condición Actual** (desde los commits `b61b198` y `df03106`, 2026-10-28): `createTransactionStore()` en `src/lib/transactions-store.ts` elige el almacén así:
  - Si existe `DATABASE_URL` o `POSTGRES_URL`, usa **PostgreSQL** (`PostgresTransactionStore`, esquema en `db/schema.sql`).
  - Si no existe y el entorno es de producción (`NODE_ENV`, `VERCEL_ENV` o `NEXT_PUBLIC_WOMPI_ENVIRONMENT` igual a `production`), usa `MissingPostgresTransactionStore`, que **rechaza las operaciones** en lugar de perder aportes en un sistema de archivos efímero.
  - Solo en desarrollo, sin base de datos, usa memoria y el archivo local `data/transactions.json` (excluido de Git).
- **Riesgo Residual**: si la variable de conexión falta en Vercel, el flujo de aportes falla de forma explícita. No se pudo verificar localmente si está configurada en Vercel.
- **Migración**: `npm run db:migrate` (`scripts/migrate-transactions-to-postgres.js`) traslada los registros del archivo JSON a PostgreSQL. Debe ejecutarse solo de forma deliberada y contra la base correcta.

### 2.2. Limitación de Frecuencia (Rate Limiting)
- **Condición Actual** (commit `61611d8`): `src/lib/rate-limiter.ts` protege `/api/contact`, `/api/donate/create-transaction` y `/api/donate/status`. Si existe `DATABASE_URL` o `POSTGRES_URL`, usa la tabla `public.rate_limits` de PostgreSQL. Si no existe, o si la consulta falla, recurre a un `Map` en memoria (política *fail-open* documentada en el código).
- **Riesgo Residual**: en serverless, el respaldo en memoria no se comparte entre instancias ni sobrevive a arranques en frío, así que sin PostgreSQL, o con PostgreSQL caído, el límite se vuelve laxo. Es una decisión consciente para no bloquear aportes legítimos.

### 2.3. Entrega del Formulario de Contacto (Resend)
- **Resuelto en el árbol de trabajo (2026-12-13)**: antes, si `RESEND_API_KEY` no estaba configurada, `/api/contact` registraba nombre y correo en los logs y respondía `success: true`, de modo que el visitante veía el mensaje como enviado aunque no se entregaba.
- **Condición Actual**:
  - Sin `RESEND_API_KEY`, el endpoint responde **503** con `code: "EMAIL_NOT_CONFIGURED"` y registra solo un aviso sin datos personales.
  - Si Resend devuelve error, responde **502** con `code: "DELIVERY_FAILED"`; los errores inesperados responden 500 con `code: "INTERNAL"`.
  - El formulario (`src/components/ContactSection.tsx`) muestra éxito solo si `response.ok && result.success === true`. En cualquier otro caso muestra el error con enlaces directos a WhatsApp y correo.
  - El campo trampa (`website_hp`) sigue respondiendo `success: true` a los bots, a propósito.
  - Verificado en el build local con Resend anulado: HTTP 503 y mensaje de error en pantalla. Cubierto por las pruebas `MP-06` y `MP-07`.
- **Riesgo Residual**: si la variable falta en producción, las consultas por formulario no llegan (ahora de forma visible para el visitante, que recibe los canales alternativos). Confirmar `RESEND_API_KEY` y el dominio verificado (`kyvora.net.co`) en Vercel; ver `docs/RESEND_AND_DOMAIN_CHECKLIST.md`.

### 2.4. Transición de Wompi Sandbox a Producción
- **Condición Actual**: El entorno se selecciona con `NEXT_PUBLIC_WOMPI_ENVIRONMENT` o `WOMPI_ENVIRONMENT` (por defecto `sandbox`). El código valida que el secreto de integridad no se confunda con la llave pública, la llave privada o el secreto de eventos, y en `VERCEL_ENV=production` fuerza la URL de retorno canónica (`https://www.kyvora.net.co`).
- **Riesgo Residual**: las transacciones reales solo funcionarán cuando el propietario complete el enrolamiento bancario en Wompi y configure las credenciales de producción en Vercel. No es verificable desde el código (ver `docs/DATOS_LEGALES_PENDIENTES.md`).
- **Medida Preventiva**: la suite `npm test` (225 pruebas a 2026-12-13) cubre la firma de integridad SHA-256, incluido el vector de ejemplo de la documentación de Wompi, la validación de checksum de webhooks y la idempotencia.

---

## 3. Limitaciones Funcionales Conocidas

### 3.1. Inglés generado solo en el cliente — Resuelto
- **Diagnóstico original** (2026-12-13, build de producción local): el idioma se resolvía en el navegador (`?lang=en`, `localStorage` o idioma del navegador). El HTML de `/?lang=en` llegaba con `<html lang="es">` y contenido en español, y el `hreflang` en inglés apuntaba a esa URL.
- **Solución** (reestructuración multipágina, árbol de trabajo del 2026-12-13):
  - Dos layouts raíz con grupos de rutas: `src/app/(es)/layout.tsx` (rutas en `/`) y `src/app/(en)/en/layout.tsx` (rutas en `/en`), ambos con `src/components/layout/RootDocument.tsx`.
  - El idioma llega por prop a `LanguageProvider`; ya no se lee `?lang`, `localStorage` ni el idioma del navegador. `kyvora_lang` se sigue escribiendo en `localStorage` porque la Política de Cookies lo documenta.
  - Slugs localizados definidos en `src/i18n/routes.ts`; `hreflang` (es, en, x-default), canonical y sitemap apuntan a rutas reales.
  - Las URLs anteriores (`/?lang=en`, `/legal/*?lang=en`, `/recursos/en/*`, `/es/*`) redirigen con 308 en `next.config.ts`.
- **Verificación**: `/en` se sirve con `<html lang="en">` y contenido en inglés desde el servidor. Cubierto por las pruebas `MP-01` a `MP-05`.

### 3.2. Resultado del aporte en inglés — Resuelto
- **Condición anterior**: `/donate/resultado` solo existía en español y los errores de `/api/donate/status` llegan en español.
- **Solución** (árbol de trabajo del 2026-12-13), sin modificar la URL de retorno de Wompi, la API ni el procesamiento de pagos:
  - La verificación original se trasladó sin cambios a `src/components/donate/DonationResult.tsx`, compartido por `/donate/resultado` y la nueva `/en/support/result`.
  - Textos en `src/i18n/donation-result-copy.ts`. En español se sigue mostrando el mensaje del servidor; en inglés los errores se traducen por su `code` (los 10 códigos de la API).
  - `DonateSection` guarda el idioma del aporte en `sessionStorage` (`kyvora_donation_lang`) justo antes de ir al checkout. Al volver, `DonationLanguageRedirect` lleva de `/donate/resultado` a `/en/support/result` con la misma consulta (`reference`, `id`). El enlace de idioma de la página respeta la elección manual.
  - Pruebas `DR-01` a `DR-07`; `DR-01` ejecuta la función real `buildWompiReturnUrl` y confirma que sigue devolviendo `/donate/resultado`.
- **Riesgo Residual**:
  - Si `sessionStorage` no está disponible o el pago se completa en otra pestaña, el resultado se muestra en español, con enlace a la versión inglesa.
  - La Política de Cookies menciona `kyvora_lang` en `localStorage` pero no la nueva clave de sesión `kyvora_donation_lang` (funcional, no sale del navegador). Conviene añadirla en la próxima revisión legal.

### 3.3. Cambio de idioma con recarga completa
- **Condición Actual**: cada idioma tiene su propio layout raíz, así que pasar de español a inglés (o al revés) recarga la página completa en lugar de navegar en el cliente.
- **Impacto**: menor; es el comportamiento esperado en Next.js con varios layouts raíz y garantiza `<html lang>` correcto desde el servidor.

### 3.4. Animación de transición limitada a CSS
- **Condición Actual**: la transición entre páginas (`src/components/layout/PageTransition.tsx` y `.page-enter` en `globals.css`) es una animación CSS de entrada, solo en navegaciones internas. La API `ViewTransition` de React exige React 19.3 y el proyecto usa 19.0.0.
- **Impacto**: no hay animación de salida; se desactiva con `prefers-reduced-motion`.
