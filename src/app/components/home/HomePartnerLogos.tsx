import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { PartnerLogoGrid } from "./PartnerLogoGrid";

function text(record: PublicContentRecord, field: string) {
  return typeof record[field] === "string" ? record[field] as string : "";
}

export async function HomePartnerLogos() {
  const partners = await getPublishedContent("partners", 12);
  const visiblePartners = partners
    .filter((partner) => text(partner, "name").trim())
    .sort((a, b) => Number(a.display_order ?? 0) - Number(b.display_order ?? 0))
    .slice(0, 6);

  if (!visiblePartners.length) return null;

  return (
    <section aria-labelledby="home-partners-title" className="relative overflow-hidden border-t border-[#14365F]/10 bg-white py-12 sm:py-15 lg:py-[4.5rem]">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#5BC0DE] to-transparent" />
      <div className="mx-auto flex w-full max-w-7xl min-w-0 flex-col gap-6 px-4 sm:gap-8 sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-col gap-4 border-b border-[#14365F]/12 pb-6 min-[480px]:flex-row min-[480px]:items-end min-[480px]:justify-between sm:pb-7">
          <div className="min-w-0">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]"><span aria-hidden="true" className="h-px w-7 bg-[#5BC0DE]" />Working together</p>
            <h2 id="home-partners-title" className="mt-2 text-2xl font-bold tracking-tight text-[#14365F] sm:text-3xl">Our partners</h2>
          </div>
          <Link href="/partners" className="inline-flex min-h-11 w-fit max-w-full shrink-0 items-center gap-2 rounded-sm text-sm font-semibold text-[#14365F] underline-offset-4 transition-colors hover:text-[#2877a7] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F]">
            Meet our partners <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <PartnerLogoGrid partners={visiblePartners.map((partner) => ({
          id: partner.id,
          name: text(partner, "name"),
          logo: text(partner, "logo_url"),
          website: text(partner, "website"),
        }))} />
      </div>
    </section>
  );
}
