"use client";

import { useCallback, useMemo, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { StartupDrawer } from "@/components/StartupDrawer";
import { usePilotSelection } from "@/components/PilotSelection";
import { PRIORITY_TIER_LABELS, type PriorityTier, type Startup } from "@/lib/startups-data";
import type { StartupSource } from "@/lib/startups";

interface StartupCatalogProps {
  startups: readonly Startup[];
  source: StartupSource;
}

type TierFilter = "all" | PriorityTier;

const TIER_FILTERS: readonly { value: TierFilter; label: string }[] = [
  { value: "all", label: "Los 13" },
  { value: 1, label: PRIORITY_TIER_LABELS[1] },
  { value: 2, label: PRIORITY_TIER_LABELS[2] },
  { value: 3, label: PRIORITY_TIER_LABELS[3] },
];

const TIER_ACCENT: Record<PriorityTier, string> = {
  1: "text-green border-green/60",
  2: "text-cyan border-cyan/60",
  3: "text-amber border-amber/60",
};

export function StartupCatalog({ startups, source }: StartupCatalogProps) {
  const [tier, setTier] = useState<TierFilter>("all");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const { toggle, isSelected, selected } = usePilotSelection();

  const visible = useMemo(
    () => (tier === "all" ? startups : startups.filter((startup) => startup.priority_tier === tier)),
    [startups, tier],
  );
  const openStartup = startups.find((startup) => startup.slug === openSlug) ?? null;
  const handleClose = useCallback(() => setOpenSlug(null), []);

  return (
    <section id="catalogo" className="border-b border-line">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader
          index="03"
          eyebrow="Catálogo de los 13 motores cuantitativos"
          title="Trece motores. Un solo núcleo bare-metal. Priorizados por impacto en el PnL de BitInvestment."
          lead="Clic en cualquier motor para ver arquitectura, modelo matemático, integración y economía. Añada al piloto los que quiera probar este trimestre."
        />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Filtrar por prioridad" className="flex flex-wrap gap-2">
            {TIER_FILTERS.map((filter) => {
              const isActive = tier === filter.value;
              return (
                <button
                  key={String(filter.value)}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setTier(filter.value)}
                  className={`border px-3 py-1.5 font-mono text-xs uppercase tracking-widest transition ${
                    isActive ? "border-amber bg-amber text-bg" : "border-line text-muted hover:border-amber hover:text-amber"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
          <p className="font-mono text-xs text-muted">
            Piloto: <span className="text-amber">{selected.length}</span> seleccionados · fuente:{" "}
            {source === "supabase" ? "Supabase live" : "seed local"}
          </p>
        </div>

        <ul className="mt-8 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((startup) => {
            const inPilot = isSelected(startup.slug);
            return (
              <li key={startup.slug} className="relative bg-panel">
                <button
                  type="button"
                  onClick={() => setOpenSlug(startup.slug)}
                  className="group flex h-full w-full flex-col p-6 text-left transition hover:bg-panel-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-muted">#{String(startup.id).padStart(2, "0")}</span>
                    <span className={`border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-widest ${TIER_ACCENT[startup.priority_tier]}`}>
                      N{startup.priority_tier}
                    </span>
                  </div>
                  <h3 className="mt-4 flex items-center gap-2 text-lg font-semibold text-ink">
                    {startup.code_name}
                    <ArrowUpRight className="h-4 w-4 text-muted transition group-hover:text-amber" aria-hidden />
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-amber">{startup.sub_category}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{startup.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {startup.tech_stack.slice(0, 3).map((tech) => (
                      <span key={tech} className="bg-bg px-2 py-0.5 font-mono text-[10px] text-cyan">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-end justify-between border-t border-line pt-4 font-mono text-xs">
                    <span className="text-muted">
                      ARR Y1 <span className="text-ink">{startup.arr_year1_est}</span>
                    </span>
                    <span className="text-muted">
                      Y3 <span className="text-green">{startup.arr_year3_est}</span>
                    </span>
                  </div>
                </button>
                {inPilot ? (
                  <span className="pointer-events-none absolute right-14 top-5 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-green">
                    <Check className="h-3 w-3" aria-hidden /> Piloto
                  </span>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>

      <StartupDrawer
        startup={openStartup}
        isSelected={openStartup ? isSelected(openStartup.slug) : false}
        onToggleSelect={toggle}
        onClose={handleClose}
      />
    </section>
  );
}
