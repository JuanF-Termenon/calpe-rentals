import Link from "next/link";
import {
  Building2,
  Calendar,
  MessageSquare,
  Sparkles,
  Check,
  ArrowRight,
  Waves,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PLANS } from "@/types/database";

const features = [
  {
    icon: Building2,
    title: "Multi-propiedad",
    description:
      "Gestiona todos tus apartamentos de Calpe desde un solo panel. Datos de acceso, WiFi y notas por propiedad.",
  },
  {
    icon: Calendar,
    title: "Calendario unificado",
    description:
      "Visualiza ocupación, evita solapamientos y coordina limpiezas automáticamente tras cada check-out.",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp automático",
    description:
      "Mensajes de confirmación, recordatorio de check-in y check-out en español, inglés y alemán.",
  },
  {
    icon: Sparkles,
    title: "Limpieza coordinada",
    description:
      "Asigna tareas a tu equipo de limpieza con horarios vinculados a cada reserva.",
  },
];

const planList = [
  { key: "starter" as const, popular: false },
  { key: "pro" as const, popular: true },
  { key: "enterprise" as const, popular: false },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 via-white to-amber-50/30">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
            <Waves className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold text-slate-900">Calpe Rentals</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900">
            Entrar
          </Link>
          <Link href="/register">
            <Button>Empezar gratis</Button>
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-20 pt-12 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-1.5 text-sm font-medium text-teal-800">
          <Waves className="h-4 w-4" />
          Hecho para gestoras de Calpe y la Costa Blanca
        </div>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Gestiona tus apartamentos turísticos{" "}
          <span className="text-teal-600">sin perder la cabeza</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          Reservas, calendario, limpieza y WhatsApp automático en varios idiomas.
          Todo lo que necesitas para alquilar en Calpe, en un solo sitio.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/register">
            <Button size="lg" className="gap-2">
              Probar 14 días gratis
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="secondary" size="lg">
              Ver demo del panel
            </Button>
          </Link>
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Sin tarjeta · Configuración en 10 minutos · Soporte en español
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-12 text-center text-2xl font-bold text-slate-900">
          Todo lo que una gestora de Calpe necesita
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-4 text-center text-2xl font-bold text-slate-900">
          Precios simples para empezar a ganar
        </h2>
        <p className="mb-12 text-center text-slate-600">
          Cobra a tus clientes 30–50 €/mes por propiedad. Con 10 propiedades ya rentabilizas el plan Pro.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {planList.map(({ key, popular }) => {
            const plan = PLANS[key];
            return (
              <div
                key={key}
                className={`relative rounded-2xl border bg-white p-8 ${
                  popular
                    ? "border-teal-500 shadow-lg shadow-teal-500/10"
                    : "border-slate-200"
                }`}
              >
                {popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-teal-600 px-3 py-1 text-xs font-medium text-white">
                    Más popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
                <p className="mt-2">
                  <span className="text-3xl font-bold text-slate-900">{plan.price} €</span>
                  <span className="text-slate-500">/mes</span>
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Hasta {plan.properties} propiedades
                </p>
                <ul className="mt-6 space-y-3 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-teal-600" />
                    Calendario y reservas
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-teal-600" />
                    WhatsApp automático
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-teal-600" />
                    Gestión de limpieza
                  </li>
                </ul>
                <Link href="/register" className="mt-8 block">
                  <Button
                    variant={popular ? "primary" : "secondary"}
                    className="w-full"
                  >
                    Empezar
                  </Button>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-8 text-center text-sm text-slate-500">
        <p>Calpe Rentals · Software de gestión vacacional · Costa Blanca, Alicante</p>
      </footer>
    </div>
  );
}
