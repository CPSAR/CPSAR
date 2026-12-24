import { pageMetadata } from "@/lib/page-metadata";
import { EmptyState } from "@/app/components/EmptyState";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { shouldOptimizePublicImage } from "@/lib/public-image";

export const metadata = pageMetadata({
  title: "Alumni",
  description: "Meet former CPSAR members and see where clinical psychology has taken them.",
  path: "/alumni",
});

function text(item: PublicContentRecord, field: string) {
  const value = item[field];
  return typeof value === "string" || typeof value === "number" ? String(value) : "";
}

export default async function Page() {
  const alumni = await getPublishedContent("alumni_members", 200);

  return (
    <main className="bg-[#f4f8fb] text-[#14365F]">
      <PublicPageHeader
        title="Alumni"
        description="Where CPSAR members have gone next, in their own words."
      />

      <section aria-label="CPSAR alumni profiles" className="cpsar-container cpsar-section-space">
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
                  <article className={`cpsar-split grid sm:grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.3fr)] sm:items-center ${index % 2 ? "lg:grid-cols-[minmax(0,1.3fr)_minmax(12rem,0.7fr)]" : ""}`}>
                    <div className={`relative aspect-[5/3] overflow-hidden rounded-2xl bg-[#dcebf3] sm:aspect-[4/3] ${index % 2 ? "lg:order-2" : ""}`}>
                      {image ? <Image src={image} alt={`Portrait of ${name}`} fill sizes="(max-width: 640px) 100vw, 38vw" unoptimized={!shouldOptimizePublicImage(image)} loading="lazy" className="object-cover" /> : <div aria-hidden="true" className="flex size-full items-center justify-center text-[#24578E]"><GraduationCap className="size-10" /></div>}
                    </div>
                    <div className="max-w-3xl py-1">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-[#2877a7]">
                        {graduationYear && <span className="inline-flex items-center gap-2"><GraduationCap aria-hidden="true" className="size-4" />Class of {graduationYear}</span>}
                        {role && <span>{role}</span>}
                      </div>
                      <h2 className="cpsar-type-card mt-3 font-bold text-[#14365F] ">{name}</h2>
                      {bio && <p className="mt-4 whitespace-pre-wrap cpsar-lead text-slate-600 ">{bio}</p>}
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        ) : (
          <EmptyState title="No alumni profiles yet" text="Are you a former member? Contact us to share your story."><Link href="/contact" className="cpsar-btn cpsar-btn-outline">Contact CPSAR</Link></EmptyState>
        )}
      </section>

      {alumni.length > 0 && <footer className="bg-[#e1eff6]">
        <div className="cpsar-container flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl leading-7 text-[#355a7e]">To update a profile or share an alumni story, contact the CPSAR team.</p>
          <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 self-start border-b border-[#24578E] pb-1 text-sm font-bold text-[#24578E] hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E] sm:self-auto">Contact CPSAR<ArrowRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </footer>}
    </main>
  );
}
