"use client";

import Link from "next/link";

import { motion } from "framer-motion";

import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import AnimatedSection from "@/components/ui/AnimatedSection";

import { fadeUp } from "@/lib/animations";

import { CTA } from "@/constants/cta";

export default function CTASection() {
  return (
    <Section>
      <AnimatedSection>
        <motion.div
          variants={fadeUp}
          className="relative overflow-hidden rounded-[40px] border border-orange-500/20 bg-linear-to-br from-orange-500 via-orange-600 to-orange-700 px-10 py-24 text-center shadow-2xl shadow-orange-500/20 lg:px-20"
        >
          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

          <div className="absolute -bottom-24 -right-20 h-96 w-96 rounded-full bg-black/20 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-4xl">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-100">
              {CTA.badge}
            </span>

            <h2 className="mt-6 font-heading text-5xl leading-tight text-white lg:text-7xl">
              {CTA.title}
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-orange-100">
              {CTA.description}
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-5">
              <Button
                asChild
                size="lg"
                className="bg-white text-orange-600 hover:bg-zinc-100"
              >
                <Link href={CTA.primaryButton.href}>
                  {CTA.primaryButton.label}
                </Link>
              </Button>

              <Button
                asChild
                variant="secondary"
                size="lg"
                className="border-white/30 bg-transparent text-white hover:bg-white/10"
              >
                <Link href={CTA.secondaryButton.href}>
                  {CTA.secondaryButton.label}
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </AnimatedSection>
    </Section>
  );
}
