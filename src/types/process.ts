import type { LucideIcon } from "lucide-react";

export interface ProcessStep {
  id: number;
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
}
