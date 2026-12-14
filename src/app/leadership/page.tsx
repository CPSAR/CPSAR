import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, UsersRound } from "lucide-react";
import Link from "next/link";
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
      <div aria-hidden="true" className={`flex items-center justify-center bg-[linear-gradient(145deg,#dff1f8,#b8e3f1)] text-[#24578E] ${featured ? "aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]" : "aspect-[4/5]"}`}>
        <UsersRound className="size-9" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#dff1f8] ${featured ? "aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]" : "aspect-[4/5]"}`}>
      <Image
        src={image}
        alt={name ? `Portrait of ${name}` : "CPSAR leadership team member"}
        fill
        priority={priority}
        sizes={priority ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"}
        unoptimized
        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#102b4b]/45 to-transparent" />
    </div>
  );
}

function MemberCard({ member }: { member: PublicContentRecord }) {
  const role = text(member, "role");
  const bio = text(member, "bio");

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#07558E] text-white shadow-[0_12px_34px_rgba(5,24,46,0.2)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE]/80 hover:shadow-[0_20px_42px_rgba(5,24,46,0.32)] motion-reduce:transform-none motion-reduce:transition-none">
      <Portrait member={member} />
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {role && <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#a9e9fa]">{role}</p>}
        <h2 className="mt-3 text-2xl font-bold leading-[1.15] tracking-[-0.018em] text-white">{text(member, "name")}</h2>
        {bio && <p className="mt-4 whitespace-pre-wrap leading-7 text-blue-100">{bio}</p>}
      </div>
    </article>
  );
}

export default async function Page() {
  const members = await getPublishedContent("leadership_members", 100);
  members.sort((a, b) => Number(a.display_order ?? 0) - Number(b.display_order ?? 0));

  const [lead, ...team] = members;

  return (
    <main className="bg-[#eaf4f9] text-[#14365F]">
      <header className="border-b border-[#c7dce9] bg-white">
        <div className="cpsar-page-header-space mx-auto grid max-w-[1440px] gap-7 px-[var(--cpsar-page-gutter)] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div><p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#24578E]"><UsersRound aria-hidden="true" className="size-4" />CPSAR · Leadership</p><h1 className="mt-5 max-w-4xl text-[clamp(2.7rem,5.2vw,5rem)] font-bold leading-[0.98] tracking-[-0.05em] text-[#14365F] [text-wrap:balance]">People behind the association.</h1><p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">Leadership profiles currently published by CPSAR.</p></div>
          <div className="border-l-2 border-[#5BC0DE] pl-5"><p className="text-4xl font-semibold tracking-tight text-[#14365F]">{members.length.toString().padStart(2, "0")}</p><p className="mt-1 text-sm text-slate-600">published {members.length === 1 ? "profile" : "profiles"}</p></div>
        </div>
      </header>

      <section aria-label="CPSAR leadership team" className="bg-[#eaf4f9] text-[#173a60]">
        <div className="mx-auto max-w-[1440px] px-[var(--cpsar-page-gutter)] py-14 sm:py-20 lg:py-24">
        {lead ? (
          <>
            <div className="mb-9 grid gap-5 border-b border-[#c7dce9] pb-8 sm:mb-12 sm:pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-end lg:gap-10">
              <div>
                <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#24578E]"><span aria-hidden="true" className="h-px w-8 bg-[#5BC0DE]" />Leadership profile</p>
                <h2 className="mt-3 max-w-xl text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#173a60] sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>{text(lead, "name")}</h2>
              </div>
              <p className="max-w-2xl leading-7 text-slate-600 sm:justify-self-end">{members.length} leadership {members.length === 1 ? "profile" : "profiles"} published.</p>
            </div>

            <article className="group grid overflow-hidden rounded-[1.5rem] border border-[#c6e2ed] bg-white shadow-[0_18px_48px_rgba(18,44,75,0.12)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
              <Portrait member={lead} priority featured />
              <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-12 xl:p-14">
                <div aria-hidden="true" className="absolute right-0 top-0 h-full w-1.5 bg-[linear-gradient(180deg,#5BC0DE,#24578E)]" />
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">Profile 01</p>
                {text(lead, "role") && <p className="mt-6 text-sm font-bold uppercase tracking-[0.09em] text-[#2877a7]">{text(lead, "role")}</p>}
                <h3 className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#173a60] sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>{text(lead, "name")}</h3>
                {text(lead, "bio") && <p className="mt-5 max-w-xl whitespace-pre-wrap text-base leading-8 text-slate-600 sm:text-lg">{text(lead, "bio")}</p>}
              </div>
            </article>

            {team.length > 0 && (
              <div className="mt-14 sm:mt-20">
                <div className="mb-7 flex flex-col justify-between gap-3 border-b border-[#c7dce9] pb-5 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2877a7]">Published profiles</p>
                    <h2 className="mt-2 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#173a60]">Leadership team</h2>
                  </div>
                  <p className="text-sm leading-6 text-slate-500">Profiles are ordered by CPSAR.</p>
                </div>
                <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
                  {team.map((member) => <MemberCard key={member.id} member={member} />)}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="grid gap-4 border-y border-[#c7dce9] bg-white px-5 py-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:px-7"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">Leadership directory</p><h2 className="mt-2 text-xl font-bold text-[#173a60]">No leadership profiles have been published yet.</h2></div><Link href="/contact" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Contact CPSAR<ArrowRight aria-hidden="true" className="size-4" /></Link></div>
        )}
        </div>
      </section>

      <footer className="border-t border-[#c7dce9] bg-[#dcecf4]"><div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-[var(--cpsar-page-gutter)] py-7 sm:flex-row sm:items-center sm:justify-between"><p className="text-sm leading-6 text-[#355a7e]">For leadership or profile enquiries, contact CPSAR.</p><Link href="/contact" className="inline-flex min-h-11 items-center gap-2 self-start border-b border-[#24578E] pb-1 text-sm font-bold text-[#24578E] hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E] sm:self-auto">Contact CPSAR<ArrowRight aria-hidden="true" className="size-4" /></Link></div></footer>
    </main>
  );
}
