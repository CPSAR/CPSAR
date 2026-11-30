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
    <main className="bg-[#14365F] text-white">
      <PublicPageHeader
        tone="dark"
        layout="split"
        asideLabel="Shared purpose"
        asideTitle="Stronger opportunities through collaboration."
        eyebrow="Collaboration"
        title="Stronger together."
        description="Organizations whose partnership details have been published by CPSAR."
      >
        <span className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-4 text-sm font-semibold text-blue-100"><Handshake aria-hidden="true" className="size-4 text-[#9be0f5]" />{items.length} published {items.length === 1 ? "partner" : "partners"}</span>
      </PublicPageHeader>
      <section aria-label="Official CPSAR partners" className="bg-[#eaf4f9] text-[#173a60]">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        {items.length ? (
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-7">
            {items.map((item) => {
              const name = text(item, "name");
              const website = text(item, "website");
              const logo = text(item, "logo_url");
              return (
                <li key={item.id} className="group flex min-h-72 min-w-0 flex-col rounded-2xl border border-[#c7dce9] bg-white p-6 shadow-[0_10px_28px_rgba(18,44,75,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE] hover:shadow-[0_18px_40px_rgba(18,44,75,0.12)] motion-reduce:transform-none motion-reduce:transition-none sm:p-7">
                  <div className="flex h-24 items-center border-b border-[#e2edf3] pb-5">
                    {logo ? (
                      website ? <a href={website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${name} website`} className="inline-flex h-full max-w-full rounded-md outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E]"><Image src={logo} alt={`${name} logo`} width={220} height={88} unoptimized className="h-full max-w-52 object-contain object-left" /></a> : <Image src={logo} alt={`${name} logo`} width={220} height={88} unoptimized className="h-full max-w-52 object-contain object-left" />
                    ) : <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-xl bg-[#e8f6fb] text-[#24578E]"><Handshake className="size-5" /></span>}
                  </div>
                  <h2 className="mt-6 text-2xl font-bold leading-tight tracking-[-0.03em] text-[#173a60]" style={{ fontFamily: "var(--font-display)" }}>{name}</h2>
                  {text(item, "summary") ? <p className="mt-3 flex-1 leading-7 text-slate-600">{text(item, "summary")}</p> : <p className="mt-3 flex-1 leading-7 text-slate-500">Partner details coming soon.</p>}
                  {website && <a href={website} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 self-start border-t border-[#e2edf3] pt-5 text-sm font-bold text-[#24578E] underline-offset-4 transition-colors hover:text-[#173a60] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Visit partner website <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" /></a>}
                </li>
              );
            })}
          </ul>
        ) : <p className="max-w-2xl rounded-r-xl border-l-4 border-[#5BC0DE] bg-white px-6 py-5 leading-7 text-slate-600 shadow-sm">Partner information will appear here when CPSAR publishes approved details.</p>}
        </div>
      </section>
      <section aria-labelledby="partner-value-title" className="border-t border-white/10 bg-[#102d50] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-end gap-5 md:grid-cols-[minmax(0,1fr)_minmax(18rem,32rem)] md:gap-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9be0f5]">Why partner with CPSAR</p>
              <h2 id="partner-value-title" className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>Collaboration that supports the next generation.</h2>
            </div>
            <p className="leading-7 text-blue-100">CPSAR partnerships create practical opportunities to support clinical psychology students, mental-health learning, and community engagement in Rwanda.</p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3 md:gap-5">
            {[
              { title: "Student development", description: "Contribute to learning opportunities, mentoring, research exposure, and professional growth.", Icon: UsersRound },
              { title: "Shared expertise", description: "Connect clinical psychology students with practitioners, institutions, and sector knowledge.", Icon: Lightbulb },
              { title: "Meaningful engagement", description: "Support community-centred mental-health education, advocacy, and service initiatives.", Icon: BriefcaseBusiness },
            ].map(({ title, description, Icon }) => <article key={title} className="group rounded-2xl border border-white/15 bg-[#07558E] p-6 text-white shadow-[0_12px_34px_rgba(5,24,46,0.18)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE]/80 hover:shadow-[0_20px_40px_rgba(5,24,46,0.3)] motion-reduce:transform-none motion-reduce:transition-none sm:p-7"><span aria-hidden="true" className="flex size-11 items-center justify-center rounded-xl bg-white/15 text-[#b7edfb]"><Icon className="size-5" /></span><h3 className="mt-5 text-xl font-bold text-white">{title}</h3><p className="mt-3 text-sm leading-6 text-blue-100">{description}</p></article>)}
          </div>
        </div>
      </section>
      <AssociationCTA eyebrow="Partner with CPSAR" title="Build meaningful mental-health opportunities together." description="Talk with the CPSAR team about a partnership, student opportunity, programme collaboration, or community initiative." primaryLabel="Start a conversation" primaryHref="/contact" secondaryLabel="Explore programmes" secondaryHref="/programs" />
    </main>
  );
}
