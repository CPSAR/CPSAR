import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BreathingGuide } from "./BreathingGuide";
import { emergencyNumbers } from "../CrisisSupport";

/** A quiet place on the home page for someone who came here because they are struggling. */
export function HomeWellbeing() {
  return (
    <section aria-labelledby="home-wellbeing-title" className="cpsar-section-space bg-[#d3edf7] text-[#14365F]">
      <div className="cpsar-container cpsar-split grid md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] md:items-center">
        <div className="max-w-2xl">
          <h2 id="home-wellbeing-title" className="cpsar-type-section font-bold">Not feeling okay today?</h2>
          <p className="cpsar-lead mt-4 text-[#2f4a63]">Hard days happen to everyone, and you don’t have to face them alone. A short, private self-check can help you put words to how you feel. Your answers stay in your browser.</p>
          <Link href="/self-check" className="cpsar-btn cpsar-btn-primary mt-7">Start a private self-check <ArrowRight aria-hidden="true" className="size-4" /></Link>
          <p className="mt-9 font-semibold">In danger, or unable to stay safe? Call now.</p>
          <ul className="mt-2 flex flex-wrap gap-x-7 gap-y-1">
            {emergencyNumbers.map(({ number, label }) => (
              <li key={number}><a href={`tel:${number}`} className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F]"><Phone aria-hidden="true" className="size-4" /><strong>{number}</strong> {label}</a></li>
            ))}
          </ul>
        </div>
        <BreathingGuide />
      </div>
    </section>
  );
}
