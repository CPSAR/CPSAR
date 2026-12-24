"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type ElementTag = "div" | "article";
type MotionKind = "hero-copy" | "hero-image" | "priority";

type Props = {
  as: ElementTag;
  children: ReactNode;
  className?: string;
  delay?: number;
  kind: MotionKind;
};

export default function DonateMotion({ as, children, className, delay = 0, kind }: Props) {
  const reduceMotion = useReducedMotion();
  const Component = as === "article" ? motion.article : motion.div;
  const isHero = kind === "hero-copy" || kind === "hero-image";

  return (
    <Component
      className={className}
      initial={reduceMotion ? false : kind === "hero-image" ? { opacity: 0, scale: 0.98 } : { opacity: 0, y: 18 }}
      animate={isHero ? { opacity: 1, ...(kind === "hero-image" ? { scale: 1 } : { y: 0 }) } : undefined}
      whileInView={isHero ? undefined : { opacity: 1, y: 0 }}
      viewport={isHero ? undefined : { once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : kind === "hero-image" ? 0.55 : 0.4, delay: reduceMotion ? 0 : (kind === "hero-image" ? 0.08 : delay) }}
    >
      {children}
    </Component>
  );
}
