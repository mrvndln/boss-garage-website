import type { GalleryCategory, GalleryItem } from "@/types/gallery";

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  {
    id: "all",
    label: "All",
  },
  {
    id: "head-unit",
    label: "Head Units",
  },
  {
    id: "audio",
    label: "Car Audio",
  },
  {
    id: "coating",
    label: "Coatings",
  },
  {
    id: "lighting",
    label: "Lighting",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "Android Head Unit Installation",
    vehicle: "Toyota Fortuner",
    category: "head-unit",
    image: "/images/gallery/fortuner-head-unit.webp",
  },
  {
    id: 2,
    title: "Ceramic Coating",
    vehicle: "Ford Ranger",
    category: "coating",
    image: "/images/gallery/ford-coating.webp",
  },
  {
    id: 3,
    title: "LED Lighting Upgrade",
    vehicle: "Toyota Fortuner",
    category: "lighting",
    image: "/images/gallery/fortuner-led.webp",
  },
  {
    id: 4,
    title: "Premium Audio Upgrade",
    vehicle: "Toyota Hilux",
    category: "audio",
    image: "/images/gallery/hilux-audio.webp",
  },
];
