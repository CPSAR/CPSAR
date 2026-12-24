import { pageMetadata } from "@/lib/page-metadata";
import { EmptyState } from "@/app/components/EmptyState";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Handshake } from "lucide-react";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { shouldOptimizePublicImage } from "@/lib/public-image";

export const metadata = pageMetadata({
  title: "Partners",
  description: "The organisations that work with CPSAR on student training, research and community mental health, and how to join them.",
  path: "/partners",
});

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

export default async function Page() {
  const items = await getPublishedContent("partners", 200);
  items.sort((a, b) => Number(a.display_order ?? 0) - Number(b.display_order ?? 0));

  return (
    <main className="bg-[#f4f8fb] text-[#14365F]">
      <PublicPageHeader title="Partners" description="The organisations CPSAR works with to train students, support research and reach communities.">
        <Link href="/contact?subject=partnership" className="cpsar-btn cpsar-btn-primary">Partner with us</Link>
      </PublicPageHeader>

      <section aria-label="Published CPSAR partners" className="cpsar-container cpsar-section-space">
        {items.length ? <ol className="divide-y divide-[#bfd5e3] border-y border-[#bfd5e3]">
          {items.map((item) => {
            const name = text(item, "name");
            const website = text(item, "website");
            const logo = text(item, "logo_url");
            return <li key={item.id} className="grid gap-5 py-7 sm:grid-cols-[12rem_minmax(0,1fr)_auto] sm:items-center sm:gap-7 sm:py-9">
              <div className="flex h-20 items-center sm:h-24">{logo ? <Image src={logo} alt={`${name} logo`} width={240} height={96} unoptimized={!shouldOptimizePublicImage(logo)} className="max-h-full max-w-full object-contain object-left" /> : <span aria-hidden="true" className="flex size-14 items-center justify-center border border-[#c7dce9] bg-white text-[#24578E]"><Handshake className="size-6" /></span>}</div>
              <div className="min-w-0"><h2 className="cpsar-type-card font-bold text-[#14365F] ">{name}</h2>{text(item, "summary") && <p className="mt-2 max-w-2xl leading-7 text-slate-600">{text(item, "summary")}</p>}</div>
              {website && <a href={website} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E] sm:self-auto">Website<ArrowUpRight aria-hidden="true" className="size-4" /></a>}
            </li>;
          })}
        </ol> : <EmptyState title="No partners listed yet" text="Partner details will appear here once they are published." />}
      </section>

      <section aria-labelledby="partner-benefits-title" className="bg-[#14365F] text-white">
        <div className="cpsar-split cpsar-container cpsar-page-header-space grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] ">
          <div>
            
            <h2 id="partner-benefits-title" className="cpsar-type-section max-w-xl font-bold ">What a partnership can make possible.</h2>
            <p className="mt-5 max-w-lg leading-7 text-blue-100">CPSAR welcomes collaboration that strengthens student development, psychological research, and community mental health engagement.</p>
            <Link href="/contact?subject=partnership" className="cpsar-btn cpsar-btn-accent mt-7">Discuss a partnership</Link>
          </div>
          <ul className="divide-y divide-white/15 border-y border-white/15">
            <li className="py-5 sm:py-6">
              <div><h3 className="cpsar-type-card font-bold text-white">Develop future practitioners</h3><p className="mt-2 leading-7 text-blue-100">Create opportunities for learning, knowledge exchange, and professional development with clinical psychology students.</p></div>
            </li>
            <li className="py-5 sm:py-6">
              <div><h3 className="cpsar-type-card font-bold text-white">Strengthen research and evidence</h3><p className="mt-2 leading-7 text-blue-100">Explore shared research questions and ways to exchange knowledge in psychology and mental health.</p></div>
            </li>
            <li className="py-5 sm:py-6">
              <div><h3 className="cpsar-type-card font-bold text-white">Extend community engagement</h3><p className="mt-2 leading-7 text-blue-100">Work together on mental health awareness and community-focused activities.</p></div>
            </li>
          </ul>
        </div>
      </section>

    </main>
  );
}
