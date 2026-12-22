import { NextRequest, NextResponse } from "next/server";
import { jsonError, requireAdmin, type PeRole } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ROLES: PeRole[] = ["admin", "editor", "user"];

/**
 * Update a user's role / active state (administrator only).
 * Safety rails: an admin cannot demote or disable themselves, and the
 * last active administrator can never be demoted or disabled.
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const guard = await requireAdmin(request);
  if (!guard.ok) return guard.response;

  const targetId = params.id;
  let body: { role?: string; display_name?: string; is_active?: boolean };
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid request body.");
  }

  const { data: target, error: fetchError } = await guard.db
    .from("pe_users")
    .select("*")
    .eq("id", targetId)
    .maybeSingle();
  if (fetchError) return jsonError(fetchError.message, 500);
  if (!target) return jsonError("User not found.", 404);

  const isSelf = guard.user.id === targetId;
  const demotingAdmin =
    target.role === "admin" && body.role !== undefined && body.role !== "admin";
  const disablingAdmin = target.role === "admin" && body.is_active === false;

  if (isSelf && (body.role !== undefined || body.is_active !== undefined)) {
    return jsonError("You cannot change your own role or disable yourself.");
  }

  if (demotingAdmin || disablingAdmin) {
    const { count } = await guard.db
      .from("pe_users")
      .select("id", { count: "exact", head: true })
      .eq("role", "admin")
      .eq("is_active", true);
    if ((count ?? 0) <= 1) {
      return jsonError(
        "This is the last active administrator and cannot be demoted or disabled."
      );
    }
  }

  const patch: Record<string, unknown> = {};
  if (body.role !== undefined) {
    if (!ROLES.includes(body.role as PeRole)) return jsonError("Invalid role.");
    patch.role = body.role;
  }
  if (body.display_name !== undefined)
    patch.display_name = (body.display_name || "").trim() || null;
  if (body.is_active !== undefined) patch.is_active = !!body.is_active;
  if (Object.keys(patch).length === 0) return jsonError("Nothing to update.");

  const { data: updated, error } = await guard.db
    .from("pe_users")
    .update(patch)
    .eq("id", targetId)
    .select("*")
    .single();
  if (error) return jsonError(error.message, 500);

  // Keep Supabase Auth in sync: role metadata + ban state.
  const authPatch: { user_metadata?: object; ban_duration?: string } = {};
  if (patch.role) authPatch.user_metadata = { role: patch.role };
  if (patch.is_active === false) authPatch.ban_duration = "876000h"; // ~100y
  if (patch.is_active === true) authPatch.ban_duration = "none";
  if (Object.keys(authPatch).length > 0) {
    await guard.db.auth.admin.updateUserById(targetId, authPatch);
  }

  return NextResponse.json({ user: updated });
}

/**
 * Delete a user permanently (administrator only): removes the
 * pe_users profile and the Supabase Auth identity. Safety rails:
 * an admin cannot delete themselves, and the last active
 * administrator can never be deleted.
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const guard = await requireAdmin(request);
  if (!guard.ok) return guard.response;

  const targetId = params.id;
  if (guard.user.id === targetId) {
    return jsonError("You cannot delete your own account.", 403);
  }

  const { data: target, error: fetchError } = await guard.db
    .from("pe_users")
    .select("*")
    .eq("id", targetId)
    .maybeSingle();
  if (fetchError) return jsonError(fetchError.message, 500);
  if (!target) return jsonError("User not found.", 404);

  if (target.role === "admin" && target.is_active) {
    const { count } = await guard.db
      .from("pe_users")
      .select("id", { count: "exact", head: true })
      .eq("role", "admin")
      .eq("is_active", true);
    if ((count ?? 0) <= 1) {
      return jsonError(
        "This is the last active administrator and cannot be deleted.",
        403
      );
    }
  }

  const { error: profileError } = await guard.db
    .from("pe_users")
    .delete()
    .eq("id", targetId);
  if (profileError) return jsonError(profileError.message, 500);

  const { error } = await guard.db.auth.admin.deleteUser(targetId);
  if (error) return jsonError(error.message, 500);

  return NextResponse.json({ ok: true });
}
