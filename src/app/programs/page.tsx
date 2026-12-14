import type { Metadata } from "next";
import { ProgrammesExplorer } from "@/app/components/ProgrammesExplorer";
import { ProgrammeVideoHighlights } from "@/app/components/ProgrammeVideoHighlights";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { getContentGalleryImages } from "@/lib/programme-images";
import { getProgrammeFacts } from "@/lib/programme-metadata";
import { getProgrammeVideoEmbedPosterUrl, getProgrammeVideoEmbedUrl, getProgrammeVideoPosterStorageUrl, getProgrammeVideoStorageUrl } from "@/lib/programme-videos";

export const metadata: Metadata = { title: "Programmes" };
export const dynamic = "force-dynamic";

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

export default async function Page() {
  const [programs, videos] = await Promise.all([
    getPublishedContent("programmes", 100),
    getPublishedContent("programme_video_highlights", 200),
  ]);
  const programmeCards = programs.map((program) => {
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
  });
  const videoGroups = (await Promise.all(programs.map(async (program) => {
    const fallbackPoster = getContentGalleryImages(program)[0] || "/images/cpsar-workshop-audience.webp";
    const programmeVideos = (await Promise.all(videos
      .filter((video) => video.programme_id === program.id)
      .sort((a, b) => Number(a.display_order ?? 0) - Number(b.display_order ?? 0))
      .map(async (video) => {
        const title = text(video, "title");
        const storagePath = text(video, "storage_path");
        const fileUrl = storagePath ? await getProgrammeVideoStorageUrl(storagePath) : null;
        const posterPath = text(video, "poster_path");
        const uploadedPoster = posterPath ? await getProgrammeVideoPosterStorageUrl(posterPath) : null;
        if (title && fileUrl) return [{ title, url: fileUrl, kind: "file" as const, poster: uploadedPoster || fallbackPoster }];
        const embedUrl = getProgrammeVideoEmbedUrl(text(video, "video_url"));
        if (!title || !embedUrl) return [];
        const embedPoster = await getProgrammeVideoEmbedPosterUrl(embedUrl);
        return [{ title, url: embedUrl, kind: "embed" as const, poster: embedPoster || fallbackPoster }];
      }))).flat();

    return {
      programmeTitle: text(program, "title"),
      programmeSlug: text(program, "slug"),
      videos: programmeVideos,
    };
  }))).filter((group) => group.videos.length > 0);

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
        <div className="mx-auto max-w-[1440px] cpsar-section-space px-[var(--cpsar-page-gutter)]">
        {programs.length ? (
          <>
            <ProgrammesExplorer programmes={programmeCards} />
            <ProgrammeVideoHighlights groups={videoGroups} />
          </>
        ) : (
          <p className="max-w-2xl rounded-r-xl border-l-4 border-[#5BC0DE] bg-white px-6 py-5 leading-7 text-slate-600 shadow-sm">Programme information will appear here once published.</p>
        )}
        </div>
      </section>
    </main>
  );
}
