import { eventAdvertUntil } from "@/lib/event-schedule";
import { getContentGalleryImages } from "@/lib/programme-images";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { EventAdvert, type AdvertisedEvent } from "./EventAdvert";

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

function currentTimestamp() {
  return Date.now();
}

/** Advertises every published event until it is over. Renders nothing when there is none. */
export async function HomeEvents() {
  const now = currentTimestamp();
  const events: AdvertisedEvent[] = (await getPublishedContent("events", 200))
    .filter((event) => text(event, "title") && text(event, "slug"))
    .map((event) => ({
      id: event.id,
      title: text(event, "title"),
      href: `/events/${encodeURIComponent(text(event, "slug"))}`,
      location: text(event, "location"),
      startsAt: text(event, "starts_at"),
      endsAt: text(event, "ends_at"),
      image: text(event, "image_url") || getContentGalleryImages(event)[0] || "",
      until: eventAdvertUntil(event),
    }))
    .filter((event) => event.until > now)
    .sort((a, b) => (Date.parse(a.startsAt) || Infinity) - (Date.parse(b.startsAt) || Infinity) || b.until - a.until);

  return events.length ? <EventAdvert events={events} renderedAt={now} /> : null;
}
