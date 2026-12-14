"use client";

import { useState, useTransition } from "react";
import { CalendarClock, CheckCircle2, Loader2, Send } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { usePilotSelection } from "@/components/PilotSelection";
import { submitDealInquiry } from "@/app/actions";
import { DEAL_STRUCTURES, type DealStructure, type DealSubmitResult } from "@/lib/deal-schema";
import { PRIORITY_TIER_LABELS, type Startup } from "@/lib/startups-data";

interface DealBuilderProps {
  startups: readonly Startup[];
}

const STRUCTURE_DETAILS: Record<DealStructure, string> = {
  "Licencia API": "Suscripción o bps sobre volumen. Integración en días.",
  "Cuenta Gestionada Performance Fee": "API keys sin retiro. 2/20 sobre High-Water Mark.",
  "Adquisición Total": "Compra de IP y equipo. Integración vertical completa.",
  "Spin-Off Conjunto": "JV para vender la infraestructura a fondos medianos. ARR compartido.",
};

interface FormFields {
  executive_name: string;
  role: string;
  email: string;
  preferred_session_date: string;
  notes: string;
  company_website: string;
}

const EMPTY_FIELDS: FormFields = {
  executive_name: "",
  role: "",
  email: "",
  preferred_session_date: "",
  notes: "",
  company_website: "",
};

const inputClass =
  "mt-2 w-full border border-line bg-bg px-3 py-2 text-sm text-ink outline-none transition focus:border-amber";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 font-mono text-xs text-red">{message}</p>;
}

export function DealBuilder({ startups }: DealBuilderProps) {
  const { selected, toggle, clear } = usePilotSelection();
  const [structure, setStructure] = useState<DealStructure>("Licencia API");
  const [fields, setFields] = useState<FormFields>(EMPTY_FIELDS);
  const [result, setResult] = useState<DealSubmitResult | null>(null);
  const [isPending, startTransition] = useTransition();

  const setField = (key: keyof FormFields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    startTransition(async () => {
      try {
        const response = await submitDealInquiry({
          ...fields,
          selected_startups: [...selected],
          preferred_deal_structure: structure,
        });
        setResult(response);
        if (response.success) {
          setFields(EMPTY_FIELDS);
          clear();
        }
      } catch {
        setResult({ success: false, error: "Error de red. Intenta de nuevo." });
      }
    });
  };

  const errors = result?.fieldErrors ?? {};
  const selectedYear1Low = startups
    .filter((startup) => selected.includes(startup.slug))
    .reduce((total, startup) => total + startup.arr_year1_low_usd, 0);

  return (
    <section id="deal-builder" className="border-b border-line">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader
          index="05"
          eyebrow="Interactive Deal Builder · Data Room"
          title="Elija los motores, elija la estructura, agendemos benchmarks en vivo sobre su flujo."
          lead="Sin presentaciones de 40 láminas. Una sesión técnica con su Head of Quant, sus datos y nuestros motores corriendo. Si los números no aparecen, no hay trato."
        />

        {result?.success ? (
          <div role="status" className="border border-green bg-green/5 p-8">
            <CheckCircle2 className="h-8 w-8 text-green" aria-hidden />
            <h3 className="mt-4 text-2xl font-semibold text-ink">Solicitud registrada en el Data Room.</h3>
            <p className="mt-2 text-sm text-muted">
              El equipo de Pay Mex confirmará fecha y entregará el protocolo de benchmarks en menos de 24 horas hábiles.
            </p>
            <button
              type="button"
              onClick={() => setResult(null)}
              className="mt-6 border border-line px-4 py-2 font-mono text-xs uppercase tracking-widest text-muted hover:border-amber hover:text-amber"
            >
              Nueva solicitud
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <div className="space-y-6">
              <fieldset className="border border-line bg-panel p-6">
                <legend className="px-2 font-mono text-xs uppercase tracking-widest text-amber">
                  1 · Motores para el piloto de este trimestre ({selected.length}/13)
                </legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {startups.map((startup) => {
                    const checked = selected.includes(startup.slug);
                    return (
                      <label
                        key={startup.slug}
                        className={`flex cursor-pointer items-start gap-3 border px-3 py-2.5 transition ${
                          checked ? "border-amber bg-amber/5" : "border-line hover:border-muted"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggle(startup.slug)}
                          className="mt-1 accent-amber"
                        />
                        <span>
                          <span className="block text-sm text-ink">{startup.code_name}</span>
                          <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">
                            {PRIORITY_TIER_LABELS[startup.priority_tier]}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
                <FieldError message={errors.selected_startups} />
              </fieldset>

              <fieldset className="border border-line bg-panel p-6">
                <legend className="px-2 font-mono text-xs uppercase tracking-widest text-amber">2 · Esquema comercial</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {DEAL_STRUCTURES.map((option) => (
                    <label
                      key={option}
                      className={`flex cursor-pointer flex-col border px-4 py-3 transition ${
                        structure === option ? "border-amber bg-amber/5" : "border-line hover:border-muted"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="preferred_deal_structure"
                          value={option}
                          checked={structure === option}
                          onChange={() => setStructure(option)}
                          className="accent-amber"
                        />
                        <span className="text-sm font-semibold text-ink">{option}</span>
                      </span>
                      <span className="mt-1 pl-5 text-xs text-muted">{STRUCTURE_DETAILS[option]}</span>
                    </label>
                  ))}
                </div>
                <FieldError message={errors.preferred_deal_structure} />
              </fieldset>
            </div>

            <fieldset className="flex flex-col border border-line bg-panel p-6">
              <legend className="px-2 font-mono text-xs uppercase tracking-widest text-amber">3 · Sesión técnica de benchmarks</legend>
              <div className="mt-2 space-y-4">
                <label className="block">
                  <span className="text-sm text-ink">Nombre del ejecutivo</span>
                  <input
                    className={inputClass}
                    value={fields.executive_name}
                    onChange={(event) => setField("executive_name", event.target.value)}
                    maxLength={120}
                    autoComplete="name"
                    required
                  />
                  <FieldError message={errors.executive_name} />
                </label>
                <label className="block">
                  <span className="text-sm text-ink">Cargo</span>
                  <input
                    className={inputClass}
                    value={fields.role}
                    onChange={(event) => setField("role", event.target.value)}
                    maxLength={120}
                    placeholder="CEO, Head of Quant, CTO…"
                    autoComplete="organization-title"
                    required
                  />
                  <FieldError message={errors.role} />
                </label>
                <label className="block">
                  <span className="text-sm text-ink">Email corporativo</span>
                  <input
                    type="email"
                    className={inputClass}
                    value={fields.email}
                    onChange={(event) => setField("email", event.target.value)}
                    maxLength={254}
                    autoComplete="email"
                    required
                  />
                  <FieldError message={errors.email} />
                </label>
                <label className="block">
                  <span className="flex items-center gap-2 text-sm text-ink">
                    <CalendarClock className="h-4 w-4 text-amber" aria-hidden /> Fecha preferida para benchmarks en vivo
                  </span>
                  <input
                    type="date"
                    className={inputClass}
                    value={fields.preferred_session_date}
                    onChange={(event) => setField("preferred_session_date", event.target.value)}
                  />
                  <FieldError message={errors.preferred_session_date} />
                </label>
                <label className="block">
                  <span className="text-sm text-ink">Notas (pares, venues, volumen, restricciones)</span>
                  <textarea
                    className={`${inputClass} min-h-24`}
                    value={fields.notes}
                    onChange={(event) => setField("notes", event.target.value)}
                    maxLength={2000}
                  />
                  <FieldError message={errors.notes} />
                </label>
                <div className="hidden" aria-hidden>
                  <label>
                    Website
                    <input
                      tabIndex={-1}
                      autoComplete="off"
                      value={fields.company_website}
                      onChange={(event) => setField("company_website", event.target.value)}
                    />
                  </label>
                </div>
              </div>

              <div className="mt-6 border-t border-line pt-4 font-mono text-xs text-muted">
                Selección: {selected.length} motores · {structure}
                {selected.length > 0 ? (
                  <span className="block text-green">
                    Piso ARR año 1 de los motores elegidos: ${(selectedYear1Low / 1_000_000).toFixed(2)}M
                  </span>
                ) : null}
              </div>

              {result && !result.success && result.error ? (
                <p role="alert" className="mt-4 border border-red/60 bg-red/5 px-3 py-2 font-mono text-xs text-red">
                  {result.error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={isPending}
                className="mt-6 inline-flex items-center justify-center gap-2 bg-amber px-4 py-3 font-mono text-sm font-semibold uppercase tracking-widest text-bg transition hover:bg-amber/90 disabled:opacity-60"
              >
                {isPending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
                {isPending ? "Registrando…" : "Agendar sesión de benchmarks"}
              </button>
            </fieldset>
          </form>
        )}
      </div>
    </section>
  );
}
