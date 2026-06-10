import Link from "next/link";
import { Waves } from "lucide-react";
import { AuthForm } from "@/components/auth/auth-form";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-teal-50 to-white px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
              <Waves className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold text-slate-900">Calpe Rentals</span>
          </Link>
          <h1 className="mt-6 text-2xl font-bold text-slate-900">Crea tu cuenta</h1>
          <p className="mt-2 text-slate-600">14 días gratis, sin tarjeta</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <AuthForm mode="register" />
        </div>
      </div>
    </div>
  );
}
