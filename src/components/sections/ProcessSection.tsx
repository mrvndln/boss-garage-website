"use client";

import { motion } from "framer-motion";

import Container from "@/components/ui/Container";
import ProcessCard from "@/components/ui/ProcessCard";
import SectionTitle from "@/components/ui/SectionTitle";

import { PROCESS_STEPS } from "@/constants/process";

import { fadeUp, staggerContainer } from "@/lib/animations";

export default function ProcessSection() {
  return (
    <section id="process" className="py-32">
      <Container>
        <SectionTitle
          badge="OUR PROCESS"
          title="Simple. Professional. Hassle-Free."
          description="From consultation to installation, we make upgrading your vehicle straightforward and stress-free."
          align="center"
        />

        <motion.div
          className="mt-20 grid gap-12 lg:grid-cols-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          {PROCESS_STEPS.map((step) => (
            <motion.div key={step.id} variants={fadeUp}>
              <ProcessCard
                step={step}
                isLast={step.id === PROCESS_STEPS.length}
              />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
