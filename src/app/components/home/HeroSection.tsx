import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-background">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:pb-24 lg:pt-16">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            Clinical Psychology Students&apos; Association of Rwanda
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-balance font-serif text-[clamp(2.6rem,6vw,5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-ink"
          >
            Holding space for <em className="font-normal italic text-primary">Rwanda&apos;s</em> mental health, one student at a time.
          </h1>

          <p className="mt-7 max-w-[52ch] text-pretty text-lg leading-relaxed text-muted-foreground">
            CPSAR brings together clinical psychology students and emerging professionals to advance psychological education, research, and community mental health across Rwanda.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/membership"
              className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Become a member
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
            </Link>
            <Link
              href="/programs"
              className="inline-flex min-h-13 items-center justify-center rounded-full border border-ink/20 bg-card px-7 py-4 text-sm font-semibold text-ink transition-colors hover:border-ink/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              See our work
            </Link>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-border pt-6">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Founded</dt>
              <dd className="mt-1 font-serif text-2xl text-ink">2002, Huye</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Rooted at</dt>
              <dd className="mt-1 font-serif text-2xl text-ink">University of Rwanda</dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] lg:mr-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-muted shadow-[0_30px_80px_-30px_rgba(15,42,71,0.45)]">
            <Image
              src="/images/cpsar-outdoor-conversation.jpg"
              alt="CPSAR members in conversation outdoors on campus"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 520px"
              className="object-cover object-[50%_70%]"
            />
          </div>

          <figure className="absolute -bottom-8 -left-4 w-[58%] max-w-[280px] overflow-hidden rounded-2xl border-4 border-background bg-card shadow-xl sm:-left-10">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/cpsar-workshop-speaker.webp"
                alt="A speaker presenting at the Inkingi Y'Ubuzima mental health awareness campaign"
                fill
                sizes="280px"
                className="object-cover"
              />
            </div>
            <figcaption className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
              <span className="font-semibold text-ink">Inkingi Y&apos;Ubuzima</span> — our mental health awareness campaign.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
