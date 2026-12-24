import Image from "next/image";
import { shouldOptimizePublicImage } from "@/lib/public-image";

type PartnerLogo = { id: string; name: string; logo: string; website: string };

export function PartnerLogoGrid({ partners }: { partners: PartnerLogo[] }) {
  return (
    <ul className="grid min-w-0 grid-cols-2 items-center gap-x-8 gap-y-6 min-[480px]:grid-cols-3 lg:flex lg:flex-wrap lg:justify-between">
      {partners.map((partner) => {
        const content = partner.logo
          ? <Image src={partner.logo} alt={`${partner.name} logo`} width={220} height={100} unoptimized={!shouldOptimizePublicImage(partner.logo)} sizes="(max-width: 640px) 45vw, 14rem" className="h-auto max-h-16 w-auto max-w-full object-contain sm:max-h-20" />
          : <span className="font-semibold leading-snug text-[#14365F] sm:text-lg">{partner.name}</span>;
        return (
          <li key={partner.id} className="min-w-0 lg:max-w-56">
            {partner.website
              ? <a href={partner.website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${partner.name} website`} className="flex min-h-14 items-center rounded-sm underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F]">{content}</a>
              : <span className="flex min-h-14 items-center">{content}</span>}
          </li>
        );
      })}
    </ul>
  );
}
