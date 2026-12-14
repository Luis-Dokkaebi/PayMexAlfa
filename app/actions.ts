"use server";

import { headers } from "next/headers";
import { dealInquirySchema, type DealSubmitResult } from "@/lib/deal-schema";
import { isRateLimited } from "@/lib/rate-limit";
import { STARTUPS } from "@/lib/startups-data";
import { getSupabaseClient } from "@/lib/supabase";

const KNOWN_SLUGS = new Set(STARTUPS.map((startup) => startup.slug));

async function clientKey(): Promise<string> {
  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for") ?? "";
  return forwarded.split(",")[0]?.trim() || headerList.get("x-real-ip") || "unknown";
}

export async function submitDealInquiry(raw: unknown): Promise<DealSubmitResult> {
  if (typeof raw === "object" && raw !== null && "company_website" in raw) {
    const honeypot = (raw as { company_website?: unknown }).company_website;
    if (typeof honeypot === "string" && honeypot.length > 0) {
      return { success: true, error: null };
    }
  }

  const parsed = dealInquirySchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      if (!fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return { success: false, error: "Revisa los campos marcados.", fieldErrors };
  }

  const unknownSlugs = parsed.data.selected_startups.filter((slug) => !KNOWN_SLUGS.has(slug));
  if (unknownSlugs.length > 0) {
    return { success: false, error: "Selección de startups inválida." };
  }

  if (isRateLimited(await clientKey())) {
    return { success: false, error: "Demasiadas solicitudes. Intenta de nuevo en unos minutos." };
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      success: false,
      error: "Data Room aún no conectado (faltan variables de Supabase). Contacta al equipo Pay Mex.",
    };
  }

  const { error } = await supabase.from("deal_inquiries").insert({
    executive_name: parsed.data.executive_name,
    role: parsed.data.role,
    email: parsed.data.email,
    selected_startups: [...new Set(parsed.data.selected_startups)],
    preferred_deal_structure: parsed.data.preferred_deal_structure,
    preferred_session_date: parsed.data.preferred_session_date ?? null,
    notes: parsed.data.notes,
  });

  if (error) {
    console.error("[deal_inquiries] insert failed:", error.code, error.message);
    return { success: false, error: "No se pudo registrar la solicitud. Intenta de nuevo." };
  }

  return { success: true, error: null };
}
