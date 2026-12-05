import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const pathways = [
  {
    title: "Discover CPSAR",
    description: "Our story, the people leading us, and how membership works.",
    links: [
      { label: "About us", href: "/about" },
      { label: "Leadership", href: "/leadership" },
      { label: "Membership", href: "/membership" },
    ],
  },
  {
    title: "Explore our work",
    description: "Programmes, learning resources, and confidential self-check tools.",
    links: [
      { label: "Programmes", href: "/programs" },
      { label: "Resources", href: "/resources" },
      { label: "Self-check tools", href: "/resources#screening-title" },
    ],
  },
  {
    title: "Stay up to date",
    description: "Upcoming workshops, conferences, and the latest from the association.",
    links: [
      { label: "Events", href: "/events" },
      { label: "News", href: "/news" },
    ],
  },
  {
    title: "Connect with us",
    description: "Partners, alumni, and the team behind CPSAR.",
    links: [
      { label: "Partners", href: "/partners" },
      { label: "Alumni", href: "/alumni" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function AudiencePaths() {
  return (
    <section aria-labelledby="home-paths-title" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="home-paths-title" className="text-balance font-serif text-4xl font-medium text-ink sm:text-5xl">
            Find your way in.
          </h2>
          <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
            Whether you&apos;re a student, partner, or simply curious, start here.
          </p>
        </div>

        <ul className="mt-10 border-t border-ink/15">
          {pathways.map((path) => (
            <li
              key={path.title}
              className="grid gap-4 border-b border-ink/15 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto] md:items-center md:gap-10"
            >
              <h3 className="font-serif text-2xl font-medium text-ink sm:text-3xl">{path.title}</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">{path.description}</p>
              <div className="flex flex-wrap gap-2 md:justify-end">
                {path.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-card px-4 text-sm font-semibold text-ink transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 opacity-60 group-hover:opacity-100" />
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
