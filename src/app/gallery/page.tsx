import type { Metadata } from "next";
import Image from "next/image";
import { AssociationCTA } from "@/app/components/AssociationCTA";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";

export const metadata: Metadata = { title: "Gallery" };

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

export default async function GalleryPage() {
  const images = await getPublishedContent("gallery_items", 200);

  return (
    <main className="bg-white">
      <PublicPageHeader
        eyebrow="CPSAR in action"
        title="Gallery"
        description="Photos from CPSAR activities and community events."
      />
      <section aria-label="CPSAR activity photos" className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        {images.length ? (
          <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {images.map((item) => {
              const caption = text(item, "caption");
              return (
                <li key={item.id} className="mb-5 break-inside-avoid">
                  <figure className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_8px_24px_rgba(18,44,75,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE]/70 hover:shadow-[0_18px_36px_rgba(18,44,75,0.12)] motion-reduce:transform-none motion-reduce:transition-none">
                    {text(item, "image_url") && <div className="overflow-hidden bg-slate-100"><Image src={text(item, "image_url")} alt={text(item, "alt_text")} width={900} height={700} unoptimized className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none" /></div>}
                    {caption && <figcaption className="border-t border-slate-100 px-4 py-4 text-sm leading-6 text-slate-600">{caption}</figcaption>}
                  </figure>
                </li>
              );
            })}
          </ul>
        ) : <p className="max-w-2xl border-l-4 border-[#5BC0DE] bg-[#f3f8fb] px-6 py-5 leading-7 text-slate-600">Activity photos will appear here as CPSAR publishes them.</p>}
      </section>
      <AssociationCTA eyebrow="See yourself here" title="Take part in the CPSAR community." description="Explore current programmes or contact the team to learn how you can take part in future CPSAR activities." primaryLabel="Explore programmes" primaryHref="/programs" />
    </main>
  );
}
