import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_PASSWORD, jsonError, requireAdmin } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Reset a user's password (administrator only — e.g. forgotten password).
 * Sets the default first-login password (12345678, or an explicit one
 * if supplied) and forces a change at next login.
 */
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const guard = await requireAdmin(request);
  if (!guard.ok) return guard.response;

  let body: { password?: string } = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const generated = !body.password;
  const password = body.password || DEFAULT_PASSWORD;
  if (password.length < 8)
    return jsonError("Password must be at least 8 characters.");

  const { error } = await guard.db.auth.admin.updateUserById(params.id, {
    password,
  });
  if (error) return jsonError(error.message, 422);

  const { error: profileError } = await guard.db
    .from("pe_users")
    .update({ must_change_password: true })
    .eq("id", params.id);
  if (profileError) return jsonError(profileError.message, 500);

  return NextResponse.json({
    ok: true,
    tempPassword: generated ? password : undefined,
  });
}
