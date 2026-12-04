# Plan Técnico: Iconos y Enlaces de Redes Sociales en Footer + Sincronización SEO/GEO/AEO

> **Ubicación:** `.agents/plans/025-footer-social-links-seo.md`  
> **Spec Asociada:** [`.agents/specs/025-footer-social-links-seo.md`](../specs/025-footer-social-links-seo.md)  
> **Estado:** Completado  
> **Fecha:** Diciembre 2026

---

## 1. Estrategia de Implementación

1. **Iconografía Zero-Overhead (CWV & Estilo):**
   - Definir una estructura de datos tipada `SOCIAL_LINKS` en `src/components/Footer.tsx` (manteniendo `Footer` como Server Component sin `'use client'`).
   - Utilizar iconos SVG inline minimalistas (`16x16` / `viewBox="0 0 24 24"`, `aria-hidden="true"`, `focusable="false"`) para cada red social (GitHub, LinkedIn, Instagram, TikTok, YouTube, Facebook), evitando dependencias externas pesadas y manteniendo `CLS = 0`.
   - Estilo visual coherente con el sistema de diseño actual: botones/enlaces compactos (`h-9 w-9` con bordes sutiles `border-[#2e3340]/60 bg-[#1c1f28]/50`, color `#9ea5b8`, hover `border-[#818cf8]/50 text-[#edeff4]`, y `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818cf8]`).

2. **Accesibilidad & Semántica HTML5:**
   - Envolver los enlaces sociales en `<nav aria-label="Redes sociales de Studio Coders">` con `flex flex-wrap items-center gap-2.5`.
   - Cada enlace incluirá `aria-label` específico (ej. `"Instagram de Studio Coders"`), `title` descriptivo, `target="_blank"` y `rel="noopener noreferrer"`.
   - Mantener `contacto@studiocoders.dev` claramente separado junto a la barra de iconos sociales en la fila inferior del footer.

3. **Sincronización Schema.org `sameAs` (SEO / GEO / AEO):**
   - Ampliar el arreglo `sameAs` en `src/app/layout.tsx` (`ProfessionalService` `#organization`) con las URLs canónicas de Instagram, TikTok, YouTube y Facebook, manteniendo la URL canónica de LinkedIn (`https://www.linkedin.com/company/studiocoders-dev` sin `/posts/?viewAsMember=true`).

---

## 2. Archivos a Modificar

1. **`[MODIFY] src/components/Footer.tsx`**
   - Agregar el arreglo tipado `SOCIAL_LINKS` con los 6 perfiles oficiales:
     - GitHub: `https://github.com/studiocoders-dev`
     - LinkedIn: `https://www.linkedin.com/company/studiocoders-dev`
     - Instagram: `https://www.instagram.com/studiocodersdev`
     - TikTok: `https://www.tiktok.com/@studio.coders.dev`
     - YouTube: `https://www.youtube.com/@studiocoders_dev`
     - Facebook: `https://www.facebook.com/profile.php?id=61596931944110`
   - Renderizar los 6 iconos SVG inline dentro de `<nav aria-label="Redes sociales de Studio Coders">` en la sección inferior del footer junto a `contacto@studiocoders.dev`.

2. **`[MODIFY] src/app/layout.tsx`**
   - En `jsonLd` (`@graph` -> `#organization` -> `sameAs`), agregar:
     - `"https://www.instagram.com/studiocodersdev"`
     - `"https://www.tiktok.com/@studio.coders.dev"`
     - `"https://www.youtube.com/@studiocoders_dev"`
     - `"https://www.facebook.com/profile.php?id=61596931944110"`

3. **`[MODIFY] tests/landing.test.tsx`**
   - Agregar tests en el bloque de landing/footer para verificar que el HTML renderizado incluye las 6 URLs oficiales de redes sociales, sus `aria-label` accesibles y que no contiene parámetros de vista privada (`viewAsMember=true`).

4. **`[MODIFY] tests/seo-geo-aeo.test.ts`**
   - Ampliar el test `"External Authority sameAs Links"` para verificar que `sameAs` en `src/app/layout.tsx` incluye también Instagram, TikTok, YouTube y Facebook.

---

## 3. Verificación (Gate 4)

Una vez obtenida la aprobación explícita del usuario (Gate 3) e implementados los cambios, ejecutar y confirmar `0` errores en:
1. `npx tsc --noEmit`
2. `npm run lint`
3. `npm test`
4. `npm run build`
