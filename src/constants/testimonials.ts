export interface Testimonial {
  id: number;
  name: string;
  vehicle: string;
  service: string;
  rating: number;
  review: string;
}

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: 1,
    name: "Michael R.",
    vehicle: "Toyota Fortuner",
    service: "Android Head Unit Installation",
    rating: 5,
    review:
      "Very satisfied with the installation. Everything works perfectly, from Apple CarPlay to the reverse camera. The wiring was clean and the team was very professional.",
  },

  {
    id: 2,
    name: "Joshua M.",
    vehicle: "Ford Ranger",
    service: "Ceramic Coating",
    rating: 5,
    review:
      "The ceramic coating exceeded my expectations. The paint looks deeper, stays cleaner longer, and water just beads right off. Highly recommended!",
  },

  {
    id: 3,
    name: "Kevin D.",
    vehicle: "Toyota Fortuner",
    service: "LED Lighting Upgrade",
    rating: 5,
    review:
      "The new LED lights made a huge difference during night driving. Installation was quick and the finish looked factory-installed.",
  },

  {
    id: 4,
    name: "John P.",
    vehicle: "Toyota Hilux",
    service: "Premium Audio Upgrade",
    rating: 5,
    review:
      "The sound quality is on another level after the upgrade. The team explained everything before installation and tuned the system perfectly.",
  },
] as const;
