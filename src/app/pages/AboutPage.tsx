"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Heart,
  Users,
  Award,
  ShieldCheck,
  Target,
  Eye,
  Globe,
} from "lucide-react";
import { motion } from "motion/react";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";

const values = [
  { icon: Award, title: "Excellence", desc: "Striving for high standards in clinical psychology education, research, and professional practice." },
  { icon: Heart, title: "Compassion", desc: "Approaching mental health with empathy, understanding, and cultural sensitivity." },
  { icon: Users, title: "Collaboration", desc: "Working together to make meaningful progress in mental health." },
  { icon: ShieldCheck, title: "Integrity", desc: "Acting with transparency and commitment to members and the communities we serve." },
  { icon: Target, title: "Advocacy", desc: "Giving clinical psychology students a collective voice in health education and public discourse." },
  { icon: Globe, title: "Cultural sensitivity", desc: "Respecting Rwanda’s diverse communities and cultural context in mental health education and outreach." },
];

export default function AboutPage() {
  return (
    <main className="bg-[var(--cpsar-navy)] text-white">
      <PublicPageHeader
        tone="dark"
        layout="editorial"
        asideLabel="CPSAR · Rwanda"
        asideTitle="Learning together. Serving communities. Advancing mental health."
        asideDetails={["Student-led association", "Clinical psychology", "Community engagement"]}
        imageSrc="/images/cpsar-community-group.webp"
        imageAlt="CPSAR members gathered outdoors after an association activity"
        eyebrow="About CPSAR"
        title="A student-led community advancing mental health in Rwanda."
        description="CPSAR brings clinical psychology students together to learn, advocate, conduct research, and serve communities."
      >
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link href="/membership" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--cpsar-cyan)] to-[var(--cpsar-light-blue)] px-6 text-sm font-bold text-[var(--cpsar-navy)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[var(--cpsar-cyan)]/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            Become a member <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white/30 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            Talk to CPSAR
          </Link>
        </div>
      </PublicPageHeader>

      <section aria-labelledby="about-story-title" className="cpsar-section-space bg-[var(--cpsar-navy)]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-[var(--cpsar-page-gutter)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-9 xl:gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="min-w-0"
          >
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--cpsar-cyan)]"><span aria-hidden="true" className="h-px w-8 bg-[var(--cpsar-cyan)]" />Our story</p>
            <h2 id="about-story-title" className="mt-5 max-w-xl text-3xl font-bold leading-[1.08] tracking-[-0.035em] text-white sm:text-4xl lg:text-[3.35rem]" style={{ fontFamily: "var(--font-display)" }}>
              A shared home for psychology students.
            </h2>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-7 text-blue-100 sm:text-lg sm:leading-8">
              <p className="text-white/95">CPSAR is a student-led association connecting clinical psychology students across Rwanda.</p>
              <p>Today, that community supports professional development, research, mental health advocacy, and community engagement.</p>
            </div>
            <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-4 shadow-lg shadow-black/10">
              <span aria-hidden="true" className="h-10 w-1 rounded-full bg-[var(--cpsar-cyan)]" />
              <span>
                <span className="block text-[0.68rem] font-bold uppercase tracking-[0.16em] text-blue-200">Our beginning</span>
                <strong className="mt-1 block text-lg font-bold text-white sm:text-xl">August 2002</strong>
              </span>
            </div>
          </motion.div>
          <motion.figure 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            aria-label="CPSAR students learning and connecting" className="relative mx-auto w-full max-w-[44rem] lg:mx-0"
          >
            <div aria-hidden="true" className="absolute -bottom-3 -right-3 h-[82%] w-[82%] rounded-[1.4rem] border-2 border-[var(--cpsar-cyan)]/90 sm:-bottom-4 sm:-right-4" />
            <div className="relative overflow-hidden rounded-[1.2rem] border border-white/15 bg-[var(--cpsar-navy-light)] shadow-2xl shadow-black/30">
              <div className="about-story-slideshow relative aspect-[4/3] overflow-hidden sm:aspect-[5/3]">
                {[
                  ["/images/cpsar-workshop-audience.webp", "Workshop participants learning together"],
                  ["/images/cpsar-peer-discussion.webp", "Clinical psychology students in discussion"],
                  ["/images/cpsar-workshop-speaker.webp", "Speaker sharing knowledge with CPSAR participants"],
                  ["/images/cpsar-outdoor-discussion.jpg", "Students connecting during an outdoor conversation"],
                ].map(([src, alt], index) => (
                  <Image key={src} src={src} alt={alt} aria-hidden="true" fill priority={index === 0} sizes="(max-width: 1024px) 100vw, 48vw" className="about-story-slide object-cover" />
                ))}
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--cpsar-navy)]/90 via-transparent to-[var(--cpsar-navy)]/10" />
                <div className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-[var(--cpsar-navy-light)]/85 px-4 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur sm:bottom-6 sm:left-6 sm:text-sm">Students learning and connecting</div>
                <div aria-hidden="true" className="absolute bottom-6 right-5 flex gap-1.5 sm:bottom-8 sm:right-7">
                  {[0, 1, 2, 3].map((slide) => <span key={slide} className="size-1.5 rounded-full bg-white/80" />)}
                </div>
              </div>
              <figcaption className="flex items-center justify-between gap-4 border-t border-white/10 bg-[var(--cpsar-navy-light)] px-5 py-4 text-sm leading-6 text-blue-100 sm:px-6">
                <span>Students building knowledge, connection, and care.</span>
                <span aria-hidden="true" className="hidden shrink-0 text-xs font-bold uppercase tracking-[0.14em] text-[var(--cpsar-cyan)] sm:block">Rwanda</span>
              </figcaption>
            </div>
          </motion.figure>
        </div>
      </section>

      <section aria-labelledby="about-mission-title" className="cpsar-section-space bg-gradient-to-b from-[var(--cpsar-navy-light)] to-[var(--cpsar-navy)]">
        <div className="mx-auto max-w-7xl px-[var(--cpsar-page-gutter)]">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--cpsar-cyan)]">Our direction</p>
            <h2 id="about-mission-title" className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl">A clear purpose for the future of mental health.</h2>
          </motion.div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <motion.article 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="border border-white/15 bg-white/[0.06] p-6 sm:p-8 rounded-xl hover:bg-white/[0.08] transition-all duration-300 hover:shadow-lg hover:shadow-black/20"
            >
              <div className="flex size-11 items-center justify-center rounded-lg bg-[var(--cpsar-cyan)]/15 text-[var(--cpsar-cyan)]"><Target aria-hidden="true" className="size-5" /></div>
              <h3 className="mt-5 text-xl font-bold text-white">Our mission</h3>
              <p className="mt-3 leading-7 text-blue-100">To foster professional development, promote evidence-based research, advocate for mental health awareness, and support clinical psychology students to contribute to mental health care and policy.</p>
            </motion.article>
            <motion.article 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="border border-white/15 bg-white/[0.06] p-6 sm:p-8 rounded-xl hover:bg-white/[0.08] transition-all duration-300 hover:shadow-lg hover:shadow-black/20"
            >
              <div className="flex size-11 items-center justify-center rounded-lg bg-[var(--cpsar-cyan)]/15 text-[var(--cpsar-cyan)]"><Eye aria-hidden="true" className="size-5" /></div>
              <h3 className="mt-5 text-xl font-bold text-white">Our vision</h3>
              <p className="mt-3 leading-7 text-blue-100">A future where clinical psychology students become competent, compassionate, and culturally responsive professionals who advance mental health in Rwanda and beyond.</p>
            </motion.article>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-values-title" className="cpsar-section-space bg-[var(--cpsar-navy)]">
        <div className="mx-auto max-w-7xl px-[var(--cpsar-page-gutter)]">
          <div className="grid items-end gap-5 md:grid-cols-[minmax(0,1fr)_minmax(18rem,32rem)]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--cpsar-cyan)]">Our values</p>
              <h2 id="about-values-title" className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>What guides our work.</h2>
            </div>
            <p className="leading-7 text-blue-100">The principles behind how we learn, collaborate, and serve our communities.</p>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {values.map((value, index) => (
              <motion.li 
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="min-h-48 border border-white/20 bg-gradient-to-br from-[var(--cpsar-navy-light)] to-[var(--cpsar-navy)] p-5 text-white transition-all duration-300 hover:border-[var(--cpsar-cyan)]/50 hover:shadow-lg hover:shadow-[var(--cpsar-cyan)]/10 hover:-translate-y-1 sm:p-6 rounded-xl"
              >
                <div className="flex size-10 items-center justify-center rounded-lg bg-[var(--cpsar-cyan)]/15 text-[var(--cpsar-cyan)]"><value.icon aria-hidden="true" className="size-5" /></div>
                <h3 className="mt-4 text-lg font-bold leading-tight text-white" style={{ fontFamily: "var(--font-display)" }}>{value.title}</h3>
                <p className="mt-2 text-sm leading-6 text-blue-100">{value.desc}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="border-t border-white/15 bg-gradient-to-b from-[var(--cpsar-navy-light)] to-[var(--cpsar-navy)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-[var(--cpsar-page-gutter)] py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl leading-7 text-blue-100">For information about CPSAR membership or work, contact the association.</p>
          <Link href="/membership" className="inline-flex min-h-11 items-center gap-2 self-start border-b border-[var(--cpsar-cyan)] pb-1 text-sm font-bold text-[var(--cpsar-cyan)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:self-auto transition-colors duration-200">Membership information<ArrowRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </footer>
    </main>
  );
}
