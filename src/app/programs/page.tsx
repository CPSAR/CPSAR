import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProgrammeImageSlideshow } from "@/app/components/ProgrammeImageSlideshow";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { getContentGalleryImages } from "@/lib/programme-images";

export const metadata: Metadata = { title: "Programs" };

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

export default async function Page() {
  const programs = await getPublishedContent("programmes", 100);

  return (
    <main className="bg-white">
      <PublicPageHeader
        eyebrow="What we do"
        title="Programs and activities"
        description="Explore CPSAR’s published learning, research, and community activities."
      />

      <section aria-label="CPSAR programs" className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        {programs.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:gap-7">
            {programs.map((program) => {
              const images = getContentGalleryImages(program);
              const href = `/programs/${text(program, "slug")}`;

              return (
                <article key={program.id} className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_10px_30px_rgba(18,44,75,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE]/70 hover:shadow-[0_18px_42px_rgba(18,44,75,0.12)] motion-reduce:transform-none motion-reduce:transition-none">
                  {images.length > 0 ? (
                    <ProgrammeImageSlideshow images={images} title={text(program, "title")} href={href} heightClassName="h-60 sm:h-72" />
                  ) : (
                    <div aria-hidden="true" className="h-2 bg-[#5BC0DE]" />
                  )}
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">CPSAR programme</p>
                    <h2 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.03em] text-[#173a60] sm:text-3xl">
                      <Link href={href} className="outline-offset-4 hover:text-[#24578E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E]">
                        {text(program, "title")}
                      </Link>
                    </h2>
                    {text(program, "summary") && <p className="mt-4 flex-1 leading-7 text-slate-600">{text(program, "summary")}</p>}
                    <div className="mt-6 border-t border-slate-200 pt-5">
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
          <p className="max-w-2xl border-l-4 border-[#5BC0DE] bg-[#f3f8fb] px-6 py-5 leading-7 text-slate-600">Program information will appear here once published.</p>
        )}
      </section>
    </main>
  );
}
