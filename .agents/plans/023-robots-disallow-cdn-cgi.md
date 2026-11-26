# Plan Técnico: Bloqueo de Rutas Internas `/cdn-cgi/` en `robots.txt`

> **Ubicación:** `.agents/plans/023-robots-disallow-cdn-cgi.md`  
> **Spec Asociada:** [`.agents/specs/023-robots-disallow-cdn-cgi.md`](../specs/023-robots-disallow-cdn-cgi.md)  
> **Estado:** Completado  
> **Fecha:** Noviembre 2026

---

## 1. Estrategia de Implementación

Actualizar la función `robots()` en `src/app/robots.ts` para añadir `disallow: "/cdn-cgi/"` en las reglas de rastreo (`*` y lista de bots de IA/sociales), manteniendo `allow: "/"` y `sitemap: "https://studiocoders.dev/sitemap.xml"`. Este cambio es puramente declarativo en la exportación estática de Next.js (`force-static`) y no modifica componentes visuales ni rutas de la aplicación.

---

## 2. Archivos a Modificar

1. **`[MODIFY] src/app/robots.ts`**
   - Añadir `disallow: "/cdn-cgi/"` en ambas reglas del arreglo `rules` (para `userAgent: "*"` y para el arreglo de bots de IA/redes).

2. **`[MODIFY] tests/seo-geo-aeo.test.ts`**
   - Dentro del bloque `describe("Robots.txt Configuration for AI Crawlers")`, añadir un test que verifique que las reglas de `robots()` incluyen `disallow: "/cdn-cgi/"` y mantienen `allow: "/"`.

---

## 3. Verificación (Gate 4)

Ejecutar y confirmar `0` errores tras aprobar e implementar:
1. `npx tsc --noEmit`
2. `npm run lint`
3. `npm test`
4. `npm run build` (y verificar que `out/robots.txt` contiene `Disallow: /cdn-cgi/`)
