import Image from "next/image";
import Link from "next/link";
import { ArrowRight, UserRound } from "lucide-react";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { shouldOptimizePublicImage } from "@/lib/public-image";

function text(member: PublicContentRecord, field: string) {
  return typeof member[field] === "string" ? member[field] as string : "";
}

export async function HomeLeadership() {
  const members = (await getPublishedContent("leadership_members", 12))
    .filter((member) => text(member, "name"))
    .slice(0, 4);

  if (!members.length) return null;

  return (
    <section aria-labelledby="home-leadership-title" className="cpsar-section-space bg-[#14365F] text-white">
      <div className="cpsar-container">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="home-leadership-title" className="cpsar-type-section font-bold">Meet the leadership team</h2>
          <Link href="/leadership" className="inline-flex min-h-11 shrink-0 whitespace-nowrap items-center gap-2 self-start font-semibold text-[#9be0f5] underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:self-auto">See the full team <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </header>
        <ul className="cpsar-swipe cpsar-swipe-narrow mt-6 md:mt-[var(--cpsar-space-stack)] md:grid md:grid-cols-4">
          {members.map((member) => {
            const name = text(member, "name");
            const image = text(member, "image_url");
            return (
              <li key={member.id} className="min-w-0">
                <Link href={`/leadership#${member.id}`} className="group block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-[#24578E]">
                    {image
                      ? <Image src={image} alt="" fill sizes="(max-width: 1023px) 50vw, 25vw" unoptimized={!shouldOptimizePublicImage(image)} className="object-cover object-top" />
                      : <span className="flex size-full items-center justify-center text-[#9be0f5]"><UserRound aria-hidden="true" className="size-12" /></span>}
                  </span>
                  <span className="mt-4 block font-bold leading-snug underline-offset-4 group-hover:underline sm:text-lg">{name}</span>
                  {text(member, "role") && <span className="mt-1 block text-base leading-7 text-blue-100">{text(member, "role")}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
