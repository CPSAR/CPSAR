import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpenText, CalendarDays, Handshake, UsersRound } from "lucide-react";

const pathways = [
  {
    number: "01",
    image: "/images/cpsar-campus-group.webp",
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
    image: "/images/cpsar-workshop-speaker.webp",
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
    image: "/images/cpsar-conference-hall.webp",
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
    image: "/images/cpsar-outdoor-conversation.jpg",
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
    <section aria-labelledby="home-paths-title" className="cpsar-section-space relative overflow-hidden bg-[#f5f8fb]">
      <div aria-hidden="true" className="absolute -right-28 -top-40 size-[28rem] rounded-full border border-[#5BC0DE]/15" />
      <div aria-hidden="true" className="absolute -right-12 -top-24 size-[22rem] rounded-full border border-[#5BC0DE]/15" />
      <div className="relative mx-auto max-w-[1440px] px-[var(--cpsar-page-gutter)]">
        <header className="mb-9 grid gap-5 border-b border-[#14365F]/15 pb-7 sm:mb-12 sm:gap-6 sm:pb-9 min-[1100px]:grid-cols-[1fr_auto] min-[1100px]:items-end">
          <div>
            <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#2877a7]">
              <span aria-hidden="true" className="h-px w-8 bg-[#5BC0DE]" />Start here
            </p>
            <h2 id="home-paths-title" className="max-w-4xl text-[clamp(2.5rem,4.1vw,4rem)] font-bold leading-[1.04] tracking-[-0.045em] text-[#14365F] [text-wrap:balance]">
              Find what you came for.
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-[#425b72] sm:text-lg min-[1100px]:pb-1 min-[1100px]:text-right">
            Choose a path to explore the association, its work, and ways to take part.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 min-[1200px]:grid-cols-4">
          {pathways.map(({ number, image, icon: Icon, title, description, links }, index) => (
            <article
              key={number}
              className="group relative flex min-h-[27rem] flex-col overflow-hidden rounded-[1.35rem] border border-[#14365F]/10 bg-[#14365F] p-0 text-white shadow-[0_18px_44px_rgba(20,54,95,0.13)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-[#5BC0DE]/80 hover:shadow-[0_24px_54px_rgba(20,54,95,0.2)] motion-reduce:transform-none motion-reduce:transition-none sm:min-h-[29rem] min-[1200px]:min-h-[30rem]"
            >
              <div className="relative h-36 shrink-0 overflow-hidden bg-[#14365F] sm:h-40">
                <Image src={image} alt="" fill sizes="(max-width: 639px) 100vw, (max-width: 1199px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#102d50]/90 via-[#14365F]/15 to-[#14365F]/5" />
                <div className="absolute inset-x-5 bottom-4 flex items-end justify-between sm:inset-x-6 sm:bottom-5">
                  <span className="text-sm font-semibold tracking-[0.16em] text-white">{number}</span>
                  <span className="flex size-11 items-center justify-center rounded-xl border border-white/30 bg-[#14365F]/45 text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-[#5BC0DE] group-hover:text-[#14365F] motion-reduce:transition-none sm:size-12">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                </div>
              </div>
              <div className={`relative flex flex-1 flex-col bg-gradient-to-br px-5 pb-5 pt-5 sm:px-6 sm:pb-6 sm:pt-6 ${[
                "from-[#14365F] to-[#1d4c7b]",
                "from-[#174170] to-[#24578E]",
                "from-[#1a4776] to-[#14365F]",
                "from-[#205486] to-[#173e69]",
              ][index]}`}>
                <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 size-44 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-125 motion-reduce:transform-none motion-reduce:transition-none" />
                <h3 className="relative text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl xl:text-[1.4rem]">{title}</h3>
                <p className="mt-3 min-h-14 text-[0.94rem] leading-6 text-white/85 sm:text-base sm:leading-7">{description}</p>
                <ul className="mt-auto grid min-h-24 grid-cols-2 content-start gap-x-2 gap-y-2 border-t border-white/20 pt-4 sm:min-h-28 sm:gap-x-3 sm:pt-5">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-[0.83rem] font-semibold text-white underline-offset-4 transition-all duration-200 hover:text-[#a6e5f4] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none sm:text-sm xl:text-[0.88rem]">
                        {link.label}<ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
