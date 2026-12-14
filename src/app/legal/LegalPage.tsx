import type { ReactNode } from "react";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";

export function LegalPage({
  title,
  lead,
  children,
}: {
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-[60vh] bg-white">
      <PublicPageHeader eyebrow="CPSAR · Information" title={title} description={lead} compact>
        <p className="text-xs font-semibold text-slate-500">Last updated: 19 November 2026</p>
      </PublicPageHeader>
      <div className="mx-auto max-w-5xl px-[var(--cpsar-page-gutter)] py-14 sm:py-20">
        <article className="legal-copy border border-slate-200 border-t-4 border-t-[#5BC0DE] bg-white p-6 shadow-[0_10px_30px_rgba(18,44,75,0.06)] sm:p-10">
          {children}
        </article>
      </div>
    </main>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mt-9 first:mt-0"><h2 className="text-xl font-bold tracking-tight text-[#14365F] sm:text-2xl">{title}</h2><div className="mt-3 space-y-4 text-sm leading-7 text-slate-700 sm:text-base">{children}</div></section>;
}
