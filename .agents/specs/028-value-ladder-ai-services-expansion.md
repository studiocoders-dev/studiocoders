# Feature Spec: Ampliación de Oferta B2B — Escalera de Valor en 3 Niveles (Diagnóstico → Piloto IA → MVP 30 Días)

> **Ubicación:** `.agents/specs/028-value-ladder-ai-services-expansion.md`  
> **Estado:** Completado  
> **Fecha:** Diciembre 2026  
> **Referencia Plan Técnico:** [`.agents/plans/028-value-ladder-ai-services-expansion.md`](../plans/028-value-ladder-ai-services-expansion.md)

---

## 1. Contexto y Problema de Negocio / UX

Actualmente, `studiocoders.dev` cuenta con una oferta sólida para software llave en mano (`Programa MVP 30 Días` desde `$2.500 USD` con esquema `5% / 45% / 50%`), pero presenta **una sola puerta de entrada comercial de ticket alto**. Esto genera dos fricciones medibles en pymes y empresas que llegan desde tráfico frío o prospección directa:

1. **Barrera de entrada demasiado alta para compradores sin alcance claro:** Dueños de negocio que saben que pierden ventas u horas (ej. cotizaciones sin seguimiento, planillas manuales, atención saturada en WhatsApp) no se sienten listos para comprometer `$2.500+ USD` sin antes validar dónde está el retorno real.
2. **Servicios de IA y automatización sub-especificados:** En `ServicesSection` actualmente solo aparece una fila genérica (*"Inteligencia Artificial aplicada a un proceso concreto"*), sin distinguir entre **Consultoría/Diagnóstico de procesos (descontable)**, **Pilotos de automatización operativa (7–14 días)** y **Agentes de IA conectados a sistemas internos** (inventario, CRM, historial de pedidos, WhatsApp con derivación humana).
3. **Filtro de presupuesto excluyente en Scorecard y Formulario:** Tanto `ViabilityScorecard` como `ContactForm` inician sus rangos en `$2.500 – $5.000 USD`, dejando sin opción explícita a clientes solventes que desean comenzar con un **Diagnóstico (`$350 – $500 USD`)** o un **Piloto acotado (`$900 – $1.500 USD`)** antes de escalar a un MVP de 30 días.

**Objetivo:**  
Ampliar la oferta pública de `studiocoders.dev` incorporando una **Escalera de Valor en 3 Niveles** (*Diagnóstico de Procesos e IA 100% descontable* → *Piloto de Automatización / Agente IA en 7–14 días* → *Programa MVP 30 Días desde `$2.500 USD`*), manteniendo intacto el posicionamiento B2B senior (sin competir por webs baratas ni plantillas), preservando `100/100` en Core Web Vitals móvil, WCAG 2.1 AA, exportación estática (`output: "export"`) y todas las invariantes de marca, SEO/AEO y pruebas automatizadas.

---

## 2. Alcance Funcional y Requisitos EARS

### 2.1 Nueva Sección de Escalera de Valor (`OfferLadder`, `#modalidades`)
- **WHEN** un visitante recorra la landing entre `ServicesSection` (`#servicios`) y `CommercialGuarantees` (`#respaldo`), **THE SYSTEM SHALL** renderizar un **Server Component puro** (`OfferLadder`, `id="modalidades"`, registrado en `MotionController.tsx`) que presente los 3 niveles de entrada B2B con alcance, plazo, rango en USD y acción clara:
  1. **Nivel 01 · Diagnóstico de Procesos e IA (`1 semana` · `Desde $350 – $500 USD`):** Revisión de un proceso completo de punta a punta, mapa operativo, 3 mejoras ordenadas por impacto y esfuerzo, y estimación de retorno. **100% descontable** si el cliente contrata la implementación. El entregable es utilizable incluso si decide implementar por su cuenta.
  2. **Nivel 02 · Piloto de Automatización o Agente IA (`7 a 14 días` · `Desde $900 – $1.500 USD`):** Implementación de un flujo operativo de retorno inmediato (ej. seguimiento automático de cotizaciones abiertas sin duplicados, sincronización entre planillas/CRM/correo, o asistente de WhatsApp/interno conectado a datos reales con aprobación humana). Incluye pruebas con casos reales, capacitación al equipo y soporte mensual opcional con **horas y alcance acotados por escrito** (nunca soporte ilimitado).
  3. **Nivel 03 · Programa MVP 30 Días (`30 días` · `Desde $2.500 USD`):** Plataforma llave en mano en producción (software interno, ERP, SaaS, PWA o E-Commerce sub-segundo) bajo esquema `5% inicio · 45% Staging Día 15 · 50% Producción Día 30`, repositorio 100% a nombre del cliente y 1 año de garantía técnica incluido.
- **WHEN** el usuario haga clic en el enlace de acción de cualquiera de las 3 tarjetas, **THE SYSTEM SHALL** dirigirlo al ancla `#contacto` (o `#diagnostico` para evaluar viabilidad) sin añadir JavaScript cliente adicional.

### 2.2 Ampliación de `ServicesSection` (`#servicios` — de 5 a 6 soluciones)
- **WHEN** un visitante lea la sección `#servicios`, **THE SYSTEM SHALL** mostrar **6 soluciones** descritas por el problema operativo que resuelven, conservando la estética editorial y clases `sc-row-flow`:
  1. **Diagnóstico de procesos e IA (100% descontable):** Mapeo de un flujo real desde el primer contacto hasta el cobro para priorizar qué automatizar y qué no requiere IA.
  2. **Automatización de procesos operativos (Piloto 7–14 días):** Seguimiento de cotizaciones abiertas sin duplicados, recordatorios, validaciones y conexión entre herramientas que ya usas sin doble digitación.
  3. **Agentes de IA conectados a tus sistemas internos y WhatsApp:** Asistentes que consultan inventario, historial de pedidos o CRM, preparan borradores y derivan a tu equipo las decisiones críticas.
  4. **Sistemas internos y software a medida (MVP 30 días):** Paneles operativos, reportería y facturación para reemplazar esa planilla crítica que entiende una sola persona.
  5. **Aplicaciones móviles y Web Apps instalables (PWA):** Operación real en teléfonos al Día 30 vía PWA y publicación nativa en App Store / Google Play planificada en Fase 2.
  6. **Sitios web y plataformas que cargan al instante:** Velocidad móvil auditable (`< 0.8s`), arquitectura cloud y conversión sin pérdidas por carga lenta.

### 2.3 Actualización Discreta del Ancla en `Hero`
- **WHEN** un visitante visualice la línea de ancla B2B y escasez ética debajo de los botones del `Hero`, **THE SYSTEM SHALL** comunicar la entrada progresiva preservando todas las frases verificadas por tests existentes: `"Diagnóstico desde $350 USD (descontable) · Pilotos 7–14 días · Proyectos B2B desde $2.500 USD · Cupo real: 2 proyectos nuevos en paralelo por mes"`.

### 2.4 Calificación de Entrada en `ViabilityScorecard` y `ContactForm`
- **WHEN** un usuario responda el Scorecard (`src/lib/scorecard.ts` / `ViabilityScorecard.tsx`) o use los selectores opcionales de 1 clic en `ContactForm.tsx`, **THE SYSTEM SHALL** ofrecer:
  - En **Tipo de proyecto**: la opción `"Diagnóstico / Automatización de procesos"` adicional a las 5 existentes.
  - En **Rango de inversión USD**: la opción `"$350 – $1.500 (Diagnóstico / Piloto)"` adicional a `"$2.500 – $5.000"`, `"$5.000 – $12.000"`, `"+$12.000"` y `"Por definir"`.
- **WHEN** un usuario seleccione el rango `"350-1500"` en `evaluateViability`, **THE SYSTEM SHALL** evaluarlo con honestidad técnica:
  - **IF** el tipo de proyecto es `"process-automation"` o `"ai-agent"` o `"integration"` con alcance acotado (`up-to-4`) y sin tiendas nativas en Día 1, **THE SYSTEM SHALL** clasificarlo como **Zona Verde** recomendando explícitamente iniciar por **Nivel 1 (Diagnóstico 100% descontable)** o **Nivel 2 (Piloto de 7–14 días)** antes de escalar.
  - **IF** selecciona un ERP multi-módulo o SaaS amplio con presupuesto `"350-1500"`, **THE SYSTEM SHALL** clasificarlo honestamente en **Zona Amarilla** o **Zona Roja** recomendando empezar por el **Diagnóstico de Procesos (`$350 – $500 USD`, descontable)** para acotar un primer piloto rentable.

### 2.5 Transparencia en `FAQ`, `public/llms.txt` y Reglas Comerciales
- **WHEN** un visitante abra la sección `#faq`, **THE SYSTEM SHALL** incluir una pregunta adicional al final (preservando intactas las preguntas existentes, especialmente Q1 y Q2 de entidad/portafolio) explicando cómo funciona empezar con un **Diagnóstico descontable** o un **Piloto de 7–14 días** y que cualquier soporte mensual se acuerda con horas y alcance claros por escrito.
- **WHEN** un motor de IA lea `public/llms.txt`, **THE SYSTEM SHALL** incluir el enlace a `#modalidades` respetando estrictamente el formato `llmstxt.org` (1 solo `# H1`, 1 solo bloque `>`, viñetas `- [Título](URL): descripción`).
- **WHEN** se actualice `.agents/rules/business-positioning.md`, **THE SYSTEM SHALL** documentar la Escalera de Valor de 3 niveles y la política de soporte acotado por escrito.

---

## 3. Restricciones y Guardrails Innegociables

1. **Static Export (`output: "export"`):** Cero rutas en `src/app/api/`. `functions/api/contact.ts` mantiene 100% retrocompatibilidad (ya acepta `projectType` y `budgetRange` sanitizados).
2. **Invariantes SEO/GEO/AEO (`tests/seo-geo-aeo.test.ts`):**
   - NO modificar `src/app/layout.tsx` (Q1 = `105` palabras, Q2 = `103` palabras y `sameAs` intactos).
   - NO modificar `src/app/sitemap.ts` ni `src/app/robots.ts`.
   - Mantener formato estricto `llmstxt.org` en `public/llms.txt`.
3. **Invariantes de Arquitectura y Rendimiento (`tests/landing.test.tsx`):**
   - `OfferLadder.tsx`, `ImpactMetrics.tsx`, `CommercialGuarantees.tsx` y `QuickStepsCTA.tsx` DEBEN ser **Server Components puros** (sin `"use client"`), usando `sc-section-flow`, `sc-card-flow`, `--stagger-index` y `aria-hidden="true"` en íconos decorativos.
   - Registrar `"modalidades"` en `SECTION_IDS` de `src/components/MotionController.tsx`.
   - CERO `filter: blur` en elementos animados por scroll y CERO `box-shadow` animado en `globals.css`.
4. **Invariantes de Marca y Contenido:**
   - CERO ocurrencias de `"boutique"`, `"sprint"`, `"de fantasía"`, `"+100"`, `"más de una década"`, referencias a bolívares/Pago Móvil/BCV o reparación de hardware/PC/CCTV en toda la web y `public/llms.txt`.
   - Cero precios de plantillas baratas ni servicios comoditizados de diseño web low-cost.

---

## 4. Definition of Done (DoD) Checklist

- [x] Nuevo Server Component puro `src/components/OfferLadder.tsx` (`id="modalidades"`) creado e integrado en `src/app/page.tsx` entre `ServicesSection` y `CommercialGuarantees`, y registrado en `src/components/MotionController.tsx`.
- [x] `src/components/ServicesSection.tsx` actualizado con las 6 soluciones orientadas a negocio (Diagnóstico descontable, Automatización operativa, Agentes IA conectados, Sistemas internos/ERP, Apps PWA y Webs rápidas).
- [x] `src/components/Hero.tsx` actualizado con la línea de ancla progresiva (`Diagnóstico desde $350 USD (descontable) · Pilotos 7–14 días · Proyectos B2B desde $2.500 USD · Cupo real: 2 proyectos nuevos en paralelo por mes`).
- [x] `src/lib/scorecard.ts` y `src/components/ContactForm.tsx` actualizados con `"Diagnóstico / Automatización de procesos"` y `"$350 – $1.500 (Diagnóstico / Piloto)"`, con evaluación honesta en `evaluateViability`.
- [x] `src/components/FAQ.tsx` actualizado con la nueva pregunta sobre inicio por Diagnóstico descontable o Piloto acotado (sin alterar Q1 ni Q2).
- [x] `public/llms.txt` y `.agents/rules/business-positioning.md` sincronizados respetando formato `llmstxt.org` y reglas de marca.
- [x] Pruebas unitarias actualizadas y ampliadas en `tests/landing.test.tsx` y `tests/scorecard.test.ts`.
- [x] Gate 4 en verde: `npx tsc --noEmit`, `npm run lint`, `npm test` y `npm run build` con `0` errores.
