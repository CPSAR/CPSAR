import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { PartnerLogoGrid } from "./PartnerLogoGrid";

function text(record: PublicContentRecord, field: string) {
  return typeof record[field] === "string" ? record[field] as string : "";
}

export async function HomePartnerLogos() {
  const partners = await getPublishedContent("partners", 200);
  const visiblePartners = partners
    .filter((partner) => text(partner, "name").trim())
    .sort((a, b) => Number(a.display_order ?? 0) - Number(b.display_order ?? 0))
    .slice(0, 6);

  if (!visiblePartners.length) return null;

  return (
    <section aria-labelledby="home-partners-title" className="cpsar-section-space-compact relative overflow-hidden border-t border-[#14365F]/10 bg-white">
      <div className="cpsar-container flex w-full min-w-0 flex-col gap-6 sm:gap-8">
        <div className="flex min-w-0 flex-col gap-4 min-[480px]:flex-row min-[480px]:items-end min-[480px]:justify-between">
          <div className="min-w-0">
            
            <h2 id="home-partners-title" className="cpsar-type-section font-bold text-[#14365F] ">Our partners</h2>
          </div>
          <div className="flex flex-wrap gap-x-6"><Link href="/contact?subject=partnership" className="inline-flex min-h-11 shrink-0 whitespace-nowrap items-center gap-2 text-sm font-semibold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F]">Partner with us <ArrowRight aria-hidden="true" className="size-4" /></Link>
          <Link href="/partners" className="inline-flex min-h-11 shrink-0 whitespace-nowrap w-fit max-w-full shrink-0 items-center gap-2 rounded-sm text-sm font-semibold text-[#14365F] underline-offset-4 transition-colors hover:text-[#2877a7] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F]">
            Meet our partners <ArrowRight aria-hidden="true" className="size-4" />
          </Link></div>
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
