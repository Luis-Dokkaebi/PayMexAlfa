import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

export function readSupabaseConfig(): SupabaseConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) {
    return null;
  }
  return { url, anonKey };
}

export function isSupabaseConfigured(): boolean {
  return readSupabaseConfig() !== null;
}

/**
 * Server-side Supabase client using the public anon key.
 * Every read/write is bounded by Row Level Security policies in supabase/schema.sql.
 * Returns null when environment variables are missing so the UI can fall back to local data.
 */
export function getSupabaseClient(): SupabaseClient | null {
  const config = readSupabaseConfig();
  if (!config) {
    return null;
  }
  return createClient(config.url, config.anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
