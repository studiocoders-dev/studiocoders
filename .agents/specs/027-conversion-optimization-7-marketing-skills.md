# Feature Spec: Optimización de Conversión de `studiocoders.dev` bajo las 7 Skills de Marketing

> **Ubicación:** `.agents/specs/027-conversion-optimization-7-marketing-skills.md`  
> **Estado:** Completado  
> **Fecha:** Diciembre 2026  
> **Referencia Plan Técnico:** [`.agents/plans/027-conversion-optimization-7-marketing-skills.md`](../plans/027-conversion-optimization-7-marketing-skills.md)

---

## 1. Contexto y Problema de Negocio / UX

La landing actual de `studiocoders.dev` cuenta con bases técnicas y AEO sólidas (`100/100` en accesibilidad y rendimiento móvil, arquitectura estática sobre Cloudflare Pages y prueba de trabajo verificable), pero al auditarla con los 7 frameworks de marketing instalados en `.agents/skills/` (`obviously-awesome`, `hundred-million-offers`, `storybrand-messaging`, `made-to-stick`, `scorecard-marketing`, `contagious`, `predictable-revenue`) se detectan 6 brechas concretas de conversión y consistencia:

1. **Contradicción de tiempos de respuesta (`StoryBrand` + Credibilidad):** `ProcessTimeline` y `QuickStepsCTA` prometen presupuesto cerrado en **48 horas (Día 2)**, pero `ContactForm` y `public/llms.txt` dicen **"en menos de 24 horas"**. Esta inconsistencia erosiona credibilidad antes de la llamada de alcance.
2. **Falta de CTA transicional y ancla comercial en el Hero (`StoryBrand` + `$100M Offers`):** El CTA secundario actual (`Conoce nuestra arquitectura` → `#metodo`) es pasivo y no captura a compradores que aún dudan si su proyecto cabe en 30 días. Además, faltan el ancla de inversión B2B (`desde $2.500 USD`) y la escasez ética real (`2 proyectos nuevos en paralelo por mes`).
3. **Ausencia de herramienta de autodiagnóstico calificadora (`Scorecard Marketing` + `Contagious`):** Los visitantes no pueden validar en 2 minutos si su proyecto califica al modelo de 30 días, ni llevarse un resumen práctico para compartir con su socio o precargar la solicitud de contacto.
4. **Garantía de riesgo invertido implícita y Value Stack difuso (`$100M Offers` + `Obviously Awesome`):** El esquema `5% / 45% / 50%` está mencionado, pero no explicita la inversión de riesgo al Día 15 ni empaqueta visualmente el Value Stack, el ancla desde `$2.500 USD` y el cupo mensual real.
5. **Maldición del Conocimiento en pruebas de portafolio y auditoría (`Made to Stick`):** En `PortfolioShowcase`, las descripciones visibles dentro de `<summary>` arrancan con jerga de infraestructura (`WebSockets`, `BullMQ`, `SSG/SSR`) antes de expresar el resultado operativo para un CEO. En `AuditGuarantees`, `Core Web Vitals` carece de una frase directa sobre su impacto comercial móvil.
6. **Formulario sin calificación ANUM ligera ni confirmación guiada (`Predictable Revenue`):** `ContactForm` solo captura correo y texto libre, perdiendo señales opcionales de necesidad y presupuesto (`ANUM`) y omitiendo los pasos claros de las siguientes 24–48 horas hábiles o un enlace opcional de agenda directa.

**Objetivo:**  
Implementar estas 6 mejoras priorizadas preservando intacta la estética editorial dark (`#14161c`, Archivo + Newsreader + IBM Plex Mono), Core Web Vitals `100/100` en móvil, WCAG 2.1 AA, exportación estática (`output: "export"`) + Cloudflare Pages Functions, y el 100% de las invariantes de marca, SEO/AEO y tests vigentes.

---

## 2. Alcance Funcional y Requisitos EARS

### 2.1 Unificación de SLA de Cotización a 48 Horas Hábiles (`StoryBrand` + Credibilidad)
- **WHEN** un visitante lea la promesa de tiempo de entrega de presupuesto en `ContactForm` o un motor IA lea `public/llms.txt`, **THE SYSTEM SHALL** indicar consistentemente **48 horas hábiles**, en total alineación con `ProcessTimeline` (Día 2), `QuickStepsCTA` y `.agents/rules/business-positioning.md`, eliminando cualquier referencia a `"en menos de 24 horas"`.

### 2.2 Hero con CTA Transicional + Escasez Ética Real (`StoryBrand` + `$100M Offers`)
- **WHEN** un visitante cargue la sección `Hero`, **THE SYSTEM SHALL** mostrar como CTA secundario un CTA transicional de bajo compromiso con el texto exacto `"¿Cabe en 30 días? Haz el test (2 min)"` apuntando a `#diagnostico`.
- **WHEN** un visitante visualice el bloque de acciones del `Hero`, **THE SYSTEM SHALL** mostrar una línea discreta con contraste WCAG AA (`>= 4.5:1`) comunicando el ancla B2B y la escasez ética real: `"Proyectos B2B desde $2.500 USD · Presupuesto cerrado · Cupo real: 2 proyectos nuevos en paralelo por mes"`.
- **WHILE** se actualice `Hero`, **THE SYSTEM SHALL** mantener intactos el `<h1>`, el badge geográfico de Santiago de Chile, el subtítulo editorial, el CTA primario `"Cotizar proyecto en 20 minutos"` y la barra de 4 indicadores de confianza (sin romper ninguna aserción existente de `tests/landing.test.tsx`).

### 2.3 Scorecard Interactivo de Viabilidad MVP 30 Días (`Scorecard Marketing` + `Contagious`)
- **WHEN** un usuario navegue a `#diagnostico` (ubicado en `/` entre `ProcessTimeline` y `PortfolioShowcase`, accesible desde el CTA transicional del Hero y desde `Navbar` en pantallas `lg+` sin saturar `md`), **THE SYSTEM SHALL** renderizar un diagnóstico interactivo 100% client-side (compatible con `output: "export"`) con 6 preguntas de selección rápida en 1 clic (sin requerir teclado hasta el formulario final):
  1. ¿Qué necesitas construir? (`Reemplazar Excel / ERP interno` · `MVP SaaS` · `Agente IA / Automatización` · `Web / E-Commerce rápido` · `Integración de sistemas`)
  2. ¿Cuántos flujos críticos tiene tu Fase 1? (`Hasta 4 flujos núcleo` · `5 a 8 flujos` · `Plataforma multi-módulo grande`)
  3. ¿Requiere publicación nativa en App Store / Google Play en el Día 30? (`No, Web / PWA sirve` · `Sí, tiendas nativas desde el día 1`)
  4. ¿Cuál es tu situación actual? (`Operamos en Excel / manual` · `Tengo diseño / spec listo` · `Solo idea inicial` · `Tengo sistema legacy que falla`)
  5. ¿Qué urgencia tienes? (`Arrancar este mes` · `En 1 a 2 meses` · `Explorando`)
  6. Rango de inversión B2B estimado en USD (`$2.500 – $5.000` · `$5.000 – $12.000` · `+$12.000` · `Aún no definido`)
- **WHEN** el usuario responda las 6 preguntas, **THE SYSTEM SHALL** calcular de forma determinista y honesta (sin manipular resultados) su puntaje (0–100), un desglose por categorías y su clasificación en la **Matriz de Honestidad 30 Días**:
  - **Zona Verde (Listo para MVP en 30 días):** Explica por qué califica directamente al esquema **5% inicio / 45% Staging Día 15 / 50% Producción Día 30**.
  - **Zona Amarilla (Fase 1 en 30 días + Fase 2 Modular):** Recomienda de forma concreta qué acotar en los primeros 30 días (por ejemplo, Web App instalable PWA en Día 30 y tiendas nativas en Fase 2, o priorizar hasta 4 flujos núcleo) para salir operando rápido.
  - **Zona Roja (Arquitectura Enterprise por Hitos):** Aplica honestidad radical explicando por qué prometer 30 días completos sería irrealista y propone una arquitectura modular por fases cerradas.
- **WHEN** se muestre el resultado del Scorecard, **THE SYSTEM SHALL** ofrecer dos acciones prácticas inmediatas:
  1. `"Copiar resumen para compartir con mi socio"`: copia un resumen claro y estructurado al portapapeles con confirmación visual accesible.
  2. `"Pre-llenar mi diagnóstico y solicitar llamada (20 min)"`: transfiere tipo de proyecto, rango de inversión y resumen del diagnóstico a `ContactForm`, hace scroll suave hacia `#contacto` y enfoca el campo de correo.
- **WHILE** el usuario interactúe con el Scorecard, **THE SYSTEM SHALL** permitir retroceder de pregunta, reiniciar el test y navegar por teclado con estados de foco visibles y anuncios `aria-live="polite"`.

### 2.4 Garantía de Riesgo Invertido + Value Stack e ICP (`$100M Offers` + `Obviously Awesome`)
- **WHEN** un visitante lea la tarjeta `02. Arrancas con solo el 5%` en `CommercialGuarantees`, **THE SYSTEM SHALL** explicitar la inversión de riesgo del hito intermedio: `"Si al Día 15 en Staging no ves tus flujos núcleo operando con datos reales, no liberas el 45% hasta aprobarlo."`, preservando intactas las menciones a `"45% al aprobar Staging"` y `"50% al pasar a Producción"`.
- **WHEN** un visitante lea el encabezado de `CommercialGuarantees`, **THE SYSTEM SHALL** presentar de forma clara el Value Stack incluido y el ancla comercial con cupo real (`Proyectos B2B desde $2.500 USD`, `Máximo 2 proyectos en paralelo por mes`), preservando intactos el título `<h2>`, el párrafo de industrias y la condición de **Server Component puro** (sin `"use client"`).

### 2.5 Reducción de Maldición del Conocimiento (`Made to Stick`)
- **WHEN** un perfil ejecutivo (CEO/director) escanee las tarjetas colapsadas de `PortfolioShowcase`, **THE SYSTEM SHALL** abrir el `<summary>` de cada proyecto con el resultado operativo y de negocio en lenguaje claro, manteniendo intactos los detalles técnicos y especificaciones (`BullMQ + Redis`, `WebSockets`, `Motor Cloud Asíncrono · WhatsApp`, `33,000+ Líneas de Código`, `Astro Headless SSG/SSR`, `Supabase Realtime Cloud`, `NEXT.JS + WHATSAPP AI`) dentro de cada tarjeta para perfiles CTO y tests de regresión.
- **WHEN** un visitante lea el compromiso `Core Web Vitals en verde, medido en móvil` en `AuditGuarantees`, **THE SYSTEM SHALL** incluir explícitamente su impacto de negocio: evitar que los clics de anuncios y clientes en celular abandonen antes de que la página cargue.

### 2.6 Calificación ANUM Ligera y Confirmación Guiada (`Predictable Revenue`)
- **WHEN** un visitante interactúe con `ContactForm`, **THE SYSTEM SHALL** ofrecer dos selectores opcionales de 1 clic (tipo pills/botones con `aria-pressed`, sin obligatoriedad ni fricción adicional): **Tipo de proyecto** y **Rango de inversión USD** (`$2.500 – $5.000`, `$5.000 – $12.000`, `+$12.000`, `Por definir`), además de mostrar y enviar opcionalmente el `diagnosticSummary` cuando el lead provenga del Scorecard (con opción para quitarlo si lo desea).
- **WHEN** `POST /api/contact` (`functions/api/contact.ts`) reciba una solicitud, **THE SYSTEM SHALL** aceptar de forma opcional y retrocompatible `projectType`, `budgetRange` y `diagnosticSummary` (sanitizados y acotados en longitud), incluyéndolos en el correo enviado vía Resend solo cuando existan, y manteniendo el comportamiento exacto cuando únicamente se envíen `{ email, project }`.
- **WHEN** el formulario se envíe con éxito (`submitted === true`), **THE SYSTEM SHALL** mostrar un resumen claro de qué ocurrirá en las próximas **24 a 48 horas hábiles** y, **IF** la variable pública `NEXT_PUBLIC_BOOKING_URL` está definida con una URL `https://` válida, mostrar un botón opcional de agenda directa.

---

## 3. Restricciones y Guardrails Innegociables

1. **Static Export (`output: "export"`):** PROHIBIDO crear rutas en `src/app/api/`. Toda lógica backend permanece exclusivamente en `functions/api/contact.ts`.
2. **Invariantes SEO/GEO/AEO (`tests/seo-geo-aeo.test.ts`):**
   - NO modificar `src/app/layout.tsx` (conteo exacto de FAQ Q1 = `105` palabras, Q2 = `103` palabras y `sameAs` intactos).
   - NO modificar `src/app/sitemap.ts` (1 sola URL raíz).
   - Mantener formato estricto `llmstxt.org` en `public/llms.txt`.
3. **Invariantes de Arquitectura y Animación (`tests/landing.test.tsx`):**
   - `ImpactMetrics.tsx`, `CommercialGuarantees.tsx` y `QuickStepsCTA.tsx` DEBEN seguir siendo **Server Components puros** con `sc-section-flow`, `sc-card-flow`, `--stagger-index` y `aria-hidden="true"` en íconos decorativos.
   - Registrar `"diagnostico"` en `SECTION_IDS` de `src/components/MotionController.tsx`.
   - CERO `filter: blur` en elementos animados por scroll y CERO `box-shadow` animado en `globals.css`.
4. **Invariantes de Marca y Contenido:**
   - CERO ocurrencias de `"boutique"`, `"sprint"`, `"de fantasía"`, `"+100"`, `"más de una década"`, referencias a bolívares/Pago Móvil/BCV o reparación de hardware/PC/CCTV en toda la web y `public/llms.txt`.

---

## 4. Definition of Done (DoD) Checklist

- [x] Contradicción `"24 horas"` eliminada y unificada a **48 horas hábiles** en `ContactForm.tsx` y `public/llms.txt`.
- [x] `Hero.tsx` actualizado con CTA transicional (`#diagnostico`) y línea de ancla B2B + escasez ética real (`$2.500 USD`, `2 proyectos nuevos en paralelo por mes`), preservando intactas las aserciones vigentes.
- [x] Motor de evaluación `src/lib/scorecard.ts` y componente cliente `src/components/ViabilityScorecard.tsx` (`id="diagnostico"`) implementados, incrustados en `src/app/page.tsx`, registrados en `MotionController.tsx` y accesibles desde `Navbar.tsx`.
- [x] Scorecard con 6 preguntas en 1 clic, 3 Tiers honestos (Verde, Amarilla, Roja), copia de resumen al portapapeles y pre-llenado directo hacia `ContactForm`.
- [x] `CommercialGuarantees.tsx` actualizado (como Server Component puro) con riesgo invertido explícito al Día 15 en tarjeta `02`, Value Stack y ancla/cupo mensual en el encabezado.
- [x] `PortfolioShowcase.tsx` actualizado con resúmenes orientados a negocio para CEOs conservando todas las specs técnicas; `AuditGuarantees.tsx` enriquecido con frase de impacto comercial móvil en `Core Web Vitals`.
- [x] `ContactForm.tsx` y `functions/api/contact.ts` actualizados con calificación ANUM ligera opcional (`projectType`, `budgetRange`, `diagnosticSummary`), confirmación guiada 24–48h hábiles y slot opcional `NEXT_PUBLIC_BOOKING_URL`.
- [x] Cobertura de pruebas ampliada en `tests/scorecard.test.ts`, `tests/contact-api.test.ts` y `tests/landing.test.tsx`.
- [x] Gate 4 en verde: `npx tsc --noEmit`, `npm run lint`, `npm test` y `npm run build` con `0` errores.
