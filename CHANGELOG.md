# CHANGELOG - KYVORA

Todas las modificaciones notables realizadas al sitio oficial de KYVORA (`kyvora.net.co`) quedan registradas en este documento siguiendo las convenciones de [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/).

---

## [Sin versión] — Cambios posteriores a 2.0.0

> No se ha asignado un número de versión a estos cambios (`package.json` declara `0.1.0` y no hay etiquetas Git). Las entradas se reconstruyeron el 2026-12-13 a partir del historial Git y se agrupan por fecha de commit. Las entradas marcadas con ⚠ tienen una limitación conocida documentada en `docs/ERRORES_CONOCIDOS_Y_RIESGOS.md`.

### 2026-12-13 — Reestructuración multipágina bilingüe (sin commit todavía)

#### Añadido (Added)
- **Sitio multipágina**: Inicio, Servicios, Laboratorio, Planes y precios, Nosotros, Recursos, Aportes y Contacto como páginas independientes, cada una en español (`/`, `/servicios`, `/laboratorio`, `/precios`, `/nosotros`, `/recursos`, `/aportes`, `/contacto`) y en inglés (`/en`, `/en/services`, `/en/lab`, `/en/pricing`, `/en/about`, `/en/resources`, `/en/support`, `/en/contact`). Vistas en `src/components/pages/`.
- **i18n en el servidor**: dos layouts raíz por grupos de rutas (`src/app/(es)`, `src/app/(en)/en`) sobre `src/components/layout/RootDocument.tsx`; mapa de rutas localizadas en `src/i18n/routes.ts`, textos de navegación y páginas en `src/i18n/site-copy.ts` y cambio de idioma por ruta equivalente (`src/i18n/alternate-path.ts`).
- **Páginas legales en inglés con ruta propia**: `/en/legal/{personal-data, privacy, terms, contracting, payments-reversals, pqrs, cookies, contributions}`.
- **Portada como distribuidor**: `HomeHub` (accesos a cada sección) y `HomeCta`; los enlaces antiguos con ancla (`/#contacto`, `/#precios`…) se redirigen en el cliente (`LegacyHashRedirect`).
- **Navegación híbrida**: barra superior con página activa, menú móvil a pantalla completa con tarjetas, y transición ligera entre páginas solo con CSS (`PageTransition`, `.page-enter`).
- **SEO**: `src/lib/seo.ts` centraliza metadatos, canonical, `hreflang` (es, en, x-default), Open Graph y JSON-LD por idioma; sitemap bilingüe con alternativas por URL; página 404 global bilingüe (`src/app/global-not-found.tsx`, `experimental.globalNotFound`).
- **Redirecciones 308** en `next.config.ts` desde `/?lang=en`, `/legal/*?lang=en`, `/recursos/en/*` y `/es/*` hacia la nueva estructura.
- **Resultado del aporte en inglés**: nueva `/en/support/result`, con la misma verificación que `/donate/resultado` (componente compartido `src/components/donate/DonationResult.tsx`), estados y errores traducidos (`src/i18n/donation-result-copy.ts`) y redirección automática al volver de Wompi si el aporte se inició en inglés. La URL de retorno de Wompi no cambia.
- **Pruebas**: 15 nuevas — `MP-01` a `MP-08` (rutas, idioma en servidor, SEO, redirecciones, formulario de contacto y flujo de Wompi) y `DR-01` a `DR-07` (resultado bilingüe y retorno de Wompi intacto, ejecutando la función real); total 225.

#### Modificado (Changed)
- **Planes y precios, Aportes y Contacto rediseñados**:
  - Precios: tarjetas compactas con alcance plegable, guía para elegir plan y factores de costo.
  - Aportes: formulario en 3 pasos con resumen fijo en escritorio y barra inferior en móvil, con la misma llamada a `/api/donate/create-transaction` y los mismos límites.
  - Contacto: canales directos a la vista, contador de caracteres y siguientes pasos; los botones de plan preseleccionan el servicio (`?service=`).
- **WhatsApp**: el mensaje precargado se envía en el idioma de la página (`whatsappHref` en `src/config/site.ts`).
- **Legales**: cabecera adaptada a móvil, subnavegación con página activa y enlaces localizados.
- **Recursos**: los artículos en inglés pasan de `/recursos/en/*` a `/en/resources/*`.
- **Pruebas existentes**: rutas de archivo actualizadas a la nueva estructura sin rebajar las comprobaciones (`F46-03`, `F46-04`, `F46-05`).

#### Corregido (Fixed)
- **Formulario de contacto**: ya no indica que el mensaje fue enviado cuando Resend falla o no está configurado (503 `EMAIL_NOT_CONFIGURED`, 502 `DELIVERY_FAILED`) y no registra datos personales en los logs. Ver `docs/ERRORES_CONOCIDOS_Y_RIESGOS.md` §2.3.
- **Inglés renderizado en el servidor**: `/en` y sus páginas llegan con `<html lang="en">` y contenido en inglés. Ver §3.1.
- **Estado `ERROR` del aporte**: ahora tiene su propia etiqueta («Error en la Transacción»); antes se mostraba como «Transacción Cancelada».

#### Sin cambios
- Lógica de Wompi (firma, retorno, webhooks), PostgreSQL, CSP, cabeceras de seguridad, rate limiting y endpoints.
- URL de retorno de Wompi (`/donate/resultado`), verificada por la prueba `DR-01`.

### 2026-11-18

#### Añadido (Added)
- **Fase 3A — Servicios** (`67b3651`): rediseño de `src/components/Services.tsx` como "Células Tecnológicas Activas", con fichas técnicas desplegables y acceso directo a cotización por servicio.
- **Fase 3B — Laboratorio** (`f2c1569`): consolas interactivas por proyecto en `src/components/lab/` (`QuakeNetConsole`, `PulsoConsole`, `VoiceTranslateConsole`, `KyvoraStudioConsole`, `PulsAiConsole`) integradas en `LabProjects.tsx` mediante pestañas.
- **Fase 3C — Proceso** (`5b3618f`): rediseño de `ProcessSection.tsx` ("El Flujo de la Intención") con visualizadores en `src/components/process/ProcessVisualizers.tsx`.
- **i18n** (`0cbecda`): traducción completa al inglés de las secciones 3A, 3B (incluidas las consolas del laboratorio) y 3C.

#### Modificado (Changed)
- **Rendimiento** (`25c4fe4`): optimización de la hidratación y del LCP del Hero (nuevo `src/components/hero/OrganicHeroCanvas.tsx`, ajustes en `KyvoraHeroComposition`, `MotionPrimitives`, `Navbar`, `page.tsx` y `globals.css`).
- **Dependencias** (`25c4fe4`): actualización de `next` y `eslint-config-next` de `^16.4.3` a `16.4.6`, ahora con versión fija.

### 2026-11-11

#### Añadido (Added)
- **Kyvora V3** (`d144806`): evolución visual del sitio, con las nuevas secciones `ManifestoSection` y `HumanSection` y el rediseño de Hero, Navbar, Footer, Precios, Laboratorio, Aportes, Contacto y las páginas legales.
- **Recursos bilingües**: centro editorial en `/recursos` y `/recursos/en` (desde el 2026-12-13, `/en/resources`), con artículos generados estáticamente (`src/content/recursos/`).
- **SEO**: imágenes Open Graph y Twitter generadas con `next/og` (`opengraph-image.tsx`, `twitter-image.tsx`), iconos (`icon.svg`, `apple-icon.png`) y sitemap ampliado con las rutas de recursos.
- **Documentación**: `docs/BRAND_BOOK.md`, `docs/RECURSOS_EDITORIAL_GUIDE.md` y `docs/RESEND_AND_DOMAIN_CHECKLIST.md`.

#### Modificado (Changed)
- **Seguridad**: ajustes de cabeceras y Content Security Policy en `next.config.ts` y del endpoint `/api/contact`.

### 2026-11-02

#### Añadido (Added)
- **Soporte bilingüe español/inglés** (`33598d0`): `LanguageContext`, `LanguageToggle` y diccionario `src/i18n/translations.ts`. El idioma se resolvía en el cliente; resuelto el 2026-12-13 (ver `docs/ERRORES_CONOCIDOS_Y_RIESGOS.md` §3.1).
- **Páginas legales bilingües** (`5b321bf`): versión en inglés de los 8 apartados legales.

### 2026-10-29 a 2026-10-30

#### Añadido (Added)
- **Laboratorio**: capturas de Kyvora Studio y PulsAI y enlaces de repositorios actualizados a la organización Kyvora-org (`f66ee3b`, `27db39c`). Nuevo proyecto VoiceTranslate (`7185842`).

#### Modificado (Changed)
- **Datos legales del operador**: carga de los datos reales del responsable en `src/config/legal.ts`, que sustituyen los marcadores `[PENDIENTE_...]` (`6ef5112`, `b09a93d`, `9975b10`). Ver `docs/DATOS_LEGALES_PENDIENTES.md`.
- **Contacto**: actualización de teléfonos y correos en `site` y `legal` (`280cff9`, `b05eb7d`); se probó un formato `mailto` múltiple y se revirtió al correo único (`d27326e`, `c9d51d6`).

### 2026-10-27 a 2026-10-28 (posteriores a la publicación de 2.0.0)

#### Modificado (Changed)
- **Persistencia de aportes en PostgreSQL** (`b61b198`, `df03106`): esquema `db/schema.sql`, script `npm run db:migrate` y selección automática del almacén. En producción, sin conexión a base de datos, las operaciones se rechazan. Esto sustituye la persistencia en archivo JSON descrita en 2.0.0, que queda solo para desarrollo.
- **Endurecimiento de pagos y rate limiting** (`61611d8`): nuevo `src/lib/rate-limiter.ts` con respaldo en PostgreSQL.
- **Variables de entorno de Wompi** (`fd679e2`): alias alternativos aceptados para las claves.

#### Corregido (Fixed)
- Generación de la firma de integridad y validación de credenciales de Wompi (`aa3c48e`).
- Integración sandbox segura, recuperación de estado y URL de retorno en local, producción y previsualizaciones (`9eaefd8`, `b98b0f5`, `9175135`, `828f0d2`).
- Verificación de transacciones con error 404, corregida con un esquema PostgreSQL calificado y recuperación por referencia (`df03106`).
- Prueba de datos históricos resiliente cuando `data/` no está versionado (`fdc17dc`).

#### Pruebas
- La suite `npm test` pasó de 12 pruebas (2.0.0) a 210 pruebas aprobadas (verificado el 2026-12-13).

---

## [2.0.0] - 2026-10-27

### Resumen General
Reconstrucción integral (visual, comercial, técnica y legal) del sitio oficial de KYVORA para su operación desde Colombia por parte de una persona natural independiente, preparado para despliegue en Vercel con integración segura de Wompi y cumplimiento de la normativa colombiana.

---

### Añadido (Added)
- **Sistema de Diseño Premium**:
  - Paleta técnica: Base negro profundo (`#030712`), acento azul eléctrico (`#0066FF`), cian de precisión (`#00F5FF`), superficies oscuras con bordes de baja opacidad.
  - Tipografías modernas con personalidad: *Space Grotesk* para titulares técnicos y *Inter* para lectura editorial.
  - Retículas digitales sutiles con gradientes radiales y microinteracciones de alta fidelidad.
  - Soporte completo para accesibilidad y consulta de medios `@media (prefers-reduced-motion: reduce)`.
- **Arquitectura de Navegación & Secciones**:
  - `Navbar`: Menú interactivo con navegación por teclado accesible, menú móvil lateral optimizado y botón de acción principal ("Iniciar Proyecto").
  - `Hero`: Titular original (*"Convertimos ideas complejas en software real."*), coordenadas técnicas de estudio independiente en Colombia y llamadas a la acción directas.
  - `Services`: Sección de 4 servicios clave (Desarrollo Web, Aplicaciones Web y Móviles, Sistemas de Software Personalizados, Automatización e Inteligencia Artificial) detallando qué se construye, qué necesidad resuelve, qué incluye, advertencias sobre dependencias y cómo cotizar.
  - `LabProjects`: Portafolio verificado de proyectos de laboratorio con capturas de pantalla reales (`Pulso`, `QuakeNet`, `Kyvora Studio`, `PulsAI`), fichas técnicas, repositorios y estados de desarrollo reales.
  - `PricingSection`: Modelo comercial mixto con precios base transparentes en pesos colombianos (COP) para servicios estandarizados y factores de alcance para proyectos a la medida.
  - `ProcessSection`: Metodología técnica de entrega en 6 fases claras y verificables (Descubrimiento, Alcance, Cotización, Desarrollo, Pruebas y Entrega, Soporte).
  - `DonateSection`: Interfaz interactiva de aportes voluntarios ("Donate Us") con selector de destino (Fondo General o Proyectos Específicos), chips de montos sugeridos ($20.000, $50.000, $100.000, $250.000 COP), campo de importe personalizado validado y resumen en tiempo real.
  - `ContactSection`: Formulario accesible con validación estricta, sanitización contra XSS, trampa anti-spam honeypot oculta, limitación de frecuencia (rate limit) y casilla obligatoria de consentimiento para tratamiento de datos personales conforme a la Ley 1581 de 2012.
  - `Footer`: Canales de contacto verificados (WhatsApp, correo, GitHub, Instagram), créditos legales para persona natural independiente en Colombia y enlace oficial a la Superintendencia de Industria y Comercio (SIC).
- **Módulo de Pagos & Aportes con Wompi Colombia**:
  - `src/lib/wompi.ts`: Módulo criptográfico del servidor para cálculo de firma de integridad SHA-256 (`reference + amount_in_cents + currency + integrity_secret`) y validación de checksum en webhooks (`properties + timestamp + events_secret`).
  - `src/lib/transactions-store.ts`: Almacén transaccional persistente con soporte para registros en memoria y archivo JSON local (`data/transactions.json`), con prevención de idempotencia y trazabilidad de eventos.
  - `src/app/api/donate/create-transaction/route.ts`: Endpoint seguro del servidor que valida montos mínimos y máximos en COP, genera referencias únicas de auditoría (`KYV-DON-...`) y devuelve la URL oficial del checkout de Wompi firmada.
  - `src/app/api/donate/status/route.ts`: Endpoint seguro para consulta de estado de transacciones en el servidor (evita confiar en parámetros manipulables del cliente).
  - `src/app/api/webhooks/wompi/route.ts`: Webhook receptor de eventos de Wompi con autenticación criptográfica, validación de moneda/monto, prevención de repetición y manejo de transiciones de estado (`APPROVED`, `DECLINED`, `VOIDED`, `ERROR`).
  - `src/app/donate/resultado/page.tsx`: Pantalla de retorno que consulta el estado real verificado por el servidor con diseño responsive y opciones de reintento o soporte.
- **Marco Legal Colombiano (8 Páginas dedicadas)**:
  - `src/app/legal/datos-personales/page.tsx`: Política de Tratamiento de Datos Personales (Ley 1581 de 2012 y Dec. 1377 de 2013).
  - `src/app/legal/privacidad/page.tsx`: Aviso de Privacidad comercial.
  - `src/app/legal/terminos/page.tsx`: Términos y Condiciones de Uso del Sitio Web.
  - `src/app/legal/contratacion/page.tsx`: Condiciones Generales de Contratación de Servicios de Software.
  - `src/app/legal/pagos-reversiones/page.tsx`: Condiciones de Pagos, Derecho de Retracto (Ley 1480 art. 47) y Reversión del Pago (Decreto 587 de 2016).
  - `src/app/legal/pqrs/page.tsx`: Sistema interactivo de Peticiones, Quejas, Reclamos y Solicitudes con generación de radicado y plazos legales (15 días hábiles).
  - `src/app/legal/cookies/page.tsx`: Política de Tecnologías y Cookies.
  - `src/app/legal/donate/page.tsx`: Condiciones Legales de los Aportes Voluntarios (aclarando expresamente que son mecenazgo para desarrollo independiente y no donaciones deducibles a entidades sin ánimo de lucro).
  - `src/components/LegalLayout.tsx`: Plantilla reutilizable con migas de pan, fecha de vigencia y advertencia sobre datos de la SIC.
- **SEO, Seguridad & Calidad**:
  - `src/app/robots.ts` y `src/app/sitemap.ts`: Generación dinámica de directivas de indexación y mapa del sitio para las 19 rutas de la aplicación.
  - `next.config.ts`: Cabeceras de seguridad HTTP completas (Content Security Policy, X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy, Strict-Transport-Security, Permissions-Policy).
  - `scripts/test-wompi-and-security.js`: Suite automatizada de 12 pruebas de seguridad, criptografía SHA-256 e idempotencia ejecutadas con `npm test`.

---

### Modificado (Changed)
- `package.json`:
  - Scripts actualizados para compatibilidad con Windows y Webpack estable (`"build": "next build --webpack"`, `"dev": "next dev --webpack"`).
  - Adición del script `"test": "node scripts/test-wompi-and-security.js"`.
  - Inclusión de dependencias clave (`sharp` para procesamiento de imágenes blur en Next.js, `resend`, `lucide-react`).
- `eslint.config.mjs`:
  - Configurado para excluir scripts utilitarios de testing de reglas de frontend y mantener un código libre de advertencias y errores (0 problemas en `npm run lint`).
- `src/app/globals.css`:
  - Rediseño completo con variables semánticas HSL, estilos de foco accesible y resets modernos.
- `src/app/layout.tsx`:
  - Metadatos completos Open Graph, Twitter Cards, Schema.org Organization y WebSite en formato JSON-LD, favicon y tipografías variables de Google Fonts.
- `src/app/page.tsx`:
  - Ensamblado armónico de todas las secciones comerciales, de laboratorio, aportes y contacto.

---

### Corregido (Fixed)
- Error de Turbopack en compilaciones de Next.js 16 sobre entornos Windows al resolver rutas de Tailwind CSS v4.
- Incompatibilidad de importaciones de iconos eliminados en versiones recientes de `lucide-react` (creación de `SocialIcons.tsx` con SVGs puros para GitHub e Instagram).
- Ausencia de módulo `sharp` durante la optimización de imágenes en el build estático.
- Corrección de advertencias de React 19 relativas a llamadas síncronas de `setState` dentro de `useEffect` en la página de resultados de Wompi.
