import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { shouldOptimizePublicImage } from "@/lib/public-image";

export const metadata: Metadata = { title: "CPSAR Alumni" };

function text(item: PublicContentRecord, field: string) {
  const value = item[field];
  return typeof value === "string" || typeof value === "number" ? String(value) : "";
}

export default async function Page() {
  const alumni = await getPublishedContent("alumni_members", 200);

  return (
    <main className="bg-[#f4f8fb] text-[#14365F]">
      <header className="border-b border-[#c7dce9] bg-white text-[#14365F]">
        <div className="cpsar-page-header-space mx-auto grid max-w-[1440px] gap-8 px-[var(--cpsar-page-gutter)] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#24578E]">CPSAR alumni · Professional journeys</p>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.7rem,5.3vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.05em] [text-wrap:balance]">Psychology careers, in their own words.</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">Professional profiles shared by CPSAR alumni.</p>
          </div>
          <div className="flex items-end gap-4 border-l-2 border-[#5BC0DE] pl-5">
            <span className="text-5xl font-semibold leading-none tracking-[-0.05em] text-[#14365F]">{String(alumni.length).padStart(2, "0")}</span>
            <span className="pb-1 text-sm leading-5 text-slate-600">published<br />profiles</span>
          </div>
        </div>
      </header>

      <section aria-label="CPSAR alumni profiles" className="mx-auto max-w-[1440px] px-[var(--cpsar-page-gutter)] py-10 sm:py-14 lg:py-16">
        {alumni.length ? (
          <ol className="divide-y divide-[#bfd5e3] border-y border-[#bfd5e3]">
            {alumni.map((person, index) => {
              const name = text(person, "name");
              const image = text(person, "image_url");
              const role = text(person, "current_role");
              const graduationYear = text(person, "graduation_year");
              const bio = text(person, "bio");

              return (
                <li key={person.id} className="py-7 sm:py-9 lg:py-11">
                  <article className={`grid gap-6 sm:grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.3fr)] sm:items-center sm:gap-9 lg:gap-14 ${index % 2 ? "lg:grid-cols-[minmax(0,1.3fr)_minmax(12rem,0.7fr)]" : ""}`}>
                    <div className={`relative aspect-[5/3] overflow-hidden bg-[#dcebf3] sm:aspect-[4/3] ${index % 2 ? "lg:order-2" : ""}`}>
                      {image ? <Image src={image} alt={`Portrait of ${name}`} fill sizes="(max-width: 640px) 100vw, 38vw" unoptimized={!shouldOptimizePublicImage(image)} loading="lazy" className="object-cover" /> : <div aria-hidden="true" className="flex size-full items-center justify-center text-[#24578E]"><GraduationCap className="size-10" /></div>}
                    </div>
                    <div className="max-w-3xl py-1">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold uppercase tracking-[0.13em] text-[#2877a7]">
                        {graduationYear && <span className="inline-flex items-center gap-2"><GraduationCap aria-hidden="true" className="size-4" />Class of {graduationYear}</span>}
                        {role && <span>{role}</span>}
                      </div>
                      <h2 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.035em] text-[#14365F] sm:text-4xl">{name}</h2>
                      {bio && <p className="mt-4 whitespace-pre-wrap text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{bio}</p>}
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        ) : (
          <div className="grid gap-4 border-y border-[#bfd5e3] py-10 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:py-12">
            <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">Alumni directory</p><h2 className="mt-2 text-2xl font-bold tracking-tight">Profiles will appear here when published.</h2><p className="mt-2 max-w-2xl leading-7 text-slate-600">CPSAR alumni can contact the association to share a profile for this directory.</p></div>
            <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Contact CPSAR<ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>
        )}
      </section>

      {alumni.length > 0 && <footer className="bg-[#e1eff6]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-[var(--cpsar-page-gutter)] py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl leading-7 text-[#355a7e]">To update a profile or share an alumni story, contact the CPSAR team.</p>
          <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 self-start border-b border-[#24578E] pb-1 text-sm font-bold text-[#24578E] hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E] sm:self-auto">Contact CPSAR<ArrowRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </footer>}
    </main>
  );
}
