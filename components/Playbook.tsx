import { SectionHeader } from "@/components/SectionHeader";

const PRINCIPLES = [
  {
    title: "No vendemos features. Vendemos supervivencia y ventaja injusta.",
    body: "En mercados cuantitativos la herramienta te hace ganar en microsegundos o te deja expuesto frente al siguiente cisne negro. Todo lo que no se mide en µs, bps o Sharpe es ruido.",
  },
  {
    title: "Construir vs. absorber.",
    body: "Replicar este stack exige contratar físicos experimentales, ingenieros de sistemas bare-metal y especialistas en microestructura, y esperar tres años de iteración. Absorberlo cuesta un piloto de un trimestre.",
  },
  {
    title: "Un solo interlocutor, trece motores.",
    body: "BitInvestment no necesita 13 proveedores. Necesita una plataforma con un núcleo común (Rust + C++, cero GC, zero-copy) y un contrato que crece con el resultado.",
  },
];

const PHASES = [
  {
    phase: "FASE 1",
    title: "Aterrizar en el dolor inmediato",
    window: "Trimestre 1",
    body: "Licenciamiento directo por API para frenar el sangrado silencioso: latencia en mempools, ataques MEV/sandwich y riesgo de colas pesadas.",
    engines: "DAQ-Chain · MuonShield · FatTail RiskOS · BellmanFlow",
    metric: "KPI: bps recuperados por bloque grande, p99 de latencia, ES 97.5% vs. realizado",
  },
  {
    phase: "FASE 2",
    title: "Desplegar capital sin fricción",
    window: "Trimestres 2–3",
    body: "Motores de reversión a la media (Ornstein-Uhlenbeck) y control de riesgo conectados a sus cuentas institucionales vía API keys sin permiso de retiro. Performance fee sobre High-Water Mark.",
    engines: "OU-StatArb · CrossBorder Atomic · KellySilicon · RegimeNet",
    metric: "KPI: Sharpe neto de fees, correlación con BTC, max drawdown",
  },
  {
    phase: "FASE 3",
    title: "El Spin-Off conjunto",
    window: "Trimestre 4 en adelante",
    body: "Joint Venture entre BitInvestment y Pay Mex Solutions para empaquetar la infraestructura bare-metal como SaaS/IaaS para cientos de fondos medianos, family offices y mesas sin físicos ni programadores de bajo nivel. ARR repartido entre ambos.",
    engines: "EvoAlpha Foundry + los 13 motores empaquetados",
    metric: "KPI: clientes activos, ARR, net revenue retention",
  },
];

export function Playbook() {
  return (
    <section id="playbook" className="border-b border-line">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader
          index="01"
          eyebrow="Playbook de Adquisición & Sinergia Institucional"
          title="Land and Expand: entrar por el dolor, quedarse por el PnL, escalar por el Spin-Off."
          lead="Cero humo corporativo. Cada fase tiene un KPI medible y una condición de salida. Si una fase no paga, no hay siguiente fase."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {PRINCIPLES.map((principle) => (
            <article key={principle.title} className="border-l-2 border-amber bg-panel p-6">
              <h3 className="text-base font-semibold text-ink">{principle.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{principle.body}</p>
            </article>
          ))}
        </div>

        <ol className="mt-12 grid gap-px overflow-hidden border border-line bg-line lg:grid-cols-3">
          {PHASES.map((phase) => (
            <li key={phase.phase} className="flex flex-col bg-panel p-6">
              <div className="flex items-center justify-between font-mono text-xs tracking-widest">
                <span className="text-amber">{phase.phase}</span>
                <span className="text-muted">{phase.window}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-ink">{phase.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{phase.body}</p>
              <p className="mt-5 font-mono text-xs text-cyan">{phase.engines}</p>
              <p className="mt-2 font-mono text-xs text-green">{phase.metric}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
