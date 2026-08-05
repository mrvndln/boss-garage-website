"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureItem from "@/components/ui/FeatureItem";

import { WHY_CHOOSE_FEATURES } from "@/constants/why-choose";

import {
  fadeLeft,
  fadeRight,
  fadeUp,
  staggerContainer,
} from "@/lib/animations";

export default function WhyChooseSection() {
  return (
    <section id="about" className="py-32">
      <Container>
        <div className="grid items-center gap-20 lg:grid-cols-2">
          {/* Image */}

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.3,
            }}
            className="relative"
          >
            <Image
              src="/images/hero/hero-car.webp"
              alt="Boss Garage Workshop"
              width={700}
              height={850}
              className="rounded-3xl object-cover"
            />

            <motion.div
              variants={fadeUp}
              className="absolute bottom-8 left-8 rounded-2xl border border-white/10 bg-zinc-950/90 p-6 backdrop-blur-xl"
            >
              <p className="text-sm uppercase tracking-[0.25em] text-orange-500">
                Trusted Service
              </p>

              <h3 className="mt-2 text-3xl font-heading">
                Professional Installation
              </h3>
            </motion.div>
          </motion.div>

          {/* Content */}

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.3,
            }}
          >
            <SectionTitle
              badge="WHY CHOOSE US"
              title="Driven by Quality. Trusted by Drivers."
              description="Every installation is completed with attention to detail, using quality products and professional workmanship to ensure your vehicle looks and performs at its best."
            />

            <motion.div
              className="mt-12 space-y-10"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
            >
              {WHY_CHOOSE_FEATURES.map((feature) => (
                <motion.div key={feature.id} variants={fadeUp}>
                  <FeatureItem feature={feature} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
