import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "@/app/components/BrandMark";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";

const values = [
  { title: "Excellence", desc: "Striving for high standards in clinical psychology education, research, and professional practice." },
  { title: "Compassion", desc: "Approaching mental health with empathy, understanding, and cultural sensitivity." },
  { title: "Collaboration", desc: "Working together to make meaningful progress in mental health." },
  { title: "Integrity", desc: "Acting with transparency and commitment to members and the communities we serve." },
  { title: "Advocacy", desc: "Giving clinical psychology students a collective voice in health education and public discourse." },
  { title: "Cultural sensitivity", desc: "Respecting Rwanda’s diverse communities and cultural context in mental health education and outreach." },
];

export default function AboutPage() {
  return (
    <main className="overflow-x-clip bg-white text-[#14365F]">
      <PublicPageHeader
        title="A student-led community advancing mental health in Rwanda"
        description="CPSAR brings clinical psychology students together to learn, advocate, conduct research and serve communities."
        imageSrc="/images/cpsar-community-group.webp"
        imageAlt="CPSAR members gathered outside after an association activity"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/membership" className="cpsar-btn cpsar-btn-primary">Join CPSAR <ArrowRight aria-hidden="true" className="size-4" /></Link>
          <Link href="/contact" className="cpsar-btn cpsar-btn-outline">Contact us</Link>
        </div>
      </PublicPageHeader>

      <section aria-labelledby="about-story-title" className="cpsar-section-space">
        <div className="cpsar-split cpsar-container grid items-center lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#eaf4f9] sm:aspect-[3/2]">
            <Image src="/images/cpsar-workshop-speaker.webp" alt="A speaker addressing a CPSAR workshop" fill sizes="(max-width: 1023px) 100vw, 55vw" className="object-cover" />
          </div>
          <div>
            <h2 id="about-story-title" className="cpsar-type-section font-bold">A shared home for psychology students</h2>
            <p className="cpsar-lead mt-5 text-[#425b72]">CPSAR began in August 2002 as a student-led association connecting clinical psychology students across Rwanda.</p>
            <p className="mt-4 leading-7 text-[#425b72]">Today, that community supports professional development, research, mental health advocacy, and community engagement.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-mission-title" className="cpsar-section-space relative isolate overflow-hidden bg-[#14365F] text-white">
        <BrandMark className="absolute -right-24 -top-16 -z-10 w-[26rem] text-[#5BC0DE]/20 md:w-[40rem]" />
        <div className="cpsar-container">
          <h2 id="about-mission-title" className="cpsar-type-display max-w-[17ch] font-bold">A clear purpose for the future of mental health</h2>
          <div className="cpsar-stack cpsar-split grid md:grid-cols-2">
            <div><h3 className="cpsar-type-card font-bold text-[#5BC0DE]">Our mission</h3><p className="cpsar-lead mt-3 text-white/90">To foster professional development, promote evidence-based research, advocate for mental health awareness, and support clinical psychology students to contribute to mental health care and policy.</p></div>
            <div><h3 className="cpsar-type-card font-bold text-[#5BC0DE]">Our vision</h3><p className="cpsar-lead mt-3 text-white/90">A future where clinical psychology students become competent, compassionate, and culturally responsive professionals who advance mental health in Rwanda and beyond.</p></div>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-values-title" className="cpsar-section-space">
        <div className="cpsar-split cpsar-container grid lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)]">
          <h2 id="about-values-title" className="cpsar-type-section font-bold">What guides our work</h2>
          <dl className="grid gap-x-[var(--cpsar-space-split)] gap-y-8 sm:grid-cols-2">
            {values.map((value) => (
              <div key={value.title}>
                <dt className="cpsar-type-card font-bold">{value.title}</dt>
                <dd className="mt-2 leading-7 text-[#425b72]">{value.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="about-join-title" className="cpsar-section-space-compact bg-[#eaf4f9]">
        <div className="cpsar-container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div><h2 id="about-join-title" className="cpsar-type-section font-bold">Meet the people behind CPSAR</h2><p className="mt-3 leading-7 text-[#425b72]">Get to know the students who lead the association, or ask to join them.</p></div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row"><Link href="/leadership" className="cpsar-btn cpsar-btn-primary">See the team</Link><Link href="/membership" className="cpsar-btn cpsar-btn-outline">How to join</Link></div>
        </div>
      </section>
    </main>
  );
}
