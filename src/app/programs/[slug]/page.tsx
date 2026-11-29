import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Images } from "lucide-react";
import { notFound } from "next/navigation";
import { AssociationCTA } from "@/app/components/AssociationCTA";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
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
    <main className="bg-white">
      <PublicPageHeader eyebrow="CPSAR programme" title={value("title")} description={value("summary")} compact>
        <Link href="/programs" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 hover:text-[#173a60] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]"><ArrowLeft aria-hidden="true" className="size-4" />All programs</Link>
      </PublicPageHeader>
      <article className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 sm:py-20">
        {images.length > 0 && (
          <section aria-labelledby="programme-gallery" className="mb-12 sm:mb-16">
            <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]"><Images aria-hidden="true" className="size-4" />Programme gallery</div>
            <h2 id="programme-gallery" className="sr-only">Programme photo gallery</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {images.map((image, index) => <li key={`${image}-${index}`} className={`overflow-hidden rounded-xl border border-slate-200 bg-slate-100 ${index === 0 ? "sm:col-span-2" : ""}`}><Image src={image} alt={`${value("title")} — photo ${index + 1}`} width={1400} height={900} unoptimized className={`w-full object-cover ${index === 0 ? "max-h-[36rem]" : "h-64 sm:h-72"}`} /></li>)}
            </ul>
          </section>
        )}
        {value("body") && <div className="max-w-3xl whitespace-pre-wrap text-base leading-8 text-slate-700 sm:text-lg sm:leading-9">{value("body")}</div>}
        <section aria-labelledby="programme-participation" className="mt-14 border-y border-slate-200 py-10 sm:mt-16 sm:py-12">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">Get involved</p>
          <h2 id="programme-participation" className="mt-3 text-3xl font-bold tracking-[-0.035em] text-[#173a60]">Find your entry point.</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            <div className="border-l-4 border-[#5BC0DE] bg-[#f3f8fb] p-5"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">Who it supports</p><p className="mt-3 leading-7 text-slate-700">Clinical psychology students and emerging professionals seeking learning, research, and community experience.</p></div>
            <div className="border-l-4 border-[#24578E] bg-[#f3f8fb] p-5"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">What to expect</p><p className="mt-3 leading-7 text-slate-700">Published programme activities, practical learning, and opportunities to connect with the CPSAR community.</p></div>
            <div className="border-l-4 border-[#5BC0DE] bg-[#f3f8fb] p-5"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">Next step</p><p className="mt-3 leading-7 text-slate-700">Contact CPSAR for current participation details and the latest programme information.</p></div>
          </div>
        </section>
        {related.length > 0 && <RelatedProgrammes programs={related} />}
      </article>
      <AssociationCTA title={`Interested in ${value("title")}?`} description="Join CPSAR or contact the team to learn about current opportunities, participation, and related activities." primaryLabel="Join CPSAR" primaryHref="/membership" secondaryLabel="Contact CPSAR" secondaryHref="/contact" />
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
        {programs.map((program) => <Link key={program.id} href={`/programs/${text(program, "slug")}`} className="group border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#5BC0DE] hover:shadow-[0_14px_32px_rgba(18,44,75,0.1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E] motion-reduce:transform-none"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">CPSAR programme</p><h3 className="mt-3 text-xl font-bold leading-tight text-[#173a60]">{text(program, "title")}</h3>{text(program, "summary") && <p className="mt-3 text-sm leading-6 text-slate-600">{text(program, "summary")}</p>}<span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#24578E]">Explore programme <ArrowLeft aria-hidden="true" className="size-4 rotate-180 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></span></Link>)}
      </div>
    </section>
  );
}
