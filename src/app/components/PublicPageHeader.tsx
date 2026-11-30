import type { ReactNode } from "react";
import Image from "next/image";

type PublicPageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  compact?: boolean;
  tone?: "light" | "dark";
  centered?: boolean;
  layout?: "editorial" | "split" | "compact";
  asideLabel?: string;
  asideTitle?: string;
  asideDetails?: string[];
  imageSrc?: string;
  imageAlt?: string;
};

/** Page-specific header compositions share typography and brand details without forcing one layout. */
export function PublicPageHeader({
  eyebrow,
  title,
  description,
  children,
  compact = false,
  tone = "light",
  centered = false,
  layout = centered ? "split" : compact ? "compact" : "editorial",
  asideLabel = "CPSAR Rwanda",
  asideTitle = "Learning · Research · Community",
  asideDetails,
  imageSrc,
  imageAlt = "CPSAR members taking part in an association activity",
}: PublicPageHeaderProps) {
  const dark = tone === "dark";
  const compactLayout = layout === "compact";
  const editorial = layout === "editorial";
  const palette = editorial
    ? "border-[#d5e5ee] bg-[#eaf4f9] text-[#14365F]"
    : dark
      ? "border-white/15 bg-[#14365F] text-white"
      : "border-[#dbe6ee] bg-[#f3f8fb] text-[#14365F]";
  const mainCopy = (
    <div className={`max-w-4xl ${centered && layout === "split" ? "text-center" : ""}`}>
      <p className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] ${dark && !editorial ? "text-[#9be0f5]" : "text-[#24578E]"}`}>
        <span aria-hidden="true" className="h-px w-9 bg-[#5BC0DE]" />{eyebrow}
      </p>
      <h1 className={`mt-5 max-w-4xl text-[clamp(2.25rem,4.6vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.04em] [text-wrap:balance] ${centered && layout === "split" ? "mx-auto" : ""} ${editorial || !dark ? "text-[#14365F]" : "text-white"}`}>
        {title}
      </h1>
      {description && <p className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8 ${centered && layout === "split" ? "mx-auto" : ""} ${editorial || !dark ? "text-slate-600" : "text-blue-100"}`}>{description}</p>}
      {children && layout !== "split" && <div className="mt-7">{children}</div>}
    </div>
  );

  return (
    <header className={`relative isolate overflow-hidden border-b ${palette}`}>
      {!compactLayout && <div aria-hidden="true" className={`pointer-events-none absolute -right-40 -top-52 -z-10 size-[32rem] rounded-full border sm:size-[42rem] ${editorial ? "border-[#24578E]/10" : "border-white/10"}`} />}
      {!compactLayout && <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-24 -z-10 size-[22rem] rounded-full border border-[#5BC0DE]/35 sm:size-[30rem]" />}
      <div aria-hidden="true" className="absolute bottom-0 left-[8%] h-px w-48 bg-[#5BC0DE]/70" />

      {compactLayout ? (
        <div className="mx-auto max-w-[1440px] px-5 py-9 sm:px-8 sm:py-11 lg:px-10">
          {mainCopy}
        </div>
      ) : (
        <div className={`mx-auto grid max-w-[1440px] gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.62fr)] lg:items-center lg:gap-14 lg:px-10 ${compact ? "py-11 sm:py-14" : "py-14 sm:py-18 lg:py-20"}`}>
          {mainCopy}
          <aside className={`relative isolate overflow-hidden rounded-2xl border shadow-[0_14px_36px_rgba(18,44,75,0.12)] ${imageSrc ? "min-h-64 sm:min-h-72" : `p-5 sm:p-6 ${editorial ? "border-[#c7dce9] bg-white" : "border-white/15 bg-white/[0.06]"}`}`}>
            {imageSrc && <>
              <Image src={imageSrc} alt={imageAlt} fill sizes="(max-width: 1024px) 100vw, 42vw" className="-z-10 object-cover" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071d35]/90 via-[#0b2948]/35 to-[#0b2948]/10" />
            </>}
            {!imageSrc && <div aria-hidden="true" className="absolute -right-9 -top-12 size-36 rounded-full border border-[#5BC0DE]/30" />}
            <div className={imageSrc ? "flex min-h-64 flex-col justify-end p-5 sm:min-h-72 sm:p-6" : ""}>
              <p className={`relative text-[0.68rem] font-bold uppercase tracking-[0.16em] ${imageSrc || (dark && !editorial) ? "text-[#9be0f5]" : "text-[#2877a7]"}`}>{asideLabel}</p>
              <p className={`relative mt-3 text-lg font-bold leading-snug ${imageSrc || (dark && !editorial) ? "text-white" : "text-[#14365F]"}`}>{asideTitle}</p>
              {children && layout === "split" ? (
                <div className={`relative mt-4 border-t pt-4 ${imageSrc || (dark && !editorial) ? "border-white/20" : "border-[#dbe7ee]"}`}>{children}</div>
              ) : asideDetails?.length ? (
                <ul className={`relative mt-4 space-y-2 border-t pt-4 text-sm ${imageSrc || (dark && !editorial) ? "border-white/20 text-blue-50" : "border-[#dbe7ee] text-slate-600"}`}>
                  {asideDetails.map((detail) => <li key={detail} className="flex items-center gap-2"><span aria-hidden="true" className="size-1.5 rounded-full bg-[#5BC0DE]" />{detail}</li>)}
                </ul>
              ) : <div aria-hidden="true" className="relative mt-5 h-1.5 w-24 rounded-full bg-[#5BC0DE]" />}
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
