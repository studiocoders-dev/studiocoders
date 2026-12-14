import React from "react";
import { Compass, Rocket, Workflow } from "lucide-react";

export function OfferLadder() {
  const tiers = [
    {
      level: "Nivel 01",
      badge: "100% descontable",
      title: "Diagnóstico de Procesos e IA",
      timeline: "1 semana",
      price: "Desde $350 – $500 USD",
      summary:
        "Ideal si sabes que pierdes ventas u horas, pero aún no tienes claro qué automatizar primero ni qué sí amerita inteligencia artificial.",
      deliverables: [
        "Mapa completo de un proceso real (del primer contacto al cobro)",
        "3 mejoras priorizadas por impacto, esfuerzo y retorno estimado",
        "Presupuesto cerrado de la primera prueba — utilizable incluso si implementas por tu cuenta",
        "100% descontable si contratas la implementación con nosotros",
      ],
      ctaLabel: "Solicitar diagnóstico",
      ctaHref: "#contacto",
      featured: false,
      Icon: Compass,
    },
    {
      level: "Nivel 02",
      badge: "Retorno rápido",
      title: "Piloto de Automatización o Agente IA",
      timeline: "7 a 14 días",
      price: "Desde $900 – $1.500 USD",
      summary:
        "Un flujo operativo concreto en producción con impacto medible desde la primera semana, antes de escalar a un sistema completo.",
      deliverables: [
        "Seguimiento automático de cotizaciones abiertas sin duplicados, conciliación o sincronización entre herramientas",
        "O asistente de WhatsApp / agente interno conectado a inventario, historial o CRM con aprobación humana",
        "Pruebas con casos reales, manejo de excepciones y capacitación al equipo",
        "Soporte mensual opcional con horas y alcance acotados por escrito",
      ],
      ctaLabel: "Cotizar piloto",
      ctaHref: "#contacto",
      featured: false,
      Icon: Workflow,
    },
    {
      level: "Nivel 03",
      badge: "5% / 45% / 50%",
      title: "Programa MVP 30 Días",
      timeline: "30 días",
      price: "Desde $2.500 USD",
      summary:
        "El núcleo funcional de tu plataforma, ERP interno, SaaS, PWA o E-Commerce sub-segundo operando y facturando en producción.",
      deliverables: [
        "Arrancas con solo el 5% inicial y validas flujos reales en Staging al Día 15 antes de liberar el 45%",
        "Base de datos, autenticación, roles, pagos e IA desplegados en tu propia nube",
        "Repositorio 100% a tu nombre desde el commit 1 y cero vendor lock-in",
        "1 año completo de garantía técnica sobre el alcance entregado",
      ],
      ctaLabel: "Evaluar MVP 30 días",
      ctaHref: "#diagnostico",
      featured: true,
      Icon: Rocket,
    },
  ];

  return (
    <section
      id="modalidades"
      className="border-t border-[#2e3340]/60 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl sc-section-flow">
          <span className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">
            Modalidades de Entrada
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#edeff4] sm:text-5xl">
            Empieza por el paso con mayor retorno para tu empresa.
          </h2>
          <p className="mt-5 font-serif text-lg leading-relaxed text-[#949aab] sm:text-xl">
            No necesitas comprometer un desarrollo completo a ciegas. Puedes
            validar con un diagnóstico descontable, probar un piloto medible en
            7 a 14 días o lanzar tu plataforma completa en 30 días.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {tiers.map((tier, idx) => {
            const Icon = tier.Icon;
            return (
              <article
                key={tier.level}
                className={`group sc-card-flow sc-surface-glow flex flex-col justify-between rounded-xl border p-7 sm:p-8 transition-all hover:-translate-y-0.5 ${
                  tier.featured
                    ? "border-[#6366f1]/50 bg-[#1c1f28]/80 hover:border-[#818cf8]"
                    : "border-[#2e3340] bg-[#1c1f28]/50 hover:border-[#6366f1]/40 hover:bg-[#1c1f28]"
                }`}
                style={{ "--stagger-index": idx } as React.CSSProperties}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#2e3340] bg-[#14161c] text-[#818cf8] transition-colors group-hover:border-[#6366f1]/40">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span
                      className={`rounded border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider ${
                        tier.featured
                          ? "border-[#6366f1]/50 bg-[#6366f1]/15 text-[#a5b4fc]"
                          : "border-[#2e3340] bg-[#14161c] text-[#9ea5b8]"
                      }`}
                    >
                      {tier.badge}
                    </span>
                  </div>

                  <p className="mt-6 font-mono text-xs uppercase tracking-wider text-[#818cf8]">
                    {tier.level} · {tier.timeline}
                  </p>
                  <h3 className="mt-2 text-xl font-bold tracking-tight text-[#edeff4]">
                    {tier.title}
                  </h3>
                  <p className="mt-2 font-mono text-sm font-semibold text-[#edeff4]">
                    {tier.price}
                  </p>
                  <p className="mt-4 font-serif text-base leading-relaxed text-[#949aab]">
                    {tier.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#2e3340]/80 pt-5 text-sm leading-relaxed text-[#cbd0dc]">
                    {tier.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#818cf8]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-[#2e3340]/60">
                  <a
                    href={tier.ctaHref}
                    className={`inline-flex h-11 w-full items-center justify-center rounded-md px-4 font-mono text-xs font-semibold tracking-wide transition-all active:scale-[0.99] ${
                      tier.featured
                        ? "bg-[#4f46e5] text-white hover:bg-[#4338ca]"
                        : "border border-[#2e3340] bg-[#14161c] text-[#edeff4] hover:border-[#6366f1]/60 hover:bg-[#242835]"
                    }`}
                  >
                    {tier.ctaLabel} →
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
