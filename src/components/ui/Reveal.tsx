"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Animate on mount (above the fold) instead of on scroll. */
  immediate?: boolean;
}

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, className, immediate = false }: RevealProps) {
  const initial = { opacity: 0, y: 14 };
  const target = { opacity: 1, y: 0 };
  const transition = { duration: 0.55, delay, ease };

  if (immediate) {
    return (
      <m.div className={className} initial={initial} animate={target} transition={transition}>
        {children}
      </m.div>
    );
  }
  return (
    <m.div
      className={className}
      initial={initial}
      whileInView={target}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={transition}
    >
      {children}
    </m.div>
  );
}
