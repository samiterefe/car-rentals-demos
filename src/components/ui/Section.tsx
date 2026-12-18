import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

export type SectionTone = "ivory" | "paper" | "dark";

const tones: Record<SectionTone, string> = {
  ivory: "bg-ivory text-ink",
  paper: "bg-paper text-ink",
  dark: "bg-ink text-ivory",
};

interface SectionProps {
  children: ReactNode;
  tone?: SectionTone;
  id?: string;
  className?: string;
  containerClassName?: string;
  /** Accessible name for the landmark, usually the heading id. */
  labelledBy?: string;
}

export function Section({
  children,
  tone = "ivory",
  id,
  className,
  containerClassName,
  labelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative py-20 sm:py-24 lg:py-32", tones[tone], className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
