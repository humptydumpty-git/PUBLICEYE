import { createClient, type SupabaseClient, type User } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export type PeRole = "admin" | "editor" | "user";

export interface PeProfile {
  id: string;
  email: string;
  role: PeRole;
  display_name: string | null;
  must_change_password: boolean;
  is_active: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";

/**
 * Service-role client (server-only). Bypasses Row Level Security — every
 * route using it MUST verify the caller first (see requireAdmin).
 */
export function adminClient(): SupabaseClient {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  return createClient(SUPABASE_URL, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function bearerToken(request: Request): string | null {
  const header = request.headers.get("authorization") || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1] : null;
}

/** Resolve a Supabase access token to its auth user (or null). */
export async function getAuthedUser(token: string): Promise<User | null> {
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder";
  const client = createClient(SUPABASE_URL, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user) return null;
  return data.user;
}

export async function getProfile(
  db: SupabaseClient,
  userId: string
): Promise<PeProfile | null> {
  const { data } = await db
    .from("pe_users")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  return (data as PeProfile) ?? null;
}

type GuardResult =
  | { ok: true; user: User; profile: PeProfile; db: SupabaseClient }
  | { ok: false; response: NextResponse };

/**
 * Verify the caller is a signed-in, active administrator.
 * Used by every /api/admin/* route — the administrator is the sole role
 * allowed to create accounts and reset passwords.
 */
export async function requireAdmin(request: Request): Promise<GuardResult> {
  const token = bearerToken(request);
  if (!token) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Not signed in" }, { status: 401 }),
    };
  }
  const user = await getAuthedUser(token);
  if (!user) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Invalid session" }, { status: 401 }),
    };
  }
  const db = adminClient();
  const profile = await getProfile(db, user.id);
  if (!profile || profile.role !== "admin" || !profile.is_active) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Administrator access required" },
        { status: 403 }
      ),
    };
  }
  return { ok: true, user, profile, db };
}

/**
 * Default password for brand-new / reset accounts. First login always
 * forces a change (must_change_password), so this is only ever a
 * one-time entry key — never a long-lived credential.
 */
export const DEFAULT_PASSWORD = "12345678";

/** Random temporary password (kept for future use; defaults above). */
export function tempPassword(): string {
  const alphabet =
    "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%";
  const bytes = new Uint8Array(14);
  crypto.getRandomValues(bytes);
  let out = "Pe!";
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return out;
}

export function jsonError(message: string, status = 400): NextResponse {
  return NextResponse.json({ error: message }, { status });
}
