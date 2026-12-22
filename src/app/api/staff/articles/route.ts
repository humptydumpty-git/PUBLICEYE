import { NextResponse } from "next/server";
import { requireStaff } from "@/lib/supabase/server";
import { jsonError } from "@/lib/supabase/server";
import { parseArticleInput, rowToStaffArticle } from "@/lib/articles-api";

/**
 * Staff article publishing — administrators and editors only.
 * GET  lists every article (drafts included) for the Secure Desk.
 * POST creates a new article (draft or published).
 */
export async function GET(request: Request) {
  const guard = await requireStaff(request);
  if (!guard.ok) return guard.response;

  const { data, error } = await guard.db
    .from("pe_articles")
    .select("*")
    .order("updated_at", { ascending: false })
    .limit(200);

  if (error) return jsonError("Failed to load articles", 500);
  return NextResponse.json({
    articles: (data ?? []).map((r) => rowToStaffArticle(r as Record<string, unknown>)),
  });
}

export async function POST(request: Request) {
  const guard = await requireStaff(request);
  if (!guard.ok) return guard.response;

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonError("Invalid JSON body");
  }

  const parsed = parseArticleInput(payload);
  if ("error" in parsed) return jsonError(parsed.error);
  const value = parsed.value;

  const { data, error } = await guard.db
    .from("pe_articles")
    .insert({ ...value, created_by: guard.user.id })
    .select("*")
    .single();

  if (error) {
    if (error.code === "23505") {
      return jsonError("An article with this slug already exists", 409);
    }
    return jsonError("Failed to create article", 500);
  }

  return NextResponse.json(
    { article: rowToStaffArticle(data as Record<string, unknown>) },
    { status: 201 }
  );
}
