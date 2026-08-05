"use client";

import Button from "./Button";

import type { GalleryCategory } from "@/types/gallery";

interface GalleryFilterProps {
  categories: readonly GalleryCategory[];
  active: string;
  onChange: (category: string) => void;
}

export default function GalleryFilter({
  categories,
  active,
  onChange,
}: Readonly<GalleryFilterProps>) {
  return (
    <div className="mb-16 overflow-x-auto">
      <div className="flex min-w-max justify-center gap-4 px-1">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={active === category.id ? "primary" : "secondary"}
            onClick={() => onChange(category.id)}
          >
            {category.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
