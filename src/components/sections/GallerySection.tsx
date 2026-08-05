"use client";

import { useMemo, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import Container from "@/components/ui/Container";
import GalleryFilter from "@/components/ui/GalleryFilter";
import GalleryItem from "@/components/ui/GalleryItem";
import SectionTitle from "@/components/ui/SectionTitle";

import { GALLERY_CATEGORIES, GALLERY_ITEMS } from "@/constants/gallery";

import { fadeUp, staggerContainer } from "@/lib/animations";

export default function GallerySection() {
  const [category, setCategory] = useState("all");

  const filteredItems = useMemo(() => {
    return category === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);
  }, [category]);

  return (
    <section id="gallery" className="py-32">
      <Container>
        <SectionTitle
          badge="OUR WORK"
          title="Featured Installations"
          description="Take a look at some of our recent automotive upgrades and professional installations."
          align="center"
        />

        <GalleryFilter
          categories={GALLERY_CATEGORIES}
          active={category}
          onChange={setCategory}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={category}
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {filteredItems.map((item) => (
              <motion.div key={item.id} variants={fadeUp} layout>
                <GalleryItem item={item} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
