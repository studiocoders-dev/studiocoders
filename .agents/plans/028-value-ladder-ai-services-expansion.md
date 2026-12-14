# Plan Técnico: Ampliación de Oferta B2B — Escalera de Valor en 3 Niveles

> **Ubicación:** `.agents/plans/028-value-ladder-ai-services-expansion.md`  
> **Spec de Referencia:** [`.agents/specs/028-value-ladder-ai-services-expansion.md`](../specs/028-value-ladder-ai-services-expansion.md)  
> **Estado:** Completado

---

## 1. Resumen de Arquitectura y Decisiones Técnicas

- **Zero Client JS Overhead:** La nueva sección `OfferLadder` (`#modalidades`) será un **Server Component puro** (sin `"use client"`), usando las mismas utilidades GPU-composited (`sc-section-flow`, `sc-card-flow`, `sc-surface-glow`, `--stagger-index`) que `CommercialGuarantees`. Esto garantiza impacto cero en LCP/INP/TBT móvil.
- **Compatibilidad Backend Sin Cambios de Contrato:** `functions/api/contact.ts` ya valida y sanitiza `projectType` (hasta 120 chars) y `budgetRange` (hasta 60 chars) como strings opcionales, por lo que aceptar `"Diagnóstico / Automatización de procesos"` y `"$350 – $1.500 (Diagnóstico / Piloto)"` no requiere cambios destructivos en el endpoint Edge.
- **Invariantes Intactas:** No se toca `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts` ni `src/app/globals.css`.

---

## 2. Mapa de Archivos a Crear / Modificar

### `[NEW]` `src/components/OfferLadder.tsx`
- **Tipo:** Server Component puro (sin `"use client"`).
- **Ancla:** `<section id="modalidades" ...>`.
- **Estructura Visual:**
  - Encabezado editorial (`Modalidades de Entrada` / `Empieza por el paso con mayor retorno para tu empresa.`).
  - Grid responsive `grid-cols-1 lg:grid-cols-3 gap-6` con 3 tarjetas (`sc-card-flow sc-surface-glow` y `--stagger-index`):
    1. **Nivel 01 · Diagnóstico de Procesos e IA** (`1 semana` · `Desde $350 – $500 USD` · Badge: `100% descontable`). Incluye mapa de proceso, 3 mejoras priorizadas por ROI, estimación de horas/ahorro y alcance de primera prueba. CTA: `"Solicitar diagnóstico"` → `#contacto`.
    2. **Nivel 02 · Piloto de Automatización o Agente IA** (`7 a 14 días` · `Desde $900 – $1.500 USD` · Badge: `Retorno rápido`). Incluye 1 flujo crítico en producción (seguimiento de cotizaciones sin duplicados, integraciones o agente conectado a datos reales con aprobación humana), pruebas con casos reales, capacitación y soporte mensual opcional acotado por escrito. CTA: `"Cotizar piloto"` → `#contacto`.
    3. **Nivel 03 · Programa MVP 30 Días** (`30 días` · `Desde $2.500 USD` · Badge: `5% / 45% / 50%` destacado con borde índigo `#6366f1/50`). Incluye núcleo operativo completo, Staging Día 15, repositorio 100% a nombre del cliente y 1 año de garantía técnica. CTA: `"Evaluar MVP 30 días"` → `#diagnostico`.
  - Íconos decorativos de `lucide-react` (`Compass`, `Workflow`, `Rocket`) con `aria-hidden="true"`.

### `[MODIFY]` `src/app/page.tsx`
- Importar `OfferLadder` e insertarlo entre `<ServicesSection />` y `<CommercialGuarantees />`.

### `[MODIFY]` `src/components/MotionController.tsx`
- Agregar `"modalidades"` a `SECTION_IDS` justo después de `"servicios"` para activar la línea superior láser y el seguimiento de viewport.

### `[MODIFY]` `src/components/ServicesSection.tsx`
- Actualizar el encabezado `<h2>` a `"Seis soluciones, descritas por lo que resuelven."`.
- Expandir el arreglo `services` a **6 elementos** preservando las claves de negocio y `sc-row-flow`:
  1. `Diagnóstico de procesos e IA (100% descontable)`
  2. `Automatización de procesos operativos (Piloto 7–14 días)`
  3. `Agentes de IA conectados a tus sistemas internos y WhatsApp`
  4. `Sistemas internos y software a medida`
  5. `Aplicaciones móviles y Web Apps instalables (PWA)` (manteniendo mención explícita a `Fase 2`)
  6. `Sitios web y plataformas que cargan al instante`

### `[MODIFY]` `src/components/Hero.tsx`
- Actualizar únicamente el párrafo de ancla B2B y escasez ética a:
  `"Diagnóstico desde $350 USD (descontable) · Pilotos 7–14 días · Proyectos B2B desde $2.500 USD · Cupo real: 2 proyectos nuevos en paralelo por mes"`
- Preservar intactos `<h1>`, badge de Santiago, subtítulo editorial, botones primario y secundario (`#contacto` y `#diagnostico`) y barra de 4 indicadores.

### `[MODIFY]` `src/lib/scorecard.ts`
- **Tipos:**
  - `ProjectTypeId`: agregar `"process-automation"`.
  - `BudgetRangeId`: agregar `"350-1500"`.
- **Constantes compartidas con `ContactForm.tsx`:**
  - `CONTACT_PROJECT_TYPES`: agregar `"Diagnóstico / Automatización de procesos"` al inicio (o junto a `"Agente IA / Automatización"`).
  - `CONTACT_BUDGET_RANGES`: agregar `"$350 – $1.500 (Diagnóstico / Piloto)"` como primera opción, conservando exactamente `"$2.500 – $5.000"`, `"$5.000 – $12.000"`, `"+$12.000"` y `"Por definir"`.
- **Preguntas (`SCORECARD_QUESTIONS`):**
  - Mantener exactamente **6 preguntas** (`SCORECARD_QUESTIONS.length === 6`).
  - En Pregunta 1 (`projectType`), agregar opción `process-automation` (`"Diagnóstico / Automatización de procesos"`).
  - En Pregunta 6 (`budgetRange`), actualizar `helper` para mencionar la escalera desde `$350 USD` (diagnóstico descontable) hasta `$2.500+ USD` (MVP 30 días), y agregar opción `"350-1500"` (`"$350 – $1.500 (Diagnóstico / Piloto)"`).
- **Lógica `evaluateViability`:**
  - Si `budgetRange === "350-1500"`:
    - Cuando `projectType` es `"process-automation" | "ai-agent" | "integration"` y `criticalFlows === "up-to-4"` y `nativeStores === "web-pwa"` y `currentStage !== "legacy-failing"`, puede clasificar en **Zona Verde** con `modelRecommendation` específico para **Nivel 1 (Diagnóstico 100% descontable) o Nivel 2 (Piloto en 7–14 días)**.
    - En proyectos más amplios (`erp`, `saas`, `5-to-8`, `enterprise-multi`), fuerza **Zona Amarilla** o **Zona Roja** con recomendación honesta de iniciar con el **Diagnóstico de Procesos (`$350 – $500 USD`, descontable)** para acotar el primer piloto medible.

### `[MODIFY]` `src/components/FAQ.tsx`
- Agregar al final del array `faqs` la pregunta:
  `"¿Puedo empezar con un diagnóstico o piloto pequeño antes de invertir en un sistema completo?"`
  explicando el Diagnóstico descontable (`$350 – $500 USD`), el Piloto de 7–14 días (`$900 – $1.500 USD`) y que el soporte mensual opcional se acuerda siempre con horas y tareas delimitadas por escrito.
- Mantener intactas las 8 preguntas previas (en especial Q1 y Q2).

### `[MODIFY]` `public/llms.txt`
- Agregar una viñeta en `## Secciones Principales` siguiendo el formato estricto `- [Título](URL): descripción`:
  `- [Modalidades de Entrada](https://studiocoders.dev/#modalidades): Escalera B2B en 3 niveles: Diagnóstico de procesos e IA (100% descontable), Piloto de automatización en 7–14 días y Programa MVP 30 Días (5% / 45% / 50%).`

### `[MODIFY]` `.agents/rules/business-positioning.md`
- Documentar en la Sección 1 la Escalera de Valor de 3 niveles (Diagnóstico descontable → Piloto 7–14 días con soporte acotado opcional → Programa MVP 30 Días) manteniendo intactas todas las restricciones de marca.

---

## 3. Estrategia de Verificación y Suite de Pruebas (Gate 4)

### `[MODIFY]` `tests/landing.test.tsx`
1. Actualizar el bloque `Services Section` para verificar `"Seis soluciones, descritas por lo que resuelven."` y los 6 títulos (incluyendo Diagnóstico descontable, Automatización operativa y Agentes de IA conectados).
2. Agregar un nuevo bloque `describe("Value Ladder & AI Services Expansion (Spec 028)")` verificando:
   - Existencia de `id="modalidades"`, los 3 niveles (`Nivel 01`, `Nivel 02`, `Nivel 03`), `"100% descontable"`, `"7 a 14 días"`, `"$350 – $500 USD"`, `"$900 – $1.500 USD"`, y soporte mensual acotado por escrito.
   - Registro de `"modalidades"` en `src/components/MotionController.tsx`.
   - `src/components/OfferLadder.tsx` como **Server Component puro** (sin `"use client"`), con `sc-section-flow`, `sc-card-flow`, `--stagger-index` y `aria-hidden="true"`.
   - Nueva opción de presupuesto `"$350 – $1.500 (Diagnóstico / Piloto)"` y tipo `"Diagnóstico / Automatización de procesos"` en `ContactForm`.
   - Nueva pregunta en `FAQ` y ausencia total de palabras prohibidas (`boutique`, `sprint`, `de fantasía`, `bolívar`, `pago móvil`, `cctv`).

### `[MODIFY]` `tests/scorecard.test.ts`
1. Verificar que `SCORECARD_QUESTIONS` sigue teniendo exactamente 6 preguntas.
2. Agregar test de caso **Piloto / Diagnóstico (`350-1500` + `process-automation` + `up-to-4` + `web-pwa`)** → clasifica en `green` recomendando Diagnóstico descontable o Piloto 7–14 días.
3. Agregar test de caso **ERP amplio con presupuesto `350-1500`** → clasifica honestamente en `yellow` recomendando iniciar con Diagnóstico descontable para acotar alcance.

### Comandos de Certificación (Gate 4)
```bash
npx tsc --noEmit
npm run lint
npm test
npm run build
```
Todos deben pasar con **0 errores** antes de marcar el Spec 028 como `Completado`.
