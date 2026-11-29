import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Heart,
  Users,
  Award,
  TrendingUp,
  ShieldCheck,
  Target,
  BookOpen,
  HandHeart,
  FlaskConical,
  Eye,
  Globe,
} from "lucide-react";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { AssociationCTA } from "@/app/components/AssociationCTA";

// Draft placeholders: replace these with verified CPSAR figures before publishing.
const impactHighlights = [
  { figure: "200+", label: "Student members" },

  { figure: "15+", label: "Learning activities" },
  { figure: "20+", label: "Community initiatives" },
];

const values = [
  { icon: Award, title: "Excellence", desc: "Striving for high standards in clinical psychology education, research, and professional practice." },
  { icon: Heart, title: "Compassion", desc: "Approaching mental health with empathy, understanding, and cultural sensitivity." },
  { icon: Users, title: "Collaboration", desc: "Working together to make meaningful progress in mental health." },
  { icon: ShieldCheck, title: "Integrity", desc: "Acting with transparency and commitment to members and the communities we serve." },
  { icon: TrendingUp, title: "Innovation", desc: "Embracing new approaches to education, advocacy, and community engagement." },
  { icon: Target, title: "Advocacy", desc: "Giving clinical psychology students a collective voice in health education and public discourse." },
  { icon: Globe, title: "Cultural sensitivity", desc: "Respecting Rwanda’s diverse communities and cultural context in mental health education and outreach." },
];

// Legacy timeline content is retained as editable draft copy; verify dates and claims before publication.
const milestones = [
  { year: "2018", title: "Foundation", description: "CPSAR was established by psychology students committed to professional development." },
  { year: "2019", title: "First conference", description: "The association organized its first national clinical psychology conference." },
  { year: "2020", title: "Community outreach", description: "Mental health awareness activities expanded into communities across Rwanda." },
  { year: "2021", title: "Research initiative", description: "CPSAR strengthened opportunities for student research and academic collaboration." },
  { year: "2022", title: "Growing student network", description: "The association continued building connections among clinical psychology students." },
  { year: "2023", title: "Regional engagement", description: "CPSAR increased its engagement with psychology partners across the region." },
];

export default function AboutPage() {
  return (
    <main className="bg-[#14365F] text-white">
      <PublicPageHeader
        tone="dark"
        centered
        eyebrow="About CPSAR"
        title="A student-led community advancing mental health in Rwanda."
        description="CPSAR brings clinical psychology students together to learn, advocate, conduct research, and serve communities."
      >
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link href="/membership" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#5BC0DE] px-6 text-sm font-bold text-[#102b4b] transition-colors hover:bg-[#8edcf2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            Become a member <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/40 px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            Talk to CPSAR
          </Link>
        </div>
      </PublicPageHeader>

      <section aria-label="CPSAR in focus" className="border-y border-white/15 bg-[#102d50]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {impactHighlights.map((item, index) => (
            <div data-about-impact key={item.label} className={`py-6 sm:py-8 ${index % 2 === 0 ? "border-r border-white/15" : "lg:border-r"} ${index < 2 ? "border-b border-white/15 lg:border-b-0" : ""} ${index === 3 ? "lg:border-r-0" : "lg:border-white/15"} px-4 sm:px-6`}>
              <p className="text-3xl font-bold leading-none tracking-[-0.035em] text-[#9be0f5] sm:text-4xl">{item.figure}</p>
              <p className="mt-3 max-w-[13rem] text-sm leading-5 text-blue-100 sm:text-base">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="about-story-title" className="bg-[#14365F] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-9 xl:gap-12">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#9be0f5]"><span aria-hidden="true" className="h-px w-8 bg-[#5BC0DE]" />Our story</p>
            <h2 id="about-story-title" className="mt-5 max-w-xl text-3xl font-bold leading-[1.08] tracking-[-0.035em] text-white sm:text-4xl lg:text-[3.35rem]" style={{ fontFamily: "var(--font-display)" }}>
              Born from a need. Built for purpose.
            </h2>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-7 text-blue-100 sm:text-lg sm:leading-8">
              <p className="text-white/95">Clinical psychology students saw the need for a shared space to learn together, build experience, and speak with one voice on mental health.</p>
              <p>That vision became CPSAR: a student-led association connecting aspiring clinical psychologists through professional development, research, and community service.</p>
              <p>Today, CPSAR continues to support student growth and strengthen mental health awareness across Rwanda.</p>
            </div>
            <div className="mt-7 flex items-center gap-3 border-l-2 border-[#5BC0DE] py-1 pl-4 text-sm font-semibold leading-6 text-white sm:text-base">Learning together. Serving communities. Advancing mental health.</div>
          </div>
          <figure aria-label="CPSAR students learning and connecting" className="relative mx-auto w-full max-w-[44rem] lg:mx-0">
            <div aria-hidden="true" className="absolute -bottom-3 -right-3 h-[82%] w-[82%] rounded-[1.4rem] border-2 border-[#5BC0DE]/90 sm:-bottom-4 sm:-right-4" />
            <div className="relative overflow-hidden rounded-[1.2rem] border border-white/15 bg-[#0b2441] shadow-2xl shadow-black/30">
              <div className="about-story-slideshow relative aspect-[4/3] overflow-hidden sm:aspect-[5/3]">
                {[
                  ["/images/cpsar-workshop-audience.webp", "Workshop participants learning together"],
                  ["/images/cpsar-peer-discussion.webp", "Clinical psychology students in discussion"],
                  ["/images/cpsar-workshop-speaker.webp", "Speaker sharing knowledge with CPSAR participants"],
                  ["/images/cpsar-outdoor-discussion.jpg", "Students connecting during an outdoor conversation"],
                ].map(([src, alt], index) => (
                  <Image key={src} src={src} alt={alt} aria-hidden="true" fill priority={index === 0} sizes="(max-width: 1024px) 100vw, 48vw" className="about-story-slide object-cover" />
                ))}
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#081d34]/80 via-transparent to-[#081d34]/10" />
                <div className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-[#102d50]/85 px-4 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur sm:bottom-6 sm:left-6 sm:text-sm">CPSAR in action</div>
                <div aria-hidden="true" className="absolute bottom-6 right-5 flex gap-1.5 sm:bottom-8 sm:right-7">
                  {[0, 1, 2, 3].map((slide) => <span key={slide} className="size-1.5 rounded-full bg-white/80" />)}
                </div>
              </div>
              <figcaption className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#102d50] px-5 py-4 text-sm leading-6 text-blue-100 sm:px-6">
                <span>Students building knowledge, connection, and care.</span>
                <span aria-hidden="true" className="hidden shrink-0 text-xs font-bold uppercase tracking-[0.14em] text-[#9be0f5] sm:block">Rwanda</span>
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      <section aria-labelledby="about-mission-title" className="bg-[#102d50] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9be0f5]">Our direction</p>
            <h2 id="about-mission-title" className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl">A clear purpose for the future of mental health.</h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="border border-white/15 bg-white/[0.06] p-6 sm:p-8">
              <div className="flex size-11 items-center justify-center rounded-md bg-[#5BC0DE]/15 text-[#9be0f5]"><Target aria-hidden="true" className="size-5" /></div>
              <h3 className="mt-5 text-xl font-bold text-white">Our mission</h3>
              <p className="mt-3 leading-7 text-blue-100">To foster professional development, promote evidence-based research, advocate for mental health awareness, and support clinical psychology students to contribute to mental health care and policy.</p>
            </article>
            <article className="border border-white/15 bg-white/[0.06] p-6 sm:p-8">
              <div className="flex size-11 items-center justify-center rounded-md bg-[#5BC0DE]/15 text-[#9be0f5]"><Eye aria-hidden="true" className="size-5" /></div>
              <h3 className="mt-5 text-xl font-bold text-white">Our vision</h3>
              <p className="mt-3 leading-7 text-blue-100">A future where clinical psychology students become competent, compassionate, and culturally responsive professionals who advance mental health in Rwanda and beyond.</p>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-purpose-title" className="bg-[#102d50] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-end gap-5 border-b border-white/20 pb-7 md:grid-cols-[minmax(0,1fr)_minmax(18rem,32rem)] md:gap-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9be0f5]">Purpose</p>
              <h2 id="about-purpose-title" className="mt-3 max-w-2xl text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl">We prepare students to learn, lead, and serve.</h2>
            </div>
            <p className="leading-7 text-blue-100">Our work connects professional growth with collaboration and community mental health.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="border border-white/15 bg-white/[0.06] p-6 sm:p-7">
              <BookOpen aria-hidden="true" className="size-6 text-[#9be0f5]" />
              <h3 className="mt-5 text-xl font-bold">Professional learning</h3>
              <p className="mt-3 leading-7 text-blue-100">Develop knowledge and experience through education, research, and professional development.</p>
            </article>
            <article className="border border-white/15 bg-white/[0.06] p-6 sm:p-7">
              <FlaskConical aria-hidden="true" className="size-6 text-[#9be0f5]" />
              <h3 className="mt-5 text-xl font-bold">Research and exchange</h3>
              <p className="mt-3 leading-7 text-blue-100">Create opportunities for students to share ideas and contribute to clinical psychology.</p>
            </article>
            <article className="border border-white/15 bg-white/[0.06] p-6 sm:p-7">
              <HandHeart aria-hidden="true" className="size-6 text-[#9be0f5]" />
              <h3 className="mt-5 text-xl font-bold">Advocacy and service</h3>
              <p className="mt-3 leading-7 text-blue-100">Support mental health awareness and community outreach across Rwanda.</p>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-values-title" className="bg-[#14365F] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-end gap-5 md:grid-cols-[minmax(0,1fr)_minmax(18rem,32rem)]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9be0f5]">Our values</p>
              <h2 id="about-values-title" className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>What guides our work.</h2>
            </div>
            <p className="leading-7 text-blue-100">The principles behind how we learn, collaborate, and serve our communities.</p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {values.map((value) => (
              <li key={value.title} className="min-h-48 border border-white/20 bg-[#1c4774] p-5 text-white transition-colors duration-200 hover:border-[#5BC0DE]/70 hover:bg-[#205180] sm:p-6">
                <div className="flex size-10 items-center justify-center rounded-md bg-[#5BC0DE]/15 text-[#9be0f5]"><value.icon aria-hidden="true" className="size-5" /></div>
                <h3 className="mt-4 text-lg font-bold leading-tight text-white" style={{ fontFamily: "var(--font-display)" }}>{value.title}</h3>
                <p className="mt-2 text-sm leading-6 text-blue-100">{value.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about-journey-title" className="bg-[#102d50] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9be0f5]">Our journey</p>
            <h2 id="about-journey-title" className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl">Milestones in CPSAR’s story.</h2>
            <p className="mt-4 text-sm leading-6 text-blue-200">Draft milestones: please confirm the dates and descriptions before publishing.</p>
          </div>
          <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {milestones.map((milestone) => (
              <li key={milestone.year} className="relative border border-white/15 bg-white/[0.06] p-6">
                <p className="text-sm font-bold tracking-[0.12em] text-[#9be0f5]">{milestone.year}</p>
                <h3 className="mt-3 text-lg font-bold text-white">{milestone.title}</h3>
                <p className="mt-2 text-sm leading-6 text-blue-100">{milestone.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <AssociationCTA
        eyebrow="Join the community shaping psychology in Rwanda"
        title="Learn, lead, and serve with CPSAR."
        description="Connect with clinical psychology students, build experience, and contribute to mental health advocacy."
        primaryLabel="Become a member"
        primaryHref="/membership"
        secondaryLabel="Explore programmes"
        secondaryHref="/programs"
      />
    </main>
  );
}
