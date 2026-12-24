import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

/** Figures published in the admin area. Renders nothing until there is one. */
export async function HomeImpact() {
  const stats = (await getPublishedContent("impact_stats", 50))
    .filter((item) => text(item, "value") && text(item, "label"))
    .sort((a, b) => Number(a.display_order ?? 0) - Number(b.display_order ?? 0))
    .slice(0, 8);

  if (!stats.length) return null;

  return (
    <section aria-labelledby="home-impact-title" className="cpsar-section-space-compact bg-[#14365F] text-white">
      <div className="cpsar-container">
        <h2 id="home-impact-title" className="cpsar-type-section font-bold">Our impact</h2>
        <dl className="cpsar-stack grid grid-cols-2 gap-x-[var(--cpsar-space-grid)] gap-y-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="flex min-w-0 flex-col-reverse justify-end border-l-2 border-[#5BC0DE] pl-4 sm:pl-5">
              <dt className="mt-1 font-semibold leading-snug">{text(stat, "label")}{text(stat, "note") && <span className="mt-1 block text-sm font-normal text-blue-100">{text(stat, "note")}</span>}</dt>
              <dd className="text-[clamp(1.75rem,1.2rem+2vw,3rem)] font-bold leading-tight tracking-[-0.03em] text-[#5BC0DE]">{text(stat, "value")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
