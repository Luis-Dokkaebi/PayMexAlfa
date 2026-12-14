import Image from "next/image";

export function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex flex-col justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-muted md:flex-row">
        <span className="flex items-center gap-3">
          <Image src="/brand/paymex-btc-wordmark-white.png" alt="Paymex BTC" width={1200} height={169} className="h-3.5 w-auto opacity-80" />
          <span>
            <span className="text-amber">Alfa</span> · Pay Mex Solutions · Documento confidencial
          </span>
        </span>
        <span>Preparado para evaluación de BitInvestment.io · {new Date().getFullYear()}</span>
      </div>
      <p className="mt-4 max-w-4xl text-xs leading-relaxed text-muted">
        Las cifras de ingresos son estimaciones internas no auditadas. Las latencias son objetivos de diseño a verificar en
        sesión de benchmarks. Los simuladores son modelos ilustrativos con parámetros editables y no constituyen una
        promesa de rendimiento ni asesoría de inversión.
      </p>
    </footer>
  );
}
