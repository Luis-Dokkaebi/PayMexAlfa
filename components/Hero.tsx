import Image from "next/image";
import { ArrowRight, Cpu, KeySquare, Network } from "lucide-react";
import type { Startup } from "@/lib/startups-data";
import { formatUsdCompact } from "@/lib/format";

interface HeroProps {
  startups: readonly Startup[];
}

const DEAL_MODES = [
  {
    icon: Cpu,
    code: "MODO 01",
    title: "Licenciamiento API",
    body: "Entramos por el dolor inmediato: latencia de mempool, MEV/sandwich y riesgo de colas pesadas. Llave API, integración en días, cobro por suscripción o bps protegidos.",
    href: "#catalogo",
  },
  {
    icon: KeySquare,
    code: "MODO 02",
    title: "Cuentas Gestionadas Zero-Custody",
    body: "Nuestros motores operan sus cuentas con API keys de solo trading. Retiros deshabilitados. Ustedes mantienen el 100% de la custodia. Cobramos solo sobre High-Water Mark.",
    href: "#zero-custody",
  },
  {
    icon: Network,
    code: "MODO 03",
    title: "Spin-Off B2B Conjunto",
    body: "Empaquetamos toda la infraestructura bare-metal y la vendemos como SaaS/IaaS a fondos medianos y family offices sin físicos en plantilla. ARR compartido.",
    href: "#zero-custody",
  },
];

function sum(values: readonly number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

export function Hero({ startups }: HeroProps) {
  const year1Low = sum(startups.map((startup) => startup.arr_year1_low_usd));
  const year1High = sum(startups.map((startup) => startup.arr_year1_high_usd));
  const year3Low = sum(startups.map((startup) => startup.arr_year3_low_usd));
  const year3High = sum(startups.map((startup) => startup.arr_year3_high_usd));

  const stats = [
    { label: "Motores cuantitativos", value: String(startups.length) },
    { label: "Objetivo de latencia", value: "~35 µs", note: "vs. ~15 ms stack estándar" },
    { label: "ARR estimado año 1", value: `${formatUsdCompact(year1Low)}–${formatUsdCompact(year1High)}` },
    { label: "ARR estimado año 3", value: `${formatUsdCompact(year3Low)}–${formatUsdCompact(year3High)}` },
  ];

  return (
    <section id="top" className="grid-bg relative overflow-hidden border-b border-line">
      <Image
        src="/brand/paymex-mark-white.png"
        alt=""
        aria-hidden
        width={512}
        height={689}
        priority
        className="pointer-events-none absolute -right-10 top-16 hidden w-[340px] opacity-[0.07] lg:block xl:right-16"
      />
      <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 md:pt-24">
        <Image
          src="/brand/paymex-mark-white.png"
          alt="Paymex BTC"
          width={512}
          height={689}
          priority
          className="mb-8 h-16 w-auto"
        />
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">
          Documento privado · Para el CEO y el Head of Quant de BitInvestment.io
        </p>
        <h1 className="mt-6 max-w-5xl text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-6xl">
          En HFT no hay soluciones bonitas.
          <br />
          <span className="text-amber">Hay microsegundos que ganas o cisnes negros que te entierran.</span>
        </h1>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted">
          Pay Mex Alfa son 13 motores cuantitativos construidos sobre un núcleo físico-matemático en Rust y C++:
          sin garbage collection, con SIMD y zero-copy, diseñados para decidir en microsegundos. No le ofrecemos
          a BitInvestment 13 proveedores. Le ofrecemos absorber una ventaja tecnológica que le tomaría tres años
          y millones de dólares construir desde cero contratando físicos experimentales e ingenieros bare-metal.
        </p>

        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-panel p-5">
              <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">{stat.label}</dt>
              <dd className="mt-2 font-mono text-2xl font-semibold text-ink md:text-3xl">{stat.value}</dd>
              {stat.note ? <dd className="mt-1 font-mono text-[11px] text-muted">{stat.note}</dd> : null}
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {DEAL_MODES.map((mode) => (
            <a
              key={mode.title}
              href={mode.href}
              className="group flex flex-col border border-line bg-panel p-6 transition hover:border-amber"
            >
              <div className="flex items-center justify-between">
                <mode.icon className="h-5 w-5 text-amber" aria-hidden />
                <span className="font-mono text-[11px] tracking-widest text-muted">{mode.code}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink">{mode.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{mode.body}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber">
                Ver detalle <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" aria-hidden />
              </span>
            </a>
          ))}
        </div>
        <p className="mt-6 font-mono text-[11px] text-muted">
          Cifras de ARR: rangos estimados internos de Pay Mex Solutions, no auditados. Latencias: objetivos de diseño a
          validar en sesión de benchmarks en vivo.
        </p>
      </div>
    </section>
  );
}
