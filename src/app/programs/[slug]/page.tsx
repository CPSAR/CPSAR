import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { ProgrammeOverview } from "@/app/components/ProgrammeOverview";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { ProgrammeGallery } from "@/app/components/ProgrammeGallery";
import { getPublishedBySlug, getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { getContentGalleryImages } from "@/lib/programme-images";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = await getPublishedBySlug("programmes", slug);
  return { title: item && typeof item.title === "string" ? `${item.title} | CPSAR Programs` : "Programs | CPSAR" };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const item = await getPublishedBySlug("programmes", slug);
  if (!item) notFound();

  const value = (key: string) => typeof item[key] === "string" ? item[key] as string : "";
  const images = getContentGalleryImages(item);
  const related = (await getPublishedContent("programmes", 4))
    .filter((program) => text(program, "slug") !== slug)
    .slice(0, 2);

  return (
    <main className="bg-[#eaf4f9] text-[#173a60]">
      <PublicPageHeader tone="dark" eyebrow="CPSAR programme" title={value("title")} description={value("summary")} compact>
        <Link href="/programs" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/35 px-4 text-sm font-bold text-white underline-offset-4 transition-colors hover:border-white hover:bg-white/10 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><ArrowLeft aria-hidden="true" className="size-4" />All programmes</Link>
      </PublicPageHeader>
      <article className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 sm:py-20">
        <nav aria-label="On this programme page" className="mb-10 flex flex-wrap gap-2 border-b border-[#c7dce9] pb-6 sm:mb-12">
          {value("body") && <a href="#programme-overview" className="inline-flex min-h-10 items-center rounded-full border border-[#b8cfdf] bg-white px-4 text-sm font-semibold text-[#173a60] transition hover:border-[#24578E] hover:bg-[#f3f8fb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]">Overview</a>}
        {images.length > 0 && <a href="#programme-gallery" className="inline-flex min-h-10 items-center rounded-full border border-[#b8cfdf] bg-white px-4 text-sm font-semibold text-[#173a60] transition hover:border-[#24578E] hover:bg-[#f3f8fb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]">Photo gallery <span className="ml-1 text-xs text-[#54728b]">{images.length}</span></a>}
          <a href="#programme-participation" className="inline-flex min-h-10 items-center rounded-full border border-[#b8cfdf] bg-white px-4 text-sm font-semibold text-[#173a60] transition hover:border-[#24578E] hover:bg-[#f3f8fb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]">Get involved</a>
        </nav>
        {value("body") && <section id="programme-overview" aria-labelledby="programme-overview-title" className="mb-12 scroll-mt-28 sm:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">Programme overview</p>
          <h2 id="programme-overview-title" className="mt-3 text-3xl font-bold tracking-[-0.035em] text-[#14365F] sm:text-4xl">What this programme is about</h2>
          <ProgrammeOverview body={value("body")} />
        </section>}
        {images.length > 0 && <div id="programme-gallery" className="mb-12 sm:mb-16"><ProgrammeGallery images={images} title={value("title")} /></div>}
        <section id="programme-participation" aria-labelledby="programme-participation-title" className="mt-14 scroll-mt-28 border-t-2 border-[#5BC0DE] bg-[#14365F] px-6 py-8 text-white sm:mt-16 sm:px-9 sm:py-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9be0f5]">Programme enquiries</p>
          <div className="mt-3 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 id="programme-participation-title" className="text-3xl font-bold tracking-[-0.035em] text-white">Ask about {value("title")}.</h2>
              <p className="mt-3 leading-7 text-blue-100">Contact CPSAR for current dates, participation details, or questions about this programme.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#5BC0DE] px-5 font-bold text-[#14365F] transition-colors hover:bg-[#8bd9ed] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Contact CPSAR <ArrowRight aria-hidden="true" className="size-4" /></Link>
              <Link href="/programs" className="inline-flex min-h-11 items-center rounded-full border border-white/35 px-5 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">All programmes</Link>
            </div>
          </div>
        </section>
        {related.length > 0 && <RelatedProgrammes programs={related} />}
      </article>
    </main>
  );
}

function text(item: PublicContentRecord, key: string) {
  return typeof item[key] === "string" ? item[key] as string : "";
}

function RelatedProgrammes({ programs }: { programs: PublicContentRecord[] }) {
  return (
    <section aria-labelledby="related-programmes" className="mt-14 sm:mt-16">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">Explore more</p>
      <h2 id="related-programmes" className="mt-3 text-3xl font-bold tracking-[-0.035em] text-[#173a60]">Related programmes</h2>
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        {programs.map((program) => <Link key={program.id} href={`/programs/${text(program, "slug")}`} className="group rounded-2xl border border-[#c7dce9] bg-white p-6 transition-[transform,box-shadow,border-color] hover:-translate-y-1 hover:border-[#5BC0DE] hover:shadow-[0_14px_32px_rgba(18,44,75,0.1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E] motion-reduce:transform-none"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">CPSAR programme</p><h3 className="mt-3 text-xl font-bold leading-tight text-[#173a60]">{text(program, "title")}</h3>{text(program, "summary") && <p className="mt-3 text-sm leading-6 text-slate-600">{text(program, "summary")}</p>}<span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#24578E]">Explore programme <ArrowLeft aria-hidden="true" className="size-4 rotate-180 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></span></Link>)}
      </div>
    </section>
  );
}
