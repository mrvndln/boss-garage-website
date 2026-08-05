"use client";

import Image from "next/image";
import Link from "next/link";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import {
  defaultViewport,
  fadeLeft,
  fadeRight,
  fadeUp,
  staggerContainer,
} from "@/lib/animations";

import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";

import { HERO } from "@/constants/hero";

export default function HeroSection() {
  return (
    <Section
      id="home"
      className="relative overflow-hidden pt-32 pb-24"
      containerClassName="grid items-center gap-16 lg:grid-cols-2"
    >
      {/* Background Glow */}

      <div className="absolute left-1/2 top-0 h-175 w-175 -translate-x-1/2 rounded-full bg-orange-500/10 blur-[180px]" />

      {/* LEFT */}

      <motion.div variants={fadeLeft} initial="hidden" animate="visible">
        <div className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/15 px-4 py-2 text-sm text-orange-400 backdrop-blur">
          {HERO.badge}
        </div>

        <h1 className="mt-6 text-6xl leading-none lg:text-8xl">{HERO.title}</h1>

        <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">
          {HERO.description}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Button asChild size="lg">
            <Link href={HERO.primaryButton.href}>
              {HERO.primaryButton.label}
            </Link>
          </Button>

          <Button asChild variant="secondary" size="lg">
            <Link href={HERO.secondaryButton.href}>
              {HERO.secondaryButton.label}
            </Link>
          </Button>
        </div>

        <motion.div
          className="mt-12 grid grid-cols-2 gap-4"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {HERO.highlights.map((item) => (
            <motion.div
              key={item}
              variants={fadeUp}
              className="flex items-center gap-3"
            >
              <CheckCircle2 className="h-5 w-5 text-orange-500" />

              <span className="text-zinc-300">{item}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* RIGHT */}

      <motion.div
        className="relative"
        variants={fadeRight}
        initial="hidden"
        animate="visible"
      >
        <Image
          src="/images/hero/hero-car.webp"
          alt="Boss Garage showroom featuring premium automotive installations"
          width={700}
          height={850}
          priority
          loading="eager"
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="rounded-3xl border border-white/10 object-cover shadow-2xl"
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="absolute -bottom-8 -left-8 rounded-2xl border border-white/10 bg-zinc-900/90 p-6 backdrop-blur-xl"
        >
          <h3 className="mb-4 text-lg font-semibold">
            {HERO.floatingCard.title}
          </h3>

          <motion.div
            className="space-y-3"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {HERO.floatingCard.services.map((service) => (
              <motion.div
                key={service}
                variants={fadeUp}
                className="flex items-center gap-2 text-sm text-zinc-300"
              >
                <CheckCircle2 className="h-4 w-4 text-orange-500" />

                {service}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
