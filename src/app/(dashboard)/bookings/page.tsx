import { DashboardHeader } from "@/components/dashboard/header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DEMO_BOOKINGS } from "@/lib/demo-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Plus } from "lucide-react";
import type { BookingStatus } from "@/types/database";

const statusLabels: Record<BookingStatus, { label: string; variant: "success" | "info" | "warning" | "default" | "danger" }> = {
  pending: { label: "Pendiente", variant: "warning" },
  confirmed: { label: "Confirmada", variant: "info" },
  checked_in: { label: "Check-in", variant: "success" },
  checked_out: { label: "Check-out", variant: "default" },
  canceled: { label: "Cancelada", variant: "danger" },
};

export default function BookingsPage() {
  const bookings = DEMO_BOOKINGS;

  return (
    <>
      <DashboardHeader
        title="Reservas"
        subtitle="Gestiona llegadas, salidas y huéspedes"
      />

      <div className="p-8">
        <div className="mb-6 flex justify-end">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Nueva reserva
          </Button>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50">
              <tr>
                <th className="px-6 py-3 font-medium text-slate-600">Huésped</th>
                <th className="px-6 py-3 font-medium text-slate-600">Propiedad</th>
                <th className="px-6 py-3 font-medium text-slate-600">Fechas</th>
                <th className="px-6 py-3 font-medium text-slate-600">Origen</th>
                <th className="px-6 py-3 font-medium text-slate-600">Total</th>
                <th className="px-6 py-3 font-medium text-slate-600">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.map((booking) => {
                const status = statusLabels[booking.status];
                return (
                  <tr key={booking.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-900">{booking.guest_name}</p>
                      <p className="text-slate-500">{booking.guest_phone}</p>
                    </td>
                    <td className="px-6 py-4 text-slate-700">
                      {booking.property?.name}
                    </td>
                    <td className="px-6 py-4 text-slate-700">
                      {formatDate(booking.check_in)} → {formatDate(booking.check_out)}
                    </td>
                    <td className="px-6 py-4">
                      <Badge>{booking.source}</Badge>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {booking.total_price ? formatCurrency(booking.total_price) : "—"}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={status.variant}>{status.label}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
