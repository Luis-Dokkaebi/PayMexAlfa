import type { Metadata } from "next";
import Image from "next/image";
import { AccessForm } from "@/components/AccessForm";

export const metadata: Metadata = { title: "Acceso VIP · Pay Mex Alfa" };

export default function AccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md border border-line bg-panel p-8">
        <Image src="/brand/paymex-mark-white.png" alt="Paymex BTC" width={512} height={689} priority className="mb-6 h-12 w-auto" />
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">Pay Mex Alfa · Data Room</p>
        <h1 className="mt-3 text-2xl font-semibold text-ink">Acceso restringido</h1>
        <p className="mt-2 text-sm text-muted">
          Plataforma privada preparada para el equipo ejecutivo y cuantitativo de BitInvestment.
          Introduce el código de acceso que recibiste.
        </p>
        <AccessForm />
      </div>
    </main>
  );
}
