import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { STARTUPS } from "@/lib/startups-data";
import { accessToken, timingSafeEqual } from "@/lib/access";
import { isRateLimited, resetRateLimit } from "@/lib/rate-limit";

describe("startup catalog", () => {
  test("contains exactly 13 startups with unique ids and slugs", () => {
    expect(STARTUPS).toHaveLength(13);
    expect(new Set(STARTUPS.map((s) => s.id)).size).toBe(13);
    expect(new Set(STARTUPS.map((s) => s.slug)).size).toBe(13);
  });

  test("ARR ranges are ordered and year 3 exceeds year 1", () => {
    for (const startup of STARTUPS) {
      expect(startup.arr_year1_high_usd).toBeGreaterThanOrEqual(startup.arr_year1_low_usd);
      expect(startup.arr_year3_low_usd).toBeGreaterThan(startup.arr_year1_high_usd);
    }
  });

  test("supabase/schema.sql seeds every startup slug", () => {
    const sql = readFileSync(path.resolve(__dirname, "../supabase/schema.sql"), "utf8");
    for (const startup of STARTUPS) {
      expect(sql).toContain(`'${startup.slug}'`);
    }
  });
});

describe("access token", () => {
  test("is deterministic and differs per code", async () => {
    const first = await accessToken("alpha");
    expect(await accessToken("alpha")).toBe(first);
    expect(await accessToken("beta")).not.toBe(first);
    expect(timingSafeEqual(first, first)).toBe(true);
    expect(timingSafeEqual(first, first.slice(1))).toBe(false);
  });
});

describe("rate limiter", () => {
  test("blocks the 6th request inside the window and frees it after", () => {
    resetRateLimit();
    const start = 1_000_000;
    for (let i = 0; i < 5; i += 1) expect(isRateLimited("ip", start + i)).toBe(false);
    expect(isRateLimited("ip", start + 10)).toBe(true);
    expect(isRateLimited("ip", start + 11 * 60 * 1000)).toBe(false);
  });
});
