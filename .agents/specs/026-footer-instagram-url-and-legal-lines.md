# Feature Spec: Actualización de URL de Instagram y Formato en 3 Líneas de Atribución Legal en Footer

> **Ubicación:** `.agents/specs/026-footer-instagram-url-and-legal-lines.md`  
> **Estado:** Completado  
> **Fecha:** Diciembre 2026  
> **Referencia Plan Técnico:** [`.agents/plans/026-footer-instagram-url-and-legal-lines.md`](../plans/026-footer-instagram-url-and-legal-lines.md)

---

## 1. Contexto y Objetivos

Tras el despliegue de la Spec `025`, se identificaron dos ajustes necesarios en el pie de página (`src/components/Footer.tsx`) y en los metadatos estructurados (`src/app/layout.tsx`):

1. **URL oficial de Instagram:** La cuenta oficial correcta utiliza un punto antes de `dev` y barra final: `https://www.instagram.com/studiocoders.dev/` (en reemplazo de `https://www.instagram.com/studiocodersdev`).
2. **Legibilidad del bloque legal en el Footer:** Actualmente, la línea `Studio Coders Dev · Operado por JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L. (RUT: 77.709.717-2)` resulta demasiado larga en una sola línea en escritorio. Separar este bloque en **3 líneas** mejora la jerarquía visual, la lectura en desktop y móvil, y el equilibrio con la columna izquierda del footer:
   - **Línea 1:** `Studio Coders Dev`
   - **Línea 2:** `Operado por JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L. (RUT: 77.709.717-2)`
   - **Línea 3:** `Contratos internacionales de exportación · Facturación B2B en USD`

**Objetivo:**
Actualizar la URL de Instagram en el `Footer` y en Schema.org `sameAs` a `https://www.instagram.com/studiocoders.dev/`, y reestructurar el bloque de atribución legal del `Footer` en 3 líneas limpias y balanceadas, manteniendo la cobertura de pruebas y cumplimiento Gate 4.

---

## 2. Requisitos EARS

- **WHEN** un usuario o buscador inspeccione el enlace de Instagram en el `Footer` o en `sameAs` de Schema.org JSON-LD (`src/app/layout.tsx`), **THE SYSTEM SHALL** apuntar exactamente a `https://www.instagram.com/studiocoders.dev/`.
- **WHEN** se renderice el bloque de atribución legal y comercial B2B en `src/components/Footer.tsx`, **THE SYSTEM SHALL** presentarlo en tres líneas distintas:
  1. `Studio Coders Dev`
  2. `Operado por JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L. (RUT: 77.709.717-2)`
  3. `Contratos internacionales de exportación · Facturación B2B en USD`
- **WHEN** se ejecute la suite de pruebas (`npm test`), **THE SYSTEM SHALL** validar la nueva URL de Instagram (`https://www.instagram.com/studiocoders.dev/`) tanto en el HTML renderizado de `Footer` como en `sameAs` de `src/app/layout.tsx`, y validar las tres líneas de atribución legal en `tests/landing.test.tsx`.

---

## 3. Definition of Done (DoD) Checklist

- [x] `src/components/Footer.tsx` actualizado con `https://www.instagram.com/studiocoders.dev/` y el bloque legal distribuido en 3 líneas.
- [x] `src/app/layout.tsx` actualizado con `"https://www.instagram.com/studiocoders.dev/"` en `sameAs` dentro de `#organization`.
- [x] `tests/landing.test.tsx` y `tests/seo-geo-aeo.test.ts` actualizados y pasando al 100%.
- [x] Gate 4 en verde: `npx tsc --noEmit`, `npm run lint`, `npm test` y `npm run build` con `0` errores.
