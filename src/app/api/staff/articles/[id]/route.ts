import { NextResponse } from "next/server";
import { requireStaff } from "@/lib/supabase/server";
import { jsonError } from "@/lib/supabase/server";
import { parseArticleInput, rowToStaffArticle } from "@/lib/articles-api";

/** Staff article publishing — administrators and editors only.
 *  PATCH updates an article; DELETE removes it permanently. */

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const guard = await requireStaff(request);
  if (!guard.ok) return guard.response;

  const { data: existing } = await guard.db
    .from("pe_articles")
    .select("id, slug")
    .eq("id", params.id)
    .maybeSingle();
  if (!existing) return jsonError("Article not found", 404);

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonError("Invalid JSON body");
  }

  const parsed = parseArticleInput(payload, existing.slug);
  if ("error" in parsed) return jsonError(parsed.error);
  const value = parsed.value;

  const { data, error } = await guard.db
    .from("pe_articles")
    .update({ ...value, updated_at: new Date().toISOString() })
    .eq("id", params.id)
    .select("*")
    .single();

  if (error) {
    if (error.code === "23505") {
      return jsonError("An article with this slug already exists", 409);
    }
    return jsonError("Failed to update article", 500);
  }

  return NextResponse.json({
    article: rowToStaffArticle(data as Record<string, unknown>),
  });
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const guard = await requireStaff(request);
  if (!guard.ok) return guard.response;

  const { data, error } = await guard.db
    .from("pe_articles")
    .delete()
    .eq("id", params.id)
    .select("id")
    .maybeSingle();

  if (error) return jsonError("Failed to delete article", 500);
  if (!data) return jsonError("Article not found", 404);
  return NextResponse.json({ ok: true });
}
