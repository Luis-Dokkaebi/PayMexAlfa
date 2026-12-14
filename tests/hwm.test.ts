import { describe, expect, test } from "vitest";
import { computeHighWaterMarkFees, computeSpinOffArr } from "@/lib/hwm";

describe("computeHighWaterMarkFees", () => {
  test("charges fee only on gains above the high-water mark", () => {
    const rows = computeHighWaterMarkFees(100, [0.1, -0.1, 0.05], 0.2);
    expect(rows[0]?.feeCharged).toBeCloseTo(2, 10);
    expect(rows[0]?.navAfterFee).toBeCloseTo(108, 10);
    expect(rows[1]?.feeCharged).toBe(0);
    expect(rows[2]?.feeCharged).toBe(0);
    expect(rows[2]?.highWaterMark).toBeCloseTo(108, 10);
  });

  test("resumes charging once the previous peak is exceeded", () => {
    const rows = computeHighWaterMarkFees(100, [0.1, -0.05, 0.1], 0.2);
    const navBeforeThird = rows[1]!.navAfterFee * 1.1;
    expect(rows[2]?.feeCharged).toBeCloseTo((navBeforeThird - 108) * 0.2, 10);
  });

  test("does not mutate the input returns array", () => {
    const returns = [0.01, 0.02] as const;
    computeHighWaterMarkFees(100, returns, 0.2);
    expect(returns).toEqual([0.01, 0.02]);
  });
});

describe("computeSpinOffArr", () => {
  test("splits ARR by BitInvestment share", () => {
    const result = computeSpinOffArr({ clientFunds: 100, averageAcvUsd: 120_000, bitInvestmentSharePct: 40 });
    expect(result.arrUsd).toBe(12_000_000);
    expect(result.bitInvestmentArrUsd).toBeCloseTo(4_800_000, 6);
    expect(result.payMexArrUsd).toBeCloseTo(7_200_000, 6);
  });

  test("clamps share to 0..100 and funds to non-negative integers", () => {
    const result = computeSpinOffArr({ clientFunds: -3.5, averageAcvUsd: 100, bitInvestmentSharePct: 150 });
    expect(result.arrUsd).toBe(0);
    expect(computeSpinOffArr({ clientFunds: 1, averageAcvUsd: 100, bitInvestmentSharePct: 150 }).payMexArrUsd).toBe(0);
  });
});
