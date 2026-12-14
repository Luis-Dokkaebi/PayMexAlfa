import { describe, expect, test } from "vitest";
import { computeLatencyImpact, DEFAULT_SCENARIO, survivalProbability } from "@/lib/latency";

describe("survivalProbability", () => {
  test("returns 0.5 after exactly one half-life", () => {
    expect(survivalProbability(5, 5)).toBeCloseTo(0.5, 10);
  });

  test("returns 1 at zero latency and 0 for non-positive half-life", () => {
    expect(survivalProbability(0, 5)).toBe(1);
    expect(survivalProbability(1, 0)).toBe(0);
  });
});

describe("computeLatencyImpact", () => {
  test("default scenario: Pay Mex is ~428x faster and captures more opportunities", () => {
    const impact = computeLatencyImpact(DEFAULT_SCENARIO);
    expect(impact.speedupFactor).toBeCloseTo(15000 / 35, 6);
    expect(impact.captureRatePaymex).toBeGreaterThan(impact.captureRateStandard);
    expect(impact.blendedSavedBps).toBeGreaterThan(0);
  });

  test("annual PnL equals daily PnL times 365 and daily PnL is volume x bps", () => {
    const impact = computeLatencyImpact(DEFAULT_SCENARIO);
    expect(impact.annualPnlUsd).toBeCloseTo(impact.dailyPnlUsd * 365, 6);
    expect(impact.dailyPnlUsd).toBeCloseTo((DEFAULT_SCENARIO.dailyVolumeUsd * impact.blendedSavedBps) / 10_000, 6);
  });

  test("MEV savings are net of shield fee and never negative", () => {
    const impact = computeLatencyImpact({ ...DEFAULT_SCENARIO, sandwichCostBps: 2, shieldFeeBps: 5 });
    expect(impact.mevSavedBps).toBe(0);
    const exposed = computeLatencyImpact({ ...DEFAULT_SCENARIO, publicMempoolShare: 1, sandwichCostBps: 20, shieldFeeBps: 3 });
    expect(exposed.mevSavedBps).toBeCloseTo(17, 10);
  });

  test("Pay Mex latency is clamped to never exceed the standard stack", () => {
    const impact = computeLatencyImpact({ ...DEFAULT_SCENARIO, standardLatencyUs: 100, paymexLatencyUs: 500 });
    expect(impact.latencyGapMs).toBe(0);
    expect(impact.speedupFactor).toBe(1);
  });

  test("invalid numeric input does not produce NaN", () => {
    const impact = computeLatencyImpact({ ...DEFAULT_SCENARIO, dailyVolumeUsd: Number.NaN, arbEdgeBps: Number.NaN });
    expect(Number.isNaN(impact.dailyPnlUsd)).toBe(false);
  });
});
