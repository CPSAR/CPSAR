import Image from "next/image";

export function HomePhotoBand() {
  return (
    <section aria-labelledby="home-photo-title" className="relative isolate overflow-hidden bg-[#14365F] text-white md:flex md:min-h-[34rem] md:items-end lg:min-h-[min(85svh,46rem)]">
      {/* Phones show the whole group with the words below. Larger screens lay the words over the photo. */}
      <div className="relative aspect-[4/3] md:absolute md:inset-0 md:-z-20 md:aspect-auto">
        <Image src="/images/cpsar-campus-group.webp" alt="CPSAR members and guests gathered under the trees on campus" fill sizes="(max-width: 767px) 135vw, 100vw" className="object-cover object-[50%_90%] md:object-[50%_60%]" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 hidden md:block bg-[linear-gradient(to_top,rgb(12_36_68/0.94)_0%,rgb(12_36_68/0.72)_28%,rgb(12_36_68/0)_62%)]" />
      <div className="cpsar-container py-8 md:pb-[var(--cpsar-space-section-compact)]">
        <h2 id="home-photo-title" className="cpsar-type-display max-w-[18ch] font-bold">We learn to care for others, together.</h2>
      </div>
    </section>
  );
}
