# KYVORA — Estado de la Información Legal del Operador

> Última revisión: 2026-12-13, contrastada con `src/config/legal.ts`, los componentes de `src/components/legal/` y el historial Git (commits `6ef5112`, `b09a93d`, `9975b10` del 2026-10-30, que cargaron los datos reales del operador).

De acuerdo con las instrucciones éticas y profesionales del proyecto, **no se inventaron nombres de empresas ficticias, NITs no registrados, matrículas mercantiles falsas ni domicilios no verificados**. KYVORA está operada como actividad comercial independiente por una persona natural en Colombia.

Para el cumplimiento de la legislación colombiana (Estatuto del Consumidor - Ley 1480 de 2011, Ley de Comercio Electrónico - Ley 2439 de 2024 y Ley de Datos Personales - Ley 1581 de 2012), los datos del operador se centralizan en `src/config/legal.ts` (objeto `legalConfig.owner`).

Este documento no repite los valores personales del operador: la fuente única es `src/config/legal.ts`.

---

## 1. Datos de Identificación del Operador

| Dato | Estado | Fundamento Legal | Dónde se Configura |
|---|---|---|---|
| **Nombre completo del responsable** | Completado | Art. 50 Ley 1480/2011 | `legalConfig.owner.legalRepresentative` |
| **Tipo y número de identificación (C.C.)** | Completado | Identificación de persona natural ante la DIAN | `legalConfig.owner.idPlaceholder` |
| **RUT** | Completado | Registro Único Tributario | `legalConfig.owner.rutPlaceholder` |
| **Domicilio / ciudad de operación** | Completado | Jurisdicción y notificaciones | `legalConfig.owner.cityDomicile` |
| **Dirección física de notificación** | Completado | Art. 50 literal a) Ley 1480/2011 | `legalConfig.owner.physicalAddressPlaceholder` |
| **Teléfono oficial** | Completado | Canal de atención y PQRS | `legalConfig.owner.phone` |
| **Correo de contacto y legal** | Completado | Recepción de PQRS y Hábeas Data | `legalConfig.owner.contactEmail` / `legalConfig.owner.legalEmail` |

**Nota técnica:** varios campos conservan el sufijo `Placeholder` en su nombre (`idPlaceholder`, `rutPlaceholder`, `physicalAddressPlaceholder`) aunque ya contienen datos reales, y el comentario de cabecera de `src/config/legal.ts` todavía menciona marcadores `[PENDIENTE_...]` que ya no existen en el código. Es solo nomenclatura; no afecta lo que se muestra al usuario.

---

## 2. Datos y Decisiones Pendientes de Confirmar por el Propietario

1. **Régimen tributario del operador** — *declarado en el sitio, pendiente de confirmar contra el RUT*:
   - Las Condiciones de Contratación (`src/components/legal/ContractContent.tsx`) declaran que el operador pertenece al *Régimen No Responsable de IVA* y que cobra mediante *Cuenta de Cobro*. El propietario debe confirmar que esto coincide con la responsabilidad registrada en su RUT vigente; si cambia, hay que actualizar ese texto en ambos idiomas.
2. **Matrícula mercantil** — *pendiente, no verificable desde el código*:
   - El sitio no menciona ninguna matrícula mercantil. Si la persona natural tiene matrícula activa ante la Cámara de Comercio, debe suministrar el número para incorporarlo en el pie de página y en los términos de contratación. Si no la tiene, no se requiere ninguna acción.
3. **Enrolamiento bancario en Wompi** — *pendiente, no verificable desde el código*:
   - Completar el enrolamiento en Wompi para asociar la cuenta bancaria colombiana donde se recibirán los fondos. El código soporta el modo `production` (variable `NEXT_PUBLIC_WOMPI_ENVIRONMENT` / `WOMPI_ENVIRONMENT`), pero el estado de la cuenta y las credenciales de producción solo pueden comprobarse en el panel de Wompi y en Vercel.

---

## 3. Cómo Actualizar los Datos

Los datos se editan únicamente en `src/config/legal.ts`, dentro de `legalConfig.owner`:

```typescript
export const legalConfig = {
  brandName: "Kyvora",
  tradeName: "Kyvora Studio & Software",
  owner: {
    legalStatus: "Persona Natural Independiente (Colombia)",
    legalRepresentative: "...",
    idPlaceholder: "C.C. ...",
    rutPlaceholder: "RUT ...",
    cityDomicile: "...",
    physicalAddressPlaceholder: "...",
    contactEmail: "...",
    legalEmail: "...",
    phone: "...",
  },
  // ...
};
```

Las 8 páginas legales (`/legal/*`) leen estos valores desde la configuración. La única excepción conocida es el régimen tributario (punto 2.1), que está escrito directamente en `ContractContent.tsx`.
