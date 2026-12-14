"use client";

import React, { useEffect, useState } from "react";
import {
  CONTACT_BUDGET_RANGES,
  CONTACT_PROJECT_TYPES,
  SCORECARD_PREFILL_EVENT,
  SCORECARD_PREFILL_STORAGE_KEY,
  type ScorecardPrefillDetail,
} from "@/lib/scorecard";

const DEFAULT_BOOKING_URL =
  "https://whagil.com/booking/0ce5551e-0a1e-49de-992b-f91e77783431?service=bcc06edb-9281-4272-a46c-82aedb3d9fd6";
const ENV_BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
const BOOKING_URL =
  ENV_BOOKING_URL && ENV_BOOKING_URL.startsWith("https://")
    ? ENV_BOOKING_URL
    : DEFAULT_BOOKING_URL;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [project, setProject] = useState("");
  const [website, setWebsite] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budgetRange, setBudgetRange] = useState("");
  const [diagnosticSummary, setDiagnosticSummary] = useState("");
  const [diagnosticBadge, setDiagnosticBadge] = useState("");
  const [redirectSeconds, setRedirectSeconds] = useState<number | null>(null);
  const [redirectCancelled, setRedirectCancelled] = useState(false);

  useEffect(() => {
    if (!submitted || redirectCancelled || redirectSeconds === null) return;

    if (redirectSeconds <= 0) {
      window.location.assign(BOOKING_URL);
      return;
    }

    const timer = window.setTimeout(() => {
      setRedirectSeconds((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [submitted, redirectCancelled, redirectSeconds]);

  useEffect(() => {
    const applyPrefill = (detail: ScorecardPrefillDetail | null) => {
      if (!detail) return;
      if (detail.projectType) setProjectType(detail.projectType);
      if (detail.budgetRange) setBudgetRange(detail.budgetRange);
      if (detail.diagnosticSummary) {
        setDiagnosticSummary(detail.diagnosticSummary);
      }
      if (detail.tierLabel) {
        setDiagnosticBadge(`${detail.tierLabel} (${detail.score}/100)`);
      }
      if (detail.projectDraft) {
        setProject((current) =>
          current.trim().length === 0 ||
          current.startsWith("Hola, completé el Diagnóstico 30 Días")
            ? detail.projectDraft
            : current
        );
      }
      setSubmitted(false);
      setError(null);
      setRedirectSeconds(null);
      setRedirectCancelled(false);
    };

    try {
      const stored = window.sessionStorage.getItem(
        SCORECARD_PREFILL_STORAGE_KEY
      );
      if (stored) {
        const parsed = JSON.parse(stored) as ScorecardPrefillDetail;
        applyPrefill(parsed);
      }
    } catch {
      // Ignore invalid or inaccessible sessionStorage.
    }

    const handlePrefillEvent = (event: Event) => {
      const customEvent = event as CustomEvent<ScorecardPrefillDetail>;
      applyPrefill(customEvent.detail ?? null);
    };

    window.addEventListener(SCORECARD_PREFILL_EVENT, handlePrefillEvent);
    return () => {
      window.removeEventListener(SCORECARD_PREFILL_EVENT, handlePrefillEvent);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const body: Record<string, string> = {
        email,
        project,
        website,
      };
      if (projectType) body.projectType = projectType;
      if (budgetRange) body.budgetRange = budgetRange;
      if (diagnosticSummary) body.diagnosticSummary = diagnosticSummary;

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setError(
          data?.error ||
            "No pudimos enviar tu mensaje. Intenta nuevamente o escribe a contacto@studiocoders.dev."
        );
        return;
      }

      setEmail("");
      setProject("");
      setWebsite("");
      setProjectType("");
      setBudgetRange("");
      setDiagnosticSummary("");
      setDiagnosticBadge("");
      try {
        window.sessionStorage.removeItem(SCORECARD_PREFILL_STORAGE_KEY);
      } catch {
        // Ignore storage cleanup errors.
      }
      setRedirectCancelled(false);
      setRedirectSeconds(3);
      setSubmitted(true);
    } catch {
      setError(
        "Error de conexión al enviar el mensaje. Intenta nuevamente o escribe a contacto@studiocoders.dev."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contacto"
      className="border-t border-[#2e3340]/60 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="max-w-2xl sc-section-flow">
          <span className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">
            Contacto Directo
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#edeff4] sm:text-5xl">
            Construyamos tu próximo sistema.
          </h2>
          <p className="mt-4 font-serif text-lg text-[#949aab]">
            Agenda una sesión técnica de 20 minutos con un desarrollador senior.
            Analizamos la viabilidad de tu idea y te entregamos un presupuesto
            cerrado en 48 horas hábiles.
          </p>
        </div>

        <div className="mt-12 rounded-xl border border-[#2e3340] bg-[#1c1f28]/60 p-7 sm:p-10 sc-card-flow sc-surface-glow">
          {submitted ? (
            <div className="sc-starting-reveal rounded-lg border border-[#6366f1]/40 bg-[#6366f1]/10 p-7 sm:p-8">
              <div className="text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#4f46e5] text-white mb-4">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <path
                      className="sc-check-draw"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#edeff4]">
                  Solicitud recibida
                </h3>
                <p className="mt-2 text-sm text-[#9ea5b8] max-w-md mx-auto">
                  Esto es exactamente lo que ocurrirá en las próximas 24 a 48
                  horas hábiles:
                </p>
              </div>

              <ol className="mt-6 space-y-2.5 rounded-lg border border-[#2e3340] bg-[#14161c]/80 p-4 font-mono text-xs text-[#edeff4] text-left">
                <li>
                  <span className="text-[#818cf8]">01.</span> Un ingeniero
                  senior revisa directamente tu requerimiento (sin vendedores).
                </li>
                <li>
                  <span className="text-[#818cf8]">02.</span> Te escribimos para
                  coordinar la sesión técnica de alcance (20 min).
                </li>
                <li>
                  <span className="text-[#818cf8]">03.</span> En 48 horas
                  hábiles tras la sesión recibes arquitectura y presupuesto
                  cerrado en USD.
                </li>
              </ol>

              <div className="mt-6 flex flex-col items-center gap-3">
                {!redirectCancelled && redirectSeconds !== null ? (
                  <p
                    aria-live="polite"
                    className="font-mono text-xs text-[#c7d2fe] text-center"
                  >
                    Te estamos llevando a nuestra agenda directa en{" "}
                    <span className="font-semibold text-white">
                      {redirectSeconds}s
                    </span>{" "}
                    para que elijas tu horario ahora...
                  </p>
                ) : null}

                <a
                  href={BOOKING_URL}
                  className="inline-flex h-11 items-center justify-center rounded-md bg-[#4f46e5] px-5 font-mono text-xs font-semibold tracking-wide text-white transition-all hover:bg-[#4338ca]"
                >
                  Elegir horario ahora (20 min) →
                </a>

                <div className="flex flex-wrap items-center justify-center gap-4">
                  {!redirectCancelled && redirectSeconds !== null ? (
                    <button
                      type="button"
                      onClick={() => {
                        setRedirectCancelled(true);
                        setRedirectSeconds(null);
                      }}
                      className="font-mono text-xs text-[#9ea5b8] underline hover:text-white"
                    >
                      Quedarme en esta página
                    </button>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setRedirectSeconds(null);
                      setRedirectCancelled(false);
                    }}
                    className="font-mono text-xs text-[#818cf8] underline hover:text-white"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  type="text"
                  id="website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {diagnosticSummary ? (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#6366f1]/40 bg-[#6366f1]/10 px-4 py-3">
                  <div className="font-mono text-xs text-[#edeff4]">
                    <span className="text-[#818cf8] uppercase tracking-wider">
                      Diagnóstico 30 Días adjuntado:
                    </span>{" "}
                    <span>{diagnosticBadge || diagnosticSummary}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDiagnosticSummary("");
                      setDiagnosticBadge("");
                    }}
                    className="font-mono text-[11px] text-[#9ea5b8] underline hover:text-white"
                  >
                    Quitar
                  </button>
                </div>
              ) : null}

              <div>
                <label
                  htmlFor="email"
                  className="block font-mono text-xs uppercase tracking-wider text-[#9ea5b8]"
                >
                  Correo corporativo
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@empresa.com"
                  className="mt-2 block w-full rounded-md border border-[#2e3340] bg-[#14161c] px-4 py-3 font-mono text-sm text-[#edeff4] placeholder-[#9ea5b8]/80 transition-colors focus:border-[#6366f1] focus:outline-none focus:ring-1 focus:ring-[#6366f1]"
                />
              </div>

              {/* Optional 1-click ANUM selector: Project Type */}
              <fieldset>
                <legend className="block font-mono text-xs uppercase tracking-wider text-[#9ea5b8]">
                  Tipo de proyecto{" "}
                  <span className="normal-case text-[#949aab]">(opcional)</span>
                </legend>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {CONTACT_PROJECT_TYPES.map((option) => {
                    const selected = projectType === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          setProjectType(selected ? "" : option)
                        }
                        className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818cf8] ${
                          selected
                            ? "border-[#818cf8] bg-[#4f46e5] text-white"
                            : "border-[#2e3340] bg-[#14161c] text-[#9ea5b8] hover:border-[#6366f1]/60 hover:text-[#edeff4]"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Optional 1-click ANUM selector: Budget Range USD */}
              <fieldset>
                <legend className="block font-mono text-xs uppercase tracking-wider text-[#9ea5b8]">
                  Rango de inversión USD{" "}
                  <span className="normal-case text-[#949aab]">(opcional)</span>
                </legend>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {CONTACT_BUDGET_RANGES.map((option) => {
                    const selected = budgetRange === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          setBudgetRange(selected ? "" : option)
                        }
                        className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818cf8] ${
                          selected
                            ? "border-[#818cf8] bg-[#4f46e5] text-white"
                            : "border-[#2e3340] bg-[#14161c] text-[#9ea5b8] hover:border-[#6366f1]/60 hover:text-[#edeff4]"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="project"
                  className="block font-mono text-xs uppercase tracking-wider text-[#9ea5b8]"
                >
                  ¿Qué necesitas construir?
                </label>
                <textarea
                  id="project"
                  name="project"
                  required
                  rows={4}
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  placeholder="¿Qué estás tratando de construir, y qué tiene que hacer?"
                  className="mt-2 block w-full rounded-md border border-[#2e3340] bg-[#14161c] px-4 py-3 font-sans text-sm text-[#edeff4] placeholder-[#9ea5b8]/80 transition-colors focus:border-[#6366f1] focus:outline-none focus:ring-1 focus:ring-[#6366f1]"
                />
              </div>

              {error ? (
                <div
                  role="alert"
                  className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 font-mono text-xs text-red-200"
                >
                  {error}
                </div>
              ) : null}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full h-12 items-center justify-center rounded-md bg-[#4f46e5] px-6 font-mono text-sm font-semibold tracking-wide text-white transition-all hover:bg-[#4338ca] hover:shadow-[0_0_25px_rgba(79,70,229,0.4)] disabled:opacity-50 active:scale-[0.99]"
                >
                  {loading
                    ? "Enviando..."
                    : "Solicitar llamada técnica (20 min)"}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 pt-2 font-mono text-xs text-[#9ea5b8]">
                <span>O escríbenos directamente a:</span>
                <a
                  href="mailto:contacto@studiocoders.dev"
                  className="text-[#818cf8] hover:underline"
                >
                  contacto@studiocoders.dev
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
