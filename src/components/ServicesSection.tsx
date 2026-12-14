import React from "react";

export function ServicesSection() {
  const services = [
    {
      title: "Diagnóstico de procesos e IA (100% descontable)",
      description:
        "Mapeamos un flujo real de punta a punta —del primer contacto al cobro— para detectar dónde se pierden ventas u horas y priorizar 3 mejoras con retorno medible. Si una tarea no necesita IA, te lo decimos con honestidad; si implementas con nosotros, el diagnóstico se descuenta íntegro.",
    },
    {
      title: "Automatización de procesos operativos (Piloto 7–14 días)",
      description:
        "Seguimiento automático de cotizaciones abiertas sin duplicados, recordatorios, conciliación y sincronización entre CRM, planillas, pagos y contabilidad. Una sola vez, bien estructurado, sin que nadie vuelva a tipear los mismos datos.",
    },
    {
      title: "Agentes de IA conectados a tus sistemas internos y WhatsApp",
      description:
        "Asistentes que leen tu inventario, historial de pedidos o CRM, responden consultas frecuentes, preparan borradores de cotización y derivan a tu equipo las decisiones críticas con aprobación humana.",
    },
    {
      title: "Sistemas internos y software a medida",
      description:
        "Paneles operativos, reportería y facturación en producción en 30 días. Ese flujo crítico de trabajo que hoy vive en una planilla que entiende una sola persona.",
    },
    {
      title: "Aplicaciones móviles y Web Apps instalables (PWA)",
      description:
        "En 30 días sales operando en teléfonos reales con una Web App instalable (PWA) de alto rendimiento. La publicación nativa en App Store y Google Play se planifica en Fase 2 según los tiempos de revisión de cada tienda.",
    },
    {
      title: "Sitios web y plataformas que cargan al instante",
      description:
        "Donde la velocidad es la característica principal y no algo que se optimiza al final. Rendimiento medido en dispositivos móviles (< 0.8s), publicado en la nube y auditable por ti en cualquier momento.",
    },
  ];

  return (
    <section id="servicios" className="border-t border-[#2e3340]/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl sc-section-flow">
          <span className="font-mono text-xs uppercase tracking-widest text-[#818cf8]">
            Qué Construimos
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#edeff4] sm:text-5xl">
            Seis soluciones, descritas por lo que resuelven.
          </h2>
        </div>

        {/* Services List */}
        <div className="mt-14 divide-y divide-[#2e3340]">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group sc-row-flow grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:gap-8 transition-colors hover:bg-[#1c1f28]/40 px-3 -mx-3 rounded-md"
              style={{ "--stagger-index": idx } as React.CSSProperties}
            >
              <div className="sm:col-span-5">
                <span className="font-mono text-xs text-[#818cf8] block mb-1 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#a5b4fc]">
                  0{idx + 1}.
                </span>
                <h3 className="text-xl font-bold tracking-tight text-[#edeff4] group-hover:text-white transition-all duration-200 group-hover:translate-x-1">
                  {service.title}
                </h3>
              </div>
              <div className="sm:col-span-7">
                <p className="font-serif text-lg leading-relaxed text-[#949aab]">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
