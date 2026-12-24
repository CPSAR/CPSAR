import type { ReactNode } from "react";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";

export function LegalPage({
  title,
  lead,
  children,
  updated = "19 November 2026",
}: {
  title: string;
  lead: string;
  children: ReactNode;
  updated?: string;
}) {
  return (
    <main className="min-h-[60vh] bg-white">
      <PublicPageHeader title={title} description={lead}>
        <p className="text-sm font-semibold text-[#425b72]">Last updated: {updated}</p>
      </PublicPageHeader>
      <div className="cpsar-container cpsar-section-space">
        <article className="legal-copy mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(18,44,75,0.06)] sm:p-10">
          <div className="mx-auto max-w-3xl">{children}</div>
        </article>
      </div>
    </main>
  );
}

export function LegalSection({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return <section id={id} className="scroll-mt-32 mt-9 first:mt-0"><h2 className="cpsar-type-section font-bold text-[#14365F] ">{title}</h2><div className="mt-3 space-y-4 text-base leading-7 text-slate-700">{children}</div></section>;
}
