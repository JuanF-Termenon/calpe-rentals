import { DashboardHeader } from "@/components/dashboard/header";
import { Badge } from "@/components/ui/badge";
import { DEMO_BOOKINGS, DEMO_PROPERTIES, isDemoMode } from "@/lib/demo-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Building2, Calendar, Euro, Users } from "lucide-react";

export default function DashboardPage() {
  const properties = DEMO_PROPERTIES;
  const bookings = DEMO_BOOKINGS;

  const activeBookings = bookings.filter(
    (b) => b.status === "confirmed" || b.status === "checked_in"
  );
  const monthlyRevenue = bookings.reduce((sum, b) => sum + (b.total_price ?? 0), 0);
  const upcomingCheckIns = bookings
    .filter((b) => new Date(b.check_in) >= new Date())
    .sort((a, b) => a.check_in.localeCompare(b.check_in))
    .slice(0, 5);

  const stats = [
    {
      label: "Propiedades activas",
      value: properties.filter((p) => p.status === "active").length,
      icon: Building2,
      color: "text-teal-600 bg-teal-50",
    },
    {
      label: "Reservas activas",
      value: activeBookings.length,
      icon: Calendar,
      color: "text-sky-600 bg-sky-50",
    },
    {
      label: "Huéspedes este mes",
      value: bookings.reduce((sum, b) => sum + b.guests, 0),
      icon: Users,
      color: "text-violet-600 bg-violet-50",
    },
    {
      label: "Ingresos (demo)",
      value: formatCurrency(monthlyRevenue),
      icon: Euro,
      color: "text-amber-600 bg-amber-50",
    },
  ];

  return (
    <>
      <DashboardHeader
        title="Panel de control"
        subtitle={isDemoMode() ? "Vista demo con datos de Calpe" : "Resumen de tu actividad"}
      />

      <div className="p-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div
              key={label}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{label}</p>
                <div className={`rounded-lg p-2 ${color}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-slate-900">Próximos check-ins</h2>
            <div className="mt-4 space-y-3">
              {upcomingCheckIns.length === 0 ? (
                <p className="text-sm text-slate-500">No hay check-ins próximos</p>
              ) : (
                upcomingCheckIns.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex items-center justify-between rounded-lg border border-slate-100 p-3"
                  >
                    <div>
                      <p className="font-medium text-slate-900">{booking.guest_name}</p>
                      <p className="text-sm text-slate-500">
                        {booking.property?.name} · {formatDate(booking.check_in)}
                      </p>
                    </div>
                    <Badge variant="info">{booking.source}</Badge>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-slate-900">Tus propiedades</h2>
            <div className="mt-4 space-y-3">
              {properties.map((property) => (
                <div
                  key={property.id}
                  className="flex items-center justify-between rounded-lg border border-slate-100 p-3"
                >
                  <div>
                    <p className="font-medium text-slate-900">{property.name}</p>
                    <p className="text-sm text-slate-500">{property.address}</p>
                  </div>
                  <p className="text-sm font-medium text-teal-700">
                    {property.nightly_rate
                      ? `${formatCurrency(property.nightly_rate)}/noche`
                      : "—"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
