import { Sidebar } from "@/components/dashboard/sidebar";
import { isDemoMode } from "@/lib/demo-data";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        {isDemoMode() && (
          <div className="bg-amber-50 border-b border-amber-200 px-8 py-2 text-sm text-amber-800">
            Modo demo — Conecta Supabase en <code className="rounded bg-amber-100 px-1">.env.local</code> para datos reales
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
