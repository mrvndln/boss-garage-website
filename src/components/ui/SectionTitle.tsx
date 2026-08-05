"use client";

import { motion } from "framer-motion";

import { fadeUp } from "@/lib/animations";

interface SectionTitleProps {
  badge?: string;

  title: string;

  description?: string;

  align?: "left" | "center";
}

export default function SectionTitle({
  badge,
  title,
  description,
  align = "left",
}: Readonly<SectionTitleProps>) {
  const isCenter = align === "center";

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.3,
      }}
      className={`space-y-4 ${isCenter ? "text-center" : ""}`}
    >
      {badge && (
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
          {badge}
        </span>
      )}

      <h2 className="text-5xl lg:text-6xl">{title}</h2>

      {description && (
        <p className="mx-auto max-w-2xl text-lg leading-8 text-zinc-400">
          {description}
        </p>
      )}
    </motion.div>
  );
}
