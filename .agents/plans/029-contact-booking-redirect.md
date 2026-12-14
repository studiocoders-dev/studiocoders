# Plan Técnico: Redirección Automática Post-Envío a Agenda Directa (`whagil.com/booking`)

> **Ubicación:** `.agents/plans/029-contact-booking-redirect.md`  
> **Spec de Referencia:** [`.agents/specs/029-contact-booking-redirect.md`](../specs/029-contact-booking-redirect.md)  
> **Estado:** Completado

---

## 1. Resumen de Implementación

El cambio es quirúrgico y se concentra en `src/components/ContactForm.tsx`, preservando intacto el flujo actual de `POST /api/contact` (Cloudflare Pages Function + Resend) y evitando `window.open` (que suele ser bloqueado por Safari/Chrome en móvil cuando corre dentro de un callback `async`).

---

## 2. Archivos a Modificar

### `[MODIFY]` `src/components/ContactForm.tsx`
1. **Constante de URL oficial de agenda:**
   - Definir `DEFAULT_BOOKING_URL = "https://whagil.com/booking/0ce5551e-0a1e-49de-992b-f91e77783431?service=bcc06edb-9281-4272-a46c-82aedb3d9fd6"`.
   - Resolver `BOOKING_URL` priorizando `process.env.NEXT_PUBLIC_BOOKING_URL?.trim()` si empieza por `https://`, o usando `DEFAULT_BOOKING_URL` como fallback oficial.
2. **Estado de redirección controlada:**
   - `redirectSeconds: number | null` (inicialmente `null`; pasa a `3` cuando `POST /api/contact` retorna `ok: true`).
   - `redirectCancelled: boolean` (inicialmente `false`; si el usuario pulsa `"Quedarme en esta página"`, pasa a `true` y cancela la redirección).
3. **`useEffect` de cuenta regresiva:**
   - Cuando `submitted && !redirectCancelled && redirectSeconds !== null`:
     - Si `redirectSeconds <= 0`, ejecuta `window.location.assign(BOOKING_URL)`.
     - Si `redirectSeconds > 0`, programa un `setTimeout` de `1000ms` que decrementa `redirectSeconds` en `1` y limpia el timer en el cleanup.
4. **UI de confirmación (`submitted === true`):**
   - Mostrar banner compacto (`aria-live="polite"`) cuando la redirección está activa: `"Te estamos llevando a nuestra agenda directa en X s para que elijas tu horario ahora..."` con enlace inmediato `"Elegir horario ahora (20 min) →"` (`href={BOOKING_URL}`) y botón `"Quedarme en esta página"`.
   - Si el usuario cancela la redirección, mantener visible el botón `"Elegir horario ahora (20 min) →"` para que pueda entrar cuando desee.

### `[MODIFY]` `tests/landing.test.tsx`
- Agregar aserciones en un bloque `describe("Contact Form Direct Booking Redirect (Spec 029)")` verificando en el código fuente de `src/components/ContactForm.tsx`:
  - Presencia de la URL oficial `https://whagil.com/booking/0ce5551e-0a1e-49de-992b-f91e77783431?service=bcc06edb-9281-4272-a46c-82aedb3d9fd6`.
  - Uso de redirección en misma pestaña (`window.location.assign`) y opción de cancelar redirección (`Quedarme en esta página`).

---

## 3. Verificación (Gate 4)

```bash
npx tsc --noEmit
npm run lint
npm test
npm run build
```
Todos deben pasar con **0 errores** antes de cerrar el Spec 029 como `Completado`.
