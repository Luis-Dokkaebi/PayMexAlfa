"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { computeLatencyImpact, DEFAULT_SCENARIO, type LatencyScenario } from "@/lib/latency";
import { formatBps, formatLatencyUs, formatUsdCompact } from "@/lib/format";

type ScenarioKey = keyof LatencyScenario;

interface SliderSpec {
  key: ScenarioKey;
  label: string;
  min: number;
  max: number;
  step: number;
  format: (value: number) => string;
}

const percent = (value: number): string => `${(value * 100).toFixed(0)}%`;

const SLIDERS: readonly SliderSpec[] = [
  { key: "dailyVolumeUsd", label: "Volumen diario ejecutado", min: 1_000_000, max: 500_000_000, step: 1_000_000, format: formatUsdCompact },
  { key: "standardLatencyUs", label: "Latencia stack actual (Python/Node)", min: 1_000, max: 100_000, step: 500, format: formatLatencyUs },
  { key: "paymexLatencyUs", label: "Latencia Pay Mex bare-metal", min: 5, max: 500, step: 5, format: formatLatencyUs },
  { key: "opportunityHalfLifeMs", label: "Vida media de oportunidad de arbitraje", min: 0.5, max: 50, step: 0.5, format: (v) => `${v.toFixed(1)} ms` },
  { key: "arbEdgeBps", label: "Edge bruto por ciclo de arbitraje", min: 1, max: 40, step: 1, format: formatBps },
  { key: "arbFlowShare", label: "Flujo de arbitraje / enrutamiento en grafo", min: 0, max: 1, step: 0.05, format: percent },
  { key: "publicMempoolShare", label: "Flujo expuesto a mempool público", min: 0, max: 1, step: 0.05, format: percent },
  { key: "sandwichCostBps", label: "Costo medio sandwich / front-running", min: 0, max: 40, step: 1, format: formatBps },
  { key: "shieldFeeBps", label: "Fee MuonShield sobre volumen protegido", min: 2, max: 5, step: 0.5, format: formatBps },
  { key: "adverseDriftBpsPerMs", label: "Deriva adversa de precio por ms de retraso", min: 0, max: 0.2, step: 0.005, format: (v) => `${v.toFixed(3)} bps/ms` },
];

const LOG_MIN_US = 1;
const LOG_MAX_US = 100_000;

function logWidth(us: number): number {
  const ratio = (Math.log10(us) - Math.log10(LOG_MIN_US)) / (Math.log10(LOG_MAX_US) - Math.log10(LOG_MIN_US));
  return Math.min(Math.max(ratio, 0.02), 1) * 100;
}

export function LatencySimulator() {
  const [scenario, setScenario] = useState<LatencyScenario>(DEFAULT_SCENARIO);
  const impact = useMemo(() => computeLatencyImpact(scenario), [scenario]);

  const update = (key: ScenarioKey, value: number) => {
    setScenario((current) => ({ ...current, [key]: value }));
  };

  const breakdown = [
    { label: "Arbitraje en grafos capturado", value: impact.arbUpliftBps, color: "bg-cyan" },
    { label: "Selección adversa evitada", value: impact.adverseSelectionSavedBps, color: "bg-amber" },
    { label: "MEV neutralizado (neto de fee)", value: impact.mevSavedBps, color: "bg-green" },
  ];
  const breakdownTotal = Math.max(impact.blendedSavedBps, 0.0001);
  const effectivePaymexUs = Math.min(scenario.paymexLatencyUs, scenario.standardLatencyUs);

  return (
    <section id="simulador" className="border-b border-line bg-panel/40">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader
          index="02"
          eyebrow="Simulador de Latencia & Impacto PnL"
          title="Python/Node ~15 ms contra Rust/C++ SIMD ~35 µs. Póngale sus propios números."
          lead="Modelo transparente y editable: decaimiento exponencial de oportunidades, deriva adversa por milisegundo y costo MEV sobre flujo expuesto. Ajuste cada parámetro a la realidad de su mesa."
        />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="border border-line bg-bg p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted">Parámetros</h3>
              <button
                type="button"
                onClick={() => setScenario(DEFAULT_SCENARIO)}
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted hover:text-amber"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset
              </button>
            </div>
            <div className="mt-6 space-y-5">
              {SLIDERS.map((slider) => {
                const inputId = `sim-${slider.key}`;
                return (
                  <div key={slider.key}>
                    <div className="flex items-baseline justify-between gap-4">
                      <label htmlFor={inputId} className="text-sm text-ink">
                        {slider.label}
                      </label>
                      <span className="font-mono text-sm text-amber">{slider.format(scenario[slider.key])}</span>
                    </div>
                    <input
                      id={inputId}
                      type="range"
                      min={slider.min}
                      max={slider.max}
                      step={slider.step}
                      value={scenario[slider.key]}
                      onChange={(event) => update(slider.key, Number(event.target.value))}
                      className="mt-2 w-full"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="border border-line bg-bg p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
                Latencia tick-to-decision (escala logarítmica)
              </h3>
              <div className="mt-5 space-y-4">
                <div>
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-muted">Stack estándar</span>
                    <span className="text-red">{formatLatencyUs(scenario.standardLatencyUs)}</span>
                  </div>
                  <div className="mt-1.5 h-3 bg-panel-2">
                    <div className="h-3 bg-red transition-all" style={{ width: `${logWidth(scenario.standardLatencyUs)}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-muted">Pay Mex bare-metal</span>
                    <span className="text-green">{formatLatencyUs(effectivePaymexUs)}</span>
                  </div>
                  <div className="mt-1.5 h-3 bg-panel-2">
                    <div className="h-3 bg-green transition-all" style={{ width: `${logWidth(effectivePaymexUs)}%` }} />
                  </div>
                </div>
                <div className="flex justify-between font-mono text-[10px] text-muted">
                  <span>1 µs</span>
                  <span>100 µs</span>
                  <span>10 ms</span>
                  <span>100 ms</span>
                </div>
              </div>
              <dl className="mt-6 grid grid-cols-3 gap-px border border-line bg-line">
                <div className="bg-panel p-3">
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-muted">Más rápido</dt>
                  <dd className="mt-1 font-mono text-xl text-ink">{impact.speedupFactor.toFixed(0)}×</dd>
                </div>
                <div className="bg-panel p-3">
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-muted">Captura actual</dt>
                  <dd className="mt-1 font-mono text-xl text-red">{(impact.captureRateStandard * 100).toFixed(1)}%</dd>
                </div>
                <div className="bg-panel p-3">
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-muted">Captura Pay Mex</dt>
                  <dd className="mt-1 font-mono text-xl text-green">{(impact.captureRatePaymex * 100).toFixed(1)}%</dd>
                </div>
              </dl>
            </div>

            <div className="border border-line bg-bg p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted">Ahorro / alfa incremental sobre volumen total</h3>
              <p className="mt-3 font-mono text-4xl font-semibold text-amber">{formatBps(impact.blendedSavedBps)}</p>
              <div className="mt-4 flex h-2.5 overflow-hidden bg-panel-2" aria-hidden>
                {breakdown.map((item) => (
                  <div
                    key={item.label}
                    className={`${item.color} transition-all`}
                    style={{ width: `${(Math.max(item.value, 0) / breakdownTotal) * 100}%` }}
                  />
                ))}
              </div>
              <ul className="mt-4 space-y-1.5">
                {breakdown.map((item) => (
                  <li key={item.label} className="flex items-center justify-between font-mono text-xs">
                    <span className="flex items-center gap-2 text-muted">
                      <span className={`inline-block h-2 w-2 ${item.color}`} aria-hidden />
                      {item.label}
                    </span>
                    <span className="text-ink">{formatBps(item.value)}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-6 grid grid-cols-2 gap-px border border-line bg-line">
                <div className="bg-panel p-4">
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-muted">PnL diario estimado</dt>
                  <dd className="mt-1 font-mono text-2xl text-green">{formatUsdCompact(impact.dailyPnlUsd)}</dd>
                </div>
                <div className="bg-panel p-4">
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-muted">PnL anualizado</dt>
                  <dd className="mt-1 font-mono text-2xl text-green">{formatUsdCompact(impact.annualPnlUsd)}</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Estimación ilustrativa con los parámetros de arriba. No es una promesa de rendimiento: los números reales
                se miden en la sesión de benchmarks en vivo, sobre su propio flujo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
