"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  RotateCcw,
} from "lucide-react";
import {
  SCORECARD_PREFILL_EVENT,
  SCORECARD_PREFILL_STORAGE_KEY,
  SCORECARD_QUESTIONS,
  evaluateViability,
  formatContactPrefill,
  formatShareableSummary,
  type ScorecardAnswers,
  type ScorecardQuestionKey,
  type ViabilityTier,
} from "@/lib/scorecard";

const TIER_STYLES: Record<
  ViabilityTier,
  {
    badge: string;
    border: string;
    accentText: string;
    bar: string;
  }
> = {
  green: {
    badge: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
    border: "border-emerald-500/40",
    accentText: "text-emerald-300",
    bar: "bg-emerald-400",
  },
  yellow: {
    badge: "border-amber-500/40 bg-amber-500/10 text-amber-200",
    border: "border-amber-500/40",
    accentText: "text-amber-200",
    bar: "bg-amber-400",
  },
  red: {
    badge: "border-rose-500/40 bg-rose-500/10 text-rose-200",
    border: "border-rose-500/40",
    accentText: "text-rose-200",
    bar: "bg-rose-400",
  },
};

export function ViabilityScorecard() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<ScorecardAnswers>>({});
  const [completed, setCompleted] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "fallback">(
    "idle"
  );

  const totalQuestions = SCORECARD_QUESTIONS.length;
  const currentQuestion = SCORECARD_QUESTIONS[stepIndex];

  const isCompleteAnswers = (
    value: Partial<ScorecardAnswers>
  ): value is ScorecardAnswers =>
    Boolean(
      value.projectType &&
        value.criticalFlows &&
        value.nativeStores &&
        value.currentStage &&
        value.urgency &&
        value.budgetRange
    );

  const result = useMemo(() => {
    if (!completed || !isCompleteAnswers(answers)) {
      return null;
    }
    return evaluateViability(answers);
  }, [answers, completed]);

  const handleSelectOption = (
    questionId: ScorecardQuestionKey,
    optionValue: string
  ) => {
    const nextAnswers: Partial<ScorecardAnswers> = {
      ...answers,
      [questionId]: optionValue,
    };
    setAnswers(nextAnswers);
    setCopyStatus("idle");

    if (stepIndex < totalQuestions - 1) {
      setStepIndex((prev) => prev + 1);
    } else if (isCompleteAnswers(nextAnswers)) {
      setCompleted(true);
    }
  };

  const handleBack = () => {
    if (completed) {
      setCompleted(false);
      setStepIndex(totalQuestions - 1);
      return;
    }
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleReset = () => {
    setAnswers({});
    setStepIndex(0);
    setCompleted(false);
    setCopyStatus("idle");
  };

  const handleCopySummary = async () => {
    if (!result || !isCompleteAnswers(answers)) return;
    const summaryText = formatShareableSummary(answers, result);

    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summaryText);
        setCopyStatus("copied");
        return;
      }
      setCopyStatus("fallback");
    } catch {
      setCopyStatus("fallback");
    }
  };

  const handlePrefillContact = () => {
    if (!result || !isCompleteAnswers(answers)) return;
    const detail = formatContactPrefill(answers, result);

    try {
      window.sessionStorage.setItem(
        SCORECARD_PREFILL_STORAGE_KEY,
        JSON.stringify(detail)
      );
    } catch {
      // Ignore storage failures in private browsing modes.
    }

    window.dispatchEvent(
      new CustomEvent(SCORECARD_PREFILL_EVENT, { detail })
    );

    const contactSection = document.getElementById("contacto");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    window.setTimeout(() => {
      const emailInput = document.getElementById("email");
      if (emailInput instanceof HTMLInputElement) {
        emailInput.focus({ preventScroll: true });
      }
    }, 350);
  };

  const progressPercent = completed
    ? 100
    : Math.round(((stepIndex + 1) / totalQuestions) * 100);

  return (
    <section
      id="diagnostico"
      className="border-t border-[#2e3340]/60 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl sc-section-flow">
          <span className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">
            Diagnóstico de Viabilidad · 2 Minutos
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#edeff4] sm:text-5xl">
            ¿Tu proyecto cabe en 30 días? Descúbrelo con honestidad técnica.
          </h2>
          <p className="mt-5 font-serif text-lg leading-relaxed text-[#949aab] sm:text-xl">
            Responde 6 preguntas rápidas en 1 clic —sin registro previo— y obtén
            tu clasificación en nuestra Matriz de Honestidad 30 Días, con
            recomendación real de alcance y fases.
          </p>
        </div>

        {/* Interactive Scorecard Surface */}
        <div
          className="mt-14 sc-card-flow sc-surface-glow rounded-xl border border-[#2e3340] bg-[#1c1f28]/60 p-6 sm:p-10"
          style={{ "--stagger-index": 0 } as React.CSSProperties}
        >
          {/* Progress Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2e3340]/80 pb-5">
            <div className="font-mono text-xs uppercase tracking-wider text-[#9ea5b8]">
              {completed ? (
                <span className="text-[#818cf8]">
                  Diagnóstico completado · 6 de 6
                </span>
              ) : (
                <span>
                  Pregunta{" "}
                  <strong className="text-[#edeff4]">{stepIndex + 1}</strong> de{" "}
                  {totalQuestions} ·{" "}
                  <span className="text-[#818cf8]">
                    {currentQuestion.category}
                  </span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              {(stepIndex > 0 || completed) && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9ea5b8] transition-colors hover:text-[#edeff4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818cf8] rounded px-2 py-1"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Anterior</span>
                </button>
              )}
              {(Object.keys(answers).length > 0 || completed) && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9ea5b8] transition-colors hover:text-[#edeff4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818cf8] rounded px-2 py-1"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reiniciar</span>
                </button>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div
            className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#14161c]"
            role="progressbar"
            aria-label="Progreso del diagnóstico de viabilidad"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercent}
          >
            <div
              className="h-full rounded-full bg-[#6366f1] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Live region for step/result announcements */}
          <div aria-live="polite" className="mt-8">
            {completed && result && isCompleteAnswers(answers) ? (
              <div className="space-y-8">
                {/* Tier Banner & Overall Score */}
                <div
                  className={`rounded-xl border ${TIER_STYLES[result.tier].border} bg-[#14161c]/90 p-6 sm:p-8`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span
                      className={`inline-flex items-center rounded border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest ${TIER_STYLES[result.tier].badge}`}
                    >
                      {result.tierBadge}
                    </span>
                    <div className="font-mono text-xs text-[#9ea5b8]">
                      Índice de ajuste 30 días:{" "}
                      <span
                        className={`text-base font-bold ${TIER_STYLES[result.tier].accentText}`}
                      >
                        {result.score}/100
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 text-2xl sm:text-3xl font-bold tracking-tight text-[#edeff4]">
                    {result.headline}
                  </h3>
                  <p className="mt-3 font-serif text-base sm:text-lg leading-relaxed text-[#949aab]">
                    {result.summary}
                  </p>

                  <div className="mt-5 rounded-lg border border-[#2e3340] bg-[#1c1f28]/70 px-4 py-3 font-mono text-xs text-[#edeff4]">
                    {result.modelRecommendation}
                  </div>
                </div>

                {/* 3-Axis Breakdown */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    {
                      label: "Alcance MVP",
                      value: result.breakdown.alcanceMvp,
                      max: 40,
                    },
                    {
                      label: "Preparación Operativa",
                      value: result.breakdown.preparacion,
                      max: 35,
                    },
                    {
                      label: "Ventana e Inversión",
                      value: result.breakdown.ajusteComercial,
                      max: 25,
                    },
                  ].map((axis) => (
                    <div
                      key={axis.label}
                      className="rounded-lg border border-[#2e3340] bg-[#14161c]/80 p-4"
                    >
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="text-[#9ea5b8]">{axis.label}</span>
                        <span className="font-semibold text-[#edeff4]">
                          {axis.value}/{axis.max}
                        </span>
                      </div>
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#1c1f28]">
                        <div
                          className={`h-full rounded-full ${TIER_STYLES[result.tier].bar}`}
                          style={{
                            width: `${Math.round((axis.value / axis.max) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Concrete Recommendations */}
                <div className="rounded-lg border border-[#2e3340] bg-[#14161c]/60 p-6">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#818cf8]">
                    Qué te recomendamos hacer ahora
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {result.recommendations.map((rec, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 font-serif text-base leading-relaxed text-[#edeff4]/95"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#818cf8]"
                        />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions: Practical Value Share + Direct Bridge to ContactForm */}
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={handlePrefillContact}
                    className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#4f46e5] px-6 font-mono text-xs sm:text-sm font-semibold tracking-wide text-white transition-all hover:bg-[#4338ca] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818cf8]"
                  >
                    <span>
                      Pre-llenar mi diagnóstico y solicitar llamada (20 min)
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-md border border-[#2e3340] bg-[#14161c] px-5 font-mono text-xs sm:text-sm font-medium text-[#edeff4] transition-colors hover:border-[#818cf8]/60 hover:bg-[#242835] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818cf8]"
                  >
                    {copyStatus === "copied" ? (
                      <>
                        <Check
                          className="h-4 w-4 text-emerald-300"
                          aria-hidden="true"
                        />
                        <span>Resumen copiado al portapapeles</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copiar resumen para compartir con mi socio</span>
                      </>
                    )}
                  </button>
                </div>

                {copyStatus === "fallback" ? (
                  <div className="rounded-lg border border-[#2e3340] bg-[#14161c] p-4">
                    <p className="font-mono text-xs text-[#9ea5b8] mb-2">
                      Tu navegador bloqueó el portapapeles automático. Copia este
                      resumen manualmente:
                    </p>
                    <pre className="whitespace-pre-wrap font-mono text-xs text-[#edeff4] select-all">
                      {formatShareableSummary(answers, result)}
                    </pre>
                  </div>
                ) : null}
              </div>
            ) : (
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#edeff4]">
                  {currentQuestion.prompt}
                </h3>
                <p className="mt-2 font-serif text-base sm:text-lg text-[#949aab]">
                  {currentQuestion.helper}
                </p>

                <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {currentQuestion.options.map((option) => {
                    const isSelected = answers[currentQuestion.id] === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          handleSelectOption(currentQuestion.id, option.value)
                        }
                        className={`group flex flex-col items-start justify-between rounded-xl border p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818cf8] ${
                          isSelected
                            ? "border-[#818cf8] bg-[#6366f1]/15"
                            : "border-[#2e3340] bg-[#14161c]/80 hover:border-[#6366f1]/60 hover:bg-[#1c1f28]"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-3">
                          <span className="font-sans text-base font-semibold text-[#edeff4]">
                            {option.label}
                          </span>
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-[#818cf8] transition-transform duration-200 group-hover:translate-x-0.5"
                          >
                            →
                          </span>
                        </div>
                        <span className="mt-2 font-serif text-sm leading-relaxed text-[#949aab]">
                          {option.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
