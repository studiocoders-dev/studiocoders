# Feature Spec: Redirección Automática Post-Envío a Agenda Directa (`whagil.com/booking`)

> **Ubicación:** `.agents/specs/029-contact-booking-redirect.md`  
> **Estado:** Completado  
> **Fecha:** Diciembre 2026  
> **Referencia Plan Técnico:** [`.agents/plans/029-contact-booking-redirect.md`](../plans/029-contact-booking-redirect.md)

---

## 1. Contexto y Problema de Negocio / UX

Actualmente, cuando un prospecto completa el formulario de `#contacto` (`ContactForm.tsx`) y presiona `"Solicitar llamada técnica (20 min)"`, el sistema envía el correo vía `POST /api/contact` (Resend) y muestra una pantalla estática de confirmación. Sin embargo:

1. **Pérdida de momento caliente:** El prospecto que acaba de completar su diagnóstico y escribir su necesidad está en su pico máximo de intención; hacerlo esperar a un correo de coordinación posterior reduce la tasa de agendamiento efectivo.
2. **Dependencia de variable de entorno no configurada:** Aunque `ContactForm.tsx` ya contempla `NEXT_PUBLIC_BOOKING_URL`, no tiene configurada por defecto la URL oficial del portal de reservas de Studio Coders Dev en `whagil.com`, ni ejecuta redirección automática tras confirmar el envío del correo.

**Objetivo:**  
Conectar el flujo post-envío de `ContactForm.tsx` con el portal oficial de reservas (`https://whagil.com/booking/0ce5551e-0a1e-49de-992b-f91e77783431?service=bcc06edb-9281-4272-a46c-82aedb3d9fd6`) para que, **inmediatamente después de confirmarse el envío exitoso del correo** (`response.ok && data.ok`), el usuario vea confirmación visual clara y sea redirigido automáticamente a la agenda directa en la misma pestaña (sin bloqueo de popups), con botón de acceso inmediato y opción de cancelar redirección.

---

## 2. Alcance Funcional y Requisitos EARS

### 2.1 URL Oficial de Agenda por Defecto + Override por Entorno
- **WHEN** `ContactForm` resuelva la URL de agendamiento directo, **THE SYSTEM SHALL** usar `NEXT_PUBLIC_BOOKING_URL` si está definida como URL `https://` válida y, en su defecto, usar la URL oficial del portal de reservas de Studio Coders Dev: `https://whagil.com/booking/0ce5551e-0a1e-49de-992b-f91e77783431?service=bcc06edb-9281-4272-a46c-82aedb3d9fd6`.

### 2.2 Redirección Controlada Solo Tras Envío Exitoso del Correo
- **WHEN** `POST /api/contact` responda con éxito (`response.ok && data?.ok`), **THE SYSTEM SHALL**:
  1. Mantener intacto el envío previo del correo (nunca redirigir antes de recibir confirmación del endpoint ni en caso de error).
  2. Mostrar el bloque de confirmación `"Solicitud recibida"` junto con un aviso visible (`aria-live="polite"`) indicando que será redirigido automáticamente a la agenda directa en **3 segundos** para elegir su horario ahora.
  3. Ofrecer un CTA primario inmediato (`"Elegir horario ahora (20 min) →"`) apuntando a la URL de agenda y un botón accesible `"Quedarme en esta página"` para cancelar la redirección automática si el usuario lo prefiere.
  4. Al finalizar la cuenta regresiva (si el usuario no canceló), ejecutar la navegación en la misma pestaña (`window.location.assign(BOOKING_URL)`) para evitar bloqueos de ventanas emergentes en navegadores móviles y de escritorio.
- **IF** `POST /api/contact` falla o retorna error, **THE SYSTEM SHALL** mostrar el mensaje de error habitual y **NO** iniciar ninguna redirección.

### 2.3 Limpieza de Temporizadores y Accesibilidad
- **WHILE** la cuenta regresiva de redirección esté activa, **THE SYSTEM SHALL** limpiar correctamente los temporizadores si el usuario presiona `"Quedarme en esta página"`, `"Enviar otro mensaje"` o si el componente se desmonta.

---

## 3. Restricciones y Guardrails Innegociables

1. **Static Export (`output: "export"`):** Cambio 100% client-side dentro de `src/components/ContactForm.tsx`; cero rutas nuevas en `src/app/api/` y cero cambios en `functions/api/contact.ts`.
2. **Invariantes de Marca, SEO/AEO y Rendimiento:**
   - NO modificar `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts` ni `public/llms.txt`.
   - Cero librerías externas nuevas; impacto cero en LCP/CLS/INP.
   - Mantener intactos todos los selectores ANUM, prefill del Scorecard y tests vigentes.

---

## 4. Definition of Done (DoD) Checklist

- [x] `src/components/ContactForm.tsx` actualizado con la URL oficial de agenda en `whagil.com` como valor por defecto (con override vía `NEXT_PUBLIC_BOOKING_URL`).
- [x] Redirección automática controlada (cuenta regresiva de 3s en la misma pestaña tras `POST /api/contact` exitoso), botón de acceso inmediato y botón para cancelar redirección con limpieza de timers.
- [x] Cobertura de pruebas verificada y ampliada en `tests/landing.test.tsx`.
- [x] Gate 4 en verde: `npx tsc --noEmit`, `npm run lint`, `npm test` y `npm run build` con `0` errores.
