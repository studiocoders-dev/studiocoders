# Feature Spec: Iconos y Enlaces de Redes Sociales en Footer + Sincronización SEO/GEO/AEO

> **Ubicación:** `.agents/specs/025-footer-social-links-seo.md`  
> **Estado:** Completado  
> **Fecha:** Diciembre 2026  
> **Referencia Plan Técnico:** [`.agents/plans/025-footer-social-links-seo.md`](../plans/025-footer-social-links-seo.md)

---

## 1. Contexto y Objetivos

Actualmente, el pie de página (`src/components/Footer.tsx`) solo enlaza a `GitHub` (`https://github.com/studiocoders-dev`) y al correo `contacto@studiocoders.dev`. Sin embargo, **Studio Coders** ya cuenta con perfiles oficiales activos en **Instagram**, **TikTok**, **YouTube**, **Facebook** y **LinkedIn**, los cuales aún no son visibles ni navegables desde el sitio web principal ni están completamente sincronizados en el grafo de entidad `sameAs` de Schema.org (`src/app/layout.tsx`).

### Corrección de URL Canónica de LinkedIn
El enlace compartido `https://www.linkedin.com/company/studiocoders-dev/posts/?viewAsMember=true` corresponde a la vista de administrador/miembro en la pestaña de publicaciones. Para usuarios externos, buscadores y motores de IA, la URL canónica pública correcta es:
- `https://www.linkedin.com/company/studiocoders-dev`

### Redes Sociales Oficiales a Integrar
1. **GitHub:** `https://github.com/studiocoders-dev`
2. **LinkedIn:** `https://www.linkedin.com/company/studiocoders-dev`
3. **Instagram:** `https://www.instagram.com/studiocodersdev`
4. **TikTok:** `https://www.tiktok.com/@studio.coders.dev`
5. **YouTube:** `https://www.youtube.com/@studiocoders_dev`
6. **Facebook:** `https://www.facebook.com/profile.php?id=61596931944110`

**Objetivo:**
Incorporar todos los enlaces oficiales de redes sociales en el `Footer` mediante iconos SVG minimalistas de alto contraste acordes al sistema de diseño dark mode (Brotherhood.dev / Vercel), cumpliendo estrictamente con accesibilidad **WCAG 2.1 AA**, rendimiento **Core Web Vitals** (`CLS = 0`, cero scripts externos) y resolución bidireccional de entidad (**SEO / GEO / AEO**) mediante la actualización de `sameAs` en Schema.org JSON-LD.

---

## 2. Requisitos EARS

- **WHEN** un visitante visualice el pie de página (`Footer`), **THE SYSTEM SHALL** mostrar una barra de navegación semántica (`<nav aria-label="Redes sociales de Studio Coders">`) con iconos vectoriales limpios para GitHub, LinkedIn, Instagram, TikTok, YouTube y Facebook, junto al enlace de correo `contacto@studiocoders.dev`.
- **WHEN** un usuario o lector de pantalla interactúe con cualquiera de los iconos sociales, **THE SYSTEM SHALL** proveer un `aria-label` descriptivo (p. ej. `"LinkedIn de Studio Coders"`), contraste visual $\ge 4.5:1$ (`#9ea5b8` sobre `#14161c`/`#1c1f28`, hover `#edeff4`), foco visible (`focus-visible:ring-2`), área táctil cómoda en móvil (`>= 36x36px`) y atributos `target="_blank"` y `rel="noopener noreferrer"`.
- **WHEN** se renderice el enlace de LinkedIn en el `Footer` o en Schema.org, **THE SYSTEM SHALL** utilizar la URL pública canónica `https://www.linkedin.com/company/studiocoders-dev` sin parámetros internos de vista (`/posts/?viewAsMember=true`).
- **WHEN** un motor de búsqueda (Google, Bing) o motor de respuesta IA (ChatGPT Search, Perplexity, Gemini) procese el JSON-LD `@graph` en `src/app/layout.tsx`, **THE SYSTEM SHALL** incluir en el arreglo `sameAs` del nodo `ProfessionalService` (`#organization`) todas las URLs canónicas verificadas (GitHub, LinkedIn, Instagram, TikTok, YouTube, Facebook, Crunchbase y npm) para garantizar la consistencia entre el DOM visible y los datos estructurados.
- **WHEN** se ejecuten las pruebas automatizadas (`npm test`), **THE SYSTEM SHALL** verificar que el `Footer` renderiza las 6 URLs sociales esperadas con sus `aria-label` accesibles y que `sameAs` en `src/app/layout.tsx` contiene todos los perfiles oficiales.

---

## 3. Definition of Done (DoD) Checklist

- [x] `src/components/Footer.tsx` actualizado con los 6 enlaces sociales (GitHub, LinkedIn canónico, Instagram, TikTok, YouTube, Facebook) mediante iconos SVG inline optimizados, navegación semántica accesible (`<nav>`) y diseño responsive dark mode.
- [x] `src/app/layout.tsx` actualizado para incluir Instagram, TikTok, YouTube y Facebook dentro de `sameAs` en `#organization` junto a GitHub, LinkedIn, Crunchbase y npm.
- [x] `tests/landing.test.tsx` actualizado con aserciones que validen las URLs sociales y `aria-label` en el `Footer` (y ausencia de `?viewAsMember=true`).
- [x] `tests/seo-geo-aeo.test.ts` actualizado para validar las nuevas URLs dentro de `sameAs` en `src/app/layout.tsx`.
- [x] Gate 4 en verde: `npx tsc --noEmit`, `npm run lint`, `npm test` y `npm run build` con `0` errores.
