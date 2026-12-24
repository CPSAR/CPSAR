"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { saveCookieChoice, useCookieConsent, type CookieChoice } from "@/lib/cookie-consent";

/** Asks each new visitor once. It sits at the end of the page flow, so it never hides the footer. */
export function CookieBanner() {
  const consent = useCookieConsent();
  const heading = useRef<HTMLHeadingElement>(null);
  const open = consent === "undecided" || consent === "reviewing";

  // Only move focus when the visitor asked to see this again.
  useEffect(() => { if (consent === "reviewing") heading.current?.focus(); }, [consent]);

  if (!open) return null;

  function choose(choice: CookieChoice) {
    saveCookieChoice(choice);
    if (consent === "reviewing") document.getElementById("cookie-settings")?.focus();
  }

  return (
    <section aria-labelledby="cookie-title" className="cpsar-cookie-banner sticky bottom-0 z-[45] border-t border-[#c7dce9] bg-white text-[#14365F] shadow-[0_-12px_36px_rgba(15,45,74,0.18)]">
      <div className="cpsar-container flex flex-col gap-4 py-4 sm:py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="min-w-0 max-w-3xl">
          <h2 id="cookie-title" ref={heading} tabIndex={-1} className="cpsar-type-subheading font-bold outline-none">Your choice about cookies</h2>
          <p className="mt-1 text-base leading-6 text-[#425b72]">We use a few essential cookies to run this site. If you agree, we also show Google Maps, which may set its own cookies. <Link href="/privacy#cookies" className="font-semibold text-[#24578E] underline underline-offset-4">Read more</Link></p>
        </div>
        <div className="grid shrink-0 grid-cols-2 gap-3 sm:flex">
          <button type="button" onClick={() => choose("essential")} className="cpsar-btn cpsar-btn-primary !px-4 sm:!px-6">Only essential</button>
          <button type="button" onClick={() => choose("all")} className="cpsar-btn cpsar-btn-primary !px-4 sm:!px-6">Accept all</button>
        </div>
      </div>
    </section>
  );
}
