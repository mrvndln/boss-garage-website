"use client";

import { motion } from "framer-motion";

import {
  defaultViewport,
  staggerContainer,
} from "@/lib/animations";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
}

export default function AnimatedSection({
  children,
  className,
}: Readonly<AnimatedSectionProps>) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
    >
      {children}
    </motion.div>
  );
}