import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { getContentGalleryImages } from "@/lib/programme-images";
import { shouldOptimizePublicImage } from "@/lib/public-image";
import { BrandMark } from "../BrandMark";

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

/** The one-line text from the admin area, or the first full sentence of the summary. */
function oneSentence(item: PublicContentRecord) {
  const summary = text(item, "summary").trim();
  return text(item, "short_summary").trim() || (summary.match(/^[\s\S]+?[.!?](?=\s|$)/)?.[0] ?? summary);
}

export async function HomeProgrammes() {
  const programmes = (await getPublishedContent("programmes", 100))
    .sort((a, b) => Number(a.display_order ?? 0) - Number(b.display_order ?? 0))
    .filter((item) => text(item, "title") && text(item, "slug"))
    .slice(0, 4);

  if (!programmes.length) return null;

  return (
    <section aria-labelledby="home-programmes-title" className="cpsar-section-space overflow-x-clip bg-white text-[#14365F]">
      <div className="cpsar-container">
        <header className="mb-[var(--cpsar-space-stack)] flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div><h2 id="home-programmes-title" className="cpsar-type-section font-bold">What we do</h2><p className="mt-3 max-w-2xl leading-7 text-[#425b72]">Our programmes run through the year, on campuses and in communities.</p></div>
          <Link href="/programs" className="inline-flex min-h-11 shrink-0 whitespace-nowrap items-center gap-2 self-start font-semibold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F] sm:self-auto">All programmes <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </header>
        {/* Phones swipe sideways. From tablets up, the first programme leads and the rest sit beside it. */}
        <ul className="cpsar-swipe md:grid md:grid-cols-2 md:gap-x-[var(--cpsar-space-split)] md:gap-y-[var(--cpsar-space-grid)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          {programmes.map((programme, index) => {
            const image = getContentGalleryImages(programme)[0];
            const lead = index === 0;
            return <li key={programme.id} className={`min-w-0 ${lead ? "md:row-span-3" : "md:border-b md:border-[#c7dce9] md:pb-[var(--cpsar-space-grid)] md:last:border-b-0 md:last:pb-0"}`}>
              <Link href={`/programs/${encodeURIComponent(text(programme, "slug"))}`} className={`group flex h-full flex-col rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F] ${lead ? "" : "md:flex-row md:items-center md:gap-5 lg:gap-7"}`}>
                <div className={`relative w-full shrink-0 overflow-hidden rounded-2xl bg-[#eaf4f9] aspect-[4/3] ${lead ? "md:aspect-auto md:min-h-[20rem] md:flex-1" : "md:aspect-square md:w-32 lg:aspect-[4/3] lg:w-44"}`}>
                  {image ? <Image src={image} alt="" fill sizes={lead ? "(max-width: 767px) 82vw, 55vw" : "(max-width: 767px) 82vw, 12rem"} unoptimized={!shouldOptimizePublicImage(image)} className="cpsar-photo-zoom object-cover" /> : <BrandMark className="absolute inset-0 m-auto w-1/2 text-[#24578E]" />}
                </div>
                <div className={`mt-5 min-w-0 ${lead ? "" : "md:mt-0"}`}>
                  <h3 className={`font-bold underline-offset-4 group-hover:underline ${lead ? "cpsar-type-card md:text-[length:var(--cpsar-type-section)] md:leading-tight" : "cpsar-type-card"}`}>{text(programme, "title")}</h3>
                  {oneSentence(programme) && <p className={`mt-2 leading-7 text-[#425b72] ${lead ? "md:text-lg" : ""}`}>{oneSentence(programme)}</p>}
                </div>
              </Link>
            </li>;
          })}
        </ul>
      </div>
    </section>
  );
}
