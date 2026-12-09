"use client";

import { MotionConfig, motion } from "motion/react";

// Peças de movimento compartilhadas. Quem tem prefers-reduced-motion não vê deslocamentos
// (MotionConfig reducedMotion="user"): só o fade.
export const SUAVE = [0.22, 1, 0.36, 1] as const;

export function Movimento({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
};

/** Entrada ao rolar: sobe e aparece uma vez só. */
export function Reveal({ children, className, delay = 0, y = 32, x = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: SUAVE, delay }}
    >
      {children}
    </motion.div>
  );
}
