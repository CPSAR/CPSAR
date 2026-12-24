import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const pathways = [
  {
    image: "/images/HagyImagesStudio0782569627(11).jpg",
    title: "I’m a student",
    description: "Join the association, take part in programmes and find study materials.",
    links: [
      { label: "Join CPSAR", href: "/membership" },
      { label: "Study materials", href: "/resources" },
    ],
  },
  {
    image: "/images/HagyImagesStudio0782569627(153).jpg",
    title: "I’d like to partner",
    description: "See who we work with and what a partnership with CPSAR can do.",
    links: [
      { label: "Partner with us", href: "/contact?subject=partnership" },
      { label: "Our research", href: "/research" },
    ],
  },
  {
    image: "/images/cpsar-outdoor-discussion.jpg",
    title: "I want to know more",
    description: "Read our story, see our photos and find out what is coming next.",
    links: [
      { label: "About CPSAR", href: "/about" },
      { label: "Events", href: "/events" },
    ],
  },
];

export function AudiencePaths() {
  return (
    <section aria-labelledby="home-paths-title" className="cpsar-section-space bg-white text-[#14365F]">
      <div className="cpsar-container">
        <h2 id="home-paths-title" className="cpsar-type-section font-bold">What brings you here?</h2>
        <ul className="cpsar-stack grid gap-x-[var(--cpsar-space-split)] gap-y-6 md:grid-cols-3 lg:gap-x-[var(--cpsar-space-stack)]">
          {pathways.map(({ image, title, description, links }) => (
            <li key={title} className="grid min-w-0 grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-6 md:block">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#eaf4f9] sm:aspect-square md:aspect-[4/3]">
                <Image src={image} alt="" fill sizes="(max-width: 639px) 6.5rem, (max-width: 767px) 10rem, 33vw" className="object-cover" />
              </div>
              <div className="min-w-0 md:mt-5">
                <h3 className="cpsar-type-card font-bold">{title}</h3>
                <p className="mt-1.5 leading-7 text-[#425b72]">{description}</p>
                <ul className="mt-1 flex flex-wrap gap-x-6 md:mt-2">
                  {links.map((link, index) => (
                    <li key={link.label} className={index ? "hidden sm:block" : ""}>
                      <Link href={link.href} className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14365F]">
                        {link.label}<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
