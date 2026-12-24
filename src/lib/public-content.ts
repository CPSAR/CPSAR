import { createSupabaseServerClient } from "@/lib/supabase/server";

export type PublicContentRecord = Record<string, unknown> & { id: string };

const publicTables = new Set([
  "programmes", "programme_video_highlights", "events", "news_articles", "resources", "leadership_members", "partners", "testimonials", "alumni_members", "gallery_items", "impact_stats",
]);

export async function getPublishedContent(table: string, limit = 50): Promise<PublicContentRecord[]> {
  if (!publicTables.has(table)) return [];
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_PUBLISHABLE_KEY) return [];
  try {
    const supabase = createSupabaseServerClient();
    let query = supabase.from(table).select("*").eq("published", true);
    query = table === "leadership_members"
      ? query.order("display_order", { ascending: true, nullsFirst: true })
      : query.order("created_at", { ascending: false });
    const { data, error } = await query.limit(limit);
    if (error || !data) return [];
    return data as PublicContentRecord[];
  } catch {
    return [];
  }
}

export async function getPublishedBySlug(table: string, slug: string): Promise<PublicContentRecord | null> {
  if (!new Set(["programmes", "events", "news_articles"]).has(table)) return null;
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_PUBLISHABLE_KEY) return null;
  try {
    const supabase = createSupabaseServerClient();
    let query = supabase
      .from(table)
      .select("*")
      .eq("slug", slug)
      .eq("published", true);
    if (table === "news_articles") {
      query = query.or(`published_at.is.null,published_at.lte.${new Date().toISOString()}`);
    }
    const { data, error } = await query.maybeSingle();
    if (error || !data) return null;
    return data as PublicContentRecord;
  } catch {
    return null;
  }
}
