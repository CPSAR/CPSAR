import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Compass, UsersRound } from "lucide-react";
import { AssociationCTA } from "@/app/components/AssociationCTA";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";

export const metadata: Metadata = { title: "Leadership" };

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? (item[field] as string) : "";
}

function Portrait({ member, priority = false, featured = false }: { member: PublicContentRecord; priority?: boolean; featured?: boolean }) {
  const image = text(member, "image_url");
  const name = text(member, "name");

  if (!image) {
    return (
      <div aria-hidden="true" className={`flex items-center justify-center bg-[#dff1f8] text-[#24578E] ${featured ? "h-96 sm:h-[34rem] lg:h-full" : "h-56 sm:h-60"}`}>
        <UsersRound className="size-9" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#dff1f8] ${featured ? "h-96 sm:h-[34rem] lg:h-full" : "h-56 sm:h-60"}`}>
      <Image
        src={image}
        alt={name ? `Portrait of ${name}` : "CPSAR leadership team member"}
        fill
        priority={priority}
        sizes={priority ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"}
        unoptimized
        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#102b4b]/30 to-transparent" />
    </div>
  );
}

function MemberCard({ member }: { member: PublicContentRecord }) {
  const role = text(member, "role");
  const bio = text(member, "bio");

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-[#d8e4ed] bg-white shadow-[0_8px_24px_rgba(18,44,75,0.05)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE]/80 hover:shadow-[0_18px_38px_rgba(18,44,75,0.12)] motion-reduce:transform-none motion-reduce:transition-none">
      <Portrait member={member} />
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#2877a7]">{role || "CPSAR leader"}</p>
        <h2 className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.018em] text-[#173a60]">{text(member, "name") || "CPSAR team member"}</h2>
        {bio && <p className="mt-4 whitespace-pre-wrap leading-7 text-slate-600">{bio}</p>}
      </div>
    </article>
  );
}

export default async function Page() {
  const members = await getPublishedContent("leadership_members", 100);
  members.sort((a, b) => Number(a.display_order ?? 0) - Number(b.display_order ?? 0));

  const [lead, ...team] = members;

  return (
    <main className="bg-white">
      <PublicPageHeader
        eyebrow="The people behind CPSAR"
        title="Leadership with purpose."
        description="Meet the people who help guide CPSAR’s learning, advocacy, and community service."
      >
        <div className="flex flex-wrap gap-x-7 gap-y-3 border-t border-[#cfdfea] pt-5 text-sm text-[#24578E]">
          <span className="inline-flex items-center gap-2 font-semibold"><UsersRound aria-hidden="true" className="size-4 text-[#2877a7]" />{members.length} published {members.length === 1 ? "profile" : "profiles"}</span>
          <span className="inline-flex items-center gap-2 font-semibold"><Compass aria-hidden="true" className="size-4 text-[#2877a7]" />Guiding CPSAR’s direction</span>
        </div>
      </PublicPageHeader>

      <section aria-label="CPSAR leadership team" className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        {lead ? (
          <>
            <div className="mb-10 grid gap-5 border-b border-[#d8e4ed] pb-9 sm:mb-14 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] lg:items-end lg:gap-12">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2877a7]">Meet the team</p>
                <h2 className="mt-3 max-w-xl text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#173a60] sm:text-4xl">A student-led team focused on meaningful contribution.</h2>
              </div>
              <p className="max-w-2xl leading-7 text-slate-600 sm:text-lg sm:leading-8">Each profile reflects the people helping CPSAR turn professional learning, collaboration, and service into action.</p>
            </div>

            <article className="group grid overflow-hidden border border-[#b9d9e7] bg-[#f3f8fb] shadow-[0_14px_36px_rgba(18,44,75,0.08)] lg:min-h-[34rem] lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
              <Portrait member={lead} priority featured />
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2877a7]">Leadership spotlight</p>
                <p className="mt-6 text-sm font-bold uppercase tracking-[0.09em] text-[#24578E]">{text(lead, "role") || "CPSAR leader"}</p>
                <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#173a60] sm:text-4xl">{text(lead, "name") || "CPSAR team member"}</h2>
                {text(lead, "bio") && <p className="mt-5 max-w-xl whitespace-pre-wrap text-base leading-8 text-slate-600 sm:text-lg">{text(lead, "bio")}</p>}
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#24578E]">Guiding the CPSAR community <ArrowRight aria-hidden="true" className="size-4" /></span>
              </div>
            </article>

            {team.length > 0 && (
              <div className="mt-14 sm:mt-20">
                <div className="mb-7 flex flex-col justify-between gap-3 border-b border-[#d8e4ed] pb-5 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2877a7]">Leadership directory</p>
                    <h2 className="mt-2 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#173a60]">The wider team</h2>
                  </div>
                  <p className="text-sm leading-6 text-slate-500">Explore the people contributing across CPSAR’s work.</p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
                  {team.map((member) => <MemberCard key={member.id} member={member} />)}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="max-w-2xl border-l-4 border-[#5BC0DE] bg-[#f3f8fb] px-6 py-6 leading-7 text-slate-600">
            Leadership profiles will appear here when they are published.
          </div>
        )}
      </section>

      <AssociationCTA
        eyebrow="Shape the community"
        title="Interested in serving with CPSAR?"
        description="Stay connected with CPSAR to learn about membership and future opportunities to contribute to the association’s work."
        primaryLabel="Explore membership"
        primaryHref="/membership"
      />
    </main>
  );
}
