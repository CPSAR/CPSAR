"use client";

import Link from "next/link";
import { ArrowRight, BookOpenText, CalendarDays, Handshake, UsersRound } from "lucide-react";

const pathways = [
  {
    number: "01",
    icon: UsersRound,
    title: "Discover CPSAR",
    description: "Our story, leadership, and membership.",
    links: [
      { label: "About us", href: "/about" },
      { label: "Leadership", href: "/leadership" },
      { label: "Membership", href: "/membership" },
    ],
  },
  {
    number: "02",
    icon: BookOpenText,
    title: "Explore our work",
    description: "Programmes, activities, and learning resources.",
    links: [
      { label: "Programmes", href: "/programs" },
      { label: "Resources", href: "/resources" },
      { label: "Self-check tools", href: "/resources#screening-title" },
    ],
  },
  {
    number: "03",
    icon: CalendarDays,
    title: "Stay up to date",
    description: "Upcoming activities and the latest CPSAR news.",
    links: [
      { label: "Events", href: "/events" },
      { label: "News", href: "/news" },
    ],
  },
  {
    number: "04",
    icon: Handshake,
    title: "Connect with us",
    description: "Meet our community and find ways to connect.",
    links: [
      { label: "Partners", href: "/partners" },
      { label: "Alumni", href: "/alumni" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function AudiencePaths() {
  return (
    <section aria-labelledby="home-paths-title" className="relative overflow-hidden bg-[var(--cpsar-navy)] py-14 sm:py-18 lg:py-24">
      <div aria-hidden="true" className="absolute -right-28 -top-40 size-[28rem] rounded-full border border-[var(--cpsar-cyan)]/[0.08]" />
      <div aria-hidden="true" className="absolute -right-12 -top-24 size-[22rem] rounded-full border border-[var(--cpsar-cyan)]/[0.08]" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <header className="mb-10 flex flex-col gap-4 border-b border-white/15 pb-8 sm:mb-14 min-[1200px]:flex-row min-[1200px]:items-end min-[1200px]:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--cpsar-cyan)]">Start here</p>
            <h2 id="home-paths-title" className="max-w-4xl text-[clamp(2.5rem,4.1vw,4rem)] font-bold leading-[1.04] tracking-[-0.045em] text-white [text-wrap:balance]">
              Explore CPSAR.
            </h2>
          </div>
          <p className="max-w-md pb-1 text-base leading-7 text-white/80 sm:text-right sm:text-lg">
            Find the people, programmes, and information you need to take part in the association.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 min-[1200px]:grid-cols-4">
          {pathways.map(({ number, icon: Icon, title, description, links }) => (
            <article
              key={number}
              className="group relative flex min-h-[25rem] flex-col overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#24578E] to-[var(--cpsar-navy)] p-6 shadow-[0_12px_34px_rgba(15,45,74,0.15)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-[var(--cpsar-cyan)]/60 hover:shadow-[0_20px_48px_rgba(15,45,74,0.25)] motion-reduce:transform-none motion-reduce:transition-none sm:min-h-[27rem] sm:p-7 min-[1200px]:min-h-[29rem] min-[1200px]:p-6 xl:p-7"
            >
              <span aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 size-48 rounded-full bg-[var(--cpsar-cyan)]/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none" />
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold tracking-[0.16em] text-[var(--cpsar-cyan)]">{number}</span>
                <span className="flex size-14 items-center justify-center rounded-xl bg-white/15 text-white transition-all duration-300 group-hover:rotate-6 group-hover:bg-white/25 motion-reduce:transform-none motion-reduce:transition-none">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
              </div>
              <h3 className="relative mt-8 text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl xl:text-[1.45rem]">{title}</h3>
              <p className="mt-3 min-h-14 text-base leading-7 text-white/85 lg:text-[0.94rem] xl:text-base">{description}</p>
              <ul className="mt-auto grid min-h-36 grid-cols-2 content-start gap-x-3 gap-y-3 border-t border-white/15 pt-6">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-white underline-offset-4 transition-all duration-200 hover:text-[var(--cpsar-cyan)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none sm:text-base">
                      {link.label}<ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
