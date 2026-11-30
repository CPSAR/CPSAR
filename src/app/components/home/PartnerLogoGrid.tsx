"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

type PartnerLogo = {
  id: string;
  name: string;
  logo: string;
  website: string;
};

export function PartnerLogoGrid({ partners }: { partners: PartnerLogo[] }) {
  const reduceMotion = useReducedMotion();

  return (
    <ul className="grid grid-cols-2 items-stretch gap-3 sm:grid-cols-3 sm:gap-4 min-[1200px]:grid-cols-6">
      {partners.map((partner, index) => {
        const content = partner.logo ? (
          <span className="flex h-[5.5rem] items-center justify-center rounded-xl border border-white/15 bg-white px-5 py-3 shadow-[0_8px_20px_rgba(4,25,51,0.14)] transition-[transform,box-shadow] duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_14px_28px_rgba(4,25,51,0.2)] motion-reduce:transform-none motion-reduce:transition-none sm:h-24">
            <Image
              src={partner.logo}
              alt={`${partner.name} logo`}
              width={220}
              height={100}
              unoptimized
              loading="lazy"
              decoding="async"
              sizes="(max-width: 640px) 45vw, (max-width: 1200px) 28vw, 16vw"
              className="max-h-16 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none"
            />
          </span>
        ) : (
          <span className="flex h-[5.5rem] items-center justify-center rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-center text-sm font-semibold leading-5 text-white shadow-[0_8px_20px_rgba(4,25,51,0.14)] transition-[transform,background-color,box-shadow] duration-300 group-hover:-translate-y-0.5 group-hover:bg-white/15 group-hover:shadow-[0_14px_28px_rgba(4,25,51,0.2)] motion-reduce:transform-none motion-reduce:transition-none sm:h-24 sm:text-base">
            {partner.name}
          </span>
        );

        return (
          <motion.li
            key={partner.id}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            whileHover={reduceMotion ? undefined : { scale: 1.015 }}
            transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="group"
          >
            {partner.website ? (
              <a href={partner.website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${partner.name} website`} className="block rounded-xl outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                {content}
              </a>
            ) : content}
          </motion.li>
        );
      })}
    </ul>
  );
}
