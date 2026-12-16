"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { shouldOptimizePublicImage } from "@/lib/public-image";

type PartnerLogo = {
  id: string;
  name: string;
  logo: string;
  website: string;
};

export function PartnerLogoGrid({ partners }: { partners: PartnerLogo[] }) {
  const reduceMotion = useReducedMotion();

  return (
    <ul className="grid min-w-0 grid-cols-2 items-stretch gap-3 min-[480px]:grid-cols-3 sm:gap-4 min-[900px]:grid-cols-4 min-[1280px]:grid-cols-6">
      {partners.map((partner, index) => {
        const content = partner.logo ? (
          <span className="flex h-[4.75rem] min-w-0 items-center justify-center rounded-xl border border-white/15 bg-white px-3 py-2 shadow-[0_8px_20px_rgba(4,25,51,0.14)] transition-[transform,box-shadow] duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_14px_28px_rgba(4,25,51,0.2)] motion-reduce:transform-none motion-reduce:transition-none sm:h-24 sm:px-4 sm:py-3">
            <Image
              src={partner.logo}
              alt={`${partner.name} logo`}
              width={220}
              height={100}
              unoptimized={!shouldOptimizePublicImage(partner.logo)}
              loading="lazy"
              decoding="async"
              sizes="(max-width: 640px) 45vw, (max-width: 1200px) 28vw, 16vw"
              className="h-auto max-h-12 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none sm:max-h-16"
            />
          </span>
        ) : (
          <span className="flex h-[4.75rem] min-w-0 items-center justify-center break-words rounded-xl border border-[#14365F]/10 bg-[#f5f8fb] px-2 py-2 text-center text-xs font-semibold leading-4 text-[#14365F] shadow-[0_8px_20px_rgba(4,25,51,0.06)] transition-[transform,background-color,box-shadow] duration-300 group-hover:-translate-y-0.5 group-hover:bg-white group-hover:shadow-[0_14px_28px_rgba(4,25,51,0.12)] motion-reduce:transform-none motion-reduce:transition-none sm:h-24 sm:px-4 sm:py-3 sm:text-base sm:leading-5">
            {partner.name}
          </span>
        );

        return (
          <motion.li
            key={partner.id}
            data-motion-owned="true"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            whileHover={reduceMotion ? undefined : { scale: 1.015 }}
            transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="group min-w-0"
          >
            {partner.website ? (
              <a href={partner.website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${partner.name} website`} className="block rounded-xl outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14365F]">
                {content}
              </a>
            ) : content}
          </motion.li>
        );
      })}
    </ul>
  );
}
