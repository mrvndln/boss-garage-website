"use client";

import { motion } from "framer-motion";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ServiceCard from "@/components/ui/ServiceCard";

import { SERVICES } from "@/constants/services";

import { fadeUp, staggerContainer } from "@/lib/animations";

export default function ServicesSection() {
  return (
    <section id="services" className="py-32">
      <Container>
        <SectionTitle
          badge="OUR SERVICES"
          title="Premium Automotive Solutions"
          description="From infotainment systems and premium audio upgrades to advanced paint protection and automotive accessories, we provide professional installations designed to elevate your driving experience."
          align="center"
        />

        <motion.div
          className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          {SERVICES.map((service) => (
            <motion.div key={service.id} variants={fadeUp}>
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
