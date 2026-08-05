import { cn } from "@/lib/utils";

import Container from "./Container";

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}

export default function Section({
  id,
  children,
  className,
  containerClassName,
}: Readonly<SectionProps>) {
  return (
    <section id={id} className={cn("py-32", className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
