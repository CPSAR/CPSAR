import Image from "next/image";
import Link from "next/link";
import { ArrowRight, UsersRound } from "lucide-react";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import styles from "./HomeLeadership.module.css";
import { shouldOptimizePublicImage } from "@/lib/public-image";

function text(member: PublicContentRecord, field: string) {
  return typeof member[field] === "string" ? member[field] as string : "";
}

export async function HomeLeadership() {
  const members = (await getPublishedContent("leadership_members", 6))
    .sort((a, b) => Number(a.display_order ?? 0) - Number(b.display_order ?? 0))
    .filter((member) => text(member, "name"))
    .slice(0, 6);

  if (!members.length) return null;

  return (
    <section aria-labelledby="home-leadership-title" className="bg-gradient-to-br from-[#14365F] via-[#14365F] to-[#1b4b78] cpsar-section-space px-[var(--cpsar-page-gutter)] text-white">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-5 border-b border-white/20 pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:pb-8">
          <div><p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#83d8ed]"><UsersRound aria-hidden="true" className="size-4" />The people behind CPSAR</p><h2 id="home-leadership-title" className="mt-3 max-w-3xl text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.04em]">Meet the leadership team.</h2></div>
          <Link href="/leadership" className="inline-flex min-h-11 items-center gap-2 self-start font-semibold text-[#9be0f5] underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:self-auto">View all profiles <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </header>
        <p className="mb-6 max-w-2xl text-sm leading-6 text-blue-100">Point to a profile or select it to read the person’s biography.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
          {members.map((member) => {
            const name = text(member, "name");
            const role = text(member, "role");
            const bio = text(member, "bio");
            const image = text(member, "image_url");

            return (
              <article key={member.id} className="min-w-0">
                <details className={`${styles.member} group`}>
                  <summary className={styles.summary} aria-label={bio ? `Show biography for ${name}` : `${name}${role ? `, ${role}` : ""}`}>
                    <span className={styles.photo}>
                      {image ? (
                        <Image
                          src={image}
                          alt={`Portrait of ${name}`}
                          fill
                          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                          unoptimized={!shouldOptimizePublicImage(image)}
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
                        />
                      ) : (
                        <span className="flex size-full items-center justify-center text-[#14365F]">
                          <UsersRound aria-hidden="true" className="size-12" />
                        </span>
                      )}
                    </span>
                    <span className={styles.identity}>
                      {role && <span className="block text-xs font-bold uppercase tracking-[0.13em] text-[#a9e9fa]">{role}</span>}
                      <strong className="mt-2 block text-2xl font-bold leading-tight tracking-tight text-white">{name}</strong>
                      {bio && <span className="mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-white/90">Read biography <ArrowRight aria-hidden="true" className="size-4" /></span>}
                    </span>
                  </summary>
                  {bio && (
                    <div className={styles.bio}>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#a9e9fa]">{role || "CPSAR leadership"}</p>
                      <h3 className="text-2xl font-bold leading-tight">{name}</h3>
                      <p className="line-clamp-5 whitespace-pre-wrap text-sm leading-6 text-blue-50 sm:text-base sm:leading-7">{bio}</p>
                      <Link href="/leadership" className="mt-1 inline-flex min-h-10 w-fit items-center gap-2 text-sm font-bold text-[#a9e9fa] underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                        View full leadership profiles <ArrowRight aria-hidden="true" className="size-4" />
                      </Link>
                      <p className="text-xs font-medium text-[#a9e9fa]">Select the profile again to close</p>
                    </div>
                  )}
                </details>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
