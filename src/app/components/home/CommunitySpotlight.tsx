import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const activities = [
  "School-based awareness",
  "Community outreach",
  "Radio talks",
  "Online awareness campaign",
  "Charity activities",
];

export function CommunitySpotlight() {
  return (
    <section aria-labelledby="spotlight-title" className="bg-ink py-16 text-primary-foreground sm:py-24">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="grid grid-cols-5 grid-rows-2 gap-3 sm:gap-4">
          <div className="relative col-span-3 row-span-2 min-h-[22rem] overflow-hidden rounded-2xl sm:min-h-[28rem]">
            <Image
              src="/images/HagyImagesStudio0782569627(90).jpg"
              alt="Guests welcomed by students at a CPSAR campus event"
              fill
              sizes="(max-width: 1024px) 60vw, 380px"
              className="object-cover"
            />
          </div>
          <div className="relative col-span-2 overflow-hidden rounded-2xl">
            <Image src="/images/cpsar-workshop-audience.webp" alt="Students attending a CPSAR workshop" fill sizes="240px" className="object-cover" />
          </div>
          <div className="relative col-span-2 overflow-hidden rounded-2xl">
            <Image src="/images/cpsar-peer-discussion.webp" alt="Members in a peer discussion group" fill sizes="240px" className="object-cover" />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">From campus to community</p>
          <h2 id="spotlight-title" className="mt-4 text-balance font-serif text-4xl font-medium leading-tight sm:text-5xl">
            Inkingi Y&apos;Ubuzima: mental health is the pillar of life.
          </h2>
          <p className="mt-6 max-w-[52ch] text-pretty text-lg leading-relaxed text-primary-foreground/75">
            Our flagship awareness campaign takes what students learn in the lecture hall into schools, homes, and airwaves across Rwanda.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {activities.map((activity) => (
              <li key={activity} className="rounded-full border border-primary-foreground/20 px-4 py-2 text-sm text-primary-foreground/90">
                {activity}
              </li>
            ))}
          </ul>
          <Link
            href="/programs"
            className="group mt-10 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Explore our programmes
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
          </Link>
        </div>
      </div>
    </section>
  );
}
