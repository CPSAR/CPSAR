import type { Metadata } from "next";
import { ProgrammesExplorer } from "@/app/components/ProgrammesExplorer";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { getContentGalleryImages } from "@/lib/programme-images";
import { getProgrammeFacts } from "@/lib/programme-metadata";

export const metadata: Metadata = { title: "Programmes" };

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

export default async function Page() {
  const programs = await getPublishedContent("programmes", 100);

  return (
    <main className="bg-[var(--cpsar-navy)] text-white">
      <PublicPageHeader
        tone="dark"
        layout="editorial"
        asideLabel="Explore CPSAR programmes"
        asideTitle="Learning, research, and community activity."
        asideDetails={["Student development", "Shared knowledge", "Community service"]}
        imageSrc="/images/cpsar-workshop-audience.webp"
        imageAlt="Participants gathered for a CPSAR learning workshop"
        eyebrow="What we do"
        title="Programmes in action."
        description="Explore CPSAR programmes in learning, research, and community service. Open a programme to understand its purpose, browse activity photos, and find ways to take part."
      />

      <section aria-label="CPSAR programmes" className="bg-gradient-to-b from-[#f0f9ff] to-[#e0f2fe] text-[var(--cpsar-navy)]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-22 lg:px-10 lg:py-28">
        {programs.length ? (
          <ProgrammesExplorer programmes={programs.map((program) => {
            const facts = getProgrammeFacts(text(program, "body"));
            return {
              id: program.id,
              title: text(program, "title"),
              slug: text(program, "slug"),
              summary: text(program, "summary"),
              audience: facts.audience,
              cadence: facts.cadence,
              scale: facts.scale,
              searchText: [facts.body, facts.audience, facts.cadence, facts.scale].join(" "),
              images: getContentGalleryImages(program),
            };
          })} />
        ) : (
          <p className="max-w-2xl rounded-r-xl border-l-4 border-[#5BC0DE] bg-white px-6 py-5 leading-7 text-slate-600 shadow-sm">Programme information will appear here once published.</p>
        )}
        </div>
      </section>
    </main>
  );
}
