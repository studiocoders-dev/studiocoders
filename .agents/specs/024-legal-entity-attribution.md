# Feature Spec: Atribución Legal Correcta de Razón Social E.I.R.L. y Marca Comercial

> **Ubicación:** `.agents/specs/024-legal-entity-attribution.md`  
> **Estado:** Completado  
> **Fecha:** Noviembre 2026  
> **Referencia Plan Técnico:** [`.agents/plans/024-legal-entity-attribution.md`](../plans/024-legal-entity-attribution.md)

---

## 1. Contexto y Objetivos

Actualmente, el sitio web `studiocoders.dev`, los archivos de contexto AEO (`llms.txt`, `llms-full.txt`), el Schema.org JSON-LD y las reglas de negocio vinculan el RUT `77.709.717-2` directamente al nombre comercial **Studio Coders Dev** (incluyendo `legalName: "Studio Coders Dev"`).

Sin embargo, conforme al e-RUT oficial emitido por el SII, el RUT `77.709.717-2` corresponde legalmente a la razón social **`JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L.`**, siendo **Studio Coders** / **Studio Coders Dev** la marca comercial bajo la cual opera.

**Riesgos actuales:**
- Inconsistencia tributaria y registral al verificar el RUT `77.709.717-2` ante el SII.
- Incumplimiento de la buena práctica jurídica bajo la Ley N° 19.857 (Art. 4 y Art. 12 letra b) y normativa de transparencia comercial en Chile (Ley N° 19.496 / DS N° 6-2021) al asociar el RUT a una denominación sin su razón social completa terminada en `E.I.R.L.`.

**Objetivo:**
Mantener una imagen de marca limpia (**Studio Coders** / **Studio Coders Dev**) en el branding principal (Navbar, Hero, títulos) y vincular correctamente toda mención del RUT `77.709.717-2` a su razón social legal **`JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L.`** en el pie de página, preguntas frecuentes, datos estructurados Schema.org, archivos `llms*.txt`, documentación de reglas y pruebas automatizadas.

---

## 2. Requisitos EARS

- **WHEN** un usuario o buscador inspeccione el pie de página (`Footer`), **THE SYSTEM SHALL** mostrar la marca comercial vinculada explícitamente a la razón social legal: `Studio Coders Dev · Operado por JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L. (RUT: 77.709.717-2)`.
- **WHEN** se renderice el Hero principal (`Hero.tsx`), **THE SYSTEM SHALL** mantener el branding limpio sin necesidad de exponer el RUT ni la razón social E.I.R.L. en el bloque de métricas superiores (reemplazando la línea secundaria `RUT: 77.709.717-2` bajo `USD B2B` por una descripción comercial B2B consistente, p. ej. `Presupuesto cerrado`).
- **WHEN** un usuario o motor de IA consulte las preguntas frecuentes (`FAQ.tsx` y `FAQPage` en JSON-LD), **THE SYSTEM SHALL** aclarar explícitamente que `Studio Coders Dev` es la marca comercial operada por `JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L.` con RUT `77.709.717-2` (Chile).
- **WHEN** se genere el grafo JSON-LD de `ProfessionalService` en `src/app/layout.tsx`, **THE SYSTEM SHALL** declarar `name: "Studio Coders"`, `legalName: "JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L."` y `taxID: "77.709.717-2"`.
- **WHEN** un agente o LLM lea `public/llms.txt`, `public/llms-full.txt` o `.agents/rules/business-positioning.md`, **THE SYSTEM SHALL** reflejar consistentemente que la marca comercial es `Studio Coders Dev` y que la entidad legal operadora y facturadora es `JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L.` (RUT `77.709.717-2`).
- **WHEN** se ejecute la suite de pruebas (`npm test`), **THE SYSTEM SHALL** validar la presencia de la razón social legal `JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L.` junto al RUT `77.709.717-2` y la marca `Studio Coders Dev` en los componentes y archivos AEO.

---

## 3. Definition of Done (DoD) Checklist

- [x] `src/components/Hero.tsx` actualizado para mantener el branding limpio sin RUT en la métrica `USD B2B`.
- [x] `src/components/Footer.tsx` actualizado con `Studio Coders Dev · Operado por JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L. (RUT: 77.709.717-2)`.
- [x] `src/components/FAQ.tsx` actualizado en las respuestas legales/facturación para indicar la marca comercial `Studio Coders Dev` operada por `JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L.` (RUT `77.709.717-2`).
- [x] `src/app/layout.tsx` actualizado con `legalName: "JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L."` en Schema.org y textos alineados en `FAQPage`.
- [x] `public/llms.txt` y `public/llms-full.txt` actualizados con la razón social `JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L.` y RUT `77.709.717-2`.
- [x] `.agents/rules/business-positioning.md` actualizado en la sección `2. Entidad Legal & Facturación`.
- [x] `tests/landing.test.tsx` y `tests/seo-geo-aeo.test.ts` actualizados y pasando al 100%.
- [x] Gate 4 en verde: `npx tsc --noEmit`, `npm run lint`, `npm test` y `npm run build` con `0` errores.
