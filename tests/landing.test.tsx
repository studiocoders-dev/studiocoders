import React from "react";
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect, vi } from "vitest";

vi.mock("next/font/google", () => ({
  Archivo: () => ({ variable: "--font-archivo", className: "font-archivo" }),
  Newsreader: () => ({ variable: "--font-newsreader", className: "font-newsreader" }),
  IBM_Plex_Mono: () => ({ variable: "--font-mono", className: "font-mono" }),
}));

import { renderToStaticMarkup } from "react-dom/server";
import Home from "../src/app/page";
import { metadata } from "../src/app/layout";

describe("Studio Coders Landing Page & Architecture Suite", () => {
  const html = renderToStaticMarkup(React.createElement(Home));

  describe("Gate 4 Compliance: Core Value Proposition & Copy", () => {
    it("renders the primary headline promising 30-day delivery", () => {
      expect(html).toContain(
        "Lanzamos tu aplicación web o Agente de IA en 30 días."
      );
    });

    it("renders the Santiago, Chile geographical badge", () => {
      expect(html).toContain(
        "Santiago de Chile · Ingeniería Ágil para Latinoamérica &amp; Global"
      );
    });

    it("renders the editorial subhead clarifying real production vs demo/mockup", () => {
      expect(html).toContain("Sin maquetas ni promesas en papel");
      expect(html).toContain(
        "Una versión real, desplegada con base de datos y pagos, que tú y tu equipo pueden abrir y usar el día treinta."
      );
      expect(html).toContain("Después iteramos contigo cada semana.");
      expect(html.toLowerCase()).not.toContain("sprint");
    });

    it("renders the primary CTA with prompt to tell project and 30-day nav anchor", () => {
      expect(html).toContain("Cotizar proyecto en 20 minutos");
      expect(html).toContain("Método 30 Días");
      expect(html).toContain("30 Días en producción");
    });
  });

  describe("Services Section: Qué Construimos (6 Soluciones)", () => {
    it("renders the section header and all 6 business solutions", () => {
      expect(html).toContain("Qué Construimos");
      expect(html).toContain("Seis soluciones, descritas por lo que resuelven.");
      expect(html).toContain("Diagnóstico de procesos e IA (100% descontable)");
      expect(html).toContain("Automatización de procesos operativos (Piloto 7–14 días)");
      expect(html).toContain("Agentes de IA conectados a tus sistemas internos y WhatsApp");
      expect(html).toContain("Sistemas internos y software a medida");
      expect(html).toContain("Aplicaciones móviles y Web Apps instalables (PWA)");
      expect(html).toContain("Fase 2");
      expect(html).toContain("Sitios web y plataformas que cargan al instante");
    });
  });

  describe("Technical Diagnosis: Cuatro decisiones que descarrilan un proyecto de software", () => {
    it("renders the section header and the 4 critical decision pitfalls", () => {
      expect(html).toContain("Diagnóstico Técnico");
      expect(html).toContain("Cuatro decisiones que descarrilan un proyecto de software.");
      expect(html).toContain("Priorizar el presupuesto más bajo");
      expect(html).toContain("Fijar un precio cerrado sin dimensionar el alcance técnico");
      expect(html).toContain("Aceptar meses de desarrollo a oscuras sin despliegues reales");
      expect(html).toContain("Poner intermediarios entre tu visión y los desarrolladores");
    });
  });

  describe("Audit Guarantees: Qué puedes verificar tú mismo", () => {
    it("renders the section header and the 4 objective technical commitments", () => {
      expect(html).toContain("Garantías Técnicas");
      expect(html).toContain("Qué puedes verificar tú mismo.");
      expect(html).toContain("Core Web Vitals en verde, medido en móvil");
      expect(html).toContain("Accesibilidad web WCAG 2.1 AA");
      expect(html).toContain("Cero dependencias cautivas ni vendor lock-in");
      expect(html).toContain("Pruebas automatizadas y CI/CD en verde");
    });
  });

  describe("Public Code: Open-source Proof of Work", () => {
    it("renders the section header and the public open-source package links", () => {
      expect(html).toContain("Código Público");
      expect(html).toContain("Audita nuestro estándar de ingeniería directamente en el código fuente.");
      expect(html).toContain("@studiocoders/webhook-verifier");
      expect(html).toContain("studiocoders-dev/webhook-verifier");
      expect(html).toContain("https://www.npmjs.com/package/@studiocoders/webhook-verifier");
      expect(html).toContain("https://github.com/studiocoders-dev/webhook-verifier");
      expect(html).toContain("TypeScript Strict");
      expect(html).toContain("100% Test Coverage");
    });
  });

  describe("The 30-Day Process Timeline", () => {
    it("includes all milestones: Día 0, Día 2, Día 15, Día 30 and Cada semana", () => {
      expect(html).toContain("Día 0");
      expect(html).toContain("Día 2");
      expect(html).toContain("Día 15");
      expect(html).toContain("Día 30");
      expect(html).toContain("Cada semana");
    });

    it("explains why 30 days is possible with senior engineering and AI acceleration", () => {
      expect(html).toContain("¿Cómo logramos entregar en 30 días?");
      expect(html).toContain("Un stack consolidado que dominamos");
      expect(html).toContain("Trato directo con ingeniero senior");
      expect(html).toContain("Aceleración por IA con rigor humano");
      expect(html).toContain("Propiedad total de código y cloud");
    });
  });

  describe("Canonical Portfolio Verification", () => {
    it("showcases Whagil IA with distributed architecture details", () => {
      expect(html).toContain("Whagil IA");
      expect(html).toContain("BullMQ + Redis");
      expect(html).toContain("WebSockets");
    });

    it("showcases Whalinkbot as async cloud motor for WhatsApp", () => {
      expect(html).toContain("Whalinkbot");
      expect(html).toContain("Motor Cloud Asíncrono · WhatsApp");
    });

    it("showcases Infra Manager Pro with 33,000 LOC ERP", () => {
      expect(html).toContain("Infra Manager Pro");
      expect(html).toContain("33,000+ Líneas de Código");
    });

    it("showcases Servitecnology E-Commerce with Astro + Supabase headless architecture", () => {
      expect(html).toContain("Servitecnology E-Commerce");
      expect(html).toContain("Astro Headless SSG/SSR");
      expect(html).toContain("Supabase Realtime Cloud");
    });

    it("showcases EA Estampa with Next.js + WhatsApp AI automation", () => {
      expect(html).toContain("EA Estampa");
      expect(html).toContain("eaestampa.com");
      expect(html).toContain("NEXT.JS + WHATSAPP AI");
    });
  });

  describe("Strict Brand & Positioning Guardrails (Unbreakable Rules)", () => {
    it("displays official B2B operating entity with commercial brand, legal name, and RUT in three lines", () => {
      expect(html).toContain("Studio Coders Dev");
      expect(html).toContain(
        "Operado por JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L. (RUT: 77.709.717-2)"
      );
      expect(html).toContain(
        "Contratos internacionales de exportación · Facturación B2B en USD"
      );
    });

    it("displays the official corporate email and zero public gmail mentions", () => {
      expect(html).toContain("contacto@studiocoders.dev");
      expect(html).not.toContain("studiocoders.dev@gmail.com");
    });

    it("renders all official social media links in the footer with accessible labels and canonical LinkedIn URL", () => {
      expect(html).toContain('aria-label="Redes sociales de Studio Coders"');
      const expectedSocials = [
        { href: "https://github.com/studiocoders-dev", label: "GitHub de Studio Coders" },
        { href: "https://www.linkedin.com/company/studiocoders-dev", label: "LinkedIn de Studio Coders" },
        { href: "https://www.instagram.com/studiocoders.dev/", label: "Instagram de Studio Coders" },
        { href: "https://www.tiktok.com/@studio.coders.dev", label: "TikTok de Studio Coders" },
        { href: "https://www.youtube.com/@studiocoders_dev", label: "YouTube de Studio Coders" },
        { href: "https://www.facebook.com/profile.php?id=61596931944110", label: "Facebook de Studio Coders" },
      ];
      for (const social of expectedSocials) {
        expect(html).toContain(social.href);
        expect(html).toContain(`aria-label="${social.label}"`);
      }
      expect(html).not.toContain("viewAsMember=true");
    });

    it("strictly contains ZERO occurrences of the word boutique", () => {
      const lowerHtml = html.toLowerCase();
      expect(lowerHtml).not.toContain("boutique");
    });

    it("strictly contains ZERO occurrences of the phrase 'de fantasía'", () => {
      const lowerHtml = html.toLowerCase();
      expect(lowerHtml).not.toContain("de fantasía");
      expect(lowerHtml).not.toContain("de fantasia");
    });

    it("strictly contains ZERO forbidden references to informal payment rails or local currencies", () => {
      const lowerHtml = html.toLowerCase();
      expect(lowerHtml).not.toContain("bolívar");
      expect(lowerHtml).not.toContain("bolivares");
      expect(lowerHtml).not.toContain("pago móvil");
      expect(lowerHtml).not.toContain("pagomovil");
      expect(lowerHtml).not.toContain("tasa bcv");
    });

    it("strictly contains ZERO references to hardware support or repair", () => {
      const lowerHtml = html.toLowerCase();
      expect(lowerHtml).not.toContain("reparación de pc");
      expect(lowerHtml).not.toContain("servicio técnico de computadoras");
      expect(lowerHtml).not.toContain("cctv");
      expect(lowerHtml).not.toContain("repuestos de hardware");
    });
  });

  describe("SEO & AEO Metadata Verification", () => {
    it("defines valid OpenGraph and Twitter title and descriptions in layout", () => {
      expect(metadata.title).toBe("studiocoders.dev — De la Idea a Producción en 30 Días");
      expect(metadata.description).toContain("Santiago de Chile");
      expect(metadata.description).toContain("30 días");
      expect(metadata.description).toContain("ingeniero senior");
    });

    it("includes both atomic FAQ questions for entity and canonical portfolio", () => {
      expect(html).toContain("¿Qué es Studio Coders y quién respalda su operación técnica y legal?");
      expect(html).toContain("JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L. (RUT 77.709.717-2)");
      expect(html).toContain("¿Qué plataformas y proyectos en producción respaldan la ingeniería de Studio Coders?");
      expect(html).toContain("https://whagil.com");
      expect(html).toContain("https://whalinkbot.com");
      expect(html).toContain("https://inframanagerpro.com");
      expect(html).toContain("https://servitecnology.com");
      expect(html).toContain("https://eaestampa.com");
      expect(html).toContain("EA Estampa (eaestampa.com)");
      expect(html).toContain("cotizaciones y atención automatizadas 24/7 vía WhatsApp impulsadas por IA");
    });
  });

  describe("Pro Section Animations & Motion Accessibility Guardrails (Spec 014)", () => {
    const globalsCss = fs.readFileSync(
      path.join(process.cwd(), "src/app/globals.css"),
      "utf-8"
    );

    it("renders scroll progress bar, lifecycle animation classes and smooth details hooks across sections", () => {
      expect(html).toContain("sc-scroll-progress");
      expect(html).toContain("sc-hero-exit");
      expect(html).toContain("sc-section-flow");
      expect(html).toContain("sc-card-flow");
      expect(html).toContain("sc-row-flow");
      expect(html).toContain("sc-details");
      expect(html).toContain("sc-surface-glow");
      expect(html).toContain("sc-nav-link");
    });

    it("enforces reduced-motion opt-in, progressive feature detection and smooth intrinsic sizing in globals.css", () => {
      expect(globalsCss).toContain("@media (prefers-reduced-motion: no-preference)");
      expect(globalsCss).toContain("@supports ((animation-timeline: view()) and (animation-range: entry))");
      expect(globalsCss).toContain("interpolate-size: allow-keywords");
      expect(globalsCss).toContain("transition-behavior: allow-discrete");
      expect(globalsCss).toContain("cubic-bezier(0.22, 1, 0.36, 1)");
    });

    it("includes horizontal padding on FAQ details and public verification links in AuditGuarantees", () => {
      expect(html).toContain("sc-details sc-row-flow py-6 px-5 -mx-5");
      expect(html).toContain("https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fwww.studiocoders.dev%2F");
      expect(html).toContain("Auditar Core Web Vitals en PageSpeed");
      expect(html).toContain("Auditar Accesibilidad 100/100 en PageSpeed");
    });

    it("keeps GPU-composited animations without filter: blur on scroll-animated elements", () => {
      const css = fs.readFileSync(path.resolve(process.cwd(), "src/app/globals.css"), "utf-8");
      const motionCtrl = fs.readFileSync(
        path.resolve(process.cwd(), "src/components/MotionController.tsx"),
        "utf-8"
      );
      expect(css).not.toContain("filter: blur");
      expect(motionCtrl).not.toContain("filter: blur");
    });
  });

  describe("Commercial Conversion Sections & PageSpeed/Animation Parity (Spec 016)", () => {
    it("renders ImpactMetrics KPI section with 30, 5%, +5 and strictly zero +100 claims", () => {
      expect(html).toContain('id="metricas"');
      expect(html).toContain("Métricas de Ejecución");
      expect(html).toContain(
        "Construimos plataformas de software y aplicaciones móviles listas para escalar."
      );
      expect(html).toContain("Días para entregar tu proyecto");
      expect(html).toContain("Inversión inicial para arrancar");
      expect(html).toContain("Años de experiencia en ingeniería");
      expect(html).toContain(">30<");
      expect(html).toContain(">5%<");
      expect(html).toContain(">+5<");
      expect(html).not.toContain("+100");
    });

    it("renders CommercialGuarantees multi-industry section with 6 paraphrased cards starting at +5 años", () => {
      expect(html).toContain('id="respaldo"');
      expect(html).toContain(
        "Especialistas en desarrollo de software a medida para múltiples industrias."
      );
      expect(html).toContain("logística, salud, finanzas, comercio y operaciones");
      expect(html).toContain("+5 años de experiencia");
      expect(html).toContain("Arrancas con solo el 5%");
      expect(html).toContain("45% al aprobar Staging");
      expect(html).toContain("50% al pasar a Producción");
      expect(html).toContain("Entrega en 30 días");
      expect(html).toContain("100% a tu nombre");
      expect(html).toContain("1 año de soporte incluido");
      expect(html).toContain("Garantía técnica, estabilidad y corrección de fallos");
      expect(html).toContain("Cero vendor lock-in");
      expect(html).toContain("06.");
      expect(html).not.toContain("+100 proyectos exitosos");
      expect(html).not.toContain("más de una década");
    });

    it("renders QuickStepsCTA 3-step pre-closing funnel before contact form", () => {
      expect(html).toContain('id="como-empezar"');
      expect(html).toContain("Lo hacemos realidad en 3 simples pasos.");
      expect(html).toContain("Paso 01");
      expect(html).toContain("Paso 02");
      expect(html).toContain("Paso 03");
      expect(html).toContain("Diagnóstico técnico en 20 minutos");
      expect(html).toContain("Propuesta cerrada e inicio con 5%");
      expect(html).toContain("Lanzamiento llave en mano en 30 días");
    });

    it("registers all new section IDs in MotionController and eliminates animated box-shadow in globals.css", () => {
      const motionCtrl = fs.readFileSync(
        path.resolve(process.cwd(), "src/components/MotionController.tsx"),
        "utf-8"
      );
      const css = fs.readFileSync(
        path.resolve(process.cwd(), "src/app/globals.css"),
        "utf-8"
      );
      expect(motionCtrl).toContain('"metricas"');
      expect(motionCtrl).toContain('"respaldo"');
      expect(motionCtrl).toContain('"como-empezar"');
      expect(css).not.toContain("box-shadow 0.28s");
      expect(css).not.toContain("0 14px 36px -12px");
      expect(css).not.toContain("0 18px 42px -12px");
    });

    it("keeps all 3 new sections as pure Server Components with GPU motion classes and decorative icon aria-hidden", () => {
      const files = [
        "src/components/ImpactMetrics.tsx",
        "src/components/CommercialGuarantees.tsx",
        "src/components/QuickStepsCTA.tsx",
      ];
      for (const file of files) {
        const src = fs.readFileSync(path.resolve(process.cwd(), file), "utf-8");
        expect(src).not.toContain("use client");
        expect(src).toContain("sc-section-flow");
        expect(src).toContain("sc-card-flow");
        expect(src).toContain("--stagger-index");
      }
      const commercialSrc = fs.readFileSync(
        path.resolve(process.cwd(), "src/components/CommercialGuarantees.tsx"),
        "utf-8"
      );
      expect(commercialSrc).toContain('aria-hidden="true"');
    });
  });

  describe("Conversion Optimization under 7 Marketing Skills (Spec 027)", () => {
    it("unifies quotation SLA to 48 horas hábiles and removes the 24-hour contradiction", () => {
      expect(html).toContain("48 horas hábiles");
      expect(html.toLowerCase()).not.toContain("en menos de 24 horas");
    });

    it("renders transitional Hero CTA to #diagnostico and ethical scarcity B2B anchor", () => {
      expect(html).toContain('href="#diagnostico"');
      expect(html).toContain("¿Cabe en 30 días? Haz el test (2 min)");
      expect(html).toContain("Proyectos B2B desde $2.500 USD");
      expect(html).toContain("Cupo real: 2 proyectos nuevos en paralelo por mes");
    });

    it("embeds interactive ViabilityScorecard (#diagnostico) and registers it in MotionController", () => {
      expect(html).toContain('id="diagnostico"');
      expect(html).toContain("¿Tu proyecto cabe en 30 días? Descúbrelo con honestidad técnica.");
      expect(html).toContain("¿Qué necesitas construir?");
      expect(html).toContain("Test 30 Días");

      const motionCtrl = fs.readFileSync(
        path.resolve(process.cwd(), "src/components/MotionController.tsx"),
        "utf-8"
      );
      expect(motionCtrl).toContain('"diagnostico"');
    });

    it("reinforces Day-15 Staging risk reversal, Value Stack, and mobile business impact", () => {
      expect(html).toContain(
        "Si al Día 15 en Staging no ves tus flujos núcleo operando con datos reales, no liberas el 45% hasta aprobarlo."
      );
      expect(html).toContain("Value Stack incluido:");
      expect(html).toContain("Máximo 2 proyectos en paralelo por mes");
      expect(html).toContain(
        "para que tus anuncios y clientes en celular no abandonen antes de cargar"
      );
    });

    it("renders optional 1-click ANUM qualification selectors in ContactForm", () => {
      expect(html).toContain("Tipo de proyecto");
      expect(html).toContain("Rango de inversión USD");
      expect(html).toContain("Diagnóstico / Automatización de procesos");
      expect(html).toContain("$350 – $1.500 (Diagnóstico / Piloto)");
      expect(html).toContain("$2.500 – $5.000");
      expect(html).toContain("$5.000 – $12.000");
      expect(html).toContain("+$12.000");
      expect(html).toContain("Por definir");
    });
  });

  describe("Value Ladder & AI Services Expansion (Spec 028)", () => {
    it("renders OfferLadder (#modalidades) with 3 progressive B2B tiers and scoped monthly support", () => {
      expect(html).toContain('id="modalidades"');
      expect(html).toContain("Modalidades de Entrada");
      expect(html).toContain("Empieza por el paso con mayor retorno para tu empresa.");
      expect(html).toContain("Nivel 01");
      expect(html).toContain("Nivel 02");
      expect(html).toContain("Nivel 03");
      expect(html).toContain("100% descontable");
      expect(html).toContain("Desde $350 – $500 USD");
      expect(html).toContain("7 a 14 días");
      expect(html).toContain("Desde $900 – $1.500 USD");
      expect(html).toContain("Programa MVP 30 Días");
      expect(html).toContain("horas y alcance acotados por escrito");
    });

    it("registers #modalidades in MotionController and keeps OfferLadder as a pure Server Component", () => {
      const motionCtrl = fs.readFileSync(
        path.resolve(process.cwd(), "src/components/MotionController.tsx"),
        "utf-8"
      );
      const offerLadderSrc = fs.readFileSync(
        path.resolve(process.cwd(), "src/components/OfferLadder.tsx"),
        "utf-8"
      );
      expect(motionCtrl).toContain('"modalidades"');
      expect(offerLadderSrc).not.toContain("use client");
      expect(offerLadderSrc).toContain("sc-section-flow");
      expect(offerLadderSrc).toContain("sc-card-flow");
      expect(offerLadderSrc).toContain("--stagger-index");
      expect(offerLadderSrc).toContain('aria-hidden="true"');
    });

    it("updates Hero anchor and FAQ with Diagnosis and Pilot options without breaking brand guardrails", () => {
      expect(html).toContain("Diagnóstico desde $350 USD (descontable)");
      expect(html).toContain("Pilotos 7–14 días");
      expect(html).toContain(
        "¿Puedo empezar con un diagnóstico o piloto pequeño antes de invertir en un sistema completo?"
      );
    });
  });

  describe("Contact Form Direct Booking Redirect (Spec 029)", () => {
    it("configures official whagil booking URL with controlled same-tab redirect and cancel option", () => {
      const contactFormSrc = fs.readFileSync(
        path.resolve(process.cwd(), "src/components/ContactForm.tsx"),
        "utf-8"
      );
      expect(contactFormSrc).toContain(
        "https://whagil.com/booking/0ce5551e-0a1e-49de-992b-f91e77783431?service=bcc06edb-9281-4272-a46c-82aedb3d9fd6"
      );
      expect(contactFormSrc).toContain("window.location.assign(BOOKING_URL)");
      expect(contactFormSrc).toContain("Elegir horario ahora (20 min)");
      expect(contactFormSrc).toContain("Quedarme en esta página");
    });
  });
});
