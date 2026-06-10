import { DashboardHeader } from "@/components/dashboard/header";
import { DEMO_BOOKINGS, DEMO_PROPERTIES } from "@/lib/demo-data";
import { formatDate } from "@/lib/utils";

export default function CalendarPage() {
  const properties = DEMO_PROPERTIES;
  const bookings = DEMO_BOOKINGS;

  const today = new Date();
  const days: Date[] = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }

  function getBookingForDay(propertyId: string, day: Date) {
    const dayStr = day.toISOString().split("T")[0];
    return bookings.find(
      (b) =>
        b.property_id === propertyId &&
        dayStr >= b.check_in &&
        dayStr < b.check_out
    );
  }

  return (
    <>
      <DashboardHeader
        title="Calendario"
        subtitle="Ocupación de los próximos 14 días"
      />

      <div className="overflow-x-auto p-8">
        <div className="min-w-[800px] rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="grid border-b border-slate-200" style={{ gridTemplateColumns: `200px repeat(${days.length}, 1fr)` }}>
            <div className="border-r border-slate-200 bg-slate-50 p-3 text-sm font-medium text-slate-600">
              Propiedad
            </div>
            {days.map((day) => (
              <div
                key={day.toISOString()}
                className="border-r border-slate-100 p-2 text-center text-xs text-slate-500 last:border-r-0"
              >
                <p className="font-medium text-slate-700">
                  {day.toLocaleDateString("es-ES", { weekday: "short" })}
                </p>
                <p>{day.getDate()}</p>
              </div>
            ))}
          </div>

          {properties.map((property) => (
            <div
              key={property.id}
              className="grid border-b border-slate-100 last:border-b-0"
              style={{ gridTemplateColumns: `200px repeat(${days.length}, 1fr)` }}
            >
              <div className="border-r border-slate-200 p-3 text-sm font-medium text-slate-900">
                {property.name}
              </div>
              {days.map((day) => {
                const booking = getBookingForDay(property.id, day);
                return (
                  <div
                    key={`${property.id}-${day.toISOString()}`}
                    className={`border-r border-slate-50 p-1 last:border-r-0 ${
                      booking ? "bg-teal-100" : ""
                    }`}
                    title={
                      booking
                        ? `${booking.guest_name} (${formatDate(booking.check_in)} - ${formatDate(booking.check_out)})`
                        : "Libre"
                    }
                  >
                    {booking && day.toISOString().split("T")[0] === booking.check_in && (
                      <span className="block truncate rounded px-1 text-[10px] font-medium text-teal-800">
                        {booking.guest_name.split(" ")[0]}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-teal-100 border border-teal-200" />
            Ocupado
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-white border border-slate-200" />
            Libre
          </span>
        </div>
      </div>
    </>
  );
}
