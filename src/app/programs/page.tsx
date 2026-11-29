import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Images } from "lucide-react";
import { ProgrammeImageSlideshow } from "@/app/components/ProgrammeImageSlideshow";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { getContentGalleryImages } from "@/lib/programme-images";

export const metadata: Metadata = { title: "Programmes" };

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

export default async function Page() {
  const programs = await getPublishedContent("programmes", 100);

  return (
    <main className="bg-[#14365F] text-white">
      <PublicPageHeader
        tone="dark"
        centered
        eyebrow="What we do"
        title="Programmes in action."
        description="Explore CPSAR’s published learning, research, and community activities."
      />

      <section aria-label="CPSAR programmes" className="bg-[#eaf4f9] text-[#173a60]">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        {programs.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:gap-7">
            {programs.map((program) => {
              const images = getContentGalleryImages(program);
              const href = `/programs/${text(program, "slug")}`;

              return (
                <article key={program.id} className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#c7dce9] bg-white shadow-[0_12px_34px_rgba(18,44,75,0.08)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE] hover:shadow-[0_20px_44px_rgba(18,44,75,0.15)] motion-reduce:transform-none motion-reduce:transition-none">
                  {images.length > 0 ? (
                    <ProgrammeImageSlideshow images={images} title={text(program, "title")} href={href} heightClassName="h-60 sm:h-72" />
                  ) : (
                    <div aria-hidden="true" className="flex h-52 items-center justify-center bg-[radial-gradient(circle_at_top_right,rgba(91,192,222,0.34),transparent_38%),linear-gradient(145deg,#14365F,#07558E)] text-[#b7edfb] sm:h-60"><Images className="size-10" /></div>
                  )}
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]"><span aria-hidden="true" className="h-px w-6 bg-[#5BC0DE]" />CPSAR programme</p>
                    <h2 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.03em] text-[#173a60] sm:text-3xl">
                      <Link href={href} className="rounded-sm outline-offset-4 transition-colors hover:text-[#24578E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E]">
                        {text(program, "title")}
                      </Link>
                    </h2>
                    {text(program, "summary") && <p className="mt-4 flex-1 leading-7 text-slate-600">{text(program, "summary")}</p>}
                    <div className="mt-6 border-t border-[#dbe7ee] pt-5">
                      <Link href={href} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 transition-colors hover:text-[#173a60] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">
                        Explore programme <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="max-w-2xl rounded-r-xl border-l-4 border-[#5BC0DE] bg-white px-6 py-5 leading-7 text-slate-600 shadow-sm">Programme information will appear here once published.</p>
        )}
        </div>
      </section>
    </main>
  );
}
