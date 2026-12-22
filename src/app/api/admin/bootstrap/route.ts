import { NextResponse } from "next/server";
import { DEFAULT_PASSWORD, adminClient, jsonError } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * One-time bootstrap of the FIRST administrator.
 * Guarded by PE_SETUP_TOKEN and refuses to run once any administrator
 * exists. Visit /setup with the token to create the first admin account.
 */
export async function POST(request: Request) {
  const expected = process.env.PE_SETUP_TOKEN;
  if (!expected) {
    return jsonError("Bootstrap is not configured on this deployment.", 503);
  }

  let body: {
    token?: string;
    email?: string;
    password?: string;
    display_name?: string;
  };
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid request body.");
  }

  if (!body.token || body.token !== expected) {
    return jsonError("Invalid setup token.", 401);
  }

  const email = (body.email || "").trim().toLowerCase();
  const password = body.password || DEFAULT_PASSWORD;
  if (!email.includes("@")) return jsonError("A valid email is required.");
  if (password.length < 8)
    return jsonError("Password must be at least 8 characters.");

  const db = adminClient();

  const { data: existingAdmin } = await db
    .from("pe_users")
    .select("id")
    .eq("role", "admin")
    .limit(1)
    .maybeSingle();
  if (existingAdmin) {
    return jsonError(
      "An administrator account already exists. Bootstrap is closed.",
      409
    );
  }

  const { data: created, error } = await db.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { role: "admin" },
  });
  if (error || !created.user) {
    return jsonError(error?.message || "Could not create administrator.", 422);
  }

  const { error: profileError } = await db.from("pe_users").insert({
    id: created.user.id,
    email,
    role: "admin",
    display_name: (body.display_name || "").trim() || null,
    must_change_password: true,
    is_active: true,
    created_by: null,
  });
  if (profileError) {
    return jsonError(profileError.message, 500);
  }

  return NextResponse.json({ ok: true, email });
}
