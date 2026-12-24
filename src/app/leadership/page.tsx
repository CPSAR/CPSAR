import type { Metadata } from "next";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import Image from "next/image";
import { ArrowRight, UsersRound } from "lucide-react";
import Link from "next/link";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { shouldOptimizePublicImage } from "@/lib/public-image";

export const metadata: Metadata = { title: "Leadership" };

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? (item[field] as string) : "";
}

function Portrait({ member, priority = false, featured = false }: { member: PublicContentRecord; priority?: boolean; featured?: boolean }) {
  const image = text(member, "image_url");
  const name = text(member, "name");

  if (!image) {
    return (
      <div aria-hidden="true" className={`flex items-center justify-center bg-[linear-gradient(145deg,#dff1f8,#b8e3f1)] text-[#24578E] ${featured ? "aspect-[4/3] md:aspect-auto md:min-h-[26rem]" : "aspect-[4/5]"}`}>
        <UsersRound className="size-9" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#dff1f8] ${featured ? "aspect-[4/3] md:aspect-auto md:min-h-[26rem]" : "aspect-[4/5]"}`}>
      <Image
        src={image}
        alt={name ? `Portrait of ${name}` : "CPSAR leadership team member"}
        fill
        preload={priority}
        sizes={priority ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"}
        loading={priority ? "eager" : "lazy"}
        unoptimized={!shouldOptimizePublicImage(image)}
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#102b4b]/45 to-transparent" />
    </div>
  );
}

function MemberCard({ member }: { member: PublicContentRecord }) {
  const role = text(member, "role");
  const bio = text(member, "bio");

  return (
    <article id={member.id} className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#14365F] text-white shadow-[0_12px_34px_rgba(5,24,46,0.2)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE]/80 hover:shadow-[0_20px_42px_rgba(5,24,46,0.32)] motion-reduce:transform-none motion-reduce:transition-none">
      <Portrait member={member} />
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        {role && <p className="text-sm font-semibold text-[#a9e9fa]">{role}</p>}
        <h2 className="mt-2 text-base font-bold leading-snug sm:text-xl text-white">{text(member, "name")}</h2>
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
      <PublicPageHeader title="Leadership" description="The people who lead CPSAR and its commissions." />

      <section aria-label="CPSAR leadership team" className="bg-[#eaf4f9] text-[#173a60]">
        <div className="cpsar-container cpsar-section-space">
        {lead ? (
          <>
            <article id={lead.id} aria-label={`Featured leadership profile: ${text(lead, "name")}`} className="group grid overflow-hidden rounded-2xl border border-[#c6e2ed] bg-white shadow-[0_18px_48px_rgba(18,44,75,0.12)] transition-[border-color,box-shadow] duration-300 hover:border-[#5BC0DE] hover:shadow-[0_24px_58px_rgba(18,44,75,0.17)] motion-reduce:transition-none md:grid-cols-2">
              <Portrait member={lead} priority featured />
              <div className="relative flex flex-col justify-center cpsar-pad lg:p-12">
                <div aria-hidden="true" className="absolute right-0 top-0 h-full w-1.5 bg-[linear-gradient(180deg,#5BC0DE,#24578E)]" />
                
                {text(lead, "role") && <p className="text-base font-bold text-[#2877a7]">{text(lead, "role")}</p>}
                <h2 className="cpsar-type-card mt-3 max-w-xl font-bold text-[#173a60] ">{text(lead, "name")}</h2>
                {text(lead, "bio") && <p className="mt-5 max-w-xl whitespace-pre-wrap text-base leading-8 text-slate-600 sm:text-lg">{text(lead, "bio")}</p>}
              </div>
            </article>

            {team.length > 0 && (
              <div className="mt-14 sm:mt-20">
                <div className="mb-7 flex flex-col justify-between gap-3 border-b border-[#c7dce9] pb-5 sm:flex-row sm:items-end">
                  <div>
                    
                    <h2 className="cpsar-type-section mt-2 font-bold text-[#173a60]">Leadership team</h2>
                  </div>
                </div>
                <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:gap-6">
                  {team.map((member) => <MemberCard key={member.id} member={member} />)}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="grid gap-4 border-y border-[#c7dce9] bg-white px-5 py-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:px-7"><div><p className="text-sm font-semibold text-[#2877a7]">Leadership directory</p><h2 className="cpsar-type-section mt-2 font-bold text-[#173a60]">No leadership profiles have been published yet.</h2></div><Link href="/contact" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Contact CPSAR<ArrowRight aria-hidden="true" className="size-4" /></Link></div>
        )}
        </div>
      </section>

      <footer className="border-t border-[#c7dce9] bg-[#dcecf4]"><div className="cpsar-container flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between"><p className="text-base leading-7 text-[#355a7e]">For leadership or profile enquiries, contact CPSAR.</p><Link href="/contact" className="inline-flex min-h-11 items-center gap-2 self-start border-b border-[#24578E] pb-1 text-sm font-bold text-[#24578E] hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E] sm:self-auto">Contact CPSAR<ArrowRight aria-hidden="true" className="size-4" /></Link></div></footer>
    </main>
  );
}
