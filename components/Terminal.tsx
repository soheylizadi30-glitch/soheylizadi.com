"use client";

import { motion, MotionConfig } from "motion/react";

const fields = [
  ["nom", "Soheyl Izadi"],
  ["poste", "Développeur Full Stack"],
  ["ville", "Montpellier"],
  ["expérience", "3 ans"],
  ["stack", "[Next.js, TypeScript, Python]"],
  ["statut", "recherche d’alternance"],
];

const line = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

// Terminal affichant le profil ligne par ligne
export default function Terminal() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/10">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />
          <span className="ml-2 font-mono text-xs text-muted">profil.yaml</span>
        </div>
        <motion.div
          className="overflow-x-auto p-5 font-mono text-sm leading-7"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { delayChildren: 0.5, staggerChildren: 0.22 } } }}
        >
          <motion.p variants={line}>
            <span className="text-muted">~/soheyl $</span> cat profil.yaml
          </motion.p>
          {fields.map(([key, value]) => (
            <motion.p key={key} variants={line}>
              <span className="text-accent">{key}</span>: {value}
            </motion.p>
          ))}
          <motion.p variants={line}>
            <span className="text-muted">~/soheyl $</span>{" "}
            <span className="animate-pulse" aria-hidden="true">▍</span>
          </motion.p>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
