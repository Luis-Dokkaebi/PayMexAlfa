export function formatUsdCompact(value: number): string {
  const sign = value < 0 ? "−" : "";
  const abs = Math.abs(value);
  if (abs >= 1_000_000_000) return `${sign}$${(abs / 1_000_000_000).toFixed(2)}B`;
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(abs >= 10_000_000 ? 1 : 2)}M`;
  if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(0)}K`;
  return `${sign}$${abs.toFixed(0)}`;
}

export function formatBps(value: number): string {
  return `${value.toFixed(1)} bps`;
}

export function formatLatencyUs(microseconds: number): string {
  if (microseconds >= 1000) return `${(microseconds / 1000).toFixed(microseconds >= 10_000 ? 0 : 1)} ms`;
  return `${microseconds.toFixed(0)} µs`;
}
