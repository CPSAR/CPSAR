import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, BookOpenText, Images, UsersRound } from "lucide-react";
import { notFound } from "next/navigation";
import { ProgrammeOverview } from "@/app/components/ProgrammeOverview";
import { ProgrammeGallery } from "@/app/components/ProgrammeGallery";
import { getPublishedBySlug, getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { getContentGalleryImages } from "@/lib/programme-images";
import { getProgrammeFacts } from "@/lib/programme-metadata";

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
  const heroImage = images[0] || value("image_url");
  const facts = getProgrammeFacts(value("body"));
  const body = facts.body;
  const related = (await getPublishedContent("programmes", 4))
    .filter((program) => text(program, "slug") !== slug)
    .slice(0, 2);

  return (
    <main className="bg-white text-[#14365F]">
      <header className="border-b border-[#c7dce9] bg-[#eaf4f9]">
        <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-8 sm:px-8 sm:pb-14 lg:px-10 lg:pb-16">
          <Link href="/programs" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]"><ArrowLeft aria-hidden="true" className="size-4" />All programmes</Link>
          <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(24rem,1.05fr)] lg:items-end lg:gap-14">
            <div>
              <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#24578E]"><span aria-hidden="true" className="h-px w-8 bg-[#5BC0DE]" />CPSAR · Programme</p>
              <h1 className="mt-4 max-w-3xl text-[clamp(2.6rem,5vw,5rem)] font-bold leading-[1.02] tracking-[-0.05em] text-[#14365F] [text-wrap:balance]">{value("title")}</h1>
              {value("summary") && <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{value("summary")}</p>}
              {(facts.audience || facts.cadence || facts.scale) && <dl className="mt-6 grid gap-4 border-t border-[#c7dce9] pt-4 sm:grid-cols-2">
                {facts.audience && <div><dt className="text-xs font-bold uppercase tracking-[0.12em] text-[#54728b]">Designed for</dt><dd className="mt-1 font-semibold leading-6 text-[#14365F]">{facts.audience}</dd></div>}
                {facts.cadence && <div><dt className="text-xs font-bold uppercase tracking-[0.12em] text-[#54728b]">Cadence</dt><dd className="mt-1 font-semibold leading-6 text-[#14365F]">{facts.cadence}</dd></div>}
                {facts.scale && <div><dt className="text-xs font-bold uppercase tracking-[0.12em] text-[#54728b]">Reach</dt><dd className="mt-1 font-semibold leading-6 text-[#14365F]">{facts.scale}</dd></div>}
              </dl>}
              <nav aria-label="On this programme page" className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#c7dce9] pt-4">
                {body && <a href="#programme-overview" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"><BookOpenText aria-hidden="true" className="size-4" />Overview</a>}
                {images.length > 0 && <a href="#programme-gallery" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"><Images aria-hidden="true" className="size-4" />Activity gallery <span className="text-xs text-slate-500">{images.length}</span></a>}
                <a href="#programme-participation" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"><UsersRound aria-hidden="true" className="size-4" />Taking part</a>
              </nav>
            </div>
            {heroImage && <figure className="relative aspect-[16/10] overflow-hidden bg-[#dcebf3] lg:aspect-[5/3]">
              <Image src={heroImage} alt={value("title")} fill sizes="(max-width: 1024px) 100vw, 52vw" priority unoptimized className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-[#102d50]/85 px-4 py-3 text-sm font-medium text-white sm:px-5">{value("title")} · CPSAR activity</figcaption>
            </figure>}
          </div>
        </div>
      </header>
      <article className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        {body && <section id="programme-overview" aria-labelledby="programme-overview-title" className="scroll-mt-28">
          <div className="grid gap-7 border-b border-[#c7dce9] pb-7 md:grid-cols-[minmax(14rem,0.7fr)_minmax(0,1.3fr)] md:gap-12">
            <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">Programme overview</p><h2 id="programme-overview-title" className="mt-3 max-w-md text-3xl font-bold leading-tight tracking-[-0.035em] text-[#14365F] sm:text-4xl">Purpose and activity</h2></div>
            <ProgrammeOverview body={body} />
          </div>
        </section>}
        {images.length > 0 && <div id="programme-gallery" className="mt-12 scroll-mt-28 sm:mt-16"><ProgrammeGallery images={images} title={value("title")} /></div>}
        <section id="programme-participation" aria-labelledby="programme-participation-title" className="mt-14 scroll-mt-28 border-t border-[#c7dce9] bg-[#eaf4f9] px-6 py-8 sm:mt-16 sm:px-9 sm:py-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#24578E]">Programme enquiries</p>
          <div className="mt-3 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 id="programme-participation-title" className="text-3xl font-bold tracking-[-0.035em] text-[#14365F]">Ask about {value("title")}.</h2>
              <p className="mt-3 leading-7 text-slate-600">Contact CPSAR for current dates, participation details, or questions about this programme.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 bg-[#14365F] px-5 font-bold text-white transition-colors hover:bg-[#24578E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]">Contact CPSAR <ArrowRight aria-hidden="true" className="size-4" /></Link>
              <Link href="/programs" className="inline-flex min-h-11 items-center border-b border-[#24578E] px-1 font-semibold text-[#24578E] transition-colors hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]">All programmes</Link>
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
