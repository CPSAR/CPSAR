import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpenText } from "lucide-react";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { getContentGalleryImages } from "@/lib/programme-images";
import { shouldOptimizePublicImage } from "@/lib/public-image";

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

export async function HomeProgrammes() {
  const programmes = (await getPublishedContent("programmes", 100))
    .sort((a, b) => Number(a.display_order ?? 0) - Number(b.display_order ?? 0))
    .filter((item) => text(item, "title") && text(item, "slug"))
    .slice(0, 3);

  if (!programmes.length) return null;

  return (
    <section aria-labelledby="home-programmes-title" className="cpsar-section-space bg-white px-[var(--cpsar-page-gutter)] text-[#14365F]">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 border-b border-[#14365F]/15 pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:pb-8">
          <div><p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]"><span aria-hidden="true" className="h-px w-8 bg-[#5BC0DE]" />CPSAR in practice</p><h2 id="home-programmes-title" className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.04em]">Programmes in action.</h2></div>
          <Link href="/programs" className="inline-flex min-h-11 items-center gap-2 self-start font-semibold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F] sm:self-auto">All programmes <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </header>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {programmes.map((programme, index) => {
            const image = getContentGalleryImages(programme)[0];
            const href = `/programs/${encodeURIComponent(text(programme, "slug"))}`;
            return <article key={programme.id} className={`group min-w-0 border border-[#14365F]/12 bg-[#f7fafc] shadow-[0_10px_28px_rgba(20,54,95,0.05)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE]/70 hover:shadow-[0_20px_42px_rgba(20,54,95,0.13)] motion-reduce:transform-none motion-reduce:transition-none ${index === 0 ? "md:row-span-2 md:flex md:flex-col lg:row-span-1" : ""}`}>
              <Link href={href} className="flex h-full flex-col focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#5BC0DE]">
                <div className={`relative shrink-0 overflow-hidden bg-[#e4f2f8] ${index === 0 ? "aspect-[16/9] md:aspect-[4/3] lg:aspect-[16/10]" : "aspect-[16/10]"}`}>
                  {image ? <Image src={image} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw" unoptimized={!shouldOptimizePublicImage(image)} className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none" /> : <div className="flex size-full items-center justify-center bg-[linear-gradient(145deg,#14365F,#07558E)] text-[#a9e9fa]"><BookOpenText aria-hidden="true" className="size-10" /></div>}
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">Programme {String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-xl font-bold leading-snug sm:text-2xl">{text(programme, "title")}</h3>
                  {text(programme, "summary") && <p className="mt-3 line-clamp-3 leading-7 text-[#425b72]">{text(programme, "summary")}</p>}
                  <span className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-[#24578E]">Explore programme <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></span>
                </div>
              </Link>
            </article>;
          })}
        </div>
      </div>
    </section>
  );
}
