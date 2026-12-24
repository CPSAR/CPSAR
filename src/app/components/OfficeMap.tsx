"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { useCookieConsent } from "@/lib/cookie-consent";

const frame = "aspect-[4/3] min-h-56 w-full border-t border-[#d7e8f0] bg-[#eaf4f9] sm:aspect-[2/1] sm:min-h-64";

/** Google Maps loads only after the visitor accepts it, for every visit or just this once. */
export function OfficeMap() {
  const consent = useCookieConsent();
  const [once, setOnce] = useState(false);

  if (consent === "all" || once) {
    return <iframe title="Google Map showing the CPSAR office at the University of Rwanda Huye Campus" src="https://www.google.com/maps?q=University%20of%20Rwanda%20Huye%20Campus%2C%20RN1%2C%20Butare%2C%20Rwanda&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className={`block ${frame}`} />;
  }

  return (
    <div className={`flex flex-col items-center justify-center gap-3 p-5 text-center ${frame}`}>
      <MapPin aria-hidden="true" className="size-7 text-[#24578E]" />
      <p className="max-w-sm text-base leading-6 text-[#425b72]">The map comes from Google, which may set its own cookies.</p>
      <button type="button" onClick={() => setOnce(true)} className="cpsar-btn cpsar-btn-primary">Show the map</button>
    </div>
  );
}
