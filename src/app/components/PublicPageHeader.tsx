import type { ReactNode } from "react";
import Image from "next/image";
import { BrandMark } from "./BrandMark";

type PublicPageHeaderProps = {
  title: string;
  description?: string;
  /** Buttons or notes shown under the description. */
  children?: ReactNode;
  /** Optional content for the right-hand side when there is no photo. */
  aside?: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
};

/** The single page header used across the public site. */
export function PublicPageHeader({ title, description, children, aside, imageSrc, imageAlt = "" }: PublicPageHeaderProps) {
  const hasSide = Boolean(imageSrc || aside);

  return (
    <header className="relative isolate overflow-hidden border-b border-[#c7dce9] bg-[#eaf4f9] text-[#14365F]">
      {!hasSide && <BrandMark className="absolute -bottom-12 right-[4%] -z-10 hidden w-[24rem] text-[#24578E]/20 md:block lg:w-[30rem]" />}
      <div className={`cpsar-split cpsar-container grid min-w-0 cpsar-section-space-compact ${hasSide ? "md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-center " : ""}`}>
        <div className="min-w-0 max-w-3xl">
          <h1 className="cpsar-type-page font-bold">{title}</h1>
          {description && <p className="mt-4 max-w-2xl cpsar-lead text-[#425b72] sm:mt-5 ">{description}</p>}
          {children && <div className="mt-7">{children}</div>}
        </div>
        {imageSrc ? (
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#d3e6f0] md:aspect-[4/3] lg:aspect-[16/10]">
            <Image src={imageSrc} alt={imageAlt} fill preload sizes="(max-width: 767px) 100vw, 42vw" className="object-cover" />
          </div>
        ) : aside}
      </div>
    </header>
  );
}
