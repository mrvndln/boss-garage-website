"use client";

import { motion } from "framer-motion";

import type { Feature } from "@/types/feature";

interface FeatureItemProps {
  feature: Feature;
}

export default function FeatureItem({ feature }: Readonly<FeatureItemProps>) {
  const Icon = feature.icon;

  return (
    <motion.div
      whileHover={{
        x: 8,
      }}
      transition={{
        duration: 0.2,
      }}
      className="group flex gap-5"
    >
      <motion.div
        whileHover={{
          rotate: 8,
          scale: 1.08,
        }}
        transition={{
          duration: 0.2,
        }}
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-500 shadow-lg shadow-orange-500/20"
      >
        <Icon className="h-6 w-6 text-white" />
      </motion.div>

      <div className="space-y-2">
        <h3 className="font-heading text-2xl transition-colors duration-300 group-hover:text-orange-500">
          {feature.title}
        </h3>

        <p className="leading-7 text-zinc-400">{feature.description}</p>
      </div>
    </motion.div>
  );
}
