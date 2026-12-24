"use client";

import { useEffect, useState } from "react";

const rounds = 6;
const breathe = { in: { seconds: 4, label: "Breathe in" }, out: { seconds: 6, label: "Breathe out" } };

/** One slow minute of breathing. Nothing moves until the visitor asks for it. */
export function BreathingGuide() {
  /** Half-breaths completed: even is in, odd is out, null is not running. */
  const [step, setStep] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const running = step !== null;
  const phase = running && step % 2 === 1 ? breathe.out : breathe.in;
  const expanded = running && phase === breathe.in;

  useEffect(() => {
    if (step === null) return;
    const timer = window.setTimeout(() => {
      if (step + 1 >= rounds * 2) { setStep(null); setFinished(true); }
      else setStep(step + 1);
    }, phase.seconds * 1000);
    return () => window.clearTimeout(timer);
  }, [step, phase.seconds]);

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative flex size-60 items-center justify-center sm:size-72">
        <span aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-[#24578E]/25" />
        <span
          aria-hidden="true"
          className={`absolute inset-0 rounded-full bg-[#5BC0DE]/60 transition-transform ease-in-out motion-reduce:scale-75 motion-reduce:transition-none ${expanded ? "scale-100" : "scale-[0.62]"}`}
          style={{ transitionDuration: running ? `${phase.seconds}s` : "600ms" }}
        />
        <p role="status" className="cpsar-type-card relative max-w-[9ch] font-bold">
          {running ? phase.label : finished ? "Well done" : "One slow minute"}
        </p>
      </div>
      <button type="button" onClick={() => { setFinished(false); setStep(running ? null : 0); }} className="cpsar-btn cpsar-btn-outline mt-5">
        {running ? "Stop" : finished ? "Breathe again" : "Breathe with me"}
      </button>
      <p className="mt-3 max-w-xs text-sm text-[#2f4a63]">Go at your own pace, and stop if it feels uncomfortable.</p>
    </div>
  );
}
