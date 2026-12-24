import type { ReactNode } from "react";
import { BrandMark } from "./BrandMark";

/** Shown while a page has nothing published yet. */
export function EmptyState({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center py-6 text-center text-[#14365F] sm:py-10">
      <BrandMark className="w-40 text-[#24578E] sm:w-52" />
      <h2 className="cpsar-type-section mt-7 font-bold">{title}</h2>
      <p className="mt-3 leading-7 text-[#425b72]">{text}</p>
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
