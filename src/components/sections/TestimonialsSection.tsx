"use client";

import { motion } from "framer-motion";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import TestimonialCard from "@/components/ui/TestimonialCard";

import { TESTIMONIALS } from "@/constants/testimonials";

import { fadeUp, staggerContainer } from "@/lib/animations";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-32">
      <Container>
        <SectionTitle
          badge="CUSTOMER REVIEWS"
          title="Trusted by Car Owners Across Pangasinan"
          description="From Android head units and premium audio systems to ceramic coatings and lighting upgrades, we take pride in delivering quality workmanship and exceptional customer service."
          align="center"
        />

        <motion.div
          className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          {TESTIMONIALS.map((testimonial) => (
            <motion.div key={testimonial.id} variants={fadeUp}>
              <TestimonialCard testimonial={testimonial} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
