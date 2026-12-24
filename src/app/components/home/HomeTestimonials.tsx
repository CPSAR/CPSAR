import Image from "next/image";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { shouldOptimizePublicImage } from "@/lib/public-image";
import { BrandMark } from "../BrandMark";

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

/** Member stories published in the admin area. The first one leads. Renders nothing until there is one. */
export async function HomeTestimonials() {
  const [lead, ...others] = (await getPublishedContent("testimonials", 50))
    .filter((item) => text(item, "quote") && text(item, "name"))
    .sort((a, b) => Number(a.display_order ?? 0) - Number(b.display_order ?? 0))
    .slice(0, 3);

  if (!lead) return null;
  const image = text(lead, "image_url");
  const quote = text(lead, "quote");

  return (
    <section aria-labelledby="home-testimonials-title" className="bg-white pb-[var(--cpsar-space-section)] text-[#14365F]">
      <div className="cpsar-container">
        <h2 id="home-testimonials-title" className="sr-only">In our members’ words</h2>
        <figure className="cpsar-split grid items-center md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#eaf4f9] md:aspect-[4/5]">
            {image
              ? <Image src={image} alt={`Portrait of ${text(lead, "name")}`} fill sizes="(max-width: 767px) 100vw, 42vw" unoptimized={!shouldOptimizePublicImage(image)} className="object-cover object-top" />
              : <BrandMark className="absolute inset-0 m-auto w-3/5 text-[#24578E]" />}
          </div>
          <div>
            <blockquote className={`whitespace-pre-wrap font-semibold ${quote.length > 320 ? "cpsar-lead" : "cpsar-type-quote"}`}>{quote}</blockquote>
            <figcaption className="mt-7"><span className="cpsar-type-card block font-bold">{text(lead, "name")}</span>{text(lead, "role") && <span className="mt-1 block text-[#425b72]">{text(lead, "role")}</span>}</figcaption>
          </div>
        </figure>
        {others.length > 0 && <ul className="cpsar-stack cpsar-split grid border-t border-[#c7dce9] pt-[var(--cpsar-space-stack)] md:grid-cols-2">
          {others.map((item) => (
            <li key={item.id}>
              <figure>
                <blockquote className="whitespace-pre-wrap leading-7">{text(item, "quote")}</blockquote>
                <figcaption className="mt-4"><span className="block font-bold">{text(item, "name")}</span>{text(item, "role") && <span className="block text-sm text-[#425b72]">{text(item, "role")}</span>}</figcaption>
              </figure>
            </li>
          ))}
        </ul>}
      </div>
    </section>
  );
}
