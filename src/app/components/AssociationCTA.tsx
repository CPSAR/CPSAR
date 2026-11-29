import Link from "next/link";
import { ArrowRight } from "lucide-react";

type AssociationCTAProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

/** Reusable close-of-page invitation for CPSAR public pages. */
export function AssociationCTA({
  eyebrow = "Take the next step",
  title,
  description,
  primaryLabel = "Join CPSAR",
  primaryHref = "/membership",
  secondaryLabel = "Contact CPSAR",
  secondaryHref = "/contact",
}: AssociationCTAProps) {
  return (
    <section className="bg-[#173a60] text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-7 px-5 py-12 sm:px-8 sm:py-14 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9be0f5]">{eyebrow}</p>
          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.03em] sm:text-3xl">{title}</h2>
          <p className="mt-3 max-w-2xl leading-7 text-blue-100">{description}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link href={primaryHref} className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#5BC0DE] px-5 text-sm font-bold text-[#102b4b] transition hover:bg-[#8edcf2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            {primaryLabel}<ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <Link href={secondaryHref} className="inline-flex min-h-12 items-center justify-center border border-white/40 px-5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
