# KYVORA — Errores Conocidos, Limitaciones y Riesgos Residuales

Este documento ofrece un análisis transparente de las condiciones de operación, limitaciones técnicas identificadas y recomendaciones de mitigación para el despliegue del proyecto.

> Última revisión: 2026-12-13, sobre el commit `0cbecda`. Comprobaciones locales ejecutadas ese día en Windows: `tsc --noEmit` sin errores, `eslint` sin problemas, `npm test` con 210 pruebas aprobadas y `npm run build` (webpack) correcto, con 31 rutas generadas. No se verificaron las variables de entorno de Vercel ni los paneles de Wompi y Resend.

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
- **Condición Actual**: Si `RESEND_API_KEY` no está configurada, `/api/contact` no envía correo: registra nombre, correo, tipo y presupuesto en los logs del servidor y **responde `success: true`** al visitante.
- **Riesgos Residuales**:
  - Si la variable falta en producción, el visitante ve el mensaje como enviado, pero la consulta solo queda en los logs y puede perderse.
  - Datos personales (nombre y correo) quedan en los logs del servidor, lo que debe ser coherente con la Política de Tratamiento de Datos (Ley 1581 de 2012).
- **Mitigación Recomendada**: confirmar que `RESEND_API_KEY` y el dominio verificado (`kyvora.net.co`) están configurados en producción; ver `docs/RESEND_AND_DOMAIN_CHECKLIST.md`. Valorar que en producción el endpoint devuelva error en vez de simular el envío (requiere autorización, porque cambia la lógica del endpoint).

### 2.4. Transición de Wompi Sandbox a Producción
- **Condición Actual**: El entorno se selecciona con `NEXT_PUBLIC_WOMPI_ENVIRONMENT` o `WOMPI_ENVIRONMENT` (por defecto `sandbox`). El código valida que el secreto de integridad no se confunda con la llave pública, la llave privada o el secreto de eventos, y en `VERCEL_ENV=production` fuerza la URL de retorno canónica (`https://www.kyvora.net.co`).
- **Riesgo Residual**: las transacciones reales solo funcionarán cuando el propietario complete el enrolamiento bancario en Wompi y configure las credenciales de producción en Vercel. No es verificable desde el código (ver `docs/DATOS_LEGALES_PENDIENTES.md`).
- **Medida Preventiva**: la suite `npm test` (210 pruebas a 2026-12-13) cubre la firma de integridad SHA-256, incluido el vector de ejemplo de la documentación de Wompi, la validación de checksum de webhooks y la idempotencia.

---

## 3. Limitaciones Funcionales Conocidas

### 3.1. Portada en inglés generada solo en el cliente
- **Diagnóstico** (verificado el 2026-12-13 contra el build de producción local): el idioma de la portada se resuelve en el navegador (`src/context/LanguageContext.tsx`: parámetro `?lang=en`, `localStorage` o idioma del navegador). El HTML que entrega el servidor para `/?lang=en` llega con `<html lang="es">` y el contenido en español; el cambio a inglés ocurre después de hidratar.
- **Impacto**:
  - **SEO**: el `hreflang` en inglés (`/?lang=en`, definido en `src/app/layout.tsx`) apunta a una URL cuyo HTML está en español, así que los buscadores no ven contenido en inglés en la portada.
  - **Experiencia**: quien visita en inglés puede ver un instante de texto en español antes del cambio.
- **No afecta**: a `/recursos/en` y sus artículos, que tienen rutas propias generadas en el servidor.
- **Mitigación Propuesta**: crear una ruta en inglés generada en el servidor (por ejemplo `/en`). Es un cambio de arquitectura y está pendiente de aprobación.
