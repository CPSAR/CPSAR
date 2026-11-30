import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, GraduationCap, UsersRound } from "lucide-react";
import { AssociationCTA } from "@/app/components/AssociationCTA";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";

export const metadata: Metadata = { title: "CPSAR Alumni" };

function text(item: PublicContentRecord, field: string) {
  const value = item[field];
  return typeof value === "string" || typeof value === "number" ? String(value) : "";
}

export default async function Page() {
  const alumni = await getPublishedContent("alumni_members", 200);

  return (
    <main className="bg-[#14365F] text-white">
      <PublicPageHeader
        tone="dark"
        layout="split"
        asideLabel="The alumni network"
        asideTitle="A community connected beyond graduation."
        eyebrow="Our community"
        title="A community that keeps growing."
        description="Stay connected with CPSAR alumni and the work they do across psychology and mental health."
      >
        <span className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-4 text-sm font-semibold text-blue-100"><UsersRound aria-hidden="true" className="size-4 text-[#9be0f5]" />{alumni.length} published {alumni.length === 1 ? "profile" : "profiles"}</span>
      </PublicPageHeader>

      <section aria-label="CPSAR alumni profiles" className="bg-[#eaf4f9] text-[#173a60]">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          {alumni.length ? (
            <ul className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-7">
              {alumni.map((person) => {
                const name = text(person, "name") || "CPSAR alumnus";
                const image = text(person, "image_url");
                const role = text(person, "current_role");
                const graduationYear = text(person, "graduation_year");

                return (
                  <li key={person.id} className="group min-w-0">
                    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#c7dce9] bg-white shadow-[0_12px_34px_rgba(18,44,75,0.07)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE] hover:shadow-[0_20px_44px_rgba(18,44,75,0.14)] motion-reduce:transform-none motion-reduce:transition-none">
                      {image ? (
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#dff1f8]">
                          <Image src={image} alt={`Portrait of ${name}`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" unoptimized className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none" />
                        </div>
                      ) : (
                        <div aria-hidden="true" className="flex aspect-[4/3] items-center justify-center bg-[radial-gradient(circle_at_top_right,rgba(91,192,222,0.34),transparent_38%),linear-gradient(145deg,#14365F,#07558E)] text-[#b7edfb]">
                          <UsersRound className="size-10" />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col p-6 sm:p-7">
                        <div className="flex flex-wrap items-center gap-2">
                          {graduationYear && <span className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-[#e8f6fb] px-3 text-xs font-bold text-[#24578E]"><GraduationCap aria-hidden="true" className="size-4" />Class of {graduationYear}</span>}
                        </div>
                        <h2 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.025em] text-[#173a60]" style={{ fontFamily: "var(--font-display)" }}>{name}</h2>
                        {role && <p className="mt-2 text-sm font-semibold leading-6 text-[#2877a7]">{role}</p>}
                        {text(person, "bio") && <p className="mt-4 flex-1 whitespace-pre-wrap leading-7 text-slate-600">{text(person, "bio")}</p>}
                        <div aria-hidden="true" className="mt-6 flex items-center gap-2 border-t border-[#e2edf3] pt-4 text-xs font-bold uppercase tracking-[0.12em] text-[#24578E]">CPSAR alumni network <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></div>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border border-[#c7dce9] bg-white px-6 py-8 text-center shadow-sm sm:px-9">
              <span aria-hidden="true" className="mx-auto flex size-12 items-center justify-center rounded-xl bg-[#e8f6fb] text-[#24578E]"><UsersRound className="size-5" /></span>
              <h2 className="mt-4 text-xl font-bold text-[#173a60]">The alumni network is growing.</h2>
              <p className="mt-2 leading-7 text-slate-600">Alumni profiles will appear here when CPSAR publishes them.</p>
            </div>
          )}
        </div>
      </section>

      <AssociationCTA
        eyebrow="Stay connected"
        title="Your CPSAR story continues."
        description="Reconnect with the community, share your journey, or get in touch with CPSAR to explore ways to stay involved."
        primaryLabel="Contact CPSAR"
        primaryHref="/contact"
        secondaryLabel="Explore membership"
        secondaryHref="/membership"
      />
    </main>
  );
}
