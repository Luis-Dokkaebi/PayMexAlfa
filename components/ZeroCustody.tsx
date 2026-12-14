import { Ban, Building2, CheckCircle2, Lock, Server, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { SpinOffCalculator } from "@/components/SpinOffCalculator";
import { computeHighWaterMarkFees } from "@/lib/hwm";

const KEY_PERMISSIONS = [
  { label: "Lectura de balances y posiciones", allowed: true },
  { label: "Trading spot / derivados", allowed: true },
  { label: "Retiros", allowed: false },
  { label: "Transferencias entre cuentas", allowed: false },
  { label: "Whitelist de IPs de Pay Mex", allowed: true },
];

const ILLUSTRATIVE_MONTHLY_RETURNS = [0.04, -0.03, 0.05, -0.02, 0.06, 0.01] as const;
const PERFORMANCE_FEE = 0.2;
const INITIAL_NAV = 10_000_000;

const SPIN_OFF_TIERS = [
  { tier: "Fondos medianos", aum: "$50M–$500M AUM", need: "Ejecución protegida, riesgo de colas, stat-arb sin equipo cuant propio." },
  { tier: "Family offices", aum: "$20M–$300M AUM", need: "Exposición cripto con control de riesgo institucional y custodia propia." },
  { tier: "Mesas de dinero / brokers LatAm", aum: "Flujo corporativo", need: "Liquidez USD/MXN/USDT y compensación instantánea." },
];

function formatNav(value: number): string {
  return `$${(value / 1_000_000).toFixed(3)}M`;
}

export function ZeroCustody() {
  const hwmRows = computeHighWaterMarkFees(INITIAL_NAV, ILLUSTRATIVE_MONTHLY_RETURNS, PERFORMANCE_FEE);
  const totalFees = hwmRows.reduce((total, row) => total + row.feeCharged, 0);

  return (
    <section id="zero-custody" className="border-b border-line bg-panel/40">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader
          index="04"
          eyebrow="El Modelo de Llaves API (Zero-Custody Performance) & Spin-Off B2B"
          title="Sus fondos nunca salen de sus cuentas. Nosotros solo cobramos cuando ustedes ganan nuevo dinero."
        />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="border border-line bg-bg p-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">Flujo de ejecución Zero-Custody</h3>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              <li className="border border-line bg-panel p-4">
                <Building2 className="h-5 w-5 text-amber" aria-hidden />
                <p className="mt-3 text-sm font-semibold text-ink">Cuenta institucional BitInvestment</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Exchange o prime broker de su elección. 100% de la custodia es suya.
                </p>
              </li>
              <li className="border border-amber/60 bg-panel p-4">
                <Lock className="h-5 w-5 text-amber" aria-hidden />
                <p className="mt-3 text-sm font-semibold text-ink">API key de solo trading</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Ustedes la crean, la limitan y la revocan en un clic. Sin permiso de retiro.
                </p>
              </li>
              <li className="border border-line bg-panel p-4">
                <Server className="h-5 w-5 text-amber" aria-hidden />
                <p className="mt-3 text-sm font-semibold text-ink">Motores Pay Mex (Rust/C++)</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  OU-StatArb, CrossBorder Atomic, FatTail RiskOS y KellySilicon ejecutan y controlan riesgo.
                </p>
              </li>
            </ol>

            <ul className="mt-6 divide-y divide-line border border-line">
              {KEY_PERMISSIONS.map((permission) => (
                <li key={permission.label} className="flex items-center justify-between px-4 py-2.5 text-sm">
                  <span className="text-ink">{permission.label}</span>
                  {permission.allowed ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-green">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Habilitado
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-red">
                      <Ban className="h-3.5 w-3.5" aria-hidden /> Deshabilitado
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-green" aria-hidden />
              Riesgo de contraparte con Pay Mex: cero sobre el principal. El peor caso operativo es una mala operación
              acotada por límites de drawdown, nunca la pérdida de custodia.
            </p>
          </div>

          <div className="border border-line bg-bg p-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
              Performance fee {PERFORMANCE_FEE * 100}% sobre High-Water Mark · ejemplo ilustrativo
            </h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full font-mono text-xs">
                <thead>
                  <tr className="border-b border-line text-left text-muted">
                    <th scope="col" className="py-2 pr-3 font-normal">Mes</th>
                    <th scope="col" className="py-2 pr-3 font-normal">Retorno bruto</th>
                    <th scope="col" className="py-2 pr-3 font-normal">HWM</th>
                    <th scope="col" className="py-2 pr-3 font-normal">Fee</th>
                    <th scope="col" className="py-2 font-normal">NAV neto</th>
                  </tr>
                </thead>
                <tbody>
                  {hwmRows.map((row, index) => {
                    const grossReturn = ILLUSTRATIVE_MONTHLY_RETURNS[index] ?? 0;
                    return (
                      <tr key={row.period} className="border-b border-line/60">
                        <td className="py-2 pr-3 text-muted">M{row.period}</td>
                        <td className={`py-2 pr-3 ${grossReturn >= 0 ? "text-green" : "text-red"}`}>
                          {(grossReturn * 100).toFixed(1)}%
                        </td>
                        <td className="py-2 pr-3 text-ink">{formatNav(row.highWaterMark)}</td>
                        <td className={`py-2 pr-3 ${row.feeCharged > 0 ? "text-amber" : "text-muted"}`}>
                          {row.feeCharged > 0 ? `$${Math.round(row.feeCharged).toLocaleString("en-US")}` : "—"}
                        </td>
                        <td className="py-2 text-ink">{formatNav(row.navAfterFee)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              Sobre {formatNav(INITIAL_NAV)}: fees totales ${Math.round(totalFees).toLocaleString("en-US")}. Tras un mes
              negativo, no se cobra nada hasta recuperar el máximo previo. Alineación total: si ustedes no ganan nuevo
              dinero, nosotros no cobramos.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">Blueprint del Spin-Off B2B</p>
            <h3 className="mt-3 text-2xl font-semibold text-ink">
              Cientos de fondos necesitan esta infraestructura. Casi ninguno puede contratar físicos para construirla.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Vehículo conjunto BitInvestment × Pay Mex Solutions. BitInvestment aporta distribución, marca institucional y
              capital. Pay Mex aporta la propiedad intelectual de los 13 motores y la ingeniería bare-metal. EvoAlpha
              Foundry empaqueta todo como SaaS/IaaS multi-tenant. El ARR recurrente se reparte según la participación
              pactada en el term sheet.
            </p>
            <ul className="mt-6 space-y-3">
              {SPIN_OFF_TIERS.map((segment) => (
                <li key={segment.tier} className="border-l-2 border-cyan bg-bg px-4 py-3">
                  <p className="text-sm font-semibold text-ink">
                    {segment.tier} <span className="font-mono text-xs font-normal text-muted">· {segment.aum}</span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{segment.need}</p>
                </li>
              ))}
            </ul>
          </div>
          <SpinOffCalculator />
        </div>
      </div>
    </section>
  );
}
