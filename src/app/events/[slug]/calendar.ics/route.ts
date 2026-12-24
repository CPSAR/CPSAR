import { calendarFile } from "@/lib/event-calendar";
import { getPublishedBySlug } from "@/lib/public-content";
import { siteUrl } from "@/lib/site";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getPublishedBySlug("events", slug);
  const text = (key: string) => typeof event?.[key] === "string" ? event[key] as string : "";
  const file = event && calendarFile({ id: event.id, title: text("title"), location: text("location"), summary: text("summary"), startsAt: text("starts_at"), endsAt: text("ends_at"), updatedAt: text("updated_at"), url: `${siteUrl}/events/${encodeURIComponent(slug)}` });
  if (!file) return new Response("Event not found", { status: 404 });
  return new Response(file, { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="cpsar-event.ics"', "Cache-Control": "no-store" } });
}
