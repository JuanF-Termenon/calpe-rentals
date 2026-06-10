import { DashboardHeader } from "@/components/dashboard/header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PLANS } from "@/types/database";
import { CreditCard, Building2, Bell } from "lucide-react";

export default function SettingsPage() {
  return (
    <>
      <DashboardHeader
        title="Ajustes"
        subtitle="Organización, facturación y notificaciones"
      />

      <div className="max-w-3xl space-y-6 p-8">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <Building2 className="h-5 w-5 text-teal-600" />
            <h2 className="font-semibold text-slate-900">Organización</h2>
          </div>
          <div className="mt-4 space-y-3">
            <div>
              <label className="text-sm text-slate-500">Nombre</label>
              <p className="font-medium text-slate-900">Calpe Holiday Homes (demo)</p>
            </div>
            <div>
              <label className="text-sm text-slate-500">Ciudad</label>
              <p className="font-medium text-slate-900">Calpe, Alicante</p>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CreditCard className="h-5 w-5 text-teal-600" />
              <h2 className="font-semibold text-slate-900">Plan y facturación</h2>
            </div>
            <Badge variant="info">Prueba · 14 días</Badge>
          </div>
          <p className="mt-4 text-sm text-slate-600">
            Estás en el plan de prueba. Elige un plan para seguir después del periodo gratuito.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {(["starter", "pro", "enterprise"] as const).map((key) => (
              <div
                key={key}
                className="rounded-lg border border-slate-200 p-4 text-center"
              >
                <p className="font-medium text-slate-900">{PLANS[key].name}</p>
                <p className="text-2xl font-bold text-teal-700">{PLANS[key].price} €</p>
                <p className="text-xs text-slate-500">/mes</p>
                <form action="/api/stripe/checkout" method="POST" className="mt-3">
                  <input type="hidden" name="plan" value={key} />
                  <Button variant="secondary" size="sm" className="w-full">
                    Elegir
                  </Button>
                </form>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <Bell className="h-5 w-5 text-teal-600" />
            <h2 className="font-semibold text-slate-900">Notificaciones automáticas</h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            <li className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
              <span>Confirmación de reserva (WhatsApp)</span>
              <Badge variant="success">Activo</Badge>
            </li>
            <li className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
              <span>Recordatorio check-in (24h antes)</span>
              <Badge variant="success">Activo</Badge>
            </li>
            <li className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
              <span>Recordatorio check-out</span>
              <Badge variant="success">Activo</Badge>
            </li>
            <li className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
              <span>Aviso de limpieza al equipo</span>
              <Badge variant="warning">Próximamente</Badge>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
