import { z } from "zod";
import { STARTUPS, type Startup } from "@/lib/startups-data";
import { getSupabaseClient } from "@/lib/supabase";

export type StartupSource = "supabase" | "local";

export interface StartupCatalogResult {
  startups: Startup[];
  source: StartupSource;
}

const startupRowSchema = z.object({
  id: z.number().int(),
  slug: z.string(),
  code_name: z.string(),
  category: z.enum(["Core HFT", "Quant Alpha", "Risk & Silicio", "Spin-Off B2B"]),
  sub_category: z.string(),
  priority_tier: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  tagline: z.string(),
  what_it_is: z.string(),
  physics_math_core: z.string(),
  math_model: z.string(),
  architecture: z.array(z.string()),
  tech_stack: z.array(z.string()),
  problem_solved_for_bitinvestment: z.string(),
  integration_steps: z.array(z.string()),
  design_target: z.string(),
  revenue_model: z.string(),
  arr_year1_est: z.string(),
  arr_year3_est: z.string(),
  arr_year1_low_usd: z.coerce.number(),
  arr_year1_high_usd: z.coerce.number(),
  arr_year3_low_usd: z.coerce.number(),
  arr_year3_high_usd: z.coerce.number(),
  integration_type: z.enum(["API Key", "Bare-Metal SDK", "Managed Account", "Joint Spin-Off"]),
});

const STARTUP_COLUMNS = Object.keys(startupRowSchema.shape).join(",");

function localCatalog(): StartupCatalogResult {
  return { startups: [...STARTUPS], source: "local" };
}

/**
 * Loads the 13 startups from Supabase. Falls back to the bundled seed data when Supabase
 * is not configured, unreachable, or returns rows that fail validation.
 */
export async function getStartupCatalog(): Promise<StartupCatalogResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return localCatalog();
  }

  try {
    const { data, error } = await supabase
      .from("startups")
      .select(STARTUP_COLUMNS)
      .order("id", { ascending: true })
      .limit(50);

    if (error) {
      console.error("[startups] Supabase query failed, using local catalog:", error.message);
      return localCatalog();
    }

    const parsed = z.array(startupRowSchema).safeParse(data);
    if (!parsed.success || parsed.data.length === 0) {
      console.error("[startups] Supabase rows invalid or empty, using local catalog.");
      return localCatalog();
    }

    return { startups: parsed.data, source: "supabase" };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "unknown error";
    console.error("[startups] Supabase unreachable, using local catalog:", message);
    return localCatalog();
  }
}
