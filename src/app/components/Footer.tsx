"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Twitter, Instagram, Facebook, Linkedin, ArrowRight } from "lucide-react";

const links = {
  Organisation: [
    { label: "About CPSAR", path: "/about" },
    { label: "Leadership Team", path: "/leadership" },
    { label: "Alumni", path: "/alumni" },
    { label: "Partners", path: "/partners" },
    { label: "Programmes", path: "/programs" },
    { label: "Events", path: "/events" },
  ],
  Resources: [
    { label: "Research & Publications", path: "/research" },
    { label: "Study Materials", path: "/resources" },
    { label: "Career Guidance", path: "/resources" },
    { label: "News & Blog", path: "/news" },
    { label: "Membership", path: "/membership" },
    { label: "Support CPSAR", path: "/donate" },
  ],
  Contact: [
    { label: "Get in Touch", path: "/contact" },
    { label: "Join CPSAR", path: "/membership" },
    { label: "+250 791 507 709", path: "tel:+250791507709" },
    { label: "Kigali, Rwanda", path: "/contact" },
  ],
};

const socials = [
  { icon: Twitter, href: "https://x.com/cpsarwanda", label: "X / Twitter" },
  { icon: Instagram, href: "https://instagram.com/cpsar_rwanda", label: "Instagram" },
  { icon: Facebook, href: "https://www.facebook.com/cpsarwanda", label: "Facebook" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/cpsarwanda", label: "LinkedIn" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleNewsletterSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");
    try {
      const data = new FormData(event.currentTarget);
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website: data.get("website") }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to subscribe.");
      setDone(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Unable to subscribe. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="border-t border-[#5BC0DE]/40 bg-[var(--cpsar-navy)] text-white">
      <div className="mx-auto max-w-7xl px-[var(--cpsar-page-gutter)]">

        {/* Newsletter band */}
        <div className="grid min-w-0 gap-7 border-b border-white/15 py-10 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,26rem)] lg:items-center lg:gap-12">
          <div className="min-w-0 max-w-lg">
            <p
              className="mb-1 text-xl font-bold tracking-tight text-white"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}
            >
              Stay in the loop.
            </p>
            <p className="text-sm text-white/75">News, events, and resources — straight to your inbox.</p>
          </div>
          <div className="w-full min-w-0 lg:justify-self-end">
            {done ? (
              <p role="status" className="rounded-lg border border-[var(--cpsar-cyan)]/35 bg-white/10 px-4 py-3 text-sm font-medium text-[var(--cpsar-cyan)]">You&apos;re subscribed ✓</p>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="w-full min-w-0">
                <div className="absolute h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="newsletter-website">Leave this field empty</label>
                  <input id="newsletter-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                <div className="flex min-w-0 gap-2">
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={email}
                    maxLength={254}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-label="Email address for newsletter"
                    className="min-h-11 min-w-0 flex-1 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/65 transition-all duration-200 focus:border-[var(--cpsar-cyan)] focus:outline-none focus:ring-2 focus:ring-[var(--cpsar-cyan)]/35"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-label="Subscribe to newsletter"
                    className="flex min-h-11 min-w-11 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-[var(--cpsar-cyan)] to-[var(--cpsar-light-blue)] text-[var(--cpsar-navy)] transition-all duration-200 hover:shadow-lg hover:shadow-[var(--cpsar-cyan)]/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-wait disabled:opacity-70"
                  >
                    <ArrowRight className="size-4" />
                  </button>
                </div>
                {submitError && <p role="alert" className="mt-3 text-sm font-medium text-red-200">{submitError}</p>}
              </form>
            )}
          </div>
        </div>

        {/* Main footer grid */}
        <div className="grid min-w-0 gap-10 py-10 sm:gap-12 sm:py-12 lg:grid-cols-[minmax(15rem,0.9fr)_minmax(0,2.1fr)] lg:items-start lg:gap-12 lg:py-16">
          {/* Brand */}
          <div className="min-w-0">
            <Link href="/" aria-label="CPSAR home" className="mb-6 inline-flex rounded-lg outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--cpsar-cyan)]">
              <span className="flex h-12 w-[200px] items-center justify-center rounded-md bg-white px-2 py-1">
                <Image
                  src="/cpsar-logo.png"
                  alt="CPSAR — Clinical Psychology Students’ Association of Rwanda"
                  width={916}
                  height={210}
                  className="h-full w-full object-contain"
                />
              </span>
            </Link>
            <p className="mb-8 max-w-sm text-sm leading-6 text-white/75">
              Empowering future clinical psychologists in Rwanda through education, collaboration, and mental health advocacy.
            </p>
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-11 items-center justify-center rounded-xl border border-white/20 text-white/75 transition-all duration-200 hover:border-[var(--cpsar-cyan)] hover:bg-[var(--cpsar-cyan)]/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cpsar-cyan)]"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <nav aria-label="Footer" className="grid min-w-0 grid-cols-1 gap-8 min-[480px]:grid-cols-2 md:grid-cols-3 md:gap-6 lg:gap-8">
            {Object.entries(links).map(([section, items]) => (
              <div key={section} className="min-w-0">
                <p
                  className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--cpsar-cyan)] sm:mb-5 sm:tracking-widest"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {section}
                </p>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item.label} className="min-w-0">
                      <Link
                        href={item.path}
                        className="break-words text-sm text-white/75 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cpsar-cyan)]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/15 py-6 lg:flex-row lg:items-center">
          <p className="max-w-full text-xs leading-5 text-white/65 lg:max-w-[34rem]">
            © {new Date().getFullYear()} CPSAR — Clinical Psychology Students Association of Rwanda
          </p>
          <div className="flex flex-wrap justify-start gap-x-5 gap-y-2 lg:justify-end">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
              { label: "Accessibility", href: "/accessibility" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="text-xs text-white/65 transition-all duration-200 hover:text-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cpsar-cyan)]">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
