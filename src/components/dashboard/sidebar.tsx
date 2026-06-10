"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Calendar,
  LayoutDashboard,
  MessageSquare,
  Settings,
  ClipboardList,
  Waves,
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dashboard", label: "Panel", icon: LayoutDashboard },
  { href: "/properties", label: "Propiedades", icon: Building2 },
  { href: "/bookings", label: "Reservas", icon: ClipboardList },
  { href: "/calendar", label: "Calendario", icon: Calendar },
  { href: "/messages", label: "Mensajes", icon: MessageSquare },
  { href: "/settings", label: "Ajustes", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 flex-col border-r border-slate-200 bg-white">
      <div className="flex items-center gap-2 border-b border-slate-200 px-6 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white">
          <Waves className="h-5 w-5" />
        </div>
        <div>
          <p className="font-semibold text-slate-900">Calpe Rentals</p>
          <p className="text-xs text-slate-500">Gestión vacacional</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-teal-50 text-teal-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-4">
        <p className="text-xs text-slate-400">Costa Blanca · Calpe</p>
      </div>
    </aside>
  );
}
