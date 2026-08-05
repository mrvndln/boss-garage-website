import { Award, ShieldCheck, Wrench, CircleCheckBig } from "lucide-react";

import type { Feature } from "@/types/feature";

export const WHY_CHOOSE_FEATURES: Feature[] = [
  {
    id: 1,
    title: "Professional Installation",
    description:
      "Every installation is performed with attention to detail for a clean and factory-like finish.",
    icon: Wrench,
  },
  {
    id: 2,
    title: "Premium Products",
    description:
      "We install trusted automotive accessories designed for long-term performance.",
    icon: Award,
  },
  {
    id: 3,
    title: "Quality Workmanship",
    description:
      "Proper wiring, careful testing, and reliable installation on every vehicle.",
    icon: CircleCheckBig,
  },
  {
    id: 4,
    title: "Customer Satisfaction",
    description:
      "We focus on delivering quality service and ensuring every customer leaves satisfied.",
    icon: ShieldCheck,
  },
];
