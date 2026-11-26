# Feature Spec: Bloqueo de Rutas Internas `/cdn-cgi/` en `robots.txt`

> **Ubicación:** `.agents/specs/023-robots-disallow-cdn-cgi.md`  
> **Estado:** Completado  
> **Fecha:** Noviembre 2026  
> **Referencia Plan Técnico:** [`.agents/plans/023-robots-disallow-cdn-cgi.md`](../plans/023-robots-disallow-cdn-cgi.md)

---

## 1. Contexto y Objetivos

Google Search Console reportó un error `No se ha encontrado (404)` en la propiedad de dominio `studiocoders.dev` correspondiente a la URL `https://studiocoders.dev/cdn-cgi/l/email-protection`.

**Causa raíz:**
Al servir el sitio detrás de Cloudflare con la función **Email Address Obfuscation** (*Scrape Shield*) activa, Cloudflare reescribe los enlaces `mailto:contacto@studiocoders.dev` a `/cdn-cgi/l/email-protection#<hash>` en el HTML entregado al cliente. Googlebot intenta rastrear `/cdn-cgi/l/email-protection` sin hash y recibe una respuesta `404`.

**Objetivo:**
Indicar explícitamente a todos los rastreadores (`*` y bots de IA) en `robots.txt` que no rastreen las rutas internas de Cloudflare bajo `/cdn-cgi/`, manteniendo intacto el permiso de rastreo completo sobre `/` y el enlace al `sitemap.xml`.

---

## 2. Requisitos EARS

- **WHEN** cualquier rastreador (`userAgent: "*"` o los bots de IA declarados) consulte `/robots.txt`, **THE SYSTEM SHALL** incluir la directiva `disallow: "/cdn-cgi/"` manteniendo `allow: "/"`.
- **WHEN** se genere la salida estática (`npm run build`), **THE SYSTEM SHALL** emitir `out/robots.txt` con `Disallow: /cdn-cgi/` y `Sitemap: https://studiocoders.dev/sitemap.xml`.
- **WHEN** se ejecute la suite de pruebas `tests/seo-geo-aeo.test.ts`, **THE SYSTEM SHALL** verificar que `robots()` bloquea `/cdn-cgi/` sin romper las reglas de acceso para motores de búsqueda e IA.

---

## 3. Definition of Done (DoD) Checklist

- [x] `src/app/robots.ts` actualizado con `disallow: "/cdn-cgi/"` en las reglas de rastreo.
- [x] `tests/seo-geo-aeo.test.ts` actualizado con prueba unitaria que valide el bloqueo de `/cdn-cgi/`.
- [x] Gate 4 en verde: `npx tsc --noEmit`, `npm run lint`, `npm test` y `npm run build` con `0` errores.
