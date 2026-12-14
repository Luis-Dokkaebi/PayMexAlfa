import Image from "next/image";

const NAV_LINKS = [
  { href: "#playbook", label: "Playbook" },
  { href: "#simulador", label: "Latencia & PnL" },
  { href: "#catalogo", label: "13 Motores" },
  { href: "#zero-custody", label: "Zero-Custody & Spin-Off" },
  { href: "#deal-builder", label: "Deal Builder" },
];

const TICKER_ITEMS = [
  "RUST · C++20 · SIN GARBAGE COLLECTION",
  "OBJETIVO TICK-TO-DECISION ~35 µs",
  "STACK ESTÁNDAR PYTHON/NODE ~15 ms",
  "MEV: 5–30 bps POR BLOQUE GRANDE",
  "ZERO-CUSTODY · API KEYS SIN RETIRO",
  "PERFORMANCE FEE SOBRE HIGH-WATER MARK",
  "SPIN-OFF B2B · ARR COMPARTIDO",
];

export function TopBar() {
  const tickerLoop = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3">
        <a href="#top" className="flex items-center gap-3" aria-label="Paymex BTC · Alfa, ir al inicio">
          <Image
            src="/brand/paymex-btc-wordmark-white.png"
            alt="Paymex BTC"
            width={1200}
            height={169}
            priority
            className="h-5 w-auto"
          />
          <span className="border border-amber px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.25em] text-amber">
            ALFA
          </span>
        </a>
        <nav aria-label="Secciones" className="hidden gap-5 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-widest text-muted transition hover:text-amber"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#deal-builder"
          className="border border-amber px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-amber transition hover:bg-amber hover:text-bg"
        >
          Agendar benchmark
        </a>
      </div>
      <div className="overflow-hidden border-t border-line bg-panel py-1.5" aria-hidden>
        <div className="ticker-track flex w-max gap-10 whitespace-nowrap font-mono text-[11px] tracking-widest text-muted">
          {tickerLoop.map((item, index) => (
            <span key={`${item}-${index}`}>
              <span className="text-green">▲</span> {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
