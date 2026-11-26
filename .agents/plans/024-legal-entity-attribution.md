# Plan Técnico: Atribución Legal Correcta de Razón Social E.I.R.L. y Marca Comercial

> **Ubicación:** `.agents/plans/024-legal-entity-attribution.md`  
> **Spec Asociada:** [`.agents/specs/024-legal-entity-attribution.md`](../specs/024-legal-entity-attribution.md)  
> **Estado:** Completado  
> **Fecha:** Noviembre 2026

---

## 1. Estrategia de Implementación

Actualizar de forma uniforme todas las referencias legales y fiscales del repositorio para separar correctamente la **marca comercial** (`Studio Coders` / `Studio Coders Dev`) de la **razón social legal** ante el SII (`JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L.`, RUT `77.709.717-2`), manteniendo el Hero limpio de datos tributarios y concentrando la atribución legal completa en el Footer, FAQ, JSON-LD, `llms*.txt` y reglas internas.

---

## 2. Archivos a Modificar

1. **`[MODIFY] src/components/Hero.tsx`**
   - En el bloque de métricas (`USD B2B`), reemplazar `<span className="text-[#949aab]">RUT: 77.709.717-2</span>` por `<span className="text-[#949aab]">Presupuesto cerrado</span>` para mantener el Hero enfocado en la propuesta de valor y libre de texto legal.

2. **`[MODIFY] src/components/Footer.tsx`**
   - Reemplazar `Studio Coders Dev · RUT: 77.709.717-2` por `Studio Coders Dev · Operado por JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L. (RUT: 77.709.717-2)`.

3. **`[MODIFY] src/components/FAQ.tsx`**
   - En la pregunta `"¿Qué es Studio Coders y quién respalda su operación técnica y legal?"`, actualizar el texto para indicar que `Studio Coders Dev` es la marca comercial operada por `JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L.` con RUT `77.709.717-2`.
   - En la pregunta `"¿Cómo funcionan los pagos y la facturación internacional?"`, actualizar el texto para indicar que operamos comercialmente bajo la marca `Studio Coders Dev` y facturamos formalmente a través de `JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L.` con RUT `77.709.717-2` (Chile).

4. **`[MODIFY] src/app/layout.tsx`**
   - En `jsonLd` (`ProfessionalService`): cambiar `legalName: "Studio Coders Dev"` por `legalName: "JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L."`, manteniendo `name: "Studio Coders"` y `taxID: "77.709.717-2"`.
   - En `jsonLd` (`FAQPage`): sincronizar las respuestas de identidad legal y facturación con `FAQ.tsx`.

5. **`[MODIFY] public/llms.txt` y `[MODIFY] public/llms-full.txt`**
   - Aclarar que `Studio Coders Dev` es la marca comercial y `JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L.` (RUT `77.709.717-2`) es la entidad legal operadora en Santiago, Chile.

6. **`[MODIFY] .agents/rules/business-positioning.md`**
   - Actualizar la sección `## 2. Entidad Legal & Facturación` para reflejar: marca comercial `Studio Coders Dev`, razón social legal `JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L.` y RUT `77.709.717-2`.

7. **`[MODIFY] tests/landing.test.tsx` y `[MODIFY] tests/seo-geo-aeo.test.ts`**
   - Actualizar las aserciones existentes que buscaban `"Studio Coders Dev · RUT: 77.709.717-2"` y `"Studio Coders Dev con RUT 77.709.717-2"` para verificar que el Footer, FAQ, JSON-LD y `llms.txt` incluyan `JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L.`, `Studio Coders Dev` y `77.709.717-2`.

---

## 3. Verificación (Gate 4)

Ejecutar y confirmar `0` errores tras recibir aprobación e implementar:
1. `npx tsc --noEmit`
2. `npm run lint`
3. `npm test`
4. `npm run build`
