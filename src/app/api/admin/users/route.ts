import { NextResponse } from "next/server";
import {
  jsonError,
  requireAdmin,
  DEFAULT_PASSWORD,
  type PeRole,
} from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ROLES: PeRole[] = ["admin", "editor", "user"];

/** List all accounts (administrator only). */
export async function GET(request: Request) {
  const guard = await requireAdmin(request);
  if (!guard.ok) return guard.response;

  const { data, error } = await guard.db
    .from("pe_users")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) return jsonError(error.message, 500);
  return NextResponse.json({ users: data });
}

/**
 * Create an account (administrator only — the sole power to create users).
 * The account gets the default first-login password (12345678, or an
 * explicit password if the admin supplies one) and is flagged
 * must_change_password so the user is forced to set a new password
 * before accessing anything else.
 */
export async function POST(request: Request) {
  const guard = await requireAdmin(request);
  if (!guard.ok) return guard.response;

  let body: {
    email?: string;
    display_name?: string;
    role?: string;
    password?: string;
  };
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid request body.");
  }

  const email = (body.email || "").trim().toLowerCase();
  const role = (body.role || "user") as PeRole;
  if (!email.includes("@")) return jsonError("A valid email is required.");
  if (!ROLES.includes(role)) return jsonError("Invalid role.");

  const generated = !body.password;
  const password = body.password || DEFAULT_PASSWORD;
  if (password.length < 8)
    return jsonError("Password must be at least 8 characters.");

  const { data: created, error } = await guard.db.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { role },
  });
  if (error || !created.user) {
    return jsonError(
      error?.message || "Could not create user. They may already exist.",
      422
    );
  }

  const { data: profile, error: profileError } = await guard.db
    .from("pe_users")
    .insert({
      id: created.user.id,
      email,
      role,
      display_name: (body.display_name || "").trim() || null,
      must_change_password: true,
      is_active: true,
      created_by: guard.user.id,
    })
    .select("*")
    .single();
  if (profileError) {
    return jsonError(profileError.message, 500);
  }

  return NextResponse.json(
    { user: profile, tempPassword: generated ? password : undefined },
    { status: 201 }
  );
}
