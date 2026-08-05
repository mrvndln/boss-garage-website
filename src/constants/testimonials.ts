export interface Testimonial {
  id: number;
  name: string;
  vehicle: string;
  rating: number;
  review: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "John D.",
    vehicle: "Toyota Fortuner",
    rating: 5,
    review:
      "Excellent service! The Android head unit installation was clean and professional. Highly recommended.",
  },
  {
    id: 2,
    name: "Mark R.",
    vehicle: "Ford Ranger",
    rating: 5,
    review:
      "Very satisfied with the LED lighting upgrade. Quality workmanship and friendly staff.",
  },
  {
    id: 3,
    name: "Chris M.",
    vehicle: "Toyota Hilux",
    rating: 5,
    review:
      "Installed a premium audio system and the sound quality exceeded my expectations.",
  },
];
