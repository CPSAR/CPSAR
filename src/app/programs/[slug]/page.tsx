import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpenText, Images, UsersRound } from "lucide-react";
import { notFound } from "next/navigation";
import { ProgrammeOverview } from "@/app/components/ProgrammeOverview";
import { ProgrammeGallery } from "@/app/components/ProgrammeGallery";
import { ProgrammeImageSlideshow } from "@/app/components/ProgrammeImageSlideshow";
import { pageMetadata, shortDescription } from "@/lib/page-metadata";
import { getPublishedBySlug, getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { getContentGalleryImages } from "@/lib/programme-images";
import { getProgrammeFacts } from "@/lib/programme-metadata";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = await getPublishedBySlug("programmes", slug);
  if (!item) return { title: "Programme not found", robots: { index: false } };
  const title = text(item, "title");
  return pageMetadata({ title, description: shortDescription(text(item, "short_summary") || text(item, "summary"), `${title}, a CPSAR programme.`), path: `/programs/${encodeURIComponent(slug)}` });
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
      <header className="border-b border-[#c7dce9] bg-[#eaf4f9]">
        <div className="cpsar-container pb-[var(--cpsar-space-section-compact)] pt-5">
          <Link href="/programs" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]"><ArrowLeft aria-hidden="true" className="size-4" />All programmes</Link>
          <div className="cpsar-split mt-4 grid lg:grid-cols-[minmax(0,0.95fr)_minmax(24rem,1.05fr)] lg:items-center ">
            {images.length > 0 && <figure className="relative order-1 aspect-[16/10] overflow-hidden rounded-2xl border border-white/70 bg-[#dcebf3] shadow-[0_20px_56px_rgba(20,54,95,0.16)] lg:order-2 lg:aspect-[5/3]">
              <ProgrammeImageSlideshow images={images.slice(0, 3)} title={value("title")} imagePosition="50% 18%" showPauseControl heightClassName="h-full w-full" />
            </figure>}
            <div className="order-2 lg:order-1">
              <h1 className="cpsar-type-page max-w-3xl font-bold text-[#14365F]">{value("title")}</h1>
              {value("summary") && <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{value("summary")}</p>}
              {(facts.audience || facts.cadence || facts.scale) && <dl className="mt-7 grid gap-3 border-t border-[#c7dce9] pt-5 sm:grid-cols-2">
                {facts.audience && <div className="rounded-xl border border-white bg-white/80 p-4 shadow-sm sm:col-span-2"><dt className="text-sm font-bold text-[#54728b]">Designed for</dt><dd className="mt-1 text-base font-semibold leading-6 text-[#14365F]">{facts.audience}</dd></div>}
                {facts.cadence && <div className="rounded-xl border border-white bg-white/80 p-4 shadow-sm"><dt className="text-sm font-bold text-[#54728b]">How often</dt><dd className="mt-1 text-base font-semibold leading-6 text-[#14365F]">{facts.cadence}</dd></div>}
                {facts.scale && <div className="rounded-xl border border-white bg-white/80 p-4 shadow-sm"><dt className="text-sm font-bold text-[#54728b]">Reach</dt><dd className="mt-1 text-base font-semibold leading-6 text-[#14365F]">{facts.scale}</dd></div>}
              </dl>}
              <nav aria-label="On this programme page" className="mt-7 flex flex-wrap gap-2 border-t border-[#c7dce9] pt-4">
                {body && <a href="#programme-overview" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#c7dce9] bg-white/70 px-4 text-sm font-semibold text-[#24578E] transition-colors hover:bg-white hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"><BookOpenText aria-hidden="true" className="size-4" />Overview</a>}
                {images.length > 0 && <a href="#programme-gallery" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#c7dce9] bg-white/70 px-4 text-sm font-semibold text-[#24578E] transition-colors hover:bg-white hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"><Images aria-hidden="true" className="size-4" />Activity gallery <span className="text-xs text-slate-500">{images.length}</span></a>}
                <a href="#programme-participation" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#c7dce9] bg-white/70 px-4 text-sm font-semibold text-[#24578E] transition-colors hover:bg-white hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"><UsersRound aria-hidden="true" className="size-4" />Taking part</a>
              </nav>
            </div>
          </div>
        </div>
      </header>
      <article className="cpsar-container cpsar-page-header-space">
        {body && <section id="programme-overview" aria-labelledby="programme-overview-title" className="scroll-mt-28">
          <div className="grid gap-6 md:grid-cols-[minmax(13rem,0.7fr)_minmax(0,1.3fr)] md:gap-[var(--cpsar-space-split)]">
            <div className="md:sticky md:top-28 md:self-start"><h2 id="programme-overview-title" className="cpsar-type-section max-w-md font-bold text-[#14365F] ">Purpose and activity</h2><p className="mt-3 max-w-xs leading-7 text-slate-600">A closer look at the programme and the activities described by CPSAR.</p></div>
            <ProgrammeOverview body={body} />
          </div>
        </section>}
        {images.length > 0 && <div id="programme-gallery" className="mt-[var(--cpsar-space-section-compact)]"><ProgrammeGallery images={images} title={value("title")} /></div>}
        <section id="programme-participation" aria-labelledby="programme-participation-title" className="cpsar-pad mt-[var(--cpsar-space-section-compact)] rounded-2xl bg-[#eaf4f9]">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h2 id="programme-participation-title" className="cpsar-type-section font-bold text-[#14365F]">Take part</h2>
              <p className="mt-3 leading-7 text-slate-600">Contact us for current dates, participation details, or questions about this programme.</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 min-[480px]:flex-row min-[480px]:items-center">
              <Link href="/contact?subject=programmes" className="cpsar-btn cpsar-btn-primary">Ask to take part <ArrowRight aria-hidden="true" className="size-4" /></Link>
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
    <section aria-labelledby="related-programmes" className="mt-[var(--cpsar-space-section-compact)]">
      <h2 id="related-programmes" className="cpsar-type-section font-bold text-[#14365F]">Related programmes</h2>
      <div className="cpsar-stack cpsar-grid grid sm:grid-cols-2">
        {programs.map((program) => <Link key={program.id} href={`/programs/${text(program, "slug")}`} className="group rounded-2xl border border-[#c7dce9] bg-white p-6 transition-[transform,box-shadow,border-color] hover:-translate-y-1 hover:border-[#5BC0DE] hover:shadow-[0_14px_32px_rgba(18,44,75,0.1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E] motion-reduce:transform-none"><h3 className="cpsar-type-card mt-3 font-bold text-[#173a60]">{text(program, "title")}</h3>{text(program, "summary") && <p className="mt-3 text-base leading-7 text-slate-600">{text(program, "summary")}</p>}<span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#24578E]">Explore programme <ArrowLeft aria-hidden="true" className="size-4 rotate-180 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></span></Link>)}
      </div>
    </section>
  );
}
