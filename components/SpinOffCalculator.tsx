"use client";

import { useState } from "react";
import { computeSpinOffArr, type SpinOffInputs } from "@/lib/hwm";
import { formatUsdCompact } from "@/lib/format";

const DEFAULT_INPUTS: SpinOffInputs = {
  clientFunds: 120,
  averageAcvUsd: 150_000,
  bitInvestmentSharePct: 50,
};

interface FieldSpec {
  key: keyof SpinOffInputs;
  label: string;
  min: number;
  max: number;
  step: number;
  format: (value: number) => string;
}

const FIELDS: readonly FieldSpec[] = [
  { key: "clientFunds", label: "Fondos cliente activos", min: 10, max: 500, step: 5, format: (v) => String(v) },
  { key: "averageAcvUsd", label: "Contrato anual promedio (ACV)", min: 25_000, max: 500_000, step: 5_000, format: formatUsdCompact },
  { key: "bitInvestmentSharePct", label: "Participación BitInvestment en el JV", min: 0, max: 100, step: 5, format: (v) => `${v}%` },
];

export function SpinOffCalculator() {
  const [inputs, setInputs] = useState<SpinOffInputs>(DEFAULT_INPUTS);
  const outputs = computeSpinOffArr(inputs);

  return (
    <div className="border border-line bg-bg p-6">
      <h3 className="font-mono text-xs uppercase tracking-widest text-muted">Economía del Spin-Off · calculadora</h3>
      <div className="mt-6 space-y-5">
        {FIELDS.map((field) => {
          const inputId = `spin-${field.key}`;
          return (
            <div key={field.key}>
              <div className="flex items-baseline justify-between">
                <label htmlFor={inputId} className="text-sm text-ink">
                  {field.label}
                </label>
                <span className="font-mono text-sm text-amber">{field.format(inputs[field.key])}</span>
              </div>
              <input
                id={inputId}
                type="range"
                min={field.min}
                max={field.max}
                step={field.step}
                value={inputs[field.key]}
                onChange={(event) =>
                  setInputs((current) => ({ ...current, [field.key]: Number(event.target.value) }))
                }
                className="mt-2 w-full"
              />
            </div>
          );
        })}
      </div>
      <dl className="mt-6 grid grid-cols-3 gap-px border border-line bg-line">
        <div className="bg-panel p-4">
          <dt className="font-mono text-[10px] uppercase tracking-widest text-muted">ARR del JV</dt>
          <dd className="mt-1 font-mono text-xl text-ink">{formatUsdCompact(outputs.arrUsd)}</dd>
        </div>
        <div className="bg-panel p-4">
          <dt className="font-mono text-[10px] uppercase tracking-widest text-muted">BitInvestment</dt>
          <dd className="mt-1 font-mono text-xl text-green">{formatUsdCompact(outputs.bitInvestmentArrUsd)}</dd>
        </div>
        <div className="bg-panel p-4">
          <dt className="font-mono text-[10px] uppercase tracking-widest text-muted">Pay Mex</dt>
          <dd className="mt-1 font-mono text-xl text-cyan">{formatUsdCompact(outputs.payMexArrUsd)}</dd>
        </div>
      </dl>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        Escenario ilustrativo para negociar el term sheet. ARR recurrente, antes de costos de infraestructura y soporte.
      </p>
    </div>
  );
}
