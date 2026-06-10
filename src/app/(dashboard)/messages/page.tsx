import { DashboardHeader } from "@/components/dashboard/header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DEFAULT_TEMPLATES } from "@/types/database";
import { MessageSquare, Send } from "lucide-react";

const demoMessages = [
  {
    id: "1",
    recipient: "+49 170 1234567",
    guest: "Hans Müller",
    template: "booking_confirmed",
    status: "delivered" as const,
    sentAt: "Hace 2 horas",
  },
  {
    id: "2",
    recipient: "+44 7700 900123",
    guest: "Sarah Johnson",
    template: "check_in_reminder",
    status: "sent" as const,
    sentAt: "Hace 30 min",
  },
  {
    id: "3",
    recipient: "+34 612 345 678",
    guest: "María García",
    template: "booking_confirmed",
    status: "pending" as const,
    sentAt: "Programado",
  },
];

export default function MessagesPage() {
  return (
    <>
      <DashboardHeader
        title="Mensajes WhatsApp"
        subtitle="Plantillas automáticas en ES, EN y DE"
      />

      <div className="grid gap-6 p-8 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="flex items-center gap-2 font-semibold text-slate-900">
            <MessageSquare className="h-5 w-5 text-teal-600" />
            Plantillas activas
          </h2>
          <div className="mt-4 space-y-4">
            {DEFAULT_TEMPLATES.map((template) => (
              <div
                key={template.key}
                className="rounded-lg border border-slate-100 p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="font-medium text-slate-900">{template.name}</p>
                  <Badge variant="success">Activa</Badge>
                </div>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                  {template.body_es}
                </p>
                <div className="mt-2 flex gap-2">
                  <Badge>ES</Badge>
                  {template.body_en && <Badge>EN</Badge>}
                  {template.body_de && <Badge>DE</Badge>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-slate-900">Historial reciente</h2>
          <div className="mt-4 space-y-3">
            {demoMessages.map((msg) => (
              <div
                key={msg.id}
                className="flex items-center justify-between rounded-lg border border-slate-100 p-4"
              >
                <div>
                  <p className="font-medium text-slate-900">{msg.guest}</p>
                  <p className="text-sm text-slate-500">{msg.recipient}</p>
                  <p className="text-xs text-slate-400">{msg.sentAt}</p>
                </div>
                <Badge
                  variant={
                    msg.status === "delivered"
                      ? "success"
                      : msg.status === "sent"
                        ? "info"
                        : "warning"
                  }
                >
                  {msg.status}
                </Badge>
              </div>
            ))}
          </div>

          <Button className="mt-6 w-full gap-2">
            <Send className="h-4 w-4" />
            Enviar mensaje de prueba
          </Button>
        </div>
      </div>
    </>
  );
}
