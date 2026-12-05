const pillars = [
  {
    title: "Awareness",
    description:
      "Breaking stigma through school-based talks, radio programmes, and online campaigns that make mental health part of everyday conversation.",
  },
  {
    title: "Care",
    description:
      "Contributing to the management of mental illness and psychosocial challenges through community outreach and support.",
  },
  {
    title: "Research",
    description:
      "Encouraging student research that strengthens evidence-based psychology practice in the Rwandan context.",
  },
];

export function MissionPillars() {
  return (
    <section aria-labelledby="mission-title" className="border-y border-border bg-card py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Our purpose</p>
          <h2 id="mission-title" className="mt-4 text-balance font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
            Training the people who will care for Rwanda&apos;s mind.
          </h2>
        </div>
        <ul className="grid gap-8 sm:grid-cols-3 sm:gap-6">
          {pillars.map((pillar) => (
            <li key={pillar.title} className="flex flex-col gap-3 border-t-2 border-accent pt-5">
              <h3 className="font-serif text-2xl font-medium text-ink">{pillar.title}</h3>
              <p className="text-pretty text-[15px] leading-relaxed text-muted-foreground">{pillar.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
