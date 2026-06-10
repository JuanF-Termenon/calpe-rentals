# Calpe Rentals

Software de gestión de alquileres vacacionales para Calpe y la Costa Blanca.

## Funcionalidades (MVP)

- **Panel de control** — resumen de propiedades, reservas e ingresos
- **Propiedades** — ficha por apartamento (acceso, WiFi, tarifas)
- **Reservas** — huéspedes, fechas, origen (Airbnb, Booking, directo)
- **Calendario** — ocupación visual de 14 días
- **WhatsApp** — plantillas automáticas en ES, EN y DE
- **Stripe** — suscripciones Starter / Pro / Enterprise
- **Limpieza** — tareas vinculadas a reservas (esquema DB listo)

## Inicio rápido

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Sin configurar Supabase verás el **modo demo** con datos de Calpe.

## Configurar Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com)
2. Copia URL y anon key a `.env.local`
3. Ejecuta el SQL en `supabase/migrations/001_initial_schema.sql`
4. En Authentication → URL Configuration, añade `http://localhost:3000/auth/callback`

## Configurar Stripe

1. Crea productos/precios en [stripe.com](https://stripe.com) (29 €, 59 €, 149 €/mes)
2. Copia los `price_id` a `.env.local`
3. Webhook: `POST /api/stripe/webhook` con eventos `checkout.session.completed` y `customer.subscription.deleted`

## Configurar WhatsApp

**Opción A — Meta Cloud API** (recomendada):
- Crea app en [developers.facebook.com](https://developers.facebook.com)
- Activa WhatsApp Business API
- Copia `WHATSAPP_ACCESS_TOKEN` y `WHATSAPP_PHONE_NUMBER_ID`

**Opción B — Twilio**:
- Cuenta en [twilio.com](https://twilio.com) con WhatsApp Sandbox o número verificado

En desarrollo, los mensajes se simulan en consola si no hay credenciales.

## Modelo de negocio (Calpe)

| Plan | Precio | Propiedades | Tu margen con clientes |
|------|--------|-------------|------------------------|
| Starter | 29 €/mes | 5 | Cobra 30–40 €/piso a gestoras |
| Pro | 59 €/mes | 20 | Ideal para gestoras medianas |
| Enterprise | 149 €/mes | Ilimitado | Grandes carteras |

**Ejemplo:** 15 propiedades × 35 €/mes = **525 €/mes** de ingresos. Coste Pro: 59 €. **Margen: ~466 €/mes**.

## Próximos pasos

- [ ] Formularios CRUD (crear/editar propiedades y reservas)
- [ ] Sincronización iCal con Airbnb/Booking
- [ ] App móvil para equipo de limpieza
- [ ] Check-in digital con código QR
- [ ] Facturación automática a propietarios

## Estructura

```
src/
├── app/              # Páginas y API routes
├── components/       # UI y dashboard
├── lib/              # Supabase, Stripe, WhatsApp
└── types/            # Tipos TypeScript
supabase/migrations/  # Esquema PostgreSQL
```
