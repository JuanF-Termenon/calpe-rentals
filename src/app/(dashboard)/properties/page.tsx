import { DashboardHeader } from "@/components/dashboard/header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DEMO_PROPERTIES } from "@/lib/demo-data";
import { formatCurrency } from "@/lib/utils";
import { Bed, MapPin, Plus, Users } from "lucide-react";

export default function PropertiesPage() {
  const properties = DEMO_PROPERTIES;

  return (
    <>
      <DashboardHeader
        title="Propiedades"
        subtitle={`${properties.length} apartamentos en Calpe`}
      />

      <div className="p-8">
        <div className="mb-6 flex justify-end">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Añadir propiedad
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {properties.map((property) => (
            <div
              key={property.id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-slate-900">{property.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                    <MapPin className="h-3.5 w-3.5" />
                    {property.address}, {property.city}
                  </p>
                </div>
                <Badge variant={property.status === "active" ? "success" : "warning"}>
                  {property.status === "active" ? "Activa" : property.status}
                </Badge>
              </div>

              <div className="mt-4 flex gap-4 text-sm text-slate-600">
                <span className="flex items-center gap-1">
                  <Bed className="h-4 w-4" />
                  {property.bedrooms} hab.
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {property.max_guests} huéspedes
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                <p className="text-lg font-bold text-teal-700">
                  {property.nightly_rate
                    ? formatCurrency(property.nightly_rate)
                    : "—"}
                  <span className="text-sm font-normal text-slate-500">/noche</span>
                </p>
                <Button variant="secondary" size="sm">
                  Editar
                </Button>
              </div>

              {property.notes && (
                <p className="mt-3 text-xs text-slate-500">{property.notes}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
