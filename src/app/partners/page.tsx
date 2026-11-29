import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, BriefcaseBusiness, Handshake, Lightbulb, UsersRound } from "lucide-react";
import { AssociationCTA } from "@/app/components/AssociationCTA";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";

export const metadata: Metadata = { title: "Official Partners" };

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

export default async function Page() {
  const items = await getPublishedContent("partners", 200);
  items.sort((a, b) => Number(a.display_order ?? 0) - Number(b.display_order ?? 0));

  return (
    <main className="bg-white">
      <PublicPageHeader
        eyebrow="Collaboration"
        title="Official partners"
        description="Organizations whose partnership details have been published by CPSAR."
      />
      <section aria-label="Official CPSAR partners" className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        {items.length ? (
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-7">
            {items.map((item) => {
              const name = text(item, "name");
              const website = text(item, "website");
              const logo = text(item, "logo_url");
              return (
                <li key={item.id} className="group flex min-h-72 flex-col border border-slate-200 bg-white p-6 shadow-[0_8px_24px_rgba(18,44,75,0.05)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE]/70 hover:shadow-[0_18px_40px_rgba(18,44,75,0.11)] motion-reduce:transform-none motion-reduce:transition-none sm:p-7">
                  <div className="flex h-20 items-center border-b border-slate-100 pb-5">
                    {logo ? (
                      website ? <a href={website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${name} website`} className="inline-flex h-full max-w-full rounded-md outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E]"><Image src={logo} alt={`${name} logo`} width={220} height={88} unoptimized className="h-full max-w-52 object-contain object-left" /></a> : <Image src={logo} alt={`${name} logo`} width={220} height={88} unoptimized className="h-full max-w-52 object-contain object-left" />
                    ) : <span aria-hidden="true" className="flex size-11 items-center justify-center bg-[#e8f3fb] text-[#24578E]"><Handshake className="size-5" /></span>}
                  </div>
                  <h2 className="mt-6 text-2xl font-bold leading-tight tracking-[-0.03em] text-[#173a60]">{name}</h2>
                  {text(item, "summary") ? <p className="mt-3 flex-1 leading-7 text-slate-600">{text(item, "summary")}</p> : <p className="mt-3 flex-1 leading-7 text-slate-500">Partner details coming soon.</p>}
                  {website && <a href={website} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 self-start border-t border-slate-200 pt-5 text-sm font-bold text-[#24578E] underline-offset-4 hover:text-[#173a60] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Visit partner website <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" /></a>}
                </li>
              );
            })}
          </ul>
        ) : <p className="max-w-2xl border-l-4 border-[#5BC0DE] bg-[#f3f8fb] px-6 py-5 leading-7 text-slate-600">Partner information will appear here when CPSAR publishes approved details.</p>}
      </section>
      <section aria-labelledby="partner-value-title" className="border-t border-slate-200 bg-[#f3f8fb] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">Why partner with CPSAR</p>
            <h2 id="partner-value-title" className="mt-3 text-3xl font-bold tracking-[-0.035em] text-[#173a60] sm:text-4xl">Collaboration that supports the next generation.</h2>
            <p className="mt-4 leading-7 text-slate-600">CPSAR partnerships create practical opportunities to support clinical psychology students, mental-health learning, and community engagement in Rwanda.</p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3 md:gap-5">
            {[
              { title: "Student development", description: "Contribute to learning opportunities, mentoring, research exposure, and professional growth.", Icon: UsersRound },
              { title: "Shared expertise", description: "Connect clinical psychology students with practitioners, institutions, and sector knowledge.", Icon: Lightbulb },
              { title: "Meaningful engagement", description: "Support community-centred mental-health education, advocacy, and service initiatives.", Icon: BriefcaseBusiness },
            ].map(({ title, description, Icon }) => <article key={title} className="border border-slate-200 bg-white p-6 shadow-[0_8px_24px_rgba(18,44,75,0.05)] sm:p-7"><span aria-hidden="true" className="flex size-11 items-center justify-center bg-[#e8f3fb] text-[#24578E]"><Icon className="size-5" /></span><h3 className="mt-5 text-xl font-bold text-[#173a60]">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{description}</p></article>)}
          </div>
        </div>
      </section>
      <AssociationCTA eyebrow="Partner with CPSAR" title="Build meaningful mental-health opportunities together." description="Talk with the CPSAR team about a partnership, student opportunity, programme collaboration, or community initiative." primaryLabel="Start a conversation" primaryHref="/contact" secondaryLabel="Explore programmes" secondaryHref="/programs" />
    </main>
  );
}
