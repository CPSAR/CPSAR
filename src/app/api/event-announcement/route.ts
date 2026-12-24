import { createSupabaseServerClient } from "@/lib/supabase/server";
import { startOfKigaliDay } from "@/lib/event-schedule";
import type { EventAnnouncement } from "@/lib/event-announcement";

const headers = { "Cache-Control": "no-store" };

export async function GET() {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_PUBLISHABLE_KEY) {
    return Response.json({ event: null }, { headers });
  }

  try {
    const now = new Date();
    // Keep recently updated events with a pending date visible for two weeks.
    const recent = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
    // An event without an end time counts until the end of its day.
    const today = new Date(startOfKigaliDay(now.getTime())).toISOString();
    const { data, error } = await createSupabaseServerClient()
      .from("events")
      .select("id,title,slug,starts_at,location")
      .eq("published", true)
      .or(`starts_at.gte.${now.toISOString()},ends_at.gte.${now.toISOString()},and(ends_at.is.null,starts_at.gte.${today}),and(starts_at.is.null,updated_at.gte.${recent.toISOString()})`)
      .order("updated_at", { ascending: false })
      .limit(1)
      .abortSignal(AbortSignal.timeout(5000))
      .maybeSingle();

    if (error) return Response.json({ event: null }, { status: 503, headers });

    const event: EventAnnouncement | null = data && data.id && data.title && data.slug
      ? {
          id: data.id,
          title: data.title,
          slug: data.slug,
          startsAt: data.starts_at ?? null,
          location: data.location ?? "",
        }
      : null;

    return Response.json({ event }, { headers });
  } catch {
    return Response.json({ event: null }, { status: 503, headers });
  }
}
