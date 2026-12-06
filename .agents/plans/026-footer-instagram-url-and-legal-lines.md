# Plan Técnico: Actualización de URL de Instagram y Formato en 3 Líneas de Atribución Legal en Footer

> **Ubicación:** `.agents/plans/026-footer-instagram-url-and-legal-lines.md`  
> **Spec Asociada:** [`.agents/specs/026-footer-instagram-url-and-legal-lines.md`](../specs/026-footer-instagram-url-and-legal-lines.md)  
> **Estado:** Completado  
> **Fecha:** Diciembre 2026

---

## 1. Estrategia de Implementación

1. Reemplazar la URL `https://www.instagram.com/studiocodersdev` por `https://www.instagram.com/studiocoders.dev/` en `SOCIAL_LINKS` de `src/components/Footer.tsx` y en `sameAs` de `src/app/layout.tsx` para mantener coherencia total entre UI y Schema.org.
2. En `src/components/Footer.tsx`, dividir el bloque derecho de atribución legal (`Legal and B2B Attribution`) en tres `<p>` semánticos y bien espaciados (`space-y-1`):
   - `<p className="text-[#edeff4] font-medium font-mono text-xs">Studio Coders Dev</p>`
   - `<p className="text-[11px] text-[#9ea5b8]">Operado por JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L. (RUT: 77.709.717-2)</p>`
   - `<p className="text-[11px] text-[#949aab]">Contratos internacionales de exportación · Facturación B2B en USD</p>`
3. Actualizar las aserciones de `tests/landing.test.tsx` y `tests/seo-geo-aeo.test.ts` para validar la nueva URL de Instagram y las tres líneas del bloque legal.

---

## 2. Archivos a Modificar

1. **`[MODIFY] src/components/Footer.tsx`**
   - Cambiar `href` de Instagram a `"https://www.instagram.com/studiocoders.dev/"`.
   - Dividir el bloque de atribución legal en 3 líneas (`Studio Coders Dev`, `Operado por JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L. (RUT: 77.709.717-2)`, `Contratos internacionales de exportación · Facturación B2B en USD`).

2. **`[MODIFY] src/app/layout.tsx`**
   - Cambiar `"https://www.instagram.com/studiocodersdev"` por `"https://www.instagram.com/studiocoders.dev/"` en `sameAs`.

3. **`[MODIFY] tests/landing.test.tsx`**
   - Actualizar la aserción del bloque legal para verificar las 3 líneas por separado.
   - Actualizar la URL esperada de Instagram a `"https://www.instagram.com/studiocoders.dev/"`.

4. **`[MODIFY] tests/seo-geo-aeo.test.ts`**
   - Actualizar la URL esperada de Instagram en `expectedSameAs` a `"https://www.instagram.com/studiocoders.dev/"`.

---

## 3. Verificación (Gate 4)

Ejecutar y confirmar `0` errores tras recibir aprobación e implementar:
1. `npx tsc --noEmit`
2. `npm run lint`
3. `npm test`
4. `npm run build`
