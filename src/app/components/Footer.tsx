"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { reviewCookieChoice } from "@/lib/cookie-consent";
import { XIcon } from "./BrandIcons";
import { DrawnCheck } from "./DrawnCheck";
import { Instagram, Facebook, Linkedin } from "lucide-react";

const links = {
  Organisation: [
    { label: "About CPSAR", path: "/about" },
    { label: "Leadership Team", path: "/leadership" },
    { label: "Alumni", path: "/alumni" },
    { label: "Partners", path: "/partners" },
    { label: "Programmes", path: "/programs" },
    { label: "Events", path: "/events" },
    { label: "Gallery", path: "/gallery" },
  ],
  Resources: [
    { label: "Research & Publications", path: "/research" },
    { label: "Self-check tools", path: "/self-check" },
    { label: "Study materials", path: "/resources" },
    { label: "News", path: "/news" },
    { label: "Membership", path: "/membership" },
    { label: "Support CPSAR", path: "/donate" },
  ],
  Contact: [
    { label: "Send a message", path: "/contact" },
    { label: "Partner with us", path: "/contact?subject=partnership" },
    { label: "+250 791 507 709", path: "tel:+250791507709" },
    { label: "Huye, Rwanda", path: "/contact" },
  ],
};

const socials = [
  { icon: XIcon, href: "https://x.com/cpsarwanda", label: "X" },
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
      <div className="cpsar-container">

        {/* Newsletter band */}
        <div className="grid min-w-0 gap-6 border-b border-white/15 py-[var(--cpsar-space-stack)] md:grid-cols-[minmax(0,1fr)_minmax(20rem,28rem)] md:items-center md:gap-10">
          <div className="min-w-0 max-w-lg">
            <p
              className="cpsar-type-card mb-1 font-bold text-white"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}
            >
              Get CPSAR updates
            </p>
            <p className="text-base text-white/80">News, events and resources by email.</p>
          </div>
          <div className="w-full min-w-0 lg:justify-self-end">
            {done ? (
              <p role="status" className="flex items-start gap-4 rounded-lg border border-[var(--cpsar-cyan)]/35 bg-white/10 px-4 py-3 text-base leading-7 text-blue-100"><DrawnCheck className="mt-1 size-10 shrink-0 text-[var(--cpsar-cyan)]" /><span className="min-w-0"><strong className="block text-base text-white">Thank you. You’re on the list.</strong>We’ll write to {email} when there is news to share.</span></p>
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
                    className="min-h-11 min-w-0 flex-1 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-base text-white placeholder:text-white/65 transition-all duration-200 focus:border-[var(--cpsar-cyan)] focus:outline-none focus:ring-2 focus:ring-[var(--cpsar-cyan)]/35"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex min-h-11 flex-shrink-0 items-center justify-center rounded-full px-5 text-sm font-bold bg-gradient-to-r from-[var(--cpsar-cyan)] to-[var(--cpsar-light-blue)] text-[var(--cpsar-navy)] transition-all duration-200 hover:shadow-lg hover:shadow-[var(--cpsar-cyan)]/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-wait disabled:opacity-70"
                  >
                    {isSubmitting ? "Sending…" : "Subscribe"}
                  </button>
                </div>
                {submitError && <p role="alert" className="mt-3 text-sm font-medium text-red-200">{submitError}</p>}
              </form>
            )}
          </div>
        </div>

        {/* Main footer grid */}
        <div className="grid min-w-0 gap-10 py-[var(--cpsar-space-section-compact)] lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,2fr)] lg:items-start lg:gap-16">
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
            <p className="mb-8 max-w-sm leading-7 text-white/80">
              Empowering future clinical psychologists in Rwanda through education, collaboration, and mental health advocacy.
            </p>
            <div className="flex flex-wrap gap-2">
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
          <nav aria-label="Footer" className="grid min-w-0 grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:gap-x-10">
            {Object.entries(links).map(([section, items]) => (
              <div key={section} className="min-w-0">
                <p
                  className="mb-2 font-bold text-[var(--cpsar-cyan)]"
                 
                >
                  {section}
                </p>
                <ul className="space-y-0">
                  {items.map((item) => (
                    <li key={item.label} className="min-w-0">
                      <Link
                        href={item.path}
                        className="inline-flex min-h-11 items-center break-words text-base text-white/80 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cpsar-cyan)] lg:min-h-9"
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
          <p className="max-w-full text-xs leading-5 text-white/75">
            © {new Date().getFullYear()} CPSAR — Clinical Psychology Students Association of Rwanda
          </p>
          <div className="flex flex-wrap justify-start gap-x-5 gap-y-2 lg:justify-end">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
              { label: "Accessibility", href: "/accessibility" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="inline-flex min-h-11 items-center text-sm text-white/75 transition-all duration-200 hover:text-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cpsar-cyan)] lg:min-h-9">
                {item.label}
              </Link>
            ))}
            <button id="cookie-settings" type="button" onClick={reviewCookieChoice} className="inline-flex min-h-11 items-center text-sm text-white/75 transition-all duration-200 hover:text-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cpsar-cyan)] lg:min-h-9">Cookie settings</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
