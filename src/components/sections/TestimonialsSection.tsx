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
          badge="TESTIMONIALS"
          title="Trusted by Car Owners"
          description="Customer satisfaction is our top priority. Here's what some of our clients have to say."
          align="center"
        />

        <motion.div
          className="mt-20 grid gap-8 lg:grid-cols-3"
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
