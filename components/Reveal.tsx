"use client";

import { motion, MotionConfig } from "motion/react";

type Props = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

// Fait apparaître son contenu en douceur lorsqu'il entre dans l'écran
export default function Reveal({ children, delay = 0, className }: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
