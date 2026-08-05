"use client";

import { motion } from "framer-motion";

import type { ProcessStep } from "@/types/process";

interface ProcessCardProps {
  step: ProcessStep;
  isLast?: boolean;
}

export default function ProcessCard({
  step,
  isLast = false,
}: Readonly<ProcessCardProps>) {
  const Icon = step.icon;

  return (
    <motion.div
      whileHover={{
        y: -8,
      }}
      transition={{
        duration: 0.25,
      }}
      className="relative flex flex-col items-center text-center"
    >
      {!isLast && (
        <div className="absolute left-1/2 top-12 hidden h-0.5 w-full -translate-y-1/2 bg-zinc-800 lg:block" />
      )}

      <motion.div
        whileHover={{
          rotate: 8,
          scale: 1.08,
        }}
        transition={{
          duration: 0.25,
        }}
        className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full bg-orange-500 shadow-xl shadow-orange-500/30"
      >
        <Icon className="h-10 w-10 text-white" />
      </motion.div>

      <span className="mt-6 text-sm font-semibold tracking-[0.3em] text-orange-500">
        STEP {step.step}
      </span>

      <h3 className="mt-2 font-heading text-2xl">{step.title}</h3>

      <p className="mt-3 max-w-xs leading-7 text-zinc-400">
        {step.description}
      </p>
    </motion.div>
  );
}
