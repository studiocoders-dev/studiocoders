export type ProjectTypeId =
  | "process-automation"
  | "erp"
  | "saas"
  | "ai-agent"
  | "web-ecommerce"
  | "integration";

export type CriticalFlowsId = "up-to-4" | "5-to-8" | "enterprise-multi";

export type NativeStoresId = "web-pwa" | "native-day-1";

export type CurrentStageId =
  | "excel-manual"
  | "spec-ready"
  | "idea-only"
  | "legacy-failing";

export type UrgencyId = "this-month" | "1-to-2-months" | "exploring";

export type BudgetRangeId =
  | "350-1500"
  | "2500-5000"
  | "5000-12000"
  | "12000-plus"
  | "undefined";

export interface ScorecardAnswers {
  projectType: ProjectTypeId;
  criticalFlows: CriticalFlowsId;
  nativeStores: NativeStoresId;
  currentStage: CurrentStageId;
  urgency: UrgencyId;
  budgetRange: BudgetRangeId;
}

export type ScorecardQuestionKey = keyof ScorecardAnswers;

export interface ScorecardOption<T extends string = string> {
  value: T;
  label: string;
  hint: string;
}

export interface ScorecardQuestion<
  K extends ScorecardQuestionKey = ScorecardQuestionKey,
> {
  id: K;
  step: number;
  category: string;
  prompt: string;
  helper: string;
  options: readonly ScorecardOption<ScorecardAnswers[K]>[];
}

export type ViabilityTier = "green" | "yellow" | "red";

export interface ScorecardBreakdown {
  alcanceMvp: number;
  preparacion: number;
  ajusteComercial: number;
}

export interface ScorecardResult {
  tier: ViabilityTier;
  tierBadge: string;
  tierLabel: string;
  headline: string;
  summary: string;
  modelRecommendation: string;
  score: number;
  breakdown: ScorecardBreakdown;
  recommendations: string[];
}

export interface ScorecardPrefillDetail {
  projectType: string;
  budgetRange: string;
  tier: ViabilityTier;
  tierLabel: string;
  score: number;
  diagnosticSummary: string;
  projectDraft: string;
}

export const SCORECARD_PREFILL_EVENT = "sc:scorecard-prefill";
export const SCORECARD_PREFILL_STORAGE_KEY = "sc_scorecard_prefill_v1";

export const CONTACT_PROJECT_TYPES = [
  "Diagnóstico / Automatización de procesos",
  "Reemplazar Excel / ERP interno",
  "MVP SaaS",
  "Agente IA / Automatización",
  "Web / E-Commerce rápido",
  "Integración de sistemas",
] as const;

export const CONTACT_BUDGET_RANGES = [
  "$350 – $1.500 (Diagnóstico / Piloto)",
  "$2.500 – $5.000",
  "$5.000 – $12.000",
  "+$12.000",
  "Por definir",
] as const;

export const PROJECT_TYPE_LABELS: Record<ProjectTypeId, string> = {
  "process-automation": "Diagnóstico / Automatización de procesos",
  erp: "Reemplazar Excel / ERP interno",
  saas: "MVP SaaS",
  "ai-agent": "Agente IA / Automatización",
  "web-ecommerce": "Web / E-Commerce rápido",
  integration: "Integración de sistemas",
};

export const CRITICAL_FLOWS_LABELS: Record<CriticalFlowsId, string> = {
  "up-to-4": "Hasta 4 flujos núcleo",
  "5-to-8": "5 a 8 flujos",
  "enterprise-multi": "Plataforma multi-módulo grande",
};

export const NATIVE_STORES_LABELS: Record<NativeStoresId, string> = {
  "web-pwa": "No, Web / PWA sirve",
  "native-day-1": "Sí, tiendas nativas desde el día 1",
};

export const CURRENT_STAGE_LABELS: Record<CurrentStageId, string> = {
  "excel-manual": "Operamos en Excel / manual",
  "spec-ready": "Tengo diseño / spec listo",
  "idea-only": "Solo idea inicial",
  "legacy-failing": "Tengo sistema legacy que falla",
};

export const URGENCY_LABELS: Record<UrgencyId, string> = {
  "this-month": "Arrancar este mes",
  "1-to-2-months": "En 1 a 2 meses",
  exploring: "Explorando",
};

export const BUDGET_RANGE_LABELS: Record<BudgetRangeId, string> = {
  "350-1500": "$350 – $1.500 (Diagnóstico / Piloto)",
  "2500-5000": "$2.500 – $5.000",
  "5000-12000": "$5.000 – $12.000",
  "12000-plus": "+$12.000",
  undefined: "Aún no definido",
};

export const SCORECARD_QUESTIONS: readonly ScorecardQuestion[] = [
  {
    id: "projectType",
    step: 1,
    category: "Tipo de solución",
    prompt: "¿Qué necesitas construir?",
    helper: "Elige el núcleo principal que quieres ver operando en producción.",
    options: [
      {
        value: "process-automation",
        label: "Diagnóstico / Automatización de procesos",
        hint: "Detectar fugas operativas, automatizar seguimiento de cotizaciones o conectar planillas/CRM.",
      },
      {
        value: "erp",
        label: "Reemplazar Excel / ERP interno",
        hint: "Control de operación, inventario, órdenes o reportes sin planillas rotas.",
      },
      {
        value: "saas",
        label: "MVP SaaS",
        hint: "Producto digital con usuarios, roles, suscripciones y panel operativo.",
      },
      {
        value: "ai-agent",
        label: "Agente IA / Automatización",
        hint: "Atención, cotización o flujos internos automatizados con datos reales.",
      },
      {
        value: "web-ecommerce",
        label: "Web / E-Commerce rápido",
        hint: "Catálogo, checkout o plataforma comercial optimizada para conversión móvil.",
      },
      {
        value: "integration",
        label: "Integración de sistemas",
        hint: "Conectar APIs, pagos, CRM o webhooks entre herramientas que ya usas.",
      },
    ],
  },
  {
    id: "criticalFlows",
    step: 2,
    category: "Alcance de Fase 1",
    prompt: "¿Cuántos flujos críticos tiene tu Fase 1?",
    helper:
      "Un flujo crítico es una acción completa (ej. login + roles, crear orden, cobrar, emitir reporte).",
    options: [
      {
        value: "up-to-4",
        label: "Hasta 4 flujos núcleo",
        hint: "Ideal para salir a producción en 30 días sin inflar alcance.",
      },
      {
        value: "5-to-8",
        label: "5 a 8 flujos",
        hint: "Alcance intermedio; conviene priorizar Fase 1 y dejar extras para Fase 2.",
      },
      {
        value: "enterprise-multi",
        label: "Plataforma multi-módulo grande",
        hint: "Múltiples áreas, integraciones complejas o migración corporativa amplia.",
      },
    ],
  },
  {
    id: "nativeStores",
    step: 3,
    category: "Canales de despliegue",
    prompt: "¿Requiere publicación nativa en App Store / Google Play en el Día 30?",
    helper:
      "Las revisiones de tiendas nativas agregan fricción externa; una Web App instalable (PWA) sale sin bloqueos.",
    options: [
      {
        value: "web-pwa",
        label: "No, Web / PWA sirve",
        hint: "Funciona en celular y escritorio desde el Día 30 sin esperar revisión de tiendas.",
      },
      {
        value: "native-day-1",
        label: "Sí, tiendas nativas desde el día 1",
        hint: "Publicación nativa iOS/Android obligatoria para el lanzamiento inicial.",
      },
    ],
  },
  {
    id: "currentStage",
    step: 4,
    category: "Madurez operativa",
    prompt: "¿Cuál es tu situación actual?",
    helper: "Esto define cuánto descubrimiento técnico requiere el Día 0.",
    options: [
      {
        value: "excel-manual",
        label: "Operamos en Excel / manual",
        hint: "Las reglas de negocio ya existen y se validan todos los días.",
      },
      {
        value: "spec-ready",
        label: "Tengo diseño / spec listo",
        hint: "Alcance, pantallas o documentación ya definidos para ejecutar.",
      },
      {
        value: "idea-only",
        label: "Solo idea inicial",
        hint: "Necesitamos bajar la idea a flujos concretos antes de programar.",
      },
      {
        value: "legacy-failing",
        label: "Tengo sistema legacy que falla",
        hint: "Requiere auditoría de datos y plan de convivencia o migración controlada.",
      },
    ],
  },
  {
    id: "urgency",
    step: 5,
    category: "Ventana de ejecución",
    prompt: "¿Qué urgencia tienes?",
    helper: "Operamos con un cupo real de máximo 2 proyectos nuevos en paralelo por mes.",
    options: [
      {
        value: "this-month",
        label: "Arrancar este mes",
        hint: "Prioridad inmediata para salir operando cuanto antes.",
      },
      {
        value: "1-to-2-months",
        label: "En 1 a 2 meses",
        hint: "Buena ventana para cerrar alcance técnico y reservar cupo.",
      },
      {
        value: "exploring",
        label: "Explorando",
        hint: "Evaluando presupuesto, viabilidad y roadmap con socios o directorio.",
      },
    ],
  },
  {
    id: "budgetRange",
    step: 6,
    category: "Inversión estimada",
    prompt: "Rango de inversión B2B estimado en USD",
    helper:
      "Puedes iniciar con un Diagnóstico descontable ($350–$500 USD), un Piloto 7–14 días ($900–$1.500 USD) o un MVP 30 Días desde $2.500 USD.",
    options: [
      {
        value: "350-1500",
        label: "$350 – $1.500 (Diagnóstico / Piloto)",
        hint: "Ideal para Diagnóstico de procesos 100% descontable o un Piloto rápido de 7 a 14 días.",
      },
      {
        value: "2500-5000",
        label: "$2.500 – $5.000",
        hint: "Ideal para MVP acotado, Agente IA puntual, web rápida o integración directa.",
      },
      {
        value: "5000-12000",
        label: "$5.000 – $12.000",
        hint: "Rango habitual para SaaS, ERP interno o automatización multi-flujo.",
      },
      {
        value: "12000-plus",
        label: "+$12.000",
        hint: "Plataformas robustas o roadmap modular con varias fases cerradas.",
      },
      {
        value: "undefined",
        label: "Aún no definido",
        hint: "Necesitas una referencia cerrada en 48 horas hábiles tras la llamada de 20 min.",
      },
    ],
  },
] as const;

export function evaluateViability(answers: ScorecardAnswers): ScorecardResult {
  // 1. Alcance MVP (max 40)
  const flowPoints: Record<CriticalFlowsId, number> = {
    "up-to-4": 25,
    "5-to-8": 14,
    "enterprise-multi": 4,
  };
  const nativePoints: Record<NativeStoresId, number> = {
    "web-pwa": 15,
    "native-day-1": 5,
  };
  const alcanceMvp = flowPoints[answers.criticalFlows] + nativePoints[answers.nativeStores];

  // 2. Preparación operativa (max 35)
  const stagePoints: Record<CurrentStageId, number> = {
    "spec-ready": 25,
    "excel-manual": 23,
    "legacy-failing": 13,
    "idea-only": 12,
  };
  const typePoints: Record<ProjectTypeId, number> = {
    "process-automation": 10,
    "web-ecommerce": 10,
    "ai-agent": 10,
    integration: 10,
    erp: 9,
    saas: 9,
  };
  const preparacion = stagePoints[answers.currentStage] + typePoints[answers.projectType];

  // 3. Ajuste comercial y ventana (max 25)
  const urgencyPoints: Record<UrgencyId, number> = {
    "this-month": 12,
    "1-to-2-months": 10,
    exploring: 6,
  };
  const isPilotEligible =
    (answers.projectType === "process-automation" ||
      answers.projectType === "ai-agent" ||
      answers.projectType === "integration") &&
    answers.criticalFlows === "up-to-4" &&
    answers.nativeStores === "web-pwa" &&
    answers.currentStage !== "legacy-failing";

  const budgetPoints: Record<BudgetRangeId, number> = {
    "5000-12000": 13,
    "12000-plus": 13,
    "2500-5000": 11,
    "350-1500": isPilotEligible ? 11 : 6,
    undefined: 6,
  };
  const ajusteComercial = urgencyPoints[answers.urgency] + budgetPoints[answers.budgetRange];

  const score = Math.min(100, Math.max(0, alcanceMvp + preparacion + ajusteComercial));

  // Matriz de Honestidad 30 Días (reglas explícitas y transparentes)
  const isRed =
    answers.criticalFlows === "enterprise-multi" ||
    (answers.criticalFlows === "5-to-8" &&
      answers.nativeStores === "native-day-1" &&
      (answers.currentStage === "legacy-failing" || answers.currentStage === "idea-only"));

  const isYellow =
    !isRed &&
    (answers.nativeStores === "native-day-1" ||
      answers.criticalFlows === "5-to-8" ||
      answers.currentStage === "idea-only" ||
      answers.currentStage === "legacy-failing" ||
      answers.budgetRange === "undefined" ||
      (answers.budgetRange === "350-1500" && !isPilotEligible));

  const tier: ViabilityTier = isRed ? "red" : isYellow ? "yellow" : "green";

  const recommendations: string[] = [];

  if (answers.nativeStores === "native-day-1") {
    recommendations.push(
      "Lanza en el Día 30 como Web App instalable (PWA) para operar sin demoras de revisión y deja la publicación nativa en App Store / Google Play para Fase 2."
    );
  }
  if (answers.criticalFlows === "5-to-8") {
    recommendations.push(
      "Separa los 3 a 4 flujos que generan ingresos o ahorran horas hoy para el Día 30, y agenda los flujos restantes en entregas semanales de Fase 2."
    );
  }
  if (answers.criticalFlows === "enterprise-multi") {
    recommendations.push(
      "Divide la arquitectura en hitos cerrados con entregables productivos cada 30 días; evitarás un desarrollo monolítico largo y validarás retorno desde el primer hito."
    );
  }
  if (answers.currentStage === "idea-only") {
    recommendations.push(
      "En la llamada de 20 minutos bajaremos la idea a un mapa de entidades, roles y 4 flujos mínimos verificables antes de fijar el presupuesto cerrado."
    );
  }
  if (answers.currentStage === "legacy-failing") {
    recommendations.push(
      "Recomendamos aislar primero el módulo más crítico y migrar datos de forma gradual para no detener tu operación actual."
    );
  }
  if (answers.budgetRange === "350-1500" && !isPilotEligible) {
    recommendations.push(
      "Con un presupuesto inicial de $350 – $1.500 USD, lo más inteligente es arrancar por nuestro Nivel 1 (Diagnóstico de Procesos e IA, 100% descontable) para acotar un primer piloto rentable antes de invertir en un MVP completo."
    );
  }
  if (answers.budgetRange === "undefined") {
    recommendations.push(
      "Tras los 20 minutos de alcance recibirás en 48 horas hábiles un presupuesto cerrado en USD (desde $350 USD en Diagnóstico descontable o $2.500 USD en MVP 30 Días) para decidir con números reales."
    );
  }
  if (answers.urgency === "exploring") {
    recommendations.push(
      "Comparte este resumen con tu socio o directorio; cuando definan fecha objetivo, podemos reservar uno de los 2 cupos mensuales en paralelo."
    );
  }

  if (tier === "green") {
    const isEntryPilot = answers.budgetRange === "350-1500" && isPilotEligible;
    if (recommendations.length === 0) {
      if (isEntryPilot) {
        recommendations.push(
          "Tu necesidad encaja perfecto para validar retorno en 1 a 2 semanas sin comprometer un desarrollo grande desde el primer día."
        );
        recommendations.push(
          "Puedes iniciar con un Diagnóstico de Procesos e IA ($350 – $500 USD, 100% descontable) o pasar directo a un Piloto acotado de 7–14 días ($900 – $1.500 USD)."
        );
      } else {
        recommendations.push(
          "Tu alcance acotado y despliegue Web/PWA encajan de lleno en el ciclo de 30 días sin cortar calidad ni seguridad."
        );
        recommendations.push(
          "Puedes arrancar con solo el 5% inicial y validar tus flujos núcleo con datos reales en Staging el Día 15 antes de liberar el 45%."
        );
      }
    }
    return {
      tier: "green",
      tierBadge: isEntryPilot
        ? "ZONA VERDE · PILOTO / DIAGNÓSTICO"
        : "ZONA VERDE · ALTA VIABILIDAD",
      tierLabel: isEntryPilot
        ? "Zona Verde — Listo para Diagnóstico o Piloto (7–14 días)"
        : "Zona Verde — Listo para MVP en 30 días",
      headline: isEntryPilot
        ? "Tu proceso califica directo para un Diagnóstico descontable o Piloto rápido."
        : "Tu proyecto califica directo para producción en 30 días.",
      summary: isEntryPilot
        ? `Con un enfoque de ${PROJECT_TYPE_LABELS[answers.projectType]} acotado a ${CRITICAL_FLOWS_LABELS[answers.criticalFlows].toLowerCase()}, puedes validar resultados medibles en 7 a 14 días (o arrancar con un diagnóstico 100% descontable) antes de escalar.`
        : `Con un enfoque de ${PROJECT_TYPE_LABELS[answers.projectType]} acotado a ${CRITICAL_FLOWS_LABELS[answers.criticalFlows].toLowerCase()} en formato Web/PWA, tienes las condiciones ideales para lanzar una versión operativa, tuya y lista para facturar en 30 días.`,
      modelRecommendation: isEntryPilot
        ? "Modelo recomendado: Nivel 1 (Diagnóstico de Procesos e IA desde $350 – $500 USD, 100% descontable) o Nivel 2 (Piloto en 7–14 días desde $900 – $1.500 USD con soporte opcional acotado)."
        : "Modelo recomendado: 5% inicio · 45% al aprobar Staging (Día 15) · 50% al pasar a Producción (Día 30).",
      score,
      breakdown: { alcanceMvp, preparacion, ajusteComercial },
      recommendations,
    };
  }

  if (tier === "yellow") {
    return {
      tier: "yellow",
      tierBadge: "ZONA AMARILLA · ACOTAR FASE 1",
      tierLabel: "Zona Amarilla — Fase 1 en 30 días + Fase 2 Modular",
      headline: "Cabe en 30 días si acotamos el núcleo de Fase 1.",
      summary: `Tu ${PROJECT_TYPE_LABELS[answers.projectType]} es totalmente viable en 30 días, pero hay variables de alcance o definición que conviene separar en Fase 2 para no retrasar tu salida a producción ni sacrificar calidad.`,
      modelRecommendation:
        "Modelo recomendado: Fase 1 (núcleo MVP en 30 días bajo 5% / 45% / 50%) + Fase 2 modular con iteraciones semanales desde el Día 31.",
      score,
      breakdown: { alcanceMvp, preparacion, ajusteComercial },
      recommendations,
    };
  }

  return {
    tier: "red",
    tierBadge: "ZONA ROJA · HONESTIDAD RADICAL",
    tierLabel: "Zona Roja — Arquitectura Enterprise por Hitos",
    headline: "Prometerte todo en 30 días completos sería venderte humo.",
    summary: `Por el volumen y las dependencias de tu ${PROJECT_TYPE_LABELS[answers.projectType]} (${CRITICAL_FLOWS_LABELS[answers.criticalFlows].toLowerCase()}), intentar empujar la plataforma entera en un solo bloque de 30 días comprometería la estabilidad. Lo responsable es estructurarlo por fases cerradas y auditables.`,
    modelRecommendation:
      "Modelo recomendado: Plan por hitos cerrados en USD (Hito 1 con núcleo operativo desplegado en 30 días + fases sucesivas con presupuesto fijo por entrega).",
    score,
    breakdown: { alcanceMvp, preparacion, ajusteComercial },
    recommendations,
  };
}

export function mapBudgetToContactOption(budgetRange: BudgetRangeId): string {
  if (budgetRange === "undefined") {
    return "Por definir";
  }
  return BUDGET_RANGE_LABELS[budgetRange];
}

export function formatShareableSummary(
  answers: ScorecardAnswers,
  result: ScorecardResult
): string {
  const lines = [
    "Diagnóstico de Viabilidad 30 Días — studiocoders.dev",
    `Resultado: ${result.tierLabel} (${result.score}/100)`,
    `Veredicto: ${result.headline}`,
    "",
    "Respuestas clave:",
    `- Solución: ${PROJECT_TYPE_LABELS[answers.projectType]}`,
    `- Alcance Fase 1: ${CRITICAL_FLOWS_LABELS[answers.criticalFlows]}`,
    `- Tiendas nativas Día 30: ${NATIVE_STORES_LABELS[answers.nativeStores]}`,
    `- Situación actual: ${CURRENT_STAGE_LABELS[answers.currentStage]}`,
    `- Urgencia: ${URGENCY_LABELS[answers.urgency]}`,
    `- Rango de inversión USD: ${BUDGET_RANGE_LABELS[answers.budgetRange]}`,
    "",
    result.modelRecommendation,
    "Recomendaciones:",
    ...result.recommendations.map((rec) => `- ${rec}`),
    "",
    "Evaluado en https://studiocoders.dev/#diagnostico",
  ];

  return lines.join("\n");
}

export function formatContactPrefill(
  answers: ScorecardAnswers,
  result: ScorecardResult
): ScorecardPrefillDetail {
  const projectType = PROJECT_TYPE_LABELS[answers.projectType];
  const budgetRange = mapBudgetToContactOption(answers.budgetRange);

  const diagnosticSummary = [
    `${result.tierLabel} (${result.score}/100)`,
    `Alcance: ${CRITICAL_FLOWS_LABELS[answers.criticalFlows]}`,
    `Tiendas nativas: ${NATIVE_STORES_LABELS[answers.nativeStores]}`,
    `Situación: ${CURRENT_STAGE_LABELS[answers.currentStage]}`,
    `Urgencia: ${URGENCY_LABELS[answers.urgency]}`,
  ].join(" | ");

  const projectDraft = `Hola, completé el Diagnóstico 30 Días (${result.tierLabel}, ${result.score}/100). Busco construir: ${projectType} (${CRITICAL_FLOWS_LABELS[answers.criticalFlows].toLowerCase()}, situación actual: ${CURRENT_STAGE_LABELS[answers.currentStage].toLowerCase()}). Contexto adicional: `;

  return {
    projectType,
    budgetRange,
    tier: result.tier,
    tierLabel: result.tierLabel,
    score: result.score,
    diagnosticSummary,
    projectDraft,
  };
}
