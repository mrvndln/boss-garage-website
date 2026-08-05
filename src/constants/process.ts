import {
  CalendarCheck,
  ClipboardList,
  Car,
  Wrench,
  CircleCheckBig,
} from "lucide-react";

import type { ProcessStep } from "@/types/process";

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 1,
    step: "01",
    title: "Consultation",
    description: "Tell us about your vehicle and the upgrade you're planning.",
    icon: ClipboardList,
  },
  {
    id: 2,
    step: "02",
    title: "Quotation",
    description:
      "We'll recommend the best products and provide a transparent quotation.",
    icon: CalendarCheck,
  },
  {
    id: 3,
    step: "03",
    title: "Installation",
    description: "Our technicians perform a clean, professional installation.",
    icon: Wrench,
  },
  {
    id: 4,
    step: "04",
    title: "Quality Inspection",
    description:
      "Every feature is tested to ensure everything works perfectly.",
    icon: CircleCheckBig,
  },
  {
    id: 5,
    step: "05",
    title: "Ready to Drive",
    description: "Enjoy your upgraded vehicle with confidence.",
    icon: Car,
  },
];
