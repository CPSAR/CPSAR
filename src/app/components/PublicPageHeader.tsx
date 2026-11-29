import type { ReactNode } from "react";

type PublicPageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  compact?: boolean;
  tone?: "light" | "dark";
  centered?: boolean;
};

/** A consistent, content-first header for public information pages. */
export function PublicPageHeader({
  eyebrow,
  title,
  description,
  children,
  compact = false,
  tone = "light",
  centered = false,
}: PublicPageHeaderProps) {
  const dark = tone === "dark";
  return (
    <header className={`relative isolate overflow-hidden border-b ${dark ? "border-white/15 bg-[#14365F]" : "border-[#dbe6ee] bg-[#f3f8fb]"}`}>
      <div aria-hidden="true" className={`absolute -right-40 -top-52 -z-10 size-[32rem] rounded-full border sm:size-[42rem] ${dark ? "border-white/10" : "border-[#24578E]/10"}`} />
      <div aria-hidden="true" className="absolute -right-14 -top-24 -z-10 size-[22rem] rounded-full border border-[#5BC0DE]/35 sm:size-[30rem]" />
      <div aria-hidden="true" className="absolute bottom-0 left-[8%] h-px w-48 bg-[#5BC0DE]/60" />
      <div className={`mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 ${compact ? "py-12 sm:py-16" : "py-14 sm:py-20 lg:py-24"}`}>
        <div className={`max-w-4xl ${centered ? "mx-auto text-center" : ""}`}>
          <p className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] ${dark ? "text-[#9be0f5]" : "text-[#24578E]"}`}>
            <span aria-hidden="true" className="h-px w-9 bg-[#5BC0DE]" />
            {eyebrow}
          </p>
          <h1 className={`mt-5 max-w-4xl text-[clamp(2.35rem,5vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.04em] [text-wrap:balance] ${centered ? "mx-auto" : ""} ${dark ? "text-white" : "text-[#173a60]"}`}>
            {title}
          </h1>
          {description && <p className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8 ${centered ? "mx-auto" : ""} ${dark ? "text-blue-100" : "text-slate-600"}`}>{description}</p>}
          {children && <div className={`mt-7 ${centered ? "flex justify-center" : ""}`}>{children}</div>}
        </div>
      </div>
    </header>
  );
}
