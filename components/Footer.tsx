export function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex flex-col justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-muted md:flex-row">
        <span>
          Pay Mex <span className="text-amber">Alfa</span> · Pay Mex Solutions · Documento confidencial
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
