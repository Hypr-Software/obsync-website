"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Vertical offset for the entrance; ignored under reduced motion. */
  y?: number;
  delay?: number;
  duration?: number;
  /** Animate on mount instead of on first scroll into view. */
  mount?: boolean;
};

/**
 * Fades content in with a subtle upward slide. Used as a thin client leaf around
 * server-rendered content so the content itself stays a Server Component.
 */
export function Reveal({
  children,
  className,
  y = 16,
  delay = 0,
  duration = 0.6,
  mount = false,
}: RevealProps): ReactNode {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      {...(mount
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, margin: "-80px" },
          })}
      transition={{ duration, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type StaggerGroupProps = {
  children: ReactNode;
  className?: string;
  staggerChildren?: number;
  delayChildren?: number;
};

/** Parent that staggers the entrance of its `StaggerItem` children on scroll. */
export function StaggerGroup({
  children,
  className,
  staggerChildren = 0.05,
  delayChildren = 0,
}: StaggerGroupProps): ReactNode {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren, delayChildren } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  y?: number;
  duration?: number;
};

/** Direct child of `StaggerGroup`; inherits the parent's reveal state. */
export function StaggerItem({
  children,
  className,
  y = 16,
  duration = 0.5,
}: StaggerItemProps): ReactNode {
  const reduce = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: reduce ? 0 : y },
        visible: { opacity: 1, y: 0, transition: { duration, ease: EASE } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
