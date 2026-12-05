import Image from "next/image";
import Link from "next/link";

export function JoinBand() {
  return (
    <section aria-labelledby="join-title" className="bg-background px-5 py-16 sm:px-8 sm:py-24">
      <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[2rem] bg-primary">
        <Image
          src="/images/cpsar-community-group.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-25 mix-blend-luminosity"
        />
        <div className="relative flex flex-col items-start gap-8 px-6 py-14 sm:px-12 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="join-title" className="text-balance font-serif text-4xl font-medium leading-tight text-primary-foreground sm:text-5xl">
              Grow with a community that takes mental health seriously.
            </h2>
            <p className="mt-5 max-w-[48ch] text-pretty text-lg leading-relaxed text-primary-foreground/85">
              Join as a student member, or support the work that brings psychological care closer to every Rwandan.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/membership"
              className="inline-flex min-h-13 items-center justify-center rounded-full bg-card px-7 py-4 text-sm font-semibold text-ink transition-colors hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-card"
            >
              Join CPSAR
            </Link>
            <Link
              href="/donate"
              className="inline-flex min-h-13 items-center justify-center rounded-full border border-primary-foreground/40 px-7 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-card"
            >
              Support our work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
