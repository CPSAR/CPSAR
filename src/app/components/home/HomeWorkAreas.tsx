const areas = [
  { number: "01", title: "Professional development", text: "Foster professional development for clinical psychology students." },
  { number: "02", title: "Evidence-based research", text: "Promote evidence-based research." },
  { number: "03", title: "Mental health advocacy", text: "Advocate for mental health awareness and support contributions to mental health care and policy." },
];

export function HomeWorkAreas() {
  return (
    <section aria-labelledby="home-work-title" className="bg-[#f2f7fb] cpsar-section-space px-[var(--cpsar-page-gutter)] text-[#14365F]">
      <div className="mx-auto max-w-7xl">
        <header className="grid gap-5 border-b border-[#14365F]/15 pb-7 sm:pb-9 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.6fr)] lg:items-end lg:gap-12">
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">What guides our work</p><h2 id="home-work-title" className="mt-3 max-w-3xl text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.04em]">Learning that serves people.</h2></div>
          <p className="max-w-xl leading-7 text-[#425b72] lg:justify-self-end">These priorities are set out in CPSAR’s mission and guide the association’s work.</p>
        </header>
        <ol className="divide-y divide-[#14365F]/15">
          {areas.map((area) => <li key={area.number} className="group grid gap-3 border-l-2 border-transparent py-6 pl-4 transition-[border-color,background-color,padding,transform] duration-300 hover:translate-x-1 hover:border-[#5BC0DE] hover:bg-white/70 sm:grid-cols-[4rem_minmax(12rem,0.7fr)_minmax(0,1fr)] sm:items-baseline sm:gap-6 sm:pl-5 lg:py-8 motion-reduce:transform-none motion-reduce:transition-none">
            <span className="text-2xl font-semibold tracking-[-0.04em] text-[#2877a7] transition-colors group-hover:text-[#14365F] sm:text-3xl">{area.number}</span>
            <h3 className="text-xl font-bold leading-snug sm:text-2xl">{area.title}</h3>
            <p className="max-w-2xl leading-7 text-[#425b72]">{area.text}</p>
          </li>)}
        </ol>
      </div>
    </section>
  );
}
