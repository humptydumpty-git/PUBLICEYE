import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Browser Supabase client (singleton). Uses the public publishable/anon key —
 * safe to expose; Row Level Security protects the data.
 * Falls back to placeholders so static prerendering never crashes when env
 * vars are absent (e.g. local builds); real values come from .env/Vercel.
 */
let client: SupabaseClient | undefined;

export function getSupabaseBrowser(): SupabaseClient {
  if (client) return client;
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder";
  client = createClient(url, anonKey);
  return client;
}
