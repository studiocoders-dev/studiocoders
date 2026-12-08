# Plan Técnico: Optimización de Conversión de `studiocoders.dev` bajo las 7 Skills de Marketing

> **Ubicación:** `.agents/plans/027-conversion-optimization-7-marketing-skills.md`  
> **Spec Asociada:** [`.agents/specs/027-conversion-optimization-7-marketing-skills.md`](../specs/027-conversion-optimization-7-marketing-skills.md)  
> **Estado:** Completado  
> **Fecha:** Diciembre 2026

---

## 1. Arquitectura y Estrategia de Implementación

### 1.1 Principio de Mínimo JavaScript y Compatibilidad Static Export (`output: "export"`)
- `src/app/page.tsx` permanece como **Server Component puro** para preservar Core Web Vitals (`LCP <= 2.5s`, `CLS <= 0.1`, `INP <= 200ms`).
- `ImpactMetrics.tsx`, `CommercialGuarantees.tsx`, `QuickStepsCTA.tsx`, `Hero.tsx`, `PortfolioShowcase.tsx` y `AuditGuarantees.tsx` permanecen **Server Components puros** (sin `"use client"`).
- La interactividad del diagnóstico se aísla exclusivamente en `src/components/ViabilityScorecard.tsx` (`"use client"`), respaldado por un módulo de dominio puro y determinista `src/lib/scorecard.ts` (100% testeable en Vitest sin DOM).
- La comunicación entre `ViabilityScorecard` y `ContactForm` (dos islas cliente independientes dentro de `/`) se resuelve sin envolver la página en un `Context` cliente:
  - Evento tipado `window.dispatchEvent(new CustomEvent<ScorecardPrefillDetail>("sc:scorecard-prefill", { detail }))`.
  - Respaldo opcional en `window.sessionStorage` (`sc_scorecard_prefill_v1`) limpiado tras consumirse o enviarse el formulario.
  - Scroll suave hacia `#contacto` y foco accesible en `#email`.
- Cero rutas en `src/app/api/`. La extensión de campos opcionales vive únicamente en la Cloudflare Pages Function `functions/api/contact.ts`.

### 1.2 Modelo de Datos y Matriz de Honestidad (`src/lib/scorecard.ts`)

**Preguntas (6 pasos, selección en 1 clic):**
1. `projectType`: `"erp"` (`Reemplazar Excel / ERP interno`) | `"saas"` (`MVP SaaS`) | `"ai-agent"` (`Agente IA / Automatización`) | `"web-ecommerce"` (`Web / E-Commerce rápido`) | `"integration"` (`Integración de sistemas`)
2. `criticalFlows`: `"up-to-4"` (`Hasta 4 flujos núcleo`) | `"5-to-8"` (`5 a 8 flujos`) | `"enterprise-multi"` (`Plataforma multi-módulo grande`)
3. `nativeStores`: `"web-pwa"` (`No, Web / PWA sirve`) | `"native-day-1"` (`Sí, tiendas nativas desde el día 1`)
4. `currentStage`: `"excel-manual"` (`Operamos en Excel / manual`) | `"spec-ready"` (`Tengo diseño / spec listo`) | `"idea-only"` (`Solo idea inicial`) | `"legacy-failing"` (`Tengo sistema legacy que falla`)
5. `urgency`: `"this-month"` (`Arrancar este mes`) | `"1-to-2-months"` (`En 1 a 2 meses`) | `"exploring"` (`Explorando`)
6. `budgetRange`: `"2500-5000"` (`$2.500 – $5.000`) | `"5000-12000"` (`$5.000 – $12.000`) | `"12000-plus"` (`+$12.000`) | `"undefined"` (`Aún no definido`)

**Evaluación determinista por Tier (`evaluateViability(answers)`):**
- Calcula un score transparente `0..100` con desglose en 3 ejes:
  - `alcanceMvp` (0–40 pts): evalúa `criticalFlows` y `nativeStores`.
  - `preparacion` (0–35 pts): evalúa `currentStage` y `projectType`.
  - `ajusteComercial` (0–25 pts): evalúa `urgency` y `budgetRange`.
- **Reglas explícitas de la Matriz de Honestidad 30 Días:**
  - **`red` — Zona Roja (Arquitectura Enterprise por Hitos):**
    - Si `criticalFlows === "enterprise-multi"`, O si `criticalFlows === "5-to-8"` y `nativeStores === "native-day-1"` y (`currentStage === "legacy-failing"` o `currentStage === "idea-only"`).
    - Mensaje honesto: explica por qué prometer todo en 30 días sería irrealista y propone dividir en hitos cerrados auditables (Fase 1 núcleo + fases posteriores).
  - **`yellow` — Zona Amarilla (Fase 1 en 30 días + Fase 2 Modular):**
    - Si no es `red` y se cumple cualquiera de: `nativeStores === "native-day-1"`, `criticalFlows === "5-to-8"`, `currentStage === "idea-only"`, `currentStage === "legacy-failing"`, o `budgetRange === "undefined"`.
    - Recomendaciones específicas condicionales según respuestas (ej. lanzar Web App instalable PWA en Día 30 y publicar en App Store/Google Play en Fase 2; priorizar 3–4 flujos núcleo para salir facturando rápido; usar la llamada de 20 min para fijar alcance y rango USD).
  - **`green` — Zona Verde (Listo para MVP en 30 días):**
    - Cuando el alcance es acotado (`up-to-4`), formato `web-pwa`, contexto operativo claro (`excel-manual` o `spec-ready`) y rango presupuestario definido.
    - Explica por qué encaja directo en el modelo **5% inicio / 45% Staging Día 15 / 50% Producción Día 30**.
- Funciones auxiliares puras en `src/lib/scorecard.ts`:
  - `formatShareableSummary(answers, result): string` — texto limpio y práctico para copiar y compartir con un socio/equipo.
  - `formatContactPrefill(answers, result): ScorecardPrefillDetail` — mapea `projectTypeLabel`, `budgetLabel`, `diagnosticSummary` y un borrador breve para el textarea `project`.

### 1.3 Contrato Retrocompatible de `POST /api/contact` (`functions/api/contact.ts`)
- Extiende `ContactPayload` con campos opcionales:
  - `projectType?: unknown` (string opcional, truncado/validado `<= 120` chars)
  - `budgetRange?: unknown` (string opcional, truncado/validado `<= 80` chars)
  - `diagnosticSummary?: unknown` (string opcional, truncado/validado `<= 2000` chars)
- Retrocompatibilidad estricta:
  - Si no vienen campos opcionales (ej. `{ email, project }`), el cuerpo del correo y la respuesta `200 { ok: true }` se mantienen exactamente compatibles con `tests/contact-api.test.ts`.
  - Si vienen informados, se agregan secciones limpias al cuerpo `text` del correo en Resend (`Tipo de proyecto:`, `Rango de inversión USD:`, `Diagnóstico 30 Días (Scorecard):`).

---

## 2. Mapa de Archivos a Crear / Modificar

### Archivos Nuevos (`[NEW]`)
1. **`[NEW] src/lib/scorecard.ts`**
   - Tipos, catálogo de las 6 preguntas y opciones, función pura `evaluateViability`, formateadores `formatShareableSummary` y `formatContactPrefill`, y constantes del evento `SCORECARD_PREFILL_EVENT` y opciones ANUM compartidas con `ContactForm`.
2. **`[NEW] src/components/ViabilityScorecard.tsx`**
   - Componente cliente (`"use client"`) con `section id="diagnostico"`, clases `sc-section-flow`, `sc-card-flow`, `sc-surface-glow`, estética editorial dark (`#14161c`, `#1c1f28`, `#2e3340`, `#4f46e5`, `#818cf8`), barra de progreso `Pregunta X de 6`, selección en 1 clic, vista de resultado por Tier (Verde/Amarilla/Roja) con desglose y recomendaciones condicionales, botón **"Copiar resumen para compartir con mi socio"** (con estado visual y fallback) y botón **"Pre-llenar mi diagnóstico y solicitar llamada (20 min)"**.
3. **`[NEW] tests/scorecard.test.ts`**
   - Suite unitaria de Vitest cubriendo:
     - Clasificación exacta en Zona Verde, Zona Amarilla (incluyendo regla PWA vs App Store/Google Play y acote de flujos) y Zona Roja (honestidad radical para plataforma multi-módulo grande).
     - Influencia real de las respuestas en el puntaje y recomendaciones.
     - Formato de resumen compartible (`formatShareableSummary`) y payload de pre-llenado (`formatContactPrefill`).
     - Ausencia de palabras prohibidas en todos los textos generados.

### Archivos Modificados (`[MODIFY]`)
4. **`[MODIFY] src/components/Hero.tsx`**
   - Cambiar CTA secundario a `<a href="#diagnostico">¿Cabe en 30 días? Haz el test (2 min)</a>`.
   - Agregar línea discreta de ancla B2B y escasez ética real debajo de los CTAs: `"Proyectos B2B desde $2.500 USD · Presupuesto cerrado · Cupo real: 2 proyectos nuevos en paralelo por mes"`.
   - Mantener intactos `<h1>`, badge de Santiago de Chile, subtítulo editorial, CTA primario `"Cotizar proyecto en 20 minutos"` y los 4 Trust Highlights.
5. **`[MODIFY] src/components/CommercialGuarantees.tsx`** *(Server Component puro)*
   - Reforzar tarjeta `02. Arrancas con solo el 5%` añadiendo la garantía explícita de riesgo invertido al Día 15: `"Si al Día 15 en Staging no ves tus flujos núcleo operando con datos reales, no liberas el 45% hasta aprobarlo."`
   - En el encabezado (debajo del párrafo actual sin alterar texto verificado), añadir bloque de **Value Stack incluido** + ancla `"Proyectos B2B desde $2.500 USD"` + `"Máximo 2 proyectos en paralelo por mes"`.
   - Preservar `sc-section-flow`, `sc-card-flow`, `--stagger-index`, `aria-hidden="true"` en íconos y CERO `"use client"`.
6. **`[MODIFY] src/components/PortfolioShowcase.tsx`**
   - Reescribir `description` visible dentro de `<summary>` para que cada uno de los 5 proyectos abra con el resultado operativo/de negocio en lenguaje claro para un CEO (qué problema resuelve y qué opera hoy), manteniendo todas las especificaciones técnicas (`BullMQ + Redis`, `WebSockets`, `Motor Cloud Asíncrono · WhatsApp`, `33,000+ Líneas de Código`, `Astro Headless SSG/SSR`, `Supabase Realtime Cloud`, `NEXT.JS + WHATSAPP AI`) intactas en `extendedDetails`, `category`, `badge` y `specs`.
7. **`[MODIFY] src/components/AuditGuarantees.tsx`**
   - Añadir frase concreta de impacto de negocio en el ítem `Core Web Vitals en verde, medido en móvil`: *"...para que tus anuncios y clientes en celular no abandonen antes de cargar."*
8. **`[MODIFY] src/components/ContactForm.tsx`**
   - Corregir `"en menos de 24 horas"` → `"en 48 horas hábiles"` (unificación total con `ProcessTimeline`, `QuickStepsCTA` y reglas comerciales).
   - Suscribirse al evento `sc:scorecard-prefill` (y fallback `sessionStorage`) para precargar tipo de proyecto, rango USD, resumen de diagnóstico (mostrando badge removible) y borrador editable en el campo proyecto.
   - Agregar dos selectores opcionales de 1 clic (`aria-pressed`): **Tipo de proyecto** y **Rango de inversión USD** (`$2.500 – $5.000`, `$5.000 – $12.000`, `+$12.000`, `Por definir`).
   - En estado `submitted === true`, mostrar timeline breve de próximos pasos en **24–48 horas hábiles** y botón condicional de agenda directa si `process.env.NEXT_PUBLIC_BOOKING_URL` inicia con `https://`.
9. **`[MODIFY] functions/api/contact.ts`**
   - Aceptar y sanitizar opcionalmente `projectType`, `budgetRange` y `diagnosticSummary` de manera 100% retrocompatible e incluirlos en el texto enviado a Resend cuando vengan informados.
10. **`[MODIFY] src/app/page.tsx`**
    - Importar y renderizar `<ViabilityScorecard />` entre `<ProcessTimeline />` y `<PortfolioShowcase />`.
11. **`[MODIFY] src/components/MotionController.tsx`**
    - Registrar `"diagnostico"` en `SECTION_IDS` entre `"metodo"` y `"proyectos"`.
12. **`[MODIFY] src/components/Navbar.tsx`**
    - Añadir enlace `<a href="#diagnostico" className="sc-nav-link hidden lg:inline-block whitespace-nowrap transition-colors hover:text-[#edeff4]">Test 30 Días</a>` entre `Método 30 Días` y `Proyectos Reales` (oculto en `md` para no saturar anchos intermedios, visible en `lg+` con Scroll-Spy).
13. **`[MODIFY] public/llms.txt`**
    - Corregir línea 14 (`"en menos de 24 horas"` → `"en 48 horas hábiles"`) y añadir entrada de `#diagnostico` respetando el formato estricto `llmstxt.org`.
14. **`[MODIFY] tests/landing.test.tsx`**
    - Mantener todas las aserciones vigentes intactas y agregar pruebas para:
      - Unificación de `"48 horas hábiles"` y ausencia de `"menos de 24 horas"` en el HTML renderizado.
      - CTA transicional `"¿Cabe en 30 días? Haz el test (2 min)"`, ancla `$2.500 USD` y cupo `2 proyectos nuevos en paralelo por mes` en `Hero`.
      - Presencia de `id="diagnostico"` en HTML y registro `"diagnostico"` en `MotionController.tsx`.
      - Garantía de riesgo invertido al Día 15 en `CommercialGuarantees`.
      - Frase de impacto móvil en `AuditGuarantees`.
      - Selectores ANUM opcionales en `ContactForm`.
15. **`[MODIFY] tests/contact-api.test.ts`**
    - Mantener todos los tests existentes pasando sin cambios de comportamiento base y añadir tests para:
      - Envío con campos ANUM opcionales (`projectType`, `budgetRange`, `diagnosticSummary`) verificando su inclusión en el payload a Resend.
      - Sanitización/recorte seguro cuando algún campo opcional excede límites o llega con tipo no-string.

---

## 3. Verificación de Impacto en Tests Existentes

- **`tests/seo-geo-aeo.test.ts`:** `src/app/layout.tsx` y `src/app/sitemap.ts` NO se modifican → conteos exactos `105` y `103` palabras, `sameAs` y sitemap de 1 URL permanecen 100% intactos. `public/llms.txt` mantiene `# H1`, un único `> blockquote` y bullets `- [Nombre](https://...): descripción` sin palabras prohibidas.
- **`tests/landing.test.tsx`:** Ninguna aserción existente se rompe; `ImpactMetrics`, `CommercialGuarantees` y `QuickStepsCTA` siguen siendo Server Components puros; `globals.css` no requiere cambios (cero `filter: blur`, cero `box-shadow` animado).

---

## 4. Plan de Verificación (Gate 4 — Tras Aprobación Gate 3 e Implementación)

Ejecutar y confirmar `0` errores antes de cerrar el Spec `027`:
1. `npx tsc --noEmit`
2. `npm run lint`
3. `npm test` (incluyendo `tests/scorecard.test.ts`, `tests/contact-api.test.ts`, `tests/landing.test.tsx`, `tests/seo-geo-aeo.test.ts`)
4. `npm run build` (verificación de exportación estática en `out/`)
