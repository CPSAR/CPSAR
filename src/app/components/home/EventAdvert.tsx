"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { eventCountdown, eventWhenShort } from "@/lib/event-schedule";
import { shouldOptimizePublicImage } from "@/lib/public-image";

export type AdvertisedEvent = {
  id: string;
  title: string;
  href: string;
  location: string;
  startsAt: string;
  endsAt: string;
  image: string;
  /** The advert disappears at this time. */
  until: number;
};

const mostShown = 3;

/**
 * Small event cards that sit across the bottom edge of the hero.
 * The page is cached, so the visitor's own clock also removes an event the moment it is over.
 */
export function EventAdvert({ events, renderedAt }: { events: AdvertisedEvent[]; renderedAt: number }) {
  const [now, setNow] = useState(renderedAt);

  useEffect(() => {
    const update = () => setNow(Date.now());
    const first = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 30_000);
    return () => { window.clearTimeout(first); window.clearInterval(timer); };
  }, []);

  const current = events.filter((event) => event.until > now);
  const shown = current.slice(0, mostShown);
  if (!shown.length) return null;

  return (
    <section aria-label="Events" className="relative z-10 -mt-6 sm:-mt-10">
      <div className="cpsar-container">
        <ul className={`grid gap-3 sm:gap-4 ${shown.length === 1 ? "max-w-xl" : shown.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"}`}>
          {shown.map((event) => (
            <li key={event.id} className="min-w-0">
              <Link href={event.href} className="group flex h-full items-center gap-4 rounded-2xl bg-[#5BC0DE] p-3 pr-4 text-[#102b4b] shadow-[0_14px_34px_rgba(4,22,44,0.24)] transition-colors hover:bg-[#8edcf2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F]">
                <span className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#14365F] text-[#5BC0DE]">
                  {event.image
                    ? <Image src={event.image} alt="" fill sizes="80px" unoptimized={!shouldOptimizePublicImage(event.image)} className="object-cover" />
                    : <CalendarDays aria-hidden="true" className="size-8" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold">{eventCountdown(event.startsAt, now)}</span>
                  <span className="line-clamp-2 font-bold leading-snug underline-offset-4 [overflow-wrap:anywhere] group-hover:underline">{event.title}</span>
                  <span className="mt-0.5 line-clamp-2 text-sm">{[eventWhenShort(event.startsAt, event.endsAt), event.location].filter(Boolean).join(" · ")}</span>
                </span>
                <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
        {current.length > shown.length && <Link href="/events" className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14365F]">See all {current.length} events <ArrowRight aria-hidden="true" className="size-4" /></Link>}
      </div>
    </section>
  );
}
