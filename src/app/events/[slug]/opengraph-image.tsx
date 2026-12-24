import { notFound } from "next/navigation";
import { eventWhen } from "@/lib/event-schedule";
import { previewImage, previewSize } from "@/lib/preview-image";
import { getContentGalleryImages } from "@/lib/programme-images";
import { getPublishedBySlug } from "@/lib/public-content";

export const runtime = "nodejs";
export const revalidate = 300;
export const alt = "CPSAR event: name, date and place";
export const size = previewSize;
export const contentType = "image/jpeg";

export default async function EventPreview({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getPublishedBySlug("events", slug);
  if (!event) notFound();
  const text = (key: string) => typeof event[key] === "string" ? event[key] as string : "";
  return previewImage({
    label: "CPSAR event",
    title: text("title"),
    details: [eventWhen(text("starts_at"), text("ends_at")), text("location")],
    image: text("image_url") || getContentGalleryImages(event)[0] || "",
  });
}
