import { describe, expect, test } from "vitest";
import { dealInquirySchema } from "@/lib/deal-schema";

const VALID = {
  executive_name: "Ana Pérez",
  role: "Head of Quant",
  email: "  ANA@Example.com ",
  selected_startups: ["muonshield-mev", "ou-statarb"],
  preferred_deal_structure: "Licencia API",
  preferred_session_date: "",
  notes: "BTC/ETH perps",
};

describe("dealInquirySchema", () => {
  test("accepts a valid inquiry and normalizes email and empty date", () => {
    const parsed = dealInquirySchema.parse(VALID);
    expect(parsed.email).toBe("ana@example.com");
    expect(parsed.preferred_session_date).toBeUndefined();
  });

  test("rejects empty startup selection", () => {
    expect(dealInquirySchema.safeParse({ ...VALID, selected_startups: [] }).success).toBe(false);
  });

  test("rejects unknown deal structure", () => {
    expect(dealInquirySchema.safeParse({ ...VALID, preferred_deal_structure: "Gratis" }).success).toBe(false);
  });

  test("rejects malformed slugs and emails", () => {
    expect(dealInquirySchema.safeParse({ ...VALID, selected_startups: ["DROP TABLE"] }).success).toBe(false);
    expect(dealInquirySchema.safeParse({ ...VALID, email: "not-an-email" }).success).toBe(false);
  });

  test("accepts ISO date and rejects other formats", () => {
    expect(dealInquirySchema.parse({ ...VALID, preferred_session_date: "2027-01-15" }).preferred_session_date).toBe("2027-01-15");
    expect(dealInquirySchema.safeParse({ ...VALID, preferred_session_date: "15/01/2027" }).success).toBe(false);
  });
});
