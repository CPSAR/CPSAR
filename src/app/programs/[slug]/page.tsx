import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpenText, Images, UsersRound } from "lucide-react";
import { notFound } from "next/navigation";
import { ProgrammeOverview } from "@/app/components/ProgrammeOverview";
import { ProgrammeGallery } from "@/app/components/ProgrammeGallery";
import { ProgrammeImageSlideshow } from "@/app/components/ProgrammeImageSlideshow";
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
  const facts = getProgrammeFacts(value("body"));
  const body = facts.body;
  const related = (await getPublishedContent("programmes", 4))
    .filter((program) => text(program, "slug") !== slug)
    .slice(0, 2);

  return (
    <main className="bg-white text-[#14365F]">
      <header className="border-b border-[#c7dce9] bg-[linear-gradient(135deg,#f2f8fb_0%,#e5f2f8_100%)]">
        <div className="mx-auto max-w-[1440px] px-[var(--cpsar-page-gutter)] pb-10 pt-8 sm:pb-14 lg:pb-16">
          <Link href="/programs" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]"><ArrowLeft aria-hidden="true" className="size-4" />All programmes</Link>
          <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(24rem,1.05fr)] lg:items-center lg:gap-14">
            {images.length > 0 && <figure className="relative order-1 aspect-[16/10] overflow-hidden rounded-2xl border border-white/70 bg-[#dcebf3] shadow-[0_20px_56px_rgba(20,54,95,0.16)] lg:order-2 lg:aspect-[5/3]">
              <ProgrammeImageSlideshow images={images.slice(0, 3)} title={value("title")} label={value("title")} imagePosition="50% 18%" showPauseControl heightClassName="h-full w-full" />
            </figure>}
            <div className="order-2 lg:order-1">
              <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#24578E]"><span aria-hidden="true" className="h-px w-8 bg-[#5BC0DE]" />CPSAR · Programme</p>
              <h1 className="mt-4 max-w-3xl text-[clamp(2.6rem,5vw,5rem)] font-bold leading-[1.02] tracking-[-0.05em] text-[#14365F] [text-wrap:balance]">{value("title")}</h1>
              {value("summary") && <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{value("summary")}</p>}
              {(facts.audience || facts.cadence || facts.scale) && <dl className="mt-7 grid gap-3 border-t border-[#c7dce9] pt-5 sm:grid-cols-2 xl:grid-cols-3">
                {facts.audience && <div className="rounded-xl border border-white bg-white/80 p-4 shadow-sm sm:col-span-2 xl:col-span-1"><dt className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#54728b]">Designed for</dt><dd className="mt-2 text-sm font-semibold leading-6 text-[#14365F]">{facts.audience}</dd></div>}
                {facts.cadence && <div className="rounded-xl border border-white bg-white/80 p-4 shadow-sm"><dt className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#54728b]">Cadence</dt><dd className="mt-2 text-sm font-semibold leading-6 text-[#14365F]">{facts.cadence}</dd></div>}
                {facts.scale && <div className="rounded-xl border border-white bg-white/80 p-4 shadow-sm"><dt className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#54728b]">Reach</dt><dd className="mt-2 text-sm font-semibold leading-6 text-[#14365F]">{facts.scale}</dd></div>}
              </dl>}
              <nav aria-label="On this programme page" className="mt-7 flex flex-wrap gap-2 border-t border-[#c7dce9] pt-4">
                {body && <a href="#programme-overview" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#c7dce9] bg-white/70 px-4 text-sm font-semibold text-[#24578E] transition-colors hover:bg-white hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"><BookOpenText aria-hidden="true" className="size-4" />Overview</a>}
                {images.length > 0 && <a href="#programme-gallery" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#c7dce9] bg-white/70 px-4 text-sm font-semibold text-[#24578E] transition-colors hover:bg-white hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"><Images aria-hidden="true" className="size-4" />Activity gallery <span className="text-xs text-slate-500">{images.length}</span></a>}
                <a href="#programme-participation" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#c7dce9] bg-white/70 px-4 text-sm font-semibold text-[#24578E] transition-colors hover:bg-white hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"><UsersRound aria-hidden="true" className="size-4" />Taking part</a>
              </nav>
            </div>
          </div>
        </div>
      </header>
      <article className="cpsar-page-header-space mx-auto max-w-[1280px] px-[var(--cpsar-page-gutter)]">
        {body && <section id="programme-overview" aria-labelledby="programme-overview-title" className="scroll-mt-28">
          <div className="grid gap-7 border-b border-[#c7dce9] pb-9 md:grid-cols-[minmax(14rem,0.7fr)_minmax(0,1.3fr)] md:gap-12 md:pb-12">
            <div className="md:sticky md:top-28 md:self-start"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">Programme overview</p><h2 id="programme-overview-title" className="mt-3 max-w-md text-3xl font-bold leading-tight tracking-[-0.035em] text-[#14365F] sm:text-4xl">Purpose and activity</h2><p className="mt-4 max-w-xs text-sm leading-6 text-slate-600">A closer look at the programme and the activities described by CPSAR.</p></div>
            <ProgrammeOverview body={body} />
          </div>
        </section>}
        {images.length > 0 && <div id="programme-gallery" className="mt-12 scroll-mt-28 sm:mt-16"><ProgrammeGallery images={images} title={value("title")} /></div>}
        <section id="programme-participation" aria-labelledby="programme-participation-title" className="mt-14 scroll-mt-28 border border-[#c7dce9] bg-[linear-gradient(135deg,#f1f8fb_0%,#e6f3f8_100%)] px-6 py-8 sm:mt-16 sm:px-9 sm:py-10">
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
