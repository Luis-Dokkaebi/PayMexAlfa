/**
 * Latency & PnL impact model used by the interactive simulator.
 * Transparent, parameter-driven estimate. Every input is editable in the UI;
 * real numbers come from the live benchmark session, not from this model.
 */

export interface LatencyScenario {
  dailyVolumeUsd: number;
  standardLatencyUs: number;
  paymexLatencyUs: number;
  /** Half-life of an arbitrage opportunity once it appears, in milliseconds. */
  opportunityHalfLifeMs: number;
  /** Gross edge of a captured arbitrage cycle, in bps of the cycle notional. */
  arbEdgeBps: number;
  /** Share of daily volume that is arbitrage / graph routing flow (0..1). */
  arbFlowShare: number;
  /** Share of daily volume that today touches the public mempool (0..1). */
  publicMempoolShare: number;
  /** Average sandwich / front-running cost on exposed flow, in bps. */
  sandwichCostBps: number;
  /** MuonShield fee on protected volume, in bps. */
  shieldFeeBps: number;
  /** Adverse price drift per millisecond of execution delay, in bps. */
  adverseDriftBpsPerMs: number;
}

export interface LatencyImpact {
  latencyGapMs: number;
  speedupFactor: number;
  captureRateStandard: number;
  captureRatePaymex: number;
  arbUpliftBps: number;
  adverseSelectionSavedBps: number;
  mevSavedBps: number;
  blendedSavedBps: number;
  dailyPnlUsd: number;
  annualPnlUsd: number;
}

export const DEFAULT_SCENARIO: LatencyScenario = {
  dailyVolumeUsd: 25_000_000,
  standardLatencyUs: 15_000,
  paymexLatencyUs: 35,
  opportunityHalfLifeMs: 5,
  arbEdgeBps: 8,
  arbFlowShare: 0.2,
  publicMempoolShare: 0.35,
  sandwichCostBps: 18,
  shieldFeeBps: 3,
  adverseDriftBpsPerMs: 0.04,
};

const DAYS_PER_YEAR = 365;
const BPS_PER_UNIT = 10_000;
const MAX_ADVERSE_SAVED_BPS = 50;

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(Math.max(value, min), max);
}

/** Fraction of opportunities still alive after `latencyMs`, given exponential decay. */
export function survivalProbability(latencyMs: number, halfLifeMs: number): number {
  if (halfLifeMs <= 0) return 0;
  return Math.pow(0.5, Math.max(latencyMs, 0) / halfLifeMs);
}

export function computeLatencyImpact(input: LatencyScenario): LatencyImpact {
  const standardUs = clamp(input.standardLatencyUs, 1, 1_000_000);
  const paymexUs = clamp(input.paymexLatencyUs, 1, standardUs);
  const standardMs = standardUs / 1000;
  const paymexMs = paymexUs / 1000;
  const latencyGapMs = standardMs - paymexMs;

  const halfLife = clamp(input.opportunityHalfLifeMs, 0.01, 10_000);
  const captureRateStandard = survivalProbability(standardMs, halfLife);
  const captureRatePaymex = survivalProbability(paymexMs, halfLife);

  const arbFlowShare = clamp(input.arbFlowShare, 0, 1);
  const publicMempoolShare = clamp(input.publicMempoolShare, 0, 1);

  const arbUpliftBps =
    clamp(input.arbEdgeBps, 0, 1000) * (captureRatePaymex - captureRateStandard) * arbFlowShare;
  const adverseSelectionSavedBps = Math.min(
    clamp(input.adverseDriftBpsPerMs, 0, 10) * latencyGapMs,
    MAX_ADVERSE_SAVED_BPS,
  );
  const netShieldBps = Math.max(
    clamp(input.sandwichCostBps, 0, 1000) - clamp(input.shieldFeeBps, 0, 1000),
    0,
  );
  const mevSavedBps = netShieldBps * publicMempoolShare;

  const blendedSavedBps = arbUpliftBps + adverseSelectionSavedBps + mevSavedBps;
  const dailyVolume = clamp(input.dailyVolumeUsd, 0, 1e12);
  const dailyPnlUsd = (dailyVolume * blendedSavedBps) / BPS_PER_UNIT;

  return {
    latencyGapMs,
    speedupFactor: standardUs / paymexUs,
    captureRateStandard,
    captureRatePaymex,
    arbUpliftBps,
    adverseSelectionSavedBps,
    mevSavedBps,
    blendedSavedBps,
    dailyPnlUsd,
    annualPnlUsd: dailyPnlUsd * DAYS_PER_YEAR,
  };
}
