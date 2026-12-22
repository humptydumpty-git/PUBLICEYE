import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import {
  adminClient,
  bearerToken,
  getAuthedUser,
  getProfile,
  jsonError,
} from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Change the signed-in user's own password (admin, editor and user).
 * The current password must be re-entered and is verified server-side
 * before any change is made; on success the forced-change flag is
 * cleared. This is the only way passwords are changed — direct client
 * updates to pe_users are not trusted for this.
 */
export async function POST(request: Request) {
  const token = bearerToken(request);
  if (!token) return jsonError("Not signed in", 401);
  const user = await getAuthedUser(token);
  if (!user || !user.email) return jsonError("Invalid session", 401);

  const db = adminClient();
  const profile = await getProfile(db, user.id);
  if (!profile || !profile.is_active) {
    return jsonError("Account is suspended. Contact the administrator.", 403);
  }

  let body: { currentPassword?: string; newPassword?: string };
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid request body.");
  }

  const currentPassword = body.currentPassword || "";
  const newPassword = body.newPassword || "";
  if (!currentPassword) return jsonError("Current password is required.");
  if (newPassword.length < 8)
    return jsonError("New password must be at least 8 characters.");
  if (newPassword === currentPassword)
    return jsonError("Your new password must be different from the current one.");

  // Verify the current password against Supabase Auth.
  const anon = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder",
    { auth: { persistSession: false, autoRefreshToken: false } }
  );
  const { error: verifyError } = await anon.auth.signInWithPassword({
    email: user.email,
    password: currentPassword,
  });
  if (verifyError) return jsonError("Current password is incorrect.", 401);

  const { error } = await db.auth.admin.updateUserById(user.id, {
    password: newPassword,
  });
  if (error) return jsonError(error.message, 422);

  const { error: flagError } = await db
    .from("pe_users")
    .update({ must_change_password: false })
    .eq("id", user.id);
  if (flagError) return jsonError(flagError.message, 500);

  return NextResponse.json({ ok: true });
}
