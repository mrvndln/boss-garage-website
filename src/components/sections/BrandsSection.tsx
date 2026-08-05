"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import AnimatedSection from "@/components/ui/AnimatedSection";

import { fadeUp } from "@/lib/animations";

import { BRANDS } from "@/constants/brands";

export default function BrandsSection() {
  return (
    <Section id="brands" className="bg-zinc-950">
      <SectionTitle
        badge={BRANDS.badge}
        title={BRANDS.title}
        description={BRANDS.description}
        align="center"
      />

      <AnimatedSection className="mt-16">
        <motion.div
          variants={fadeUp}
          className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
        >
          <Image
            src={BRANDS.image}
            alt="Boss Garage Premium Brands"
            width={1920}
            height={900}
            className="h-auto w-full object-cover transition duration-700 hover:scale-105"
          />
        </motion.div>
      </AnimatedSection>
    </Section>
  );
}
