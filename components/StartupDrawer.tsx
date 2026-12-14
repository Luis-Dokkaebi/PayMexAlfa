"use client";

import { useEffect, useRef } from "react";
import { Check, Plus, X } from "lucide-react";
import { PRIORITY_TIER_LABELS, type Startup } from "@/lib/startups-data";

interface StartupDrawerProps {
  startup: Startup | null;
  isSelected: boolean;
  onToggleSelect: (slug: string) => void;
  onClose: () => void;
}

export function StartupDrawer({ startup, isSelected, onToggleSelect, onClose }: StartupDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!startup) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [startup, onClose]);

  if (!startup) return null;

  const titleId = `drawer-title-${startup.slug}`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Cerrar detalle"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-line bg-panel"
      >
        <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-panel px-6 py-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-amber">
              #{String(startup.id).padStart(2, "0")} · {startup.sub_category}
            </p>
            <h3 id={titleId} className="mt-1 text-2xl font-semibold text-ink">
              {startup.code_name}
            </h3>
            <p className="mt-1 text-sm text-muted">{startup.tagline}</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="border border-line p-2 text-muted transition hover:border-amber hover:text-amber"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </header>

        <div className="space-y-8 px-6 py-6">
          <div className="flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-widest">
            <span className="border border-amber/60 px-2 py-1 text-amber">{PRIORITY_TIER_LABELS[startup.priority_tier]}</span>
            <span className="border border-line px-2 py-1 text-muted">{startup.category}</span>
            <span className="border border-cyan/60 px-2 py-1 text-cyan">{startup.integration_type}</span>
          </div>

          <section>
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted">Qué es</h4>
            <p className="mt-2 text-sm leading-relaxed text-ink">{startup.what_it_is}</p>
          </section>

          <section>
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted">Núcleo físico-matemático</h4>
            <p className="mt-2 text-sm leading-relaxed text-ink">{startup.physics_math_core}</p>
            <pre className="mt-3 overflow-x-auto border border-line bg-bg p-4 font-mono text-[13px] leading-relaxed text-green">
              {startup.math_model}
            </pre>
          </section>

          <section>
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted">Arquitectura</h4>
            <ol className="mt-3 space-y-2">
              {startup.architecture.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm text-ink">
                  <span className="font-mono text-amber">{String(index + 1).padStart(2, "0")}</span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {startup.tech_stack.map((tech) => (
                <span key={tech} className="bg-panel-2 px-2 py-0.5 font-mono text-[11px] text-cyan">
                  {tech}
                </span>
              ))}
            </div>
            <p className="mt-3 font-mono text-xs text-muted">{startup.design_target}</p>
          </section>

          <section className="border-l-2 border-amber bg-bg p-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-amber">Problema que resuelve a BitInvestment</h4>
            <p className="mt-2 text-sm leading-relaxed text-ink">{startup.problem_solved_for_bitinvestment}</p>
          </section>

          <section>
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted">
              Cómo se integra · {startup.integration_type}
            </h4>
            <ol className="mt-3 space-y-2">
              {startup.integration_steps.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm text-ink">
                  <span className="font-mono text-cyan">{index + 1}.</span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h4 className="font-mono text-xs uppercase tracking-widest text-muted">Cuánto dinero genera</h4>
            <p className="mt-2 text-sm text-ink">{startup.revenue_model}</p>
            <dl className="mt-3 grid grid-cols-2 gap-px border border-line bg-line">
              <div className="bg-bg p-4">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-muted">ARR año 1 (est.)</dt>
                <dd className="mt-1 font-mono text-xl text-green">{startup.arr_year1_est}</dd>
              </div>
              <div className="bg-bg p-4">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-muted">ARR año 3 (est.)</dt>
                <dd className="mt-1 font-mono text-xl text-green">{startup.arr_year3_est}</dd>
              </div>
            </dl>
          </section>
        </div>

        <footer className="sticky bottom-0 mt-auto border-t border-line bg-panel px-6 py-4">
          <button
            type="button"
            onClick={() => onToggleSelect(startup.slug)}
            aria-pressed={isSelected}
            className={`inline-flex w-full items-center justify-center gap-2 px-4 py-3 font-mono text-sm font-semibold uppercase tracking-widest transition ${
              isSelected ? "border border-green text-green hover:bg-green/10" : "bg-amber text-bg hover:bg-amber/90"
            }`}
          >
            {isSelected ? <Check className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
            {isSelected ? "En el piloto · quitar" : "Añadir al piloto de este trimestre"}
          </button>
        </footer>
      </aside>
    </div>
  );
}
