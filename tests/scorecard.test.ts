import { describe, expect, it } from "vitest";
import {
  SCORECARD_QUESTIONS,
  evaluateViability,
  formatContactPrefill,
  formatShareableSummary,
  type ScorecardAnswers,
} from "../src/lib/scorecard";

describe("Viability Scorecard Engine (Spec 027)", () => {
  it("defines exactly 6 fast-click diagnostic questions", () => {
    expect(SCORECARD_QUESTIONS).toHaveLength(6);
    for (const q of SCORECARD_QUESTIONS) {
      expect(q.options.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("classifies a scoped Web/PWA MVP with clear operations and budget as Zona Verde", () => {
    const answers: ScorecardAnswers = {
      projectType: "erp",
      criticalFlows: "up-to-4",
      nativeStores: "web-pwa",
      currentStage: "excel-manual",
      urgency: "this-month",
      budgetRange: "5000-12000",
    };

    const result = evaluateViability(answers);
    expect(result.tier).toBe("green");
    expect(result.tierLabel).toContain("Zona Verde");
    expect(result.modelRecommendation).toContain("5% inicio");
    expect(result.modelRecommendation).toContain("45%");
    expect(result.modelRecommendation).toContain("50%");
    expect(result.score).toBeGreaterThanOrEqual(80);
  });

  it("classifies native App Store/Google Play day-1 requirements as Zona Amarilla with PWA Phase 1 advice", () => {
    const answers: ScorecardAnswers = {
      projectType: "saas",
      criticalFlows: "up-to-4",
      nativeStores: "native-day-1",
      currentStage: "spec-ready",
      urgency: "this-month",
      budgetRange: "5000-12000",
    };

    const result = evaluateViability(answers);
    expect(result.tier).toBe("yellow");
    expect(result.tierLabel).toContain("Zona Amarilla");
    expect(result.recommendations.join(" ")).toContain("PWA");
    expect(result.recommendations.join(" ")).toContain("Fase 2");
  });

  it("classifies large multi-module enterprise platforms as Zona Roja with radical honesty", () => {
    const answers: ScorecardAnswers = {
      projectType: "erp",
      criticalFlows: "enterprise-multi",
      nativeStores: "web-pwa",
      currentStage: "legacy-failing",
      urgency: "1-to-2-months",
      budgetRange: "12000-plus",
    };

    const result = evaluateViability(answers);
    expect(result.tier).toBe("red");
    expect(result.tierLabel).toContain("Zona Roja");
    expect(result.headline.toLowerCase()).toContain("humo");
    expect(result.modelRecommendation).toContain("hitos cerrados");
  });

  it("generates a practical shareable summary and contact prefill without forbidden brand words", () => {
    const answers: ScorecardAnswers = {
      projectType: "ai-agent",
      criticalFlows: "5-to-8",
      nativeStores: "web-pwa",
      currentStage: "excel-manual",
      urgency: "this-month",
      budgetRange: "undefined",
    };

    const result = evaluateViability(answers);
    const shareText = formatShareableSummary(answers, result);
    const prefill = formatContactPrefill(answers, result);

    expect(shareText).toContain("studiocoders.dev");
    expect(shareText).toContain("Agente IA / Automatización");
    expect(shareText).toContain("Zona Amarilla");
    expect(shareText).toContain("48 horas hábiles");

    expect(prefill.projectType).toBe("Agente IA / Automatización");
    expect(prefill.budgetRange).toBe("Por definir");
    expect(prefill.diagnosticSummary).toContain("Zona Amarilla");
    expect(prefill.projectDraft).toContain("Diagnóstico 30 Días");

    const combinedLower = `${shareText} ${prefill.diagnosticSummary} ${prefill.projectDraft}`.toLowerCase();
    expect(combinedLower).not.toContain("boutique");
    expect(combinedLower).not.toContain("sprint");
    expect(combinedLower).not.toContain("de fantasía");
    expect(combinedLower).not.toContain("bolívar");
  });

  it("classifies a scoped process automation with $350–$1.500 budget as Zona Verde for Diagnosis/Pilot (Spec 028)", () => {
    const answers: ScorecardAnswers = {
      projectType: "process-automation",
      criticalFlows: "up-to-4",
      nativeStores: "web-pwa",
      currentStage: "excel-manual",
      urgency: "this-month",
      budgetRange: "350-1500",
    };

    const result = evaluateViability(answers);
    expect(result.tier).toBe("green");
    expect(result.tierLabel).toContain("Diagnóstico o Piloto");
    expect(result.modelRecommendation).toContain("100% descontable");
    expect(result.modelRecommendation).toContain("7–14 días");
  });

  it("classifies a broad ERP with $350–$1.500 budget honestly as Zona Amarilla recommending Diagnosis first (Spec 028)", () => {
    const answers: ScorecardAnswers = {
      projectType: "erp",
      criticalFlows: "up-to-4",
      nativeStores: "web-pwa",
      currentStage: "excel-manual",
      urgency: "this-month",
      budgetRange: "350-1500",
    };

    const result = evaluateViability(answers);
    expect(result.tier).toBe("yellow");
    expect(result.recommendations.join(" ")).toContain("100% descontable");
  });
});
