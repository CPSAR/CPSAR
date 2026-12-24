import { pageMetadata } from "@/lib/page-metadata";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent } from "@/lib/public-content";
import { homeGalleryPhotos, type GalleryPhoto } from "@/lib/home-gallery";
import { GalleryBrowser } from "./GalleryBrowser";

export const metadata = pageMetadata({
  title: "Gallery",
  description: "Photographs from CPSAR workshops, conferences, campaigns and student gatherings in Rwanda.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const uploaded: GalleryPhoto[] = (await getPublishedContent("gallery_items", 200)).flatMap((item) =>
    typeof item.image_url === "string" && item.image_url
      ? [{ id: `upload-${item.id}`, title: String(item.caption || item.alt_text || "CPSAR photograph"), src: item.image_url }]
      : []);
  const photos: GalleryPhoto[] = [...uploaded, ...homeGalleryPhotos];

  return (
    <main className="bg-[#f2f7fa] text-[#14365F]">
      <PublicPageHeader title="Gallery" description={`${photos.length} photographs from CPSAR activities and gatherings. Select one to view it in full.`} />
      <GalleryBrowser photos={photos} />
    </main>
  );
}
